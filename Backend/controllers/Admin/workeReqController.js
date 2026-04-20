import Category from "../../models/Admin/categoryModel.js";
import WorkerVerification from "../../models/Admin/workeReqModel.js";
import Worker from "../../models/Worker/profileModel.js";

/* ======================
   CATEGORY MANAGEMENT
   ====================== */

// Get all categories
export const getCategories = async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
};

// Create category
export const createCategory = async (req, res) => {
  const category = await Category.create({
    name: req.body.name,
  });

  res.status(201).json(category);
};

// Update category
export const updateCategory = async (req, res) => {
  const updated = await Category.findByIdAndUpdate(
    req.params.id,
    { name: req.body.name },
    { new: true }
  );

  res.json(updated);
};

// Delete category
export const deleteCategory = async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: "Category deleted" });
};

/* ======================
   WORKER VERIFICATION
   ====================== */

// Get pending workers
export const getPendingWorkers = async (req, res) => {
  const workers = await WorkerVerification.find({ verificationStatus: "pending" })
    .populate("workerId")
    .populate("workerId.user", "name email");

  res.json(workers);
};

// Approve worker
export const approveWorker = async (req, res) => {
  const workerVerification = await WorkerVerification.findById(req.params.id);
  
  if (!workerVerification) {
    return res.status(404).json({ message: "Worker verification not found" });
  }

  workerVerification.verificationStatus = "approved";
  await workerVerification.save();

  // Also update the Worker model
  await Worker.findByIdAndUpdate(workerVerification.workerId, { isVerified: true });

  res.json({ message: "Worker approved" });
};

// Reject worker
export const rejectWorker = async (req, res) => {
  const workerVerification = await WorkerVerification.findById(req.params.id);
  
  if (!workerVerification) {
    return res.status(404).json({ message: "Worker verification not found" });
  }

  workerVerification.verificationStatus = "rejected";
  workerVerification.rejectionReason = req.body.reason;
  await workerVerification.save();

  // Also update the Worker model
  await Worker.findByIdAndUpdate(workerVerification.workerId, { isVerified: false });

  res.json({ message: "Worker rejected" });
};
