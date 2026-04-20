import express from "express";

/* =======================
   CONTROLLERS
   ======================= */
import {
   getCategories,
   createCategory,
   updateCategory,
   deleteCategory,
} from "../controllers/Admin/categoryController.js";

import {
   getPendingWorkers,
   approveWorker,
   rejectWorker,
} from "../controllers/Admin/workeReqController.js";

import {
   getAllBookings,
   getBookingStats,
   cancelBooking,
   refundBooking,
} from "../controllers/Admin/bookingController.js";

import {
   getUsers,
   getUserStats,
   suspendUser,
   getAllWorkers,
} from "../controllers/Admin/usersController.js";

/* =======================
   MIDDLEWARE
   ======================= */
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

/* =======================
   ROUTER
   ======================= */
const router = express.Router();

/* =======================
   CATEGORY ROUTES
   ======================= */
router.get("/categories", getCategories);
router.post("/categories", authMiddleware, adminMiddleware, createCategory);
router.put("/categories/:id", authMiddleware, adminMiddleware, updateCategory);
router.delete("/categories/:id", authMiddleware, adminMiddleware, deleteCategory);

/* =======================
   WORKER VERIFICATION ROUTES
   ======================= */
router.get("/workers/pending", authMiddleware, adminMiddleware, getPendingWorkers);
router.put("/workers/:id/approve", authMiddleware, adminMiddleware, approveWorker);
router.put("/workers/:id/reject", authMiddleware, adminMiddleware, rejectWorker);

/* =======================
   USER ROUTES
   ======================= */
router.get("/users", authMiddleware, adminMiddleware, getUsers);
router.get("/users/stats", authMiddleware, adminMiddleware, getUserStats);
router.get("/workers", authMiddleware, adminMiddleware, getAllWorkers);
router.put("/users/:id/suspend", authMiddleware, adminMiddleware, suspendUser);

/* =======================
   BOOKING ROUTES
   ======================= */
router.get("/bookings", authMiddleware, adminMiddleware, getAllBookings);
router.get("/bookings/stats", authMiddleware, adminMiddleware, getBookingStats);
router.put("/bookings/:id/cancel", authMiddleware, adminMiddleware, cancelBooking);
router.put("/bookings/:id/refund", authMiddleware, adminMiddleware, refundBooking);

export default router;


// import express from "express";

// /* Controllers */
// import {
//   getAllBookings,
//   cancelBooking,
//   refundBooking,
// } from "../controllers/Admin/bookingController.js";

// import {
//   getCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
// } from "../controllers/Admin/categoryController.js";

// import {
//   getUsers,
//   getUserStats,
//   suspendUser,
// } from "../controllers/Admin/usersController.js";

// /* Middleware */
// import authMiddleware from "../middleware/authMiddleware.js";
// import adminMiddleware from "../middleware/adminMiddleware.js";

// const router = express.Router();

// /* =======================
//    CATEGORY ROUTES
//    ======================= */
// router.get("/categories", getCategories);
// router.post("/addcategorie", createCategory);
// router.put("/categories/:id", authMiddleware, adminMiddleware, updateCategory);
// router.delete("/categories/:id", authMiddleware, adminMiddleware, deleteCategory);

// /* =======================
//    USER ROUTES
//    ======================= */
// router.get("/getuser", getUsers);
// router.get("/users/stats", authMiddleware, adminMiddleware, getUserStats);
// router.put("/users/:id/suspend", authMiddleware, adminMiddleware, suspendUser);

// /* =======================
//    BOOKING ROUTES
//    ======================= */
// router.get("/bookings", authMiddleware, adminMiddleware, getAllBookings);
// router.put("/bookings/:id/cancel", authMiddleware, adminMiddleware, cancelBooking);
// router.put("/bookings/:id/refund", authMiddleware, adminMiddleware, refundBooking);

// export default router;

// import express from "express";

// /* =======================
//    CATEGORY CONTROLLERS
//    ======================= */
// import {
//   getCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
// } from "../controllers/Admin/categoryController.js";

// /* =======================
//    USER CONTROLLERS
//    ======================= */
// import {
//   getUsers,
//   getUserStats,
//   suspendUser,
// } from "../controllers/Admin/usersController.js";

// /* =======================
//    BOOKING CONTROLLERS
//    ======================= */
// import {
//   getAllBookings,
// } from "../controllers/Admin/bookingController.js";

// /* =======================
//    MIDDLEWARE
//    ======================= */
// import authMiddleware from "../middleware/authMiddleware.js";
// import adminMiddleware from "../middleware/adminMiddleware.js";

// const router = express.Router();

// /* =====================================================
//    CATEGORY ROUTES
//    ===================================================== */

// // Public / Worker / Customer (active categories only)
// router.get("/categories", getCategories);

// // Admin only
// router.post("/categories", authMiddleware, adminMiddleware, createCategory);
// router.put("/categories/:id", authMiddleware, adminMiddleware, updateCategory);
// router.delete("/categories/:id", authMiddleware, adminMiddleware, deleteCategory);

// /* =====================================================
//    USER MANAGEMENT ROUTES (ADMIN)
//    ===================================================== */

// // Get users (all / workers / customers + search)
// router.get("/users", authMiddleware, adminMiddleware, getUsers);

// // Dashboard stats
// router.get("/users/stats", authMiddleware, adminMiddleware, getUserStats);

// // Suspend / Unsuspend user
// router.put(
//   "/users/:id/suspend",
//   authMiddleware,
//   adminMiddleware,
//   suspendUser
// );

// /* =====================================================
//    BOOKING ROUTES (ADMIN)
//    ===================================================== */

// // Get ALL bookings (search + filter)
// router.get(
//   "/bookings",
//   authMiddleware,
//   adminMiddleware,
//   getAllBookings
// );

// export default router;



// import express from "express";


// /* Category Controllers */
// import {
//   getCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
// } from "../controllers/Admin/categoryController.js";

// /* User Controllers */
// import {
//   getUsers,
//   getUserStats,
//   suspendUser,
// } from "../controllers/Admin/usersController.js";

// /* Middleware */
// import authMiddleware from "../middleware/authMiddleware.js";
// import adminMiddleware from "../middleware/adminMiddleware.js";

// const router = express.Router();

// /* =======================
//    CATEGORY ROUTES
//    ======================= */

// // Public (or authenticated)
// router.get("/categories", getCategories);

// // Admin only
// router.post("/categories", authMiddleware, adminMiddleware, createCategory);
// router.put("/categories/:id", authMiddleware, adminMiddleware, updateCategory);
// router.delete("/categories/:id", authMiddleware, adminMiddleware, deleteCategory);

// /* =======================
//    USER ROUTES
//    ======================= */

// // Get users (all / workers / customers + search)
// router.get("/users", authMiddleware, adminMiddleware, getUsers);

// // Dashboard stats
// router.get("/users/stats", authMiddleware, adminMiddleware, getUserStats);

// // Suspend user
// router.put("/users/:id/suspend", authMiddleware, adminMiddleware, suspendUser);

// export default router;


// import express from "express";
// import {
//   getCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
// } from "../controllers/categoryController.js";

// import authMiddleware from "../middleware/authMiddleware.js";
// import adminMiddleware from "../middleware/adminMiddleware.js";

// const router = express.Router();

// // Public (or authenticated)
// router.get("/", getCategories);

// // Admin only
// router.post("/", authMiddleware, adminMiddleware, createCategory);
// router.put("/:id", authMiddleware, adminMiddleware, updateCategory);
// router.delete("/:id", authMiddleware, adminMiddleware, deleteCategory);

// export default router;
