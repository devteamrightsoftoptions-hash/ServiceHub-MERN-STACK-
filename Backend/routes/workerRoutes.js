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


// Profile controller (your existing one)
import {
  getWorkerProfile,
  upsertWorkerProfile,
} from "../controllers/Worker/profileController.js";

// Worker main controller (jobs + verification)
import {
  requestVerification,
  getWorkerJobs,
  acceptJob,
  rejectJob,
} from "../controllers/Worker/profileReqController.js";

const router = express.Router();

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

export default router;
