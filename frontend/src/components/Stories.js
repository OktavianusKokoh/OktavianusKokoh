import React from 'react';
import { mockStories, getUserById } from '../data/mock';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

const Stories = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 mt-8">
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
        {mockStories.map((story) => {
          const user = getUserById(story.userId);
          return (
            <div key={story.id} className="flex flex-col items-center space-y-1 min-w-0 flex-shrink-0">
              <div className={`p-0.5 rounded-full ${
                story.viewed ? 'bg-gray-300' : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500'
              }`}>
                <div className="bg-white p-0.5 rounded-full">
                  <Avatar className="w-14 h-14">
                    <AvatarImage src={user.profilePicture} alt={user.username} />
                    <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <span className="text-xs text-gray-700 text-center max-w-16 truncate">
                {user.username}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Stories;