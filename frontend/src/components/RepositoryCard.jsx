import React from 'react';
import { Link } from 'react-router-dom';
import { Star, GitFork, Circle, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

const RepositoryCard = ({ repository, showOwner = false }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'yesterday';
    if (diffDays < 30) return `${diffDays} days ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  const getLanguageColor = (language) => {
    const colors = {
      JavaScript: '#f1e05a',
      Python: '#3572A5',
      TypeScript: '#2b7489',
      Java: '#b07219',
      'C++': '#f34b7d',
      Go: '#00ADD8',
      Rust: '#dea584',
      Vue: '#2c3e50',
      HTML: '#e34c26',
      CSS: '#1572B6',
      PHP: '#777bb4',
      Ruby: '#701516',
      'C#': '#239120',
      Swift: '#ffac45',
      Kotlin: '#7F52FF'
    };
    return colors[language] || '#8b949e';
  };

  return (
    <Card className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200 border-gray-200 dark:border-gray-700">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-1 mb-1">
              {showOwner && (
                <>
                  <Link 
                    to={`/${repository.full_name.split('/')[0]}`}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {repository.full_name.split('/')[0]}
                  </Link>
                  <span className="text-gray-500 dark:text-gray-400">/</span>
                </>
              )}
              <Link 
                to={`/${repository.full_name}`}
                className="text-lg font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                {repository.name}
              </Link>
              <Badge 
                variant={repository.visibility === 'private' ? 'destructive' : 'secondary'}
                className="ml-2 text-xs"
              >
                {repository.visibility}
              </Badge>
            </div>
            
            {repository.description && (
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                {repository.description}
              </p>
            )}

            {repository.topics && repository.topics.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {repository.topics.slice(0, 5).map((topic) => (
                  <Badge 
                    key={topic} 
                    variant="outline" 
                    className="text-xs px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/30 cursor-pointer"
                  >
                    {topic}
                  </Badge>
                ))}
                {repository.topics.length > 5 && (
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                    +{repository.topics.length - 5} more
                  </span>
                )}
              </div>
            )}
          </div>
          
          <Button
            variant="outline"
            size="sm"
            className="ml-4 flex items-center space-x-1 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <Star className="w-4 h-4" />
            <span>Star</span>
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-4">
            {repository.language && (
              <div className="flex items-center space-x-1">
                <Circle 
                  className="w-3 h-3" 
                  style={{ color: getLanguageColor(repository.language) }}
                  fill="currentColor"
                />
                <span>{repository.language}</span>
              </div>
            )}
            
            {repository.stargazers_count > 0 && (
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4" />
                <span>{repository.stargazers_count.toLocaleString()}</span>
              </div>
            )}
            
            {repository.forks_count > 0 && (
              <div className="flex items-center space-x-1">
                <GitFork className="w-4 h-4" />
                <span>{repository.forks_count.toLocaleString()}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-1 text-xs">
            <Calendar className="w-3 h-3" />
            <span>Updated {formatDate(repository.updated_at)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RepositoryCard;