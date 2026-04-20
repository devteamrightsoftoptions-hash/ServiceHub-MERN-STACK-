import express from "express"
import { login, register, updateProfile, adminLogin, registerWorker, getProfile } from "../controllers/userController.js"
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router()

router.post("/register", register);
router.post("/register/worker", registerWorker);
router.post("/login", login);
router.post("/admin/login", adminLogin);
router.get("/profile", authMiddleware, getProfile);
router.put("/update", authMiddleware, updateProfile);

export default router;