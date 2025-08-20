import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Bell, 
  Plus, 
  ChevronDown, 
  Menu, 
  X,
  GitBranch,
  Book,
  Star,
  Users,
  Settings,
  LogOut
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { mockUser } from '../data/mock';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-gray-900 border-b border-gray-700 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          {/* Mobile menu button */}
          <button
            className="md:hidden text-white hover:text-gray-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* GitHub logo */}
          <Link to="/" className="flex items-center">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <GitBranch className="w-5 h-5 text-gray-900" />
            </div>
          </Link>

          {/* Navigation links - Desktop */}
          <nav className="hidden md:flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white hover:text-gray-300 hover:bg-gray-800">
                  Product <ChevronDown size={16} className="ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 bg-gray-800 border-gray-700">
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  <Book className="w-4 h-4 mr-2" />
                  Actions
                </DropdownMenuItem>
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  <Star className="w-4 h-4 mr-2" />
                  Packages
                </DropdownMenuItem>
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  <Users className="w-4 h-4 mr-2" />
                  Security
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white hover:text-gray-300 hover:bg-gray-800">
                  Solutions <ChevronDown size={16} className="ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 bg-gray-800 border-gray-700">
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  For Enterprise
                </DropdownMenuItem>
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  For Teams
                </DropdownMenuItem>
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  For Startups
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" className="text-white hover:text-gray-300 hover:bg-gray-800">
              Resources
            </Button>

            <Button variant="ghost" className="text-white hover:text-gray-300 hover:bg-gray-800">
              Open Source
            </Button>

            <Button variant="ghost" className="text-white hover:text-gray-300 hover:bg-gray-800">
              Enterprise
            </Button>

            <Button variant="ghost" className="text-white hover:text-gray-300 hover:bg-gray-800">
              Pricing
            </Button>
          </nav>
        </div>

        {/* Center - Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <form onSubmit={handleSearch} className="relative w-full">
            <Input
              type="text"
              placeholder="Search or jump to..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 pl-10"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <kbd className="absolute right-3 top-1/2 transform -translate-y-1/2 px-2 py-0.5 text-xs bg-gray-700 text-gray-300 rounded border border-gray-600">
              /
            </kbd>
          </form>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-3">
          {/* Create dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-white hover:text-gray-300 hover:bg-gray-800">
                <Plus size={16} className="mr-1" />
                <ChevronDown size={14} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48 bg-gray-800 border-gray-700">
              <DropdownMenuItem className="text-white hover:bg-gray-700">
                New repository
              </DropdownMenuItem>
              <DropdownMenuItem className="text-white hover:bg-gray-700">
                Import repository
              </DropdownMenuItem>
              <DropdownMenuItem className="text-white hover:bg-gray-700">
                New codespace
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-700" />
              <DropdownMenuItem className="text-white hover:bg-gray-700">
                New organization
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Issues */}
          <Link to="/issues">
            <Button variant="ghost" size="sm" className="text-white hover:text-gray-300 hover:bg-gray-800">
              Issues
            </Button>
          </Link>

          {/* Pull requests */}
          <Link to="/pulls">
            <Button variant="ghost" size="sm" className="text-white hover:text-gray-300 hover:bg-gray-800">
              Pull requests
            </Button>
          </Link>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative text-white hover:text-gray-300 hover:bg-gray-800">
            <Bell size={16} />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 bg-blue-600 text-xs flex items-center justify-center">
              2
            </Badge>
          </Button>

          {/* Profile dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-white hover:text-gray-300 hover:bg-gray-800 p-1">
                <Avatar className="w-6 h-6">
                  <AvatarImage src={mockUser.avatar_url} alt={mockUser.name} />
                  <AvatarFallback>{mockUser.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <ChevronDown size={14} className="ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48 bg-gray-800 border-gray-700" align="end">
              <div className="px-3 py-2 border-b border-gray-700">
                <p className="text-sm font-medium text-white">{mockUser.name}</p>
                <p className="text-xs text-gray-400">{mockUser.login}</p>
              </div>
              <Link to={`/${mockUser.login}`}>
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  <Users className="w-4 h-4 mr-2" />
                  Your profile
                </DropdownMenuItem>
              </Link>
              <Link to="/dashboard">
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  <Book className="w-4 h-4 mr-2" />
                  Your repositories
                </DropdownMenuItem>
              </Link>
              <DropdownMenuItem className="text-white hover:bg-gray-700">
                <Star className="w-4 h-4 mr-2" />
                Your stars
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-700" />
              <DropdownMenuItem className="text-white hover:bg-gray-700">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-700" />
              <DropdownMenuItem className="text-white hover:bg-gray-700">
                <LogOut className="w-4 h-4 mr-2" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-3 pb-3 border-t border-gray-700">
          <div className="px-2 py-3 space-y-1">
            <form onSubmit={handleSearch} className="mb-3">
              <Input
                type="text"
                placeholder="Search GitHub"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-800 border-gray-600 text-white placeholder-gray-400"
              />
            </form>
            <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
              Dashboard
            </Button>
            <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
              Issues
            </Button>
            <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
              Pull requests
            </Button>
            <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
              Notifications
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;