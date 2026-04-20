// import express from "express";
// import { getWorkerProfile, upsertWorkerProfile } from "../controllers/Worker/profileController.js";
// import authMiddleware from "../middleware/authMiddleware.js";


// const router = express.Router();

// // Worker profile routes
// router.get("/profile", authMiddleware, getWorkerProfile);
// router.put("/profile", authMiddleware, upsertWorkerProfile);

// export default router;
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import User from "../models/userModel.js";
import Worker from "../models/Worker/profileModel.js";


// Profile controller (your existing one)
import {
  getWorkerProfile,
  upsertWorkerProfile,
  getAllWorkers,
  getPublicWorkerProfile,
  updateWorkerStatus,
} from "../controllers/Worker/profileController.js";

// Worker main controller (jobs + verification)
import {
  requestVerification,
  getWorkerJobs,
  acceptJob,
  rejectJob,
  createJob,
  updateJobStatus,
  addReview,
} from "../controllers/Worker/profileReqController.js";

const router = express.Router();

// Get all registered workers (for admin/public view)
// Get all registered workers (with search & filters)
router.get("/all", getAllWorkers);

// Get public worker profile (by ID)
router.get("/public/:id", getPublicWorkerProfile);

// Update availability status
router.put("/status", authMiddleware, updateWorkerStatus);

/* =========================
   WORKER PROFILE (EXISTING)
   ========================= */

// Get worker profile
router.get(
  "/profile",
  authMiddleware,

  getWorkerProfile
);

// Create / Update worker profile
router.put(
  "/profile",
  authMiddleware,

  upsertWorkerProfile
);

/* =========================
   WORKER VERIFICATION
   ========================= */

// Send verification request to admin
router.post(
  "/verify",
  authMiddleware,

  requestVerification
);

/* =========================
   JOB REQUESTS
   ========================= */

// Get all job requests for worker
router.get(
  "/jobs",
  authMiddleware,

  getWorkerJobs
);

// Accept job
router.put(
  "/jobs/:id/accept",
  authMiddleware,

  acceptJob
);

// Reject job
router.put(
  "/jobs/:id/reject",
  authMiddleware,

  rejectJob
);

// Create a new job request (Employer)
router.post(
  "/jobs",
  authMiddleware,
  createJob
);

// Update job status (Work In Progress, Completed, Cancelled)
router.put(
  "/jobs/:id/status",
  authMiddleware,
  updateJobStatus
);

// Add review (Employer)
router.post(
  "/jobs/:id/review",
  authMiddleware,
  addReview
);

export default router;
