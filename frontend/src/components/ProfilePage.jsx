import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  MapPin, 
  Link as LinkIcon, 
  Twitter, 
  Building, 
  Calendar, 
  Users, 
  Star,
  Book,
  GitFork,
  Package
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import RepositoryCard from './RepositoryCard';
import { mockUser, mockRepositories, mockLanguages } from '../data/mock';

const ProfilePage = () => {
  const { username } = useParams();
  const [selectedTab, setSelectedTab] = useState('repositories');
  
  // In a real app, this would fetch user data based on username
  const user = mockUser;
  const repositories = mockRepositories;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long'
    });
  };

  const contributionData = Array.from({ length: 365 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return {
      date,
      count: Math.floor(Math.random() * 5)
    };
  }).reverse();

  const getContributionColor = (count) => {
    if (count === 0) return 'bg-gray-100 dark:bg-gray-800';
    if (count === 1) return 'bg-green-200 dark:bg-green-900';
    if (count === 2) return 'bg-green-300 dark:bg-green-700';
    if (count === 3) return 'bg-green-400 dark:bg-green-600';
    return 'bg-green-500 dark:bg-green-500';
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Profile Card */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <div className="text-center">
                    <Avatar className="w-24 h-24 mx-auto mb-4">
                      <AvatarImage src={user.avatar_url} alt={user.name} />
                      <AvatarFallback className="text-2xl">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {user.name}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {user.login}
                    </p>
                    
                    {user.bio && (
                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                        {user.bio}
                      </p>
                    )}
                    
                    <Button className="w-full mb-4">
                      Follow
                    </Button>
                    
                    <div className="flex justify-center space-x-4 text-sm mb-4">
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span className="font-semibold">{user.followers}</span>
                        <span className="text-gray-600 dark:text-gray-400">followers</span>
                      </div>
                      <span className="text-gray-300">·</span>
                      <div className="flex items-center space-x-1">
                        <span className="font-semibold">{user.following}</span>
                        <span className="text-gray-600 dark:text-gray-400">following</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    {user.company && (
                      <div className="flex items-center space-x-2">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span>{user.company}</span>
                      </div>
                    )}
                    
                    {user.location && (
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{user.location}</span>
                      </div>
                    )}
                    
                    {user.blog && (
                      <div className="flex items-center space-x-2">
                        <LinkIcon className="w-4 h-4 text-gray-400" />
                        <a 
                          href={user.blog}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          {user.blog}
                        </a>
                      </div>
                    )}
                    
                    {user.twitter_username && (
                      <div className="flex items-center space-x-2">
                        <Twitter className="w-4 h-4 text-gray-400" />
                        <a 
                          href={`https://twitter.com/${user.twitter_username}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          @{user.twitter_username}
                        </a>
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>Joined {formatDate(user.created_at)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organizations */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Organizations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="https://avatars.githubusercontent.com/u/9919?s=200&v=4" alt="GitHub" />
                      <AvatarFallback>GH</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="https://avatars.githubusercontent.com/u/14985020?s=200&v=4" alt="Vercel" />
                      <AvatarFallback>V</AvatarFallback>
                    </Avatar>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Contribution Graph */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-lg">
                  {contributionData.filter(d => d.count > 0).length} contributions in the last year
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <div className="inline-block min-w-full">
                    <div className="grid grid-cols-53 gap-1 mb-4">
                      {contributionData.map((day, index) => (
                        <div
                          key={index}
                          className={`w-3 h-3 rounded-sm ${getContributionColor(day.count)}`}
                          title={`${day.count} contributions on ${day.date.toDateString()}`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>Learn how we count contributions</span>
                      <div className="flex items-center space-x-2">
                        <span>Less</span>
                        <div className="flex space-x-1">
                          <div className="w-3 h-3 bg-gray-100 dark:bg-gray-800 rounded-sm" />
                          <div className="w-3 h-3 bg-green-200 dark:bg-green-900 rounded-sm" />
                          <div className="w-3 h-3 bg-green-300 dark:bg-green-700 rounded-sm" />
                          <div className="w-3 h-3 bg-green-400 dark:bg-green-600 rounded-sm" />
                          <div className="w-3 h-3 bg-green-500 dark:bg-green-500 rounded-sm" />
                        </div>
                        <span>More</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Tabs */}
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="repositories" className="flex items-center space-x-2">
                  <Book className="w-4 h-4" />
                  <span>Repositories</span>
                  <Badge variant="secondary">{repositories.length}</Badge>
                </TabsTrigger>
                <TabsTrigger value="projects" className="flex items-center space-x-2">
                  <Package className="w-4 h-4" />
                  <span>Projects</span>
                  <Badge variant="secondary">0</Badge>
                </TabsTrigger>
                <TabsTrigger value="packages" className="flex items-center space-x-2">
                  <Package className="w-4 h-4" />
                  <span>Packages</span>
                  <Badge variant="secondary">2</Badge>
                </TabsTrigger>
                <TabsTrigger value="stars" className="flex items-center space-x-2">
                  <Star className="w-4 h-4" />
                  <span>Stars</span>
                  <Badge variant="secondary">156</Badge>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="repositories" className="space-y-6">
                {/* Repository Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {repositories.filter(r => !r.private).length}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Public repos</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                        {repositories.filter(r => r.private).length}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Private repos</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                        {repositories.reduce((acc, repo) => acc + repo.stargazers_count, 0)}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Total stars</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Language Stats */}
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="text-lg">Most used languages</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockLanguages.slice(0, 5).map((lang) => (
                        <div key={lang.name} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div 
                              className="w-3 h-3 rounded-full" 
                              style={{ backgroundColor: lang.color }}
                            />
                            <span className="text-sm font-medium">{lang.name}</span>
                          </div>
                          <span className="text-sm text-gray-500">{lang.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Repository List */}
                <div className="space-y-4">
                  {repositories.filter(repo => !repo.private).map((repo) => (
                    <RepositoryCard key={repo.id} repository={repo} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="projects">
                <Card>
                  <CardContent className="p-8 text-center">
                    <Package className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                      No projects yet
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Projects help you organize your work and track progress
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="packages">
                <Card>
                  <CardContent className="p-8 text-center">
                    <Package className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                      Packages
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Share and use packages with the world
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="stars">
                <Card>
                  <CardContent className="p-8 text-center">
                    <Star className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                      Starred repositories
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Repositories you've starred will appear here
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;