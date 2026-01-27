import Workers from "../../models/Worker/profileReqModel.js";
import Job from "../../models/Worker/jobReqModel.js"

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
  const worker = await Worker.findOne({ user: req.user.id });

  worker.verificationStatus = "pending";
  await worker.save();

  res.json({ message: "Verification request sent to admin" });
};

/* ======================
   JOB REQUESTS
   ====================== */

// Get job requests for worker
export const getWorkerJobs = async (req, res) => {
  const jobs = await Job.find({ worker: req.user.workerId }).populate(
    "customer",
    "name"
  );

  res.json(jobs);
};

// Accept job
export const acceptJob = async (req, res) => {
  const job = await Job.findById(req.params.id);

  job.status = "accepted";
  await job.save();

  res.json({ message: "Job accepted" });
};

// Reject job
export const rejectJob = async (req, res) => {
  const job = await Job.findById(req.params.id);

  job.status = "rejected";
  await job.save();

  res.json({ message: "Job rejected" });
};
