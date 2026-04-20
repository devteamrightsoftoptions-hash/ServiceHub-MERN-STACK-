import express from 'express';
import { createReview, getWorkerReviews, getUserReviews, updateReview, deleteReview, getCurrentWorkerReviews } from '../controllers/reviewController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Create a new review
router.post('/', createReview);

// Get all reviews for a worker
router.get('/worker/:workerId', getWorkerReviews);

// Get all reviews by current user
router.get('/user', getUserReviews);

// Get reviews for current worker
router.get('/worker/me', getCurrentWorkerReviews);

// Update a review
router.put('/:reviewId', updateReview);

// Delete a review
router.delete('/:reviewId', deleteReview);

export default router;
