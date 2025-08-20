import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Star, 
  GitFork, 
  Calendar, 
  Circle,
  Users,
  Package,
  Code
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import RepositoryCard from './RepositoryCard';
import { mockRepositories, mockTrendingRepos, mockUser } from '../data/mock';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState('best-match');
  const [language, setLanguage] = useState('');
  
  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const allRepos = [...mockRepositories, ...mockTrendingRepos];
  
  const filteredRepos = allRepos.filter(repo => {
    const matchesQuery = query ? (
      repo.name.toLowerCase().includes(query.toLowerCase()) ||
      repo.description?.toLowerCase().includes(query.toLowerCase()) ||
      repo.topics?.some(topic => topic.toLowerCase().includes(query.toLowerCase()))
    ) : true;
    
    const matchesLanguage = language ? repo.language === language : true;
    
    return matchesQuery && matchesLanguage;
  });

  const sortedRepos = [...filteredRepos].sort((a, b) => {
    switch (sortBy) {
      case 'stars':
        return b.stargazers_count - a.stargazers_count;
      case 'forks':
        return b.forks_count - a.forks_count;
      case 'updated':
        return new Date(b.updated_at) - new Date(a.updated_at);
      default:
        return 0;
    }
  });

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ q: query });
  };

  const languages = [...new Set(allRepos.map(repo => repo.language).filter(Boolean))];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Header */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search GitHub"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10 text-lg py-3"
              />
            </div>
            <Button type="submit" size="lg">
              Search
            </Button>
          </form>
          
          {query && (
            <p className="text-gray-600 dark:text-gray-400">
              {filteredRepos.length} repository results for "<strong>{query}</strong>"
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Filter className="w-5 h-5 mr-2" />
                  Filter
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Sort */}
                <div>
                  <label className="block text-sm font-medium mb-2">Sort by</label>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-sm"
                  >
                    <option value="best-match">Best match</option>
                    <option value="stars">Most stars</option>
                    <option value="forks">Most forks</option>
                    <option value="updated">Recently updated</option>
                  </select>
                </div>

                {/* Languages */}
                <div>
                  <label className="block text-sm font-medium mb-2">Language</label>
                  <select 
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-sm"
                  >
                    <option value="">Any language</option>
                    {languages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>

                {/* Quick Filters */}
                <div>
                  <label className="block text-sm font-medium mb-3">Quick filters</label>
                  <div className="space-y-2">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-sm h-8"
                      onClick={() => setQuery('react')}
                    >
                      React repositories
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-sm h-8"
                      onClick={() => setQuery('python')}
                    >
                      Python projects
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-sm h-8"
                      onClick={() => setQuery('machine learning')}
                    >
                      Machine Learning
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-sm h-8"
                      onClick={() => setQuery('web development')}
                    >
                      Web Development
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Language Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {languages.slice(0, 5).map(lang => {
                    const count = allRepos.filter(repo => repo.language === lang).length;
                    return (
                      <div key={lang} className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                          <Circle className="w-3 h-3 text-blue-500 fill-current" />
                          <span>{lang}</span>
                        </div>
                        <span className="text-gray-500">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="repositories" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="repositories" className="flex items-center space-x-2">
                  <Code className="w-4 h-4" />
                  <span>Repositories</span>
                  <Badge variant="secondary">{sortedRepos.length}</Badge>
                </TabsTrigger>
                <TabsTrigger value="code" className="flex items-center space-x-2">
                  <Search className="w-4 h-4" />
                  <span>Code</span>
                  <Badge variant="secondary">0</Badge>
                </TabsTrigger>
                <TabsTrigger value="issues" className="flex items-center space-x-2">
                  <Circle className="w-4 h-4" />
                  <span>Issues</span>
                  <Badge variant="secondary">0</Badge>
                </TabsTrigger>
                <TabsTrigger value="users" className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>Users</span>
                  <Badge variant="secondary">0</Badge>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="repositories" className="space-y-4">
                {sortedRepos.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Showing {sortedRepos.length} available repository results
                      </p>
                    </div>
                    
                    {sortedRepos.map((repo) => (
                      <RepositoryCard key={repo.id} repository={repo} showOwner={true} />
                    ))}
                  </>
                ) : (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <Search className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                        No repositories found
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 mb-4">
                        Try adjusting your search terms or filters
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setQuery('react')}
                        >
                          Search for React
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setQuery('python')}
                        >
                          Search for Python
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setQuery('')}
                        >
                          Clear search
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="code">
                <Card>
                  <CardContent className="p-8 text-center">
                    <Search className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                      Code search
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Search for code snippets across repositories
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="issues">
                <Card>
                  <CardContent className="p-8 text-center">
                    <Circle className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                      Issues search
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Find issues and pull requests across repositories
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="users">
                <Card>
                  <CardContent className="p-8 text-center">
                    <Users className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                      User search
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Find GitHub users and organizations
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

export default SearchPage;