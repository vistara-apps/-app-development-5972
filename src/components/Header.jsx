import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { MapPin, User, Trophy } from 'lucide-react';
import { useUserStore } from '../stores/userStore';

const Header = ({ onProfileClick }) => {
  const { user } = useUserStore();

  return (
    <header className="bg-surface shadow-card border-b border-gray-200 px-4 py-3">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <MapPin className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold text-text-primary">Louvre</h1>
          </div>
          <span className="text-sm text-text-secondary hidden sm:inline">
            Discover Clean Restrooms
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          {user && (
            <button
              onClick={onProfileClick}
              className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-gray-50 transition-colors duration-200"
            >
              <Trophy className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-text-primary hidden sm:inline">
                {user.contributionPoints} pts
              </span>
            </button>
          )}
          
          <ConnectButton />
          
          {user && (
            <button
              onClick={onProfileClick}
              className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-gray-50 transition-colors duration-200"
            >
              <User className="h-5 w-5 text-text-secondary" />
              <span className="text-sm font-medium text-text-primary hidden sm:inline">
                {user.username}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;