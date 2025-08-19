import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Compass, 
  Film, 
  MessageCircle, 
  Heart, 
  PlusSquare, 
  User,
  Menu,
  LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Compass, label: 'Explore', path: '/explore' },
    { icon: Film, label: 'Reels', path: '/reels' },
    { icon: MessageCircle, label: 'Messages', path: '/messages' },
    { icon: Heart, label: 'Notifications', path: '/notifications' },
    { icon: PlusSquare, label: 'Create', path: '/create' },
  ];

  return (
    <div className="fixed left-0 top-0 w-64 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
          Instagram
        </h1>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors duration-200 ${
                    isActive 
                      ? 'bg-gray-100 font-semibold' 
                      : 'hover:bg-gray-50 font-normal'
                  }`}
                >
                  <item.icon 
                    size={24} 
                    className={isActive ? 'text-black' : 'text-gray-700'}
                    fill={isActive ? 'currentColor' : 'none'}
                  />
                  <span className={`text-base ${isActive ? 'text-black' : 'text-gray-700'}`}>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}

          {/* Profile Link */}
          <li>
            <Link
              to={`/profile/${user.username}`}
              className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors duration-200 ${
                location.pathname.includes('/profile') 
                  ? 'bg-gray-100 font-semibold' 
                  : 'hover:bg-gray-50 font-normal'
              }`}
            >
              <Avatar className="w-6 h-6">
                <AvatarImage src={user.profilePicture} alt={user.username} />
                <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className={`text-base ${
                location.pathname.includes('/profile') ? 'text-black' : 'text-gray-700'
              }`}>
                Profile
              </span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* More Menu & Logout */}
      <div className="px-3 py-4 border-t border-gray-200">
        <button className="flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 w-full text-left">
          <Menu size={24} className="text-gray-700" />
          <span className="text-base text-gray-700">More</span>
        </button>
        
        <button 
          onClick={handleLogout}
          className="flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 w-full text-left"
        >
          <LogOut size={24} className="text-gray-700" />
          <span className="text-base text-gray-700">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;