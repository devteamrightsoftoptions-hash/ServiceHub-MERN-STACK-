import Workers from "../../models/Worker/profileModel.js"; // Corrected import (was profileReqModel.js? check file system)
import Job from "../../models/Worker/jobReqModel.js";
import Review from "../../models/reviewModel.js";
import Availability from "../../models/availabilityModel.js";

/* ======================
   WORKER PROFILE
   ====================== */

// Create or update worker profile
export const upsertWorkerProfile = async (req, res) => {
  const worker = await Workers.findOneAndUpdate(
    { user: req.user.id },
    { ...req.body },
    { upsert: true, new: true }
  );

  res.json(worker);
};

// Request admin verification
export const requestVerification = async (req, res) => {
  const worker = await Workers.findOne({ user: req.user.id });

  worker.verificationStatus = "pending";
  await worker.save();

  res.json({ message: "Verification request sent to admin" });
};

/* ======================
   JOB REQUESTS
   ====================== */

// Get job requests for worker
// Get job requests for worker (or customer)
// Get job requests for worker OR customer
export const getWorkerJobs = async (req, res) => {
  try {
    let query = {};

    const { role } = req.query;

    // Try to find if the user is a worker
    const workerProfile = await Workers.findOne({ user: req.user.userId });

    if (role === 'customer') {
      query.customer = req.user.userId;
    } else if (role === 'worker') {
      if (workerProfile) {
        query.worker = workerProfile._id;
      } else {
        return res.status(404).json({ success: false, message: "Worker profile not found" });
      }
    } else {
      // Default behavior
      if (workerProfile) {
        query.worker = workerProfile._id;
      } else {
        query.customer = req.user.userId;
      }
    }

    const jobs = await Job.find(query)
      .populate("customer", "username email phone profileImage")
      .populate("worker", "name email phone skills")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create Job (Employer Request)
export const createJob = async (req, res) => {
  try {
    const { workerId, date, time, timeSlot, description, location, price, category } = req.body;

    // 1. Anti-Double Booking: Check availability
    const availability = await Availability.findOne({ 
      worker: workerId, 
      date,
      "slots.time": timeSlot || time 
    });

    if (availability) {
      const slot = availability.slots.find(s => s.time === (timeSlot || time));
      if (slot && slot.isBooked) {
        return res.status(400).json({ 
          success: false, 
          message: "This time slot is already booked. Please select another slot." 
        });
      }
    }

    const totalAmount = Number(price);
    const advanceAmount = Math.round(totalAmount * 0.5); // 50% Advance
    const balanceAmount = totalAmount - advanceAmount; // 50% Balance

    const job = new Job({
      customer: req.user.userId,
      worker: workerId,
      date,
      time,
      timeSlot: timeSlot || time,
      description,
      price,
      category,
      location: location || { type: 'Point', coordinates: [0, 0] },
      status: "Pending",
      paymentInfo: {
        totalAmount,
        advanceAmount,
        balanceAmount,
        advanceStatus: "Pending",
        balanceStatus: "Pending"
      }
    });

    await job.save();
    res.status(201).json({ success: true, message: "Job request sent. Please complete 50% advance payment to confirm.", data: job });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Accept job
export const acceptJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    job.status = "Accepted";
    await job.save();

    res.status(200).json({ success: true, message: "Job accepted", data: job });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Reject job
export const rejectJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    job.status = "Rejected";
    await job.save();

    res.status(200).json({ success: true, message: "Job rejected", data: job });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Job Status (Start / Complete / Cancel)
export const updateJobStatus = async (req, res) => {
  try {
    const { status } = req.body; // "Work In Progress", "Completed", "Cancelled"
    const job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ message: "Job not found" });

    // Define allowed transitions if needed
    job.status = status;

    if (status === "Work In Progress") job.startTime = new Date();
    if (status === "Completed") {
      job.endTime = new Date();
      // Increment completed jobs count and earnings for worker
      await Workers.findByIdAndUpdate(job.worker, { 
        $inc: { 
          completedJobs: 1,
          totalEarnings: job.price || 0 
        } 
      });
    }

    await job.save();
    res.status(200).json({ success: true, message: `Job marked as ${status}`, data: job });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Add Review (Employer)
// Add or Update Review (Employer)
export const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.customer.toString() !== req.user.userId.toString()) return res.status(403).json({ message: "Not authorized to review this job" });

    const worker = await Workers.findById(job.worker);
    if (!worker) return res.status(404).json({ message: "Worker not found" });

    let oldRating = 0;
    let isUpdate = false;

    // Check if already reviewed (booking level or check if Booking ID exists in Reviews)
    const existingReview = await Review.findOne({ bookingId: job._id });

    if (existingReview) {
      isUpdate = true;
      oldRating = existingReview.rating;
      existingReview.rating = rating;
      existingReview.review = comment;
      await existingReview.save();
    } else {
      // Create new review
      await Review.create({
        workerId: job.worker,
        userId: req.user.userId,
        bookingId: job._id,
        rating,
        review: comment,
      });
    }

    // Update Job embedded review
    job.review = { rating, comment };
    job.status = "Reviewed";
    await job.save();

    // Update Worker Stats
    const currentCount = worker.reviewCount || 0;
    const currentAvg = worker.averageRating || 0;
    const currentTotal = currentAvg * currentCount;

    let newCount, newTotal, newAvg;

    if (isUpdate) {
      newCount = currentCount; // Count doesn't change
      newTotal = currentTotal - oldRating + rating;
    } else {
      newCount = currentCount + 1;
      newTotal = currentTotal + rating;
    }

    newAvg = newCount > 0 ? newTotal / newCount : 0;

    worker.reviewCount = newCount;
    worker.averageRating = newAvg;
    await worker.save();

    res.status(200).json({ success: true, message: isUpdate ? "Review updated" : "Review added", data: job });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
