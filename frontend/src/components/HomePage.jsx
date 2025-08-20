import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Github, 
  Star, 
  GitFork, 
  Eye, 
  Calendar,
  ArrowRight,
  Zap,
  Shield,
  Users,
  Globe,
  TrendingUp
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { mockTrendingRepos, mockUser } from '../data/mock';

const HomePage = () => {
  const [email, setEmail] = useState('');

  const handleSignUp = (e) => {
    e.preventDefault();
    console.log('Sign up with email:', email);
    // In a real app, this would handle the signup process
  };

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "CI/CD & Automation",
      description: "Automate workflows from idea to production"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Security & Compliance",
      description: "Keep your code secure with advanced security features"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaboration",
      description: "Work together seamlessly with your team"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Open Source",
      description: "Join the world's largest open source community"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-purple-500 rounded-full blur-2xl"></div>
          <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-green-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Build and ship software on a{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              single, collaborative platform
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join the world's most widely adopted AI-powered developer platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto mb-12">
            <form onSubmit={handleSignUp} className="flex w-full">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white border-0 text-gray-900 placeholder-gray-500 text-lg py-6 rounded-r-none focus:ring-2 focus:ring-green-500"
                required
              />
              <Button 
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-l-none whitespace-nowrap transition-all duration-200 hover:scale-105"
              >
                Sign up for GitHub
              </Button>
            </form>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="outline" 
              size="lg"
              className="bg-transparent border-white text-white hover:bg-white hover:text-gray-900 transition-all duration-200 hover:scale-105"
            >
              Try GitHub Copilot
            </Button>
            <Button 
              variant="ghost" 
              size="lg"
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              Start a free enterprise trial <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 text-center">
            <div>
              <div className="text-3xl font-bold text-white">100M+</div>
              <div className="text-gray-400">Developers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">4M+</div>
              <div className="text-gray-400">Organizations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">420M+</div>
              <div className="text-gray-400">Repositories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">90%</div>
              <div className="text-gray-400">Fortune 100</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Everything you need to build anything
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Accelerate innovation with the world's most advanced developer platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-200 hover:scale-105">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 text-white">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-white text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-300">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Repositories */}
      <section className="py-20 px-4 bg-gray-800/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Trending repositories
              </h2>
              <p className="text-gray-300">See what the GitHub community is most excited about today</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockTrendingRepos.map((repo) => (
              <Card key={repo.id} className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-all duration-200 hover:scale-105 cursor-pointer">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Github className="w-5 h-5 text-gray-400" />
                    <CardTitle className="text-blue-400 text-lg hover:underline">
                      {repo.full_name}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                    {repo.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4" />
                        <span>{repo.stargazers_count.toLocaleString()}</span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {repo.language}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span>{repo.stargazers_today}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-800">
              Explore more trending repositories
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join over 100 million developers using GitHub to build amazing things together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white transition-all duration-200 hover:scale-105">
              Start building for free
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-gray-900 transition-all duration-200"
            >
              Contact sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;