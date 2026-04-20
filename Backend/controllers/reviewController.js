import Review from "../models/reviewModel.js";
import Worker from "../models/Worker/profileModel.js";
import User from "../models/userModel.js";

// Create a new review
export const createReview = async (req, res) => {
  try {
    const { workerId, rating, review, bookingId } = req.body;
    const userId = req.user.userId;

    // Validate required fields
    if (!workerId || !rating || !review) {
      return res.status(400).json({
        success: false,
        message: "Worker ID, rating, and review are required"
      });
    }

    // Validate rating range
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5"
      });
    }

    // Check if user has already reviewed this worker
    const existingReview = await Review.findOne({
      userId,
      workerId
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: "You have already reviewed this worker"
      });
    }

    // Create new review (bookingId is optional)
    const newReview = new Review({
      userId,
      workerId,
      rating,
      review,
      ...(bookingId && { bookingId }) // Only include bookingId if provided
    });

    await newReview.save();

    // Update worker's average rating and review count
    const allReviews = await Review.find({ workerId });
    const avgRating = allReviews.reduce((sum, rev) => sum + rev.rating, 0) / allReviews.length;
    
    await Worker.findByIdAndUpdate(workerId, {
      averageRating: avgRating.toFixed(1),
      reviewCount: allReviews.length
    });

    // Populate user info for response
    const populatedReview = await Review.findById(newReview._id)
      .populate("userId", "username profileImage");

    res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      data: populatedReview
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating review",
      error: error.message
    });
  }
};

// Get all reviews for a worker
export const getWorkerReviews = async (req, res) => {
  try {
    const { workerId } = req.params;

    const reviews = await Review.find({ workerId })
      .populate("userId", "username profileImage")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching worker reviews",
      error: error.message,
    });
  }
};

// Get all reviews by current user
export const getUserReviews = async (req, res) => {
  try {
    const userId = req.user.userId;

    const reviews = await Review.find({ userId })
      .populate("workerId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user reviews",
      error: error.message,
    });
  }
};

// Get reviews for current worker (authenticated worker)
export const getCurrentWorkerReviews = async (req, res) => {
  try {
    const workerId = req.user.userId; // Assuming worker ID is same as user ID for workers

    const reviews = await Review.find({ workerId })
      .populate("userId", "username")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      reviews: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching worker reviews",
      error: error.message,
    });
  }
};

// Update a review
export const updateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { rating, review } = req.body;
    const userId = req.user.userId;

    const existingReview = await Review.findOne({
      _id: reviewId,
      userId
    });

    if (!existingReview) {
      return res.status(404).json({
        success: false,
        message: "Review not found or you don't have permission to update it"
      });
    }

    const updatedReview = await Review.findByIdAndUpdate(
      reviewId,
      { rating, review },
      { new: true }
    ).populate("userId", "username profileImage");

    // Recalculate worker's average rating
    const allReviews = await Review.find({ workerId: existingReview.workerId });
    const avgRating = allReviews.reduce((sum, rev) => sum + rev.rating, 0) / allReviews.length;
    
    await Worker.findByIdAndUpdate(existingReview.workerId, {
      averageRating: avgRating.toFixed(1),
      reviewCount: allReviews.length
    });

    res.status(200).json({
      success: true,
      message: "Review updated successfully",
      data: updatedReview
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating review",
      error: error.message
    });
  }
};

// Delete a review
export const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user.userId;

    const review = await Review.findOne({
      _id: reviewId,
      userId
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found or you don't have permission to delete it"
      });
    }

    await Review.findByIdAndDelete(reviewId);

    // Recalculate worker's average rating
    const allReviews = await Review.find({ workerId: review.workerId });
    const avgRating = allReviews.length > 0 
      ? allReviews.reduce((sum, rev) => sum + rev.rating, 0) / allReviews.length
      : 0;
    
    await Worker.findByIdAndUpdate(review.workerId, {
      averageRating: avgRating.toFixed(1),
      reviewCount: allReviews.length
    });

    res.status(200).json({
      success: true,
      message: "Review deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting review",
      error: error.message
    });
  }
};
