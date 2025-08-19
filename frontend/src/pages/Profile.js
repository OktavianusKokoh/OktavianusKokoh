import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Grid, Bookmark, Tag, Settings, MoreHorizontal } from 'lucide-react';
import { mockUsers, mockPosts } from '../data/mock';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('posts');
  
  // Find the user profile
  const profileUser = mockUsers.find(u => u.username === username);
  
  // Get posts by this user
  const userPosts = mockPosts.filter(post => post.userId === profileUser?.id);
  
  const isOwnProfile = currentUser?.username === username;

  if (!profileUser) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">User not found</h2>
          <p className="text-gray-600">The user you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center space-y-8 md:space-y-0 md:space-x-12 mb-12">
        {/* Profile Picture */}
        <div className="flex-shrink-0">
          <Avatar className="w-32 h-32 md:w-40 md:h-40">
            <AvatarImage src={profileUser.profilePicture} alt={profileUser.username} />
            <AvatarFallback className="text-4xl">
              {profileUser.username[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Profile Info */}
        <div className="flex-1 w-full">
          <div className="flex items-center space-x-4 mb-6">
            <h1 className="text-2xl font-light">{profileUser.username}</h1>
            {profileUser.verified && (
              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
            
            {isOwnProfile ? (
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  Edit profile
                </Button>
                <Button variant="outline" size="sm">
                  <Settings size={16} />
                </Button>
              </div>
            ) : (
              <div className="flex space-x-2">
                <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
                  Follow
                </Button>
                <Button variant="outline" size="sm">
                  Message
                </Button>
                <Button variant="outline" size="sm">
                  <MoreHorizontal size={16} />
                </Button>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="flex space-x-8 mb-6">
            <div className="text-center">
              <div className="font-semibold">{formatNumber(profileUser.posts)}</div>
              <div className="text-gray-600 text-sm">posts</div>
            </div>
            <div className="text-center">
              <div className="font-semibold">{formatNumber(profileUser.followers)}</div>
              <div className="text-gray-600 text-sm">followers</div>
            </div>
            <div className="text-center">
              <div className="font-semibold">{formatNumber(profileUser.following)}</div>
              <div className="text-gray-600 text-sm">following</div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <h2 className="font-semibold mb-1">{profileUser.displayName}</h2>
            <p className="text-gray-800 whitespace-pre-line">{profileUser.bio}</p>
          </div>
        </div>
      </div>

      {/* Stories Highlights */}
      <div className="flex space-x-6 mb-12 overflow-x-auto">
        {[1, 2, 3].map((highlight) => (
          <div key={highlight} className="flex flex-col items-center space-y-2 flex-shrink-0">
            <div className="w-16 h-16 rounded-full bg-gray-200 border-2 border-gray-300"></div>
            <span className="text-xs text-gray-600">Highlight {highlight}</span>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="border-t border-gray-200">
        <div className="flex justify-center space-x-16">
          {[
            { id: 'posts', label: 'POSTS', icon: Grid },
            { id: 'saved', label: 'SAVED', icon: Bookmark },
            { id: 'tagged', label: 'TAGGED', icon: Tag }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-4 text-xs font-semibold tracking-wider border-t-2 transition-colors ${
                activeTab === tab.id
                  ? 'text-gray-900 border-gray-900'
                  : 'text-gray-400 border-transparent hover:text-gray-600'
              }`}
            >
              <tab.icon size={12} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      <div className="mt-8">
        {activeTab === 'posts' && (
          <div className="grid grid-cols-3 gap-1 md:gap-4">
            {userPosts.length > 0 ? (
              userPosts.map((post) => (
                <div key={post.id} className="aspect-square bg-gray-100 overflow-hidden rounded-sm">
                  <img
                    src={post.imageUrl}
                    alt="Post"
                    className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📷</div>
                <h3 className="text-2xl font-light text-gray-900 mb-2">No Posts Yet</h3>
                <p className="text-gray-600">When {isOwnProfile ? 'you' : profileUser.username} share photos, they'll appear on your profile.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔖</div>
            <h3 className="text-2xl font-light text-gray-900 mb-2">No Saved Posts</h3>
            <p className="text-gray-600">Save posts you want to see again.</p>
          </div>
        )}

        {activeTab === 'tagged' && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🏷️</div>
            <h3 className="text-2xl font-light text-gray-900 mb-2">No Tagged Posts</h3>
            <p className="text-gray-600">When people tag {isOwnProfile ? 'you' : profileUser.username} in photos, they'll appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;