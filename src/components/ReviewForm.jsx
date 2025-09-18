import React, { useState } from 'react';
import { X, Star, Camera, Upload } from 'lucide-react';
import { useRestroomStore } from '../stores/restroomStore';
import { useUserStore } from '../stores/userStore';

const ReviewForm = ({ restroom, onClose }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [photo, setPhoto] = useState(null);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { addReview, addPhoto } = useRestroomStore();
  const { user, addContributionPoints } = useUserStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating || !user) return;

    setIsSubmitting(true);
    
    try {
      // Add review
      await addReview({
        restroomId: restroom.restroomId,
        userId: user.userId,
        rating,
        comment: comment.trim(),
        submittedAt: new Date().toISOString(),
        status: 'approved'
      });

      // Add photo if provided
      if (photo) {
        const photoUrl = URL.createObjectURL(photo);
        await addPhoto({
          restroomId: restroom.restroomId,
          userId: user.userId,
          imageUrl: photoUrl,
          uploadedAt: new Date().toISOString()
        });
      }

      // Award points for contribution
      const points = photo ? 15 : 10; // Extra points for photos
      addContributionPoints(points);

      onClose();
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setPhoto(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-60">
      <div className="bg-surface rounded-xl shadow-card max-w-md w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-bold text-text-primary">Add Review</h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-5 w-5 text-text-secondary" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Rating */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">
              Rating *
            </label>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="p-1 hover:scale-110 transition-transform duration-100"
                >
                  <Star 
                    className={`h-6 w-6 ${
                      star <= (hoveredRating || rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">
              Comment (optional)
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              className="input h-24 resize-none"
              maxLength={500}
            />
            <p className="text-xs text-text-secondary text-right">
              {comment.length}/500 characters
            </p>
          </div>

          {/* Photo Upload */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">
              Add Photo (optional) 
              <span className="text-accent font-normal ml-1">+5 bonus points!</span>
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary transition-colors duration-200">
              {photo ? (
                <div className="space-y-2">
                  <img 
                    src={URL.createObjectURL(photo)} 
                    alt="Preview"
                    className="max-h-32 mx-auto rounded-lg"
                  />
                  <p className="text-sm text-text-secondary">{photo.name}</p>
                  <button
                    type="button"
                    onClick={() => setPhoto(null)}
                    className="text-sm text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                  <Upload className="h-8 w-8 text-text-secondary mx-auto mb-2" />
                  <p className="text-sm text-text-secondary">
                    Click to upload a photo
                  </p>
                </label>
              )}
            </div>
          </div>

          {/* Points Info */}
          <div className="bg-accent bg-opacity-10 rounded-lg p-3">
            <p className="text-sm text-accent">
              🏆 Earn {photo ? '15' : '10'} contribution points for this review!
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!rating || isSubmitting}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewForm;