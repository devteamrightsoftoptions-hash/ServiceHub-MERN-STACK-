import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';

const ReviewForm = ({ workerId, onReviewSubmitted, existingReview = null }) => {
  const [rating, setRating] = useState(existingReview?.rating || 5);
  const [review, setReview] = useState(existingReview?.review || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(!!existingReview);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!review.trim()) return;

    setIsSubmitting(true);
    try {
      const url = isEditing 
        ? `http://localhost:5000/api/reviews/${existingReview._id}`
        : 'http://localhost:5000/api/reviews';
      
      const method = isEditing ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          ...(isEditing ? {} : { workerId }),
          rating,
          review: review.trim()
        })
      });

      const data = await response.json();
      
      if (data.success) {
        if (!isEditing) {
          setReview('');
          setRating(5);
        }
        onReviewSubmitted && onReviewSubmitted(data.data, isEditing ? 'update' : 'create');
      } else {
        // Provide more user-friendly error messages
        let errorMessage = data.message || 'Failed to submit review';
        
        if (errorMessage.includes('already reviewed')) {
          errorMessage = 'You have already reviewed this worker. You can edit your existing review instead.';
        } else if (errorMessage.includes('required')) {
          errorMessage = 'Please fill in all required fields.';
        } else if (errorMessage.includes('between 1 and 5')) {
          errorMessage = 'Please select a valid rating between 1 and 5 stars.';
        }
        
        alert(errorMessage);
      }
    } catch (error) {
      alert('Error submitting review: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this review?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/reviews/${existingReview._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      const data = await response.json();
      
      if (data.success) {
        onReviewSubmitted && onReviewSubmitted(existingReview._id, 'delete');
      } else {
        alert(data.message || 'Failed to delete review');
      }
    } catch (error) {
      alert('Error deleting review: ' + error.message);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEditing ? 'Edit Review' : 'Write a Review'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Rating Stars */}
          <div>
            <label className="block text-sm font-medium mb-2">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Review Text */}
          <div>
            <label className="block text-sm font-medium mb-2">Your Review</label>
            <Textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Share your experience with this worker..."
              rows={4}
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              type="submit"
              disabled={isSubmitting || !review.trim()}
              className="flex-1"
            >
              {isSubmitting ? 'Submitting...' : (isEditing ? 'Update Review' : 'Submit Review')}
            </Button>
            
            {isEditing && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditing(false);
                    setReview('');
                    setRating(5);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={isSubmitting}
                >
                  Delete
                </Button>
              </>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ReviewForm;
