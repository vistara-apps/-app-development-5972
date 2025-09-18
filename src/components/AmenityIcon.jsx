import React from 'react';
import { Wheelchair, Baby, Wifi, Zap, Users, Heart, ShieldCheck } from 'lucide-react';

const amenityIcons = {
  wheelchair: Wheelchair,
  baby: Baby,
  wifi: Wifi,
  power: Zap,
  family: Users,
  clean: Heart,
  secure: ShieldCheck,
};

const AmenityIcon = ({ amenity, size = 'default' }) => {
  const Icon = amenityIcons[amenity.toLowerCase()] || Heart;
  const sizeClass = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  
  return (
    <div className="flex items-center space-x-1">
      <Icon className={`${sizeClass} text-accent`} />
      <span className="text-xs text-text-secondary capitalize">{amenity}</span>
    </div>
  );
};

export default AmenityIcon;