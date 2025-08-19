import React from 'react';
import Stories from '../components/Stories';
import Feed from '../components/Feed';
import Suggestions from '../components/Suggestions';

const Home = () => {
  return (
    <div className="flex justify-center min-h-screen bg-gray-50">
      <div className="flex w-full max-w-5xl">
        {/* Main Feed */}
        <div className="flex-1 max-w-xl mx-auto">
          <Stories />
          <Feed />
        </div>
        
        {/* Right Sidebar - Suggestions */}
        <div className="hidden lg:block w-80 pl-8 pt-8">
          <Suggestions />
        </div>
      </div>
    </div>
  );
};

export default Home;