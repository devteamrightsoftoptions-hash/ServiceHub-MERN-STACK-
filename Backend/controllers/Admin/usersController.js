import User from "../../models/userModel.js";
import Worker from "../../models/Worker/profileModel.js";


/* GET ALL USERS (with optional role filter + search) */
export const getUsers = async (req, res) => {
  try {
    const { role, search } = req.query;

    let query = {};

    if (role && role !== "all") {
      query.role = role;
    }

    if (search) {
      query.$or = [
        { username: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const users = await User.find(query).select("-password").sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* GET ALL WORKERS WITH USER DETAILS */
export const getAllWorkers = async (req, res) => {
  try {
    const workers = await Worker.find()
      .populate({
        path: 'user',
        select: 'username email role createdAt'
      })
      .populate({
        path: 'category',
        select: 'name icon description'
      })
      .select('-__v')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: workers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching workers",
      error: error.message
    });
  }
};

/* GET DASHBOARD STATS */
export const getUserStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalWorkers = await User.countDocuments({ role: "worker" });
    const totalCustomers = await User.countDocuments({ role: "customer" });
    const verifiedWorkers = await Worker.countDocuments({ isVerified: true });

    // Get recent users
    const recentUsers = await User.find()
      .select('username email role createdAt')
      .sort({ createdAt: -1 })
      .limit(5);

    // Basic growth data (count by month for last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const growthData = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const formattedGrowth = growthData.map(item => ({
      name: months[item._id - 1],
      users: item.count
    }));

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalWorkers,
        totalCustomers,
        verifiedWorkers,
        recentUsers,
        growthData: formattedGrowth
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* SUSPEND USER */
export const suspendUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Add suspended status field if it doesn't exist
    user.status = user.status === "suspended" ? "active" : "suspended";
    await user.save();

    res.status(200).json({
      success: true,
      message: `User ${user.status === "suspended" ? "suspended" : "activated"} successfully`,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}