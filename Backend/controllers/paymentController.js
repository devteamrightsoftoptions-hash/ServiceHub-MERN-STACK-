import razorpay from "../config/razorpay.js";
import Job from "../models/Worker/jobReqModel.js";
import Availability from "../models/availabilityModel.js";
import crypto from "crypto";

// 1. Create Order for Advance (20%)
export const createAdvanceOrder = async (req, res) => {
  try {
    const { jobId } = req.body;
    console.log("Processing Request for Job ID:", jobId);
    const job = await Job.findById(jobId);

    if (!job) {
      console.error("No job found with ID:", jobId);
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    console.log("Job status:", job.status);
    // Allow payment for Pending or Accepted jobs — user pays first to confirm the booking
    if (!["Pending", "Accepted"].includes(job.status)) {
      return res.status(400).json({ success: false, message: "This booking is no longer available for payment." });
    }

    // Fallback for existing jobs without paymentInfo or missing amounts
    if (!job.paymentInfo || !job.paymentInfo.advanceAmount) {
      console.log("Payment info missing or incomplete. Initializing fallback...");
      const totalAmount = Number(job.price || 0);
      if (totalAmount <= 0) {
        return res.status(400).json({ success: false, message: "Job has no valid price set." });
      }

      const advanceAmount = Math.round(totalAmount * 0.5); // 50% Advance
      const balanceAmount = totalAmount - advanceAmount; // 50% Balance

      job.paymentInfo = {
        totalAmount,
        advanceAmount,
        balanceAmount,
        advanceStatus: "Pending",
        balanceStatus: "Pending"
      };
      // Mark as modified if it's a nested object
      job.markModified('paymentInfo');
    }

    const amount = Math.round(job.paymentInfo.advanceAmount * 100); // ensure integer
    console.log("Calculated Advance Amount (paise):", amount);

    if (amount <= 0) {
      return res.status(400).json({ success: false, message: "Calculated payment amount is zero or negative." });
    }

    const options = {
      amount,
      currency: "INR",
      receipt: `adv_${jobId.toString().slice(-14)}`, // Keep receipt under 40 chars
    };

    console.log("Sending options to Razorpay:", options);

    let order;
    try {
      order = await razorpay.orders.create(options);
      console.log("Razorpay Order Created successfully:", order.id);
    } catch (rzpError) {
      console.error("Razorpay API Error full:", JSON.stringify(rzpError, null, 2));
      const detail = rzpError?.error?.description || rzpError?.description || rzpError?.message || JSON.stringify(rzpError);
      return res.status(500).json({
        success: false,
        message: detail || "Razorpay service error. Check keys and connection.",
      });
    }

    // Save order ID to job
    job.paymentInfo.advanceOrderId = order.id;
    job.markModified('paymentInfo');
    await job.save();
    console.log("Job updated with Advance Order ID successfully.");

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Critical Controller Error:", error);
    res.status(500).json({ success: false, error: error.message, message: error.message });
  }
};

// 2. Verify Advance Payment
export const verifyAdvancePayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, jobId } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "placeholder_secret")
      .update(sign.toString())
      .digest("hex");

    console.log("Signature match:", razorpay_signature === expectedSign);

    if (razorpay_signature === expectedSign) {
      const job = await Job.findById(jobId);
      if (!job) return res.status(404).json({ success: false, message: "Job not found during verification" });

      // Safely initialize paymentInfo if missing
      if (!job.paymentInfo) {
        const totalAmount = Number(job.price || 0);
        const advanceAmount = Math.round(totalAmount * 0.5);
        job.paymentInfo = {
          totalAmount,
          advanceAmount,
          balanceAmount: totalAmount - advanceAmount,
          advanceStatus: "Pending",
          balanceStatus: "Pending",
        };
      }

      job.paymentInfo.advanceStatus = "Paid";
      job.paymentInfo.advancePaymentId = razorpay_payment_id;
      job.status = "Accepted";
      job.markModified("paymentInfo");
      await job.save();

      // Mark the slot as booked in availability (best-effort, won't crash if slot not found)
      try {
        await Availability.findOneAndUpdate(
          { worker: job.worker, date: job.date, "slots.time": job.timeSlot || job.time },
          { $set: { "slots.$.isBooked": true, "slots.$.jobId": job._id } }
        );
      } catch (slotErr) {
        console.warn("Slot update skipped (no custom availability record):", slotErr.message);
      }

      return res.status(200).json({ success: true, message: "Booking confirmed! Your slot is secured." });
    } else {
      console.warn("Signature mismatch — check RAZORPAY_KEY_SECRET in .env");
      return res.status(400).json({ success: false, message: "Payment verification failed. Please contact support." });
    }
  } catch (error) {
    console.error("Verification Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


// 3. Create Order for Balance (80%)
export const createBalanceOrder = async (req, res) => {
  try {
    const { jobId } = req.body;
    const job = await Job.findById(jobId);

    if (!job) return res.status(404).json({ success: false, message: "Job not found" });
    if (job.status !== "Completed") {
      return res.status(400).json({ success: false, message: "Job must be completed by worker first" });
    }
    if (!job.paymentInfo || !job.paymentInfo.balanceAmount) {
      const totalAmount = Number(job.price || 0);
      const advanceAmount = Math.round(totalAmount * 0.5); // 50% Advance
      const balanceAmount = totalAmount - advanceAmount; // 50% Balance

      job.paymentInfo = {
        totalAmount,
        advanceAmount,
        balanceAmount,
        advanceStatus: job.paymentInfo?.advanceStatus || "Pending",
        balanceStatus: "Pending"
      };
    }

    const amount = Math.round(job.paymentInfo.balanceAmount * 100); // ensure integer
    const options = {
      amount,
      currency: "INR",
      receipt: `balance_${jobId}`,
    };

    console.log("Creating Razorpay Balance Order with Options:", options);
    const order = await razorpay.orders.create(options);
    console.log("Razorpay Balance Order Created:", order.id);

    // Save order ID to job
    job.paymentInfo.balanceOrderId = order.id;
    await job.save();

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Balance Order Error:", error);
    res.status(500).json({ success: false, error: error.message, message: error.message });
  }
};

// 4. Verify Balance Payment
export const verifyBalancePayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, jobId } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "placeholder_secret")
      .update(sign.toString())
      .digest("hex");

    if (razorpay_signature === expectedSign) {
      const job = await Job.findById(jobId);
      job.paymentInfo.balanceStatus = "Paid";
      job.paymentInfo.balancePaymentId = razorpay_payment_id;
      await job.save();

      return res.status(200).json({ success: true, message: "Balance payment successful" });
    } else {
      return res.status(400).json({ success: false, message: "Invalid signature" });
    }
  } catch (error) {
    console.error("Balance Verification Error:", error);
    res.status(500).json({ success: false, error: error.message, message: error.message });
  }
};
