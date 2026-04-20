import express from "express";
import { 
  getWorkerAvailability, 
  setWorkerAvailability, 
  getWorkerMonthView 
} from "../controllers/availabilityController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public / User routes
router.get("/:workerId", getWorkerAvailability);
router.get("/:workerId/month", getWorkerMonthView);

// Worker only routes
router.put("/schedule", authMiddleware, setWorkerAvailability);

export default router;
