import express from "express";
import { 
  getAllCategories, 
  createCategory, 
  updateCategory, 
  deleteCategory, 
  getCategoryStats 
} from "../controllers/Category/categoryController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Public routes - get all categories
router.get("/", getAllCategories);

// Admin routes - manage categories
router.post("/", authMiddleware, adminMiddleware, createCategory);
router.put("/:id", authMiddleware, adminMiddleware, updateCategory);
router.delete("/:id", authMiddleware, adminMiddleware, deleteCategory);
router.get("/stats", authMiddleware, adminMiddleware, getCategoryStats);

export default router;
