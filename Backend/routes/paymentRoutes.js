import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createAdvanceOrder,
  verifyAdvancePayment,
  createBalanceOrder,
  verifyBalancePayment
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/advance/create", authMiddleware, createAdvanceOrder);
router.post("/advance/verify", authMiddleware, verifyAdvancePayment);
router.post("/balance/create", authMiddleware, createBalanceOrder);
router.post("/balance/verify", authMiddleware, verifyBalancePayment);

export default router;
