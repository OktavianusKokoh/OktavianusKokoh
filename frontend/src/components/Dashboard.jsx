import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Book, 
  Star, 
  GitFork, 
  Clock, 
  TrendingUp,
  Users,
  Calendar
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import RepositoryCard from './RepositoryCard';
import { mockRepositories, mockUser, mockTrendingRepos } from '../data/mock';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredRepos = mockRepositories.filter(repo => {
    const matchesSearch = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         repo.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'public') return matchesSearch && !repo.private;
    if (selectedFilter === 'private') return matchesSearch && repo.private;
    if (selectedFilter === 'sources') return matchesSearch && !repo.fork;
    if (selectedFilter === 'forks') return matchesSearch && repo.fork;
    
    return matchesSearch;
  });

  const recentActivity = [
    {
      type: 'pushed',
      repo: 'awesome-react-hooks',
      time: '2 hours ago',
      description: 'Pushed 3 commits to main branch'
    },
    {
      type: 'starred',
      repo: 'shadcn/ui',
      time: '5 hours ago',
      description: 'Starred shadcn/ui'
    },
    {
      type: 'created',
      repo: 'python-data-analysis',
      time: '1 day ago',
      description: 'Created a new issue'
    },
    {
      type: 'merged',
      repo: 'docker-microservices',
      time: '2 days ago',
      description: 'Merged pull request #42'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* User Profile Card */}
            <Card className="mb-6">
              <CardHeader className="text-center pb-4">
                <Avatar className="w-20 h-20 mx-auto mb-4">
                  <AvatarImage src={mockUser.avatar_url} alt={mockUser.name} />
                  <AvatarFallback>{mockUser.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-xl">{mockUser.name}</CardTitle>
                <CardDescription>{mockUser.login}</CardDescription>
                {mockUser.bio && (
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{mockUser.bio}</p>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex justify-center space-x-4 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-lg">{mockUser.followers}</div>
                    <div className="text-gray-500 dark:text-gray-400">followers</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-lg">{mockUser.following}</div>
                    <div className="text-gray-500 dark:text-gray-400">following</div>
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  Edit profile
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" variant="ghost">
                  <Plus className="w-4 h-4 mr-2" />
                  New repository
                </Button>
                <Button className="w-full justify-start" variant="ghost">
                  <Book className="w-4 h-4 mr-2" />
                  Import repository
                </Button>
                <Button className="w-full justify-start" variant="ghost">
                  <Users className="w-4 h-4 mr-2" />
                  Create organization
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 dark:text-gray-100">
                          {activity.description}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="repositories" className="w-full">
              <div className="flex items-center justify-between mb-6">
                <TabsList className="grid w-full max-w-md grid-cols-3">
                  <TabsTrigger value="repositories">Repositories</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                  <TabsTrigger value="trending">Trending</TabsTrigger>
                </TabsList>
                
                <Button className="ml-4">
                  <Plus className="w-4 h-4 mr-2" />
                  New
                </Button>
              </div>

              <TabsContent value="repositories">
                <div className="space-y-6">
                  {/* Search and Filters */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <Input
                            type="text"
                            placeholder="Find a repository..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                        <div className="flex items-center space-x-2">
                          <Filter className="w-4 h-4 text-gray-400" />
                          <select 
                            value={selectedFilter}
                            onChange={(e) => setSelectedFilter(e.target.value)}
                            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-sm"
                          >
                            <option value="all">All</option>
                            <option value="public">Public</option>
                            <option value="private">Private</option>
                            <option value="sources">Sources</option>
                            <option value="forks">Forks</option>
                          </select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Repository Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {mockRepositories.length}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">Total Repos</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                          {mockRepositories.filter(r => !r.private).length}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">Public</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                          {mockRepositories.filter(r => r.private).length}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">Private</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                          {mockRepositories.reduce((acc, repo) => acc + repo.stargazers_count, 0)}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">Total Stars</div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Repository List */}
                  <div className="space-y-4">
                    {filteredRepos.map((repo) => (
                      <RepositoryCard key={repo.id} repository={repo} />
                    ))}
                    
                    {filteredRepos.length === 0 && (
                      <Card>
                        <CardContent className="p-8 text-center">
                          <Book className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                            No repositories found
                          </h3>
                          <p className="text-gray-500 dark:text-gray-400 mb-4">
                            Try adjusting your search or filter criteria
                          </p>
                          <Button>
                            <Plus className="w-4 h-4 mr-2" />
                            Create your first repository
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="activity">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Activity</CardTitle>
                    <CardDescription>
                      Here's what you've been up to recently
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              {activity.description}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {activity.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="trending">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      Trending Repositories
                    </CardTitle>
                    <CardDescription>
                      Popular repositories trending today
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockTrendingRepos.map((repo) => (
                        <RepositoryCard key={repo.id} repository={repo} showOwner={true} />
                      ))}
                    </div>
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

export default Dashboard;