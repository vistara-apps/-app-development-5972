import React from 'react';
import { X, Trophy, Star, Camera, MessageSquare, Award, Target } from 'lucide-react';
import { useUserStore } from '../stores/userStore';
import { useRestroomStore } from '../stores/restroomStore';

const UserProfile = ({ onClose }) => {
  const { user } = useUserStore();
  const { getUserReviews, getUserPhotos } = useRestroomStore();

  if (!user) return null;

  const userReviews = getUserReviews(user.userId);
  const userPhotos = getUserPhotos(user.userId);

  const getBadges = (points) => {
    const badges = [];
    if (points >= 100) badges.push({ name: 'Restroom Explorer', icon: Trophy, color: 'text-yellow-500' });
    if (points >= 250) badges.push({ name: 'Community Helper', icon: Star, color: 'text-blue-500' });
    if (points >= 500) badges.push({ name: 'Quality Contributor', icon: Award, color: 'text-purple-500' });
    if (userPhotos.length >= 10) badges.push({ name: 'Photographer', icon: Camera, color: 'text-green-500' });
    if (userReviews.length >= 20) badges.push({ name: 'Reviewer', icon: MessageSquare, color: 'text-red-500' });
    return badges;
  };

  const getLevel = (points) => {
    if (points >= 500) return { level: 5, name: 'Expert', next: 1000 };
    if (points >= 250) return { level: 4, name: 'Advanced', next: 500 };
    if (points >= 100) return { level: 3, name: 'Intermediate', next: 250 };
    if (points >= 50) return { level: 2, name: 'Beginner', next: 100 };
    return { level: 1, name: 'Newcomer', next: 50 };
  };

  const userLevel = getLevel(user.contributionPoints);
  const badges = getBadges(user.contributionPoints);
  const progressPercent = ((user.contributionPoints % userLevel.next) / userLevel.next) * 100;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl shadow-card max-w-md w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-text-primary">Your Profile</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-5 w-5 text-text-secondary" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-80px)] p-6 space-y-6">
          {/* User Info */}
          <div className="text-center space-y-3">
            <div className="w-20 h-20 bg-primary rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary">{user.username}</h3>
              <p className="text-text-secondary">Level {userLevel.level} • {userLevel.name}</p>
            </div>
          </div>

          {/* Points and Progress */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-text-primary">Contribution Points</span>
              <span className="text-lg font-bold text-accent">{user.contributionPoints}</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Progress to Level {userLevel.level + 1}</span>
                <span className="text-text-secondary">{user.contributionPoints % userLevel.next}/{userLevel.next}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card text-center">
              <MessageSquare className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-text-primary">{userReviews.length}</p>
              <p className="text-sm text-text-secondary">Reviews</p>
            </div>
            <div className="card text-center">
              <Camera className="h-6 w-6 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-text-primary">{userPhotos.length}</p>
              <p className="text-sm text-text-secondary">Photos</p>
            </div>
          </div>

          {/* Badges */}
          {badges.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-semibold text-text-primary">Badges Earned</h4>
              <div className="grid grid-cols-1 gap-2">
                {badges.map((badge, index) => {
                  const IconComponent = badge.icon;
                  return (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <IconComponent className={`h-5 w-5 ${badge.color}`} />
                      <span className="font-medium text-text-primary">{badge.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Next Goals */}
          <div className="space-y-3">
            <h4 className="font-semibold text-text-primary">Next Goals</h4>
            <div className="space-y-2">
              {user.contributionPoints < 100 && (
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <Target className="h-5 w-5 text-yellow-500" />
                  <div>
                    <p className="font-medium text-text-primary">Restroom Explorer</p>
                    <p className="text-sm text-text-secondary">Reach 100 points</p>
                  </div>
                </div>
              )}
              {userPhotos.length < 10 && (
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <Camera className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium text-text-primary">Photographer</p>
                    <p className="text-sm text-text-secondary">Upload {10 - userPhotos.length} more photos</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* How to Earn Points */}
          <div className="space-y-3">
            <h4 className="font-semibold text-text-primary">How to Earn Points</h4>
            <div className="space-y-2 text-sm text-text-secondary">
              <div className="flex justify-between">
                <span>Submit a review</span>
                <span className="font-medium text-accent">+10 points</span>
              </div>
              <div className="flex justify-between">
                <span>Add a photo</span>
                <span className="font-medium text-accent">+5 points</span>
              </div>
              <div className="flex justify-between">
                <span>Review with photo</span>
                <span className="font-medium text-accent">+15 points</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;