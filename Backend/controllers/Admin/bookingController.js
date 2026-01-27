import Booking from "../../models/Admin/bookingModel.js"


export const getAllBookings = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      status = "all",
      from,
      to,
    } = req.query;

    let filter = {};

    // Status filter
    if (status !== "all") {
      filter.status = status;
    }

    // Date range filter
    if (from || to) {
      filter.bookingDate = {};
      if (from) filter.bookingDate.$gte = new Date(from);
      if (to) filter.bookingDate.$lte = new Date(to);
    }

    const skip = (page - 1) * limit;

    const bookings = await Booking.find(filter)
      .populate("customerId", "name")
      .populate("workerId", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalCount = await Booking.countDocuments(filter);

    // Search on populated fields
    const filtered = bookings.filter(
      (b) =>
        b.customerId.name.toLowerCase().includes(search.toLowerCase()) ||
        b.workerId.name.toLowerCase().includes(search.toLowerCase()) ||
        b.category.toLowerCase().includes(search.toLowerCase())
    );

    const formatted = filtered.map((b) => ({
      id: b._id,
      customerName: b.customerId.name,
      workerName: b.workerId.name,
      category: b.category,
      date: b.bookingDate.toISOString().split("T")[0],
      status: b.status,
      amount: b.amount,
      isRefunded: b.isRefunded,
    }));

    res.status(200).json({
      bookings: formatted,
      totalPages: Math.ceil(totalCount / limit),
    });
  } catch (error) {
    console.error("Admin booking fetch error:", error);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

/* ===========================
   CANCEL BOOKING (ADMIN)
   =========================== */
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = "cancelled";
    await booking.save();

    res.status(200).json({ message: "Booking cancelled successfully" });
  } catch (error) {
    res.status(500).json({ message: "Cancel failed" });
  }
};

/* ===========================
   REFUND BOOKING (ADMIN)
   =========================== */
export const refundBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.isRefunded) {
      return res.status(400).json({ message: "Already refunded" });
    }

    booking.isRefunded = true;
    booking.refundDate = new Date();
    booking.status = "cancelled";

    await booking.save();

    // 💡 Integrate payment gateway refund here later

    res.status(200).json({ message: "Refund processed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Refund failed" });
  }
};
