import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  Star, 
  GitFork, 
  Eye, 
  Book, 
  Play, 
  Download, 
  FileText, 
  GitBranch, 
  Clock, 
  Dot,
  Copy,
  ChevronRight,
  Folder,
  File
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { mockRepositories, mockCommits, mockUser } from '../data/mock';

const RepositoryPage = () => {
  const { owner, repoName } = useParams();
  const [currentBranch, setCurrentBranch] = useState('main');
  
  // Find repository from mock data
  const repository = mockRepositories.find(r => r.name === repoName) || mockRepositories[0];
  
  const fileStructure = [
    { name: '.github', type: 'folder', size: null, lastCommit: 'Initial commit', timeAgo: '2 months ago' },
    { name: 'src', type: 'folder', size: null, lastCommit: 'Add core components', timeAgo: '1 week ago' },
    { name: 'public', type: 'folder', size: null, lastCommit: 'Update assets', timeAgo: '2 weeks ago' },
    { name: 'package.json', type: 'file', size: '2.1 KB', lastCommit: 'Update dependencies', timeAgo: '3 days ago' },
    { name: 'README.md', type: 'file', size: '4.8 KB', lastCommit: 'Update documentation', timeAgo: '5 days ago' },
    { name: 'yarn.lock', type: 'file', size: '856 KB', lastCommit: 'Add lockfile', timeAgo: '1 month ago' },
    { name: '.gitignore', type: 'file', size: '364 B', lastCommit: 'Initial commit', timeAgo: '2 months ago' },
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getLanguageColor = (language) => {
    const colors = {
      JavaScript: '#f1e05a',
      Python: '#3572A5',
      TypeScript: '#2b7489',
      Go: '#00ADD8',
      Rust: '#dea584',
      Vue: '#2c3e50'
    };
    return colors[language] || '#8b949e';
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Repository Header */}
        <div className="mb-6">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
            <Link to={`/${owner}`} className="hover:text-blue-600 dark:hover:text-blue-400">
              {owner}
            </Link>
            <span>/</span>
            <span className="font-semibold text-gray-900 dark:text-white">{repoName}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Book className="w-6 h-6 text-gray-400" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                  <Link to={`/${owner}`} className="hover:underline text-blue-600 dark:text-blue-400">
                    {owner}
                  </Link>
                  <span className="mx-1 text-gray-500">/</span>
                  {repoName}
                  <Badge variant={repository.visibility === 'private' ? 'destructive' : 'secondary'} className="ml-2">
                    {repository.visibility}
                  </Badge>
                </h1>
                {repository.description && (
                  <p className="text-gray-600 dark:text-gray-400 mt-1">{repository.description}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>Watch</span>
                <Badge variant="secondary" className="ml-1">1</Badge>
              </Button>
              
              <Button variant="outline" size="sm" className="flex items-center space-x-1">
                <Star className="w-4 h-4" />
                <span>Star</span>
                <Badge variant="secondary" className="ml-1">{repository.stargazers_count}</Badge>
              </Button>
              
              <Button variant="outline" size="sm" className="flex items-center space-x-1">
                <GitFork className="w-4 h-4" />
                <span>Fork</span>
                <Badge variant="secondary" className="ml-1">{repository.forks_count}</Badge>
              </Button>
            </div>
          </div>
        </div>

        {/* Repository Navigation */}
        <Tabs defaultValue="code" className="w-full">
          <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
            <TabsList className="h-auto p-0 bg-transparent">
              <TabsTrigger 
                value="code" 
                className="px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
              >
                <FileText className="w-4 h-4 mr-2" />
                Code
              </TabsTrigger>
              <TabsTrigger 
                value="issues"
                className="px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
              >
                <Dot className="w-4 h-4 mr-2" />
                Issues
                <Badge variant="secondary" className="ml-2">5</Badge>
              </TabsTrigger>
              <TabsTrigger 
                value="pulls"
                className="px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
              >
                <GitBranch className="w-4 h-4 mr-2" />
                Pull requests
                <Badge variant="secondary" className="ml-2">2</Badge>
              </TabsTrigger>
              <TabsTrigger 
                value="security"
                className="px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
              >
                Security
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="code" className="space-y-6">
            {/* About and Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3">
                {/* Branch selector and actions */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Button variant="outline" size="sm" className="flex items-center space-x-1">
                      <GitBranch className="w-4 h-4" />
                      <span>{currentBranch}</span>
                      <Badge variant="secondary" className="ml-1">1771 branches</Badge>
                    </Button>
                    <Button variant="outline" size="sm">
                      331 tags
                    </Button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Play className="w-4 h-4 mr-1" />
                      Code
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                      <Download className="w-4 h-4 mr-1" />
                      Download ZIP
                    </Button>
                  </div>
                </div>

                {/* Latest commit */}
                <Card className="mb-4">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-6 h-6">
                          <AvatarImage src={mockUser.avatar_url} alt={mockUser.name} />
                          <AvatarFallback>{mockUser.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <span className="text-sm font-medium">{mockCommits[0].message}</span>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {mockUser.login} committed {formatDate(mockCommits[0].date)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className="font-mono text-xs">
                          {mockCommits[0].sha.substring(0, 7)}
                          <Copy className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* File explorer */}
                <Card>
                  <CardContent className="p-0">
                    <div className="divide-y divide-gray-200 dark:divide-gray-700">
                      {fileStructure.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                          <div className="flex items-center space-x-3 flex-1">
                            {item.type === 'folder' ? (
                              <Folder className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            ) : (
                              <File className="w-4 h-4 text-gray-400" />
                            )}
                            <span className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">
                              {item.name}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                            <span className="hidden md:block max-w-xs truncate">{item.lastCommit}</span>
                            <span className="whitespace-nowrap">{item.timeAgo}</span>
                            {item.size && <span className="whitespace-nowrap">{item.size}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* README */}
                <Card className="mt-6">
                  <CardHeader className="flex flex-row items-center space-y-0 space-x-2">
                    <Book className="w-4 h-4" />
                    <CardTitle className="text-lg">README.md</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose dark:prose-invert max-w-none">
                      <h1>{repository.name}</h1>
                      <p>{repository.description}</p>
                      
                      <h2>Installation</h2>
                      <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded">
                        <code>npm install {repository.name}</code>
                      </pre>
                      
                      <h2>Usage</h2>
                      <p>Here's how to get started with {repository.name}:</p>
                      
                      <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded">
                        <code>{`import { ${repository.name} } from '${repository.name}';

// Example usage
const example = new ${repository.name}();
example.init();`}</code>
                      </pre>
                      
                      <h2>Contributing</h2>
                      <p>We welcome contributions! Please see our contributing guidelines for more information.</p>
                      
                      <h2>License</h2>
                      <p>This project is licensed under the MIT License.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* About */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">About</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {repository.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1">
                      {repository.topics?.map((topic) => (
                        <Badge key={topic} variant="outline" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4" />
                        <span>{repository.stargazers_count} stars</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Eye className="w-4 h-4" />
                        <span>{repository.watchers_count} watching</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <GitFork className="w-4 h-4" />
                        <span>{repository.forks_count} forks</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Languages */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Languages</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: getLanguageColor(repository.language) }}
                          ></div>
                          <span>{repository.language}</span>
                        </div>
                        <span className="text-gray-500">100%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full" 
                          style={{ 
                            backgroundColor: getLanguageColor(repository.language),
                            width: '100%' 
                          }}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Releases */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between">
                      Releases
                      <Badge variant="secondary">12</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">v2.1.0</span>
                        <Badge variant="secondary" className="text-xs">Latest</Badge>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs mb-2">
                        Released 2 weeks ago
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        View all releases
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="issues">
            <Card>
              <CardHeader>
                <CardTitle>Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500">Issues functionality will be implemented here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pulls">
            <Card>
              <CardHeader>
                <CardTitle>Pull Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500">Pull requests functionality will be implemented here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>Security</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500">Security tab functionality will be implemented here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default RepositoryPage;