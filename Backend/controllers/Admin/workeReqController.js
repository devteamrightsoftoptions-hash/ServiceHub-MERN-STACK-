import AdminManagedData from "../models/AdminManagedData.js";
import Worker from "../models/Worker.js";

/* ======================
   CATEGORY MANAGEMENT
   ====================== */

// Get all categories
export const getCategories = async (req, res) => {
  const categories = await AdminManagedData.find({ type: "category" });
  res.json(categories);
};

// Create category
export const createCategory = async (req, res) => {
  const category = await AdminManagedData.create({
    type: "category",
    name: req.body.name,
  });

  res.status(201).json(category);
};

// Update category
export const updateCategory = async (req, res) => {
  const updated = await AdminManagedData.findByIdAndUpdate(
    req.params.id,
    { name: req.body.name },
    { new: true }
  );

  res.json(updated);
};

// Delete category
export const deleteCategory = async (req, res) => {
  await AdminManagedData.findByIdAndDelete(req.params.id);
  res.json({ message: "Category deleted" });
};

/* ======================
   WORKER VERIFICATION
   ====================== */

// Get pending workers
export const getPendingWorkers = async (req, res) => {
  const workers = await Worker.find({ verificationStatus: "pending" })
    .populate("user", "name email");

  res.json(workers);
};

// Approve worker
export const approveWorker = async (req, res) => {
  const worker = await Worker.findById(req.params.id);

  worker.verificationStatus = "approved";
  worker.isVerified = true;

  await worker.save();

  res.json({ message: "Worker approved" });
};

// Reject worker
export const rejectWorker = async (req, res) => {
  const worker = await Worker.findById(req.params.id);

  worker.verificationStatus = "rejected";
  worker.isVerified = false;
  worker.rejectionReason = req.body.reason;

  await worker.save();

  res.json({ message: "Worker rejected" });
};
