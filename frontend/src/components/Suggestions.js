import React from 'react';
import { suggestedUsers, mockUsers } from '../data/mock';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';

const Suggestions = () => {
  const { user } = useAuth();

  return (
    <div className="sticky top-8">
      {/* Current User Profile */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Avatar className="w-14 h-14">
            <AvatarImage src={user.profilePicture} alt={user.username} />
            <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold text-sm">{user.username}</div>
            <div className="text-gray-500 text-sm">{user.displayName}</div>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-blue-500 hover:text-blue-700 p-0">
          Switch
        </Button>
      </div>

      {/* Suggestions Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-500 font-semibold text-sm">Suggested for you</h3>
          <Button variant="ghost" size="sm" className="text-gray-900 hover:text-gray-700 p-0 text-xs">
            See All
          </Button>
        </div>

        <div className="space-y-3">
          {suggestedUsers.map((suggestedUser) => (
            <div key={suggestedUser.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={suggestedUser.profilePicture} alt={suggestedUser.username} />
                  <AvatarFallback>{suggestedUser.username[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-sm">{suggestedUser.username}</div>
                  <div className="text-gray-500 text-xs">
                    {suggestedUser.mutualConnections} mutual connections
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-blue-500 hover:text-blue-700 p-0 text-xs">
                Follow
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Links */}
      <div className="mt-8 text-xs text-gray-400 space-y-1">
        <div className="flex flex-wrap gap-x-2">
          <span>About</span> • <span>Help</span> • <span>Press</span> • <span>API</span> • 
          <span>Jobs</span> • <span>Privacy</span> • <span>Terms</span>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <span>Locations</span> • <span>Language</span> • <span>Meta Verified</span>
        </div>
        <div className="mt-4">
          © 2024 Instagram Clone
        </div>
      </div>
    </div>
  );
};

export default Suggestions;