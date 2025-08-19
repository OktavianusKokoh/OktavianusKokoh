import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { getUserById, formatTimeAgo } from '../data/mock';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';

const Post = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  
  const user = getUserById(post.userId);
  
  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      // In a real app, this would add the comment to the backend
      console.log('Adding comment:', newComment);
      setNewComment('');
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src={user.profilePicture} alt={user.username} />
            <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">{user.username}</span>
            <span className="text-xs text-gray-500">{formatTimeAgo(post.timestamp)}</span>
          </div>
          {user.verified && (
            <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
          )}
        </div>
        <Button variant="ghost" size="sm">
          <MoreHorizontal size={16} />
        </Button>
      </div>

      {/* Post Image */}
      <div className="relative">
        <img 
          src={post.imageUrl} 
          alt="Post content" 
          className="w-full aspect-square object-cover"
        />
      </div>

      {/* Post Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLike}
              className="p-0 hover:bg-transparent"
            >
              <Heart 
                size={24} 
                className={`transition-colors ${isLiked ? 'text-red-500 fill-current' : 'text-gray-700'}`} 
              />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setShowComments(!showComments)}
              className="p-0 hover:bg-transparent"
            >
              <MessageCircle size={24} className="text-gray-700" />
            </Button>
            <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent">
              <Send size={24} className="text-gray-700" />
            </Button>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleSave}
            className="p-0 hover:bg-transparent"
          >
            <Bookmark 
              size={24} 
              className={`transition-colors ${isSaved ? 'text-black fill-current' : 'text-gray-700'}`} 
            />
          </Button>
        </div>

        {/* Likes Count */}
        <div className="font-semibold text-sm mb-2">
          {post.likes + (isLiked ? 1 : 0)} likes
        </div>

        {/* Caption */}
        <div className="text-sm mb-2">
          <span className="font-semibold mr-2">{user.username}</span>
          <span>{post.caption}</span>
        </div>

        {/* Comments */}
        {post.comments.length > 0 && (
          <div className="mb-2">
            <button 
              onClick={() => setShowComments(!showComments)}
              className="text-gray-500 text-sm hover:text-gray-700"
            >
              View all {post.comments.length} comments
            </button>
            
            {showComments && (
              <div className="mt-2 space-y-1">
                {post.comments.map((comment) => {
                  const commentUser = getUserById(comment.userId);
                  return (
                    <div key={comment.id} className="text-sm">
                      <span className="font-semibold mr-2">{commentUser.username}</span>
                      <span>{comment.text}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Add Comment */}
        <form onSubmit={handleCommentSubmit} className="flex items-center space-x-2 pt-2 border-t border-gray-100">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1 text-sm bg-transparent outline-none placeholder-gray-400"
          />
          {newComment.trim() && (
            <Button type="submit" variant="ghost" size="sm" className="text-blue-500 hover:text-blue-700 p-0">
              Post
            </Button>
          )}
        </form>
      </div>
    </div>
  );
};

export default Post;