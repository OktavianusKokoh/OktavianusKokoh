import React from 'react';
import Post from './Post';
import { mockPosts } from '../data/mock';

const Feed = () => {
  return (
    <div className="space-y-6">
      {mockPosts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
};

export default Feed;