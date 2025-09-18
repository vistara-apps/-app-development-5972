import React, { useState } from 'react';
import { X, Star, Camera, MessageSquare, Plus, Send } from 'lucide-react';
import AmenityIcon from './AmenityIcon';
import ReviewForm from './ReviewForm';
import { useRestroomStore } from '../stores/restroomStore';
import { useUserStore } from '../stores/userStore';
import { usePaymentContext } from '../hooks/usePaymentContext';

const RestroomModal = ({ restroom, onClose }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showPremiumPrompt, setShowPremiumPrompt] = useState(false);
  const [paidForPremium, setPaidForPremium] = useState(false);
  
  const { getRestroomReviews, getRestroomPhotos } = useRestroomStore();
  const { user } = useUserStore();
  const { createSession } = usePaymentContext();

  const reviews = getRestroomReviews(restroom.restroomId);
  const photos = getRestroomPhotos(restroom.restroomId);

  const handlePremiumAccess = async () => {
    try {
      await createSession();
      setPaidForPremium(true);
      setShowPremiumPrompt(false);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleAddReview = () => {
    if (!user) {
      alert('Please connect your wallet to add reviews');
      return;
    }
    setShowReviewForm(true);
  };

  const handleAdvancedFilters = () => {
    if (paidForPremium) {
      // Show advanced filters
      alert('Advanced filters unlocked! (Feature in development)');
    } else {
      setShowPremiumPrompt(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl shadow-card max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-text-primary">{restroom.name}</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-5 w-5 text-text-secondary" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="p-6 space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 fill-current mr-2" />
                    <span className="text-lg font-semibold text-text-primary">
                      {restroom.averageRating.toFixed(1)}
                    </span>
                    <span className="text-text-secondary ml-1">
                      ({restroom.reviewCount} reviews)
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-text-secondary">
                    <div className="flex items-center">
                      <Camera className="h-4 w-4 mr-1" />
                      <span>{restroom.photoCount} photos</span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={handleAdvancedFilters}
                  className={`px-3 py-1 rounded-md text-sm font-medium ${
                    paidForPremium 
                      ? 'bg-accent text-white' 
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  } transition-colors duration-200`}
                >
                  {paidForPremium ? '⭐ Premium' : 'Unlock Premium'}
                </button>
              </div>

              <p className="text-text-secondary">{restroom.address}</p>

              {/* Amenities */}
              {restroom.amenities && restroom.amenities.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-semibold text-text-primary">Amenities</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {restroom.amenities.map((amenity, index) => (
                      <AmenityIcon key={index} amenity={amenity} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Photos */}
            {photos.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-semibold text-text-primary">Photos</h3>
                <div className="grid grid-cols-3 gap-2">
                  {photos.slice(0, 6).map((photo) => (
                    <div key={photo.photoId} className="aspect-square bg-gray-200 rounded-md overflow-hidden">
                      <img 
                        src={photo.imageUrl} 
                        alt="Restroom photo"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-text-primary">Recent Reviews</h3>
                <button 
                  onClick={handleAddReview}
                  className="flex items-center space-x-2 btn-primary"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Review</span>
                </button>
              </div>

              <div className="space-y-4">
                {reviews.slice(0, 3).map((review) => (
                  <div key={review.reviewId} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-text-primary">User {review.userId}</span>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i}
                              className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-text-secondary">
                        {new Date(review.submittedAt).toLocaleDateString()}
                      </span>
                    </div>
                    {review.comment && (
                      <p className="text-text-secondary">{review.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Review Form Modal */}
        {showReviewForm && (
          <ReviewForm 
            restroom={restroom}
            onClose={() => setShowReviewForm(false)}
          />
        )}

        {/* Premium Prompt Modal */}
        {showPremiumPrompt && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-60">
            <div className="bg-surface rounded-xl shadow-card max-w-md w-full p-6">
              <h3 className="text-lg font-bold text-text-primary mb-4">Unlock Premium Features</h3>
              <div className="space-y-3 mb-6">
                <p className="text-text-secondary">Get access to:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-text-secondary">
                  <li>Advanced filtering options</li>
                  <li>Offline map downloads</li>
                  <li>Priority review verification</li>
                  <li>Ad-free experience</li>
                </ul>
                <p className="text-lg font-semibold text-primary">Only $0.001</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowPremiumPrompt(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePremiumAccess}
                  className="flex-1 btn-primary"
                >
                  Unlock Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestroomModal;