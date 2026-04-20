import Job from "../../models/Worker/jobReqModel.js";

/**
 * GET ALL BOOKINGS (ADMIN)
 * Fetches all jobs from the system with pagination and filters
 */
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
      filter.status = status.charAt(0).toUpperCase() + status.slice(1);
    }

    // Date range filter
    if (from || to) {
      filter.createdAt = {}; // Job model uses timestamps
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
    }

    const skip = (page - 1) * limit;
    const limitNum = Number(limit);

    // Fetch jobs from the actual Job model used by workers/users
    const jobs = await Job.find(filter)
      .populate("customer", "username email")
      .populate({
        path: "worker",
        populate: { path: "user", select: "username email" }
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const totalCount = await Job.countDocuments(filter);

    // Dynamic search across customer name, worker name, or category
    const filteredJobs = search
      ? jobs.filter(j =>
        j.customer?.username?.toLowerCase().includes(search.toLowerCase()) ||
        j.worker?.name?.toLowerCase().includes(search.toLowerCase()) ||
        j.worker?.user?.username?.toLowerCase().includes(search.toLowerCase()) ||
        j.category?.toLowerCase().includes(search.toLowerCase())
      )
      : jobs;

    const formatted = filteredJobs.map((j) => ({
      id: j._id,
      customerName: j.customer?.username || j.customer?.name || "Unknown",
      workerName: j.worker?.name || j.worker?.user?.username || "Unknown",
      category: j.category || "General",
      date: j.date || j.createdAt?.toISOString().split("T")[0] || "N/A",
      status: j.status.toLowerCase(),
      amount: j.price || 0,
      description: j.description || ""
    }));

    res.status(200).json({
      success: true,
      bookings: formatted,
      totalCount,
      totalPages: Math.ceil(totalCount / limitNum),
    });
  } catch (error) {
    console.error("Admin booking fetch error:", error);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

/**
 * CANCEL BOOKING (ADMIN)
 */
export const cancelBooking = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Booking/Job not found" });
    }

    job.status = "Cancelled";
    await job.save();

    res.status(200).json({ success: true, message: "Booking cancelled successfully" });
  } catch (error) {
    console.error("Cancel failed:", error);
    res.status(500).json({ message: "Cancel failed" });
  }
};

/**
 * REFUND BOOKING (ADMIN)
 */
export const refundBooking = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Booking/Job not found" });
    }

    // In the Job model, we might use a custom flag for refunds
    // For now, mirroring the logic to update status
    job.status = "Cancelled";
    await job.save();

    res.status(200).json({ success: true, message: "Refund processed successfully" });
  } catch (error) {
    console.error("Refund failed:", error);
    res.status(500).json({ message: "Refund failed" });
  }
};

/**
 * GET BOOKING STATS (ADMIN)
 */
export const getBookingStats = async (req, res) => {
  try {
    const totalBookings = await Job.countDocuments();

    const revenueData = await Job.aggregate([
      { $match: { status: "Completed" } },
      { $group: { _id: null, total: { $sum: "$price" } } }
    ]);
    const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

    const statusCounts = await Job.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    // Monthly revenue trend
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const revenueTrend = await Job.aggregate([
      {
        $match: {
          status: "Completed",
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          revenue: { $sum: "$price" }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const formattedTrend = revenueTrend.map(item => ({
      name: months[item._id - 1],
      revenue: item.revenue
    }));

    res.status(200).json({
      success: true,
      data: {
        totalBookings,
        totalRevenue,
        statusCounts,
        revenueTrend: formattedTrend
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
