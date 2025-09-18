import React from 'react';
import { Star, Camera, MessageSquare, MapPin, Wheelchair, Baby, Wifi } from 'lucide-react';
import AmenityIcon from './AmenityIcon';

const RestroomCard = ({ restroom, variant = 'default', onClick }) => {
  const {
    name,
    address,
    averageRating,
    photoCount,
    reviewCount,
    amenities
  } = restroom;

  const isCompact = variant === 'compact';

  const handleClick = () => {
    if (onClick) {
      onClick(restroom);
    }
  };

  return (
    <div 
      className={`bg-surface rounded-lg shadow-card ${isCompact ? 'p-3' : 'p-lg'} cursor-pointer hover:shadow-lg transition-shadow duration-200`}
      onClick={handleClick}
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold text-text-primary truncate ${isCompact ? 'text-sm' : 'text-base'}`}>
              {name}
            </h3>
            <div className="flex items-center text-text-secondary mt-1">
              <MapPin className={`${isCompact ? 'h-3 w-3' : 'h-4 w-4'} mr-1 flex-shrink-0`} />
              <p className={`text-xs truncate ${isCompact ? 'text-xs' : 'text-sm'}`}>
                {address}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Star className={`${isCompact ? 'h-3 w-3' : 'h-4 w-4'} text-yellow-400 fill-current mr-1`} />
              <span className={`font-medium text-text-primary ${isCompact ? 'text-xs' : 'text-sm'}`}>
                {averageRating.toFixed(1)}
              </span>
            </div>
            
            <div className="flex items-center space-x-3 text-text-secondary">
              <div className="flex items-center">
                <Camera className={`${isCompact ? 'h-3 w-3' : 'h-4 w-4'} mr-1`} />
                <span className={`${isCompact ? 'text-xs' : 'text-sm'}`}>{photoCount}</span>
              </div>
              <div className="flex items-center">
                <MessageSquare className={`${isCompact ? 'h-3 w-3' : 'h-4 w-4'} mr-1`} />
                <span className={`${isCompact ? 'text-xs' : 'text-sm'}`}>{reviewCount}</span>
              </div>
            </div>
          </div>
        </div>

        {!isCompact && amenities && amenities.length > 0 && (
          <div className="flex items-center space-x-2 pt-2 border-t border-gray-100">
            {amenities.slice(0, 3).map((amenity, index) => (
              <AmenityIcon key={index} amenity={amenity} size="sm" />
            ))}
            {amenities.length > 3 && (
              <span className="text-xs text-text-secondary">+{amenities.length - 3} more</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RestroomCard;