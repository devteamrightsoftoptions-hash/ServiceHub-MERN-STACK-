import Users from "../../models/Admin/UsersModel.js";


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
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const users = await Users.find(query).select("-password").sort({
      createdAt: -1,
    });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* GET DASHBOARD STATS */
export const getUserStats = async (req, res) => {
  try {
    const totalUsers = await Users.countDocuments();
    const totalWorkers = await Users.countDocuments({ role: "worker" });
    const totalCustomers = await Users.countDocuments({ role: "customer" });

    res.status(200).json({
      totalUsers,
      totalWorkers,
      totalCustomers,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* SUSPEND USER */
export const suspendUser = async (req, res) => {
  try {
    const user = await Users.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.status = "suspended";
    await user.save();

    res.status(200).json({ message: "User suspended successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
