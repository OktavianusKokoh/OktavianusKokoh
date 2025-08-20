# GitHub Clone - API Contracts & Integration Plan

## Overview
This document outlines the API contracts and integration plan for converting the frontend-only GitHub clone to a full-stack application with backend functionality.

## Current Implementation Status
- ✅ Frontend-only implementation with mock data
- ✅ Complete UI/UX matching GitHub's design
- ✅ Responsive design across all device sizes
- ✅ Multiple pages: Homepage, Dashboard, Repository, Profile, Search
- ✅ Interactive components and navigation

## Mock Data Currently Used
All data is currently served from `/app/frontend/src/data/mock.js`:
- `mockUser`: User profile information
- `mockRepositories`: Repository listings with metadata
- `mockTrendingRepos`: Trending repositories
- `mockLanguages`: Programming language statistics
- `mockCommits`: Commit history
- `mockIssues`: Issue tracking data
- `mockPullRequests`: Pull request information
- `mockNotifications`: User notifications

## API Contracts for Backend Implementation

### 1. Authentication & User Management

#### POST /api/auth/login
```json
Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "login": "johndoe",
    "name": "John Doe",
    "email": "user@example.com",
    "avatar_url": "https://...",
    "bio": "Software Engineer...",
    "location": "San Francisco, CA",
    "company": "Tech Corp",
    "blog": "https://johndoe.dev",
    "twitter_username": "johndoe",
    "public_repos": 42,
    "followers": 128,
    "following": 96,
    "created_at": "2018-01-01T00:00:00Z"
  }
}
```

#### POST /api/auth/register
```json
Request:
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "password123",
  "name": "John Doe"
}

Response: Same as login
```

#### GET /api/user/profile
```json
Response: User object (requires authentication)
```

### 2. Repository Management

#### GET /api/repositories
```json
Query Parameters:
- ?user_id=123 (optional, defaults to authenticated user)
- ?visibility=public|private|all (default: all)
- ?sort=updated|created|name|stars (default: updated)
- ?direction=asc|desc (default: desc)
- ?page=1&per_page=30

Response:
{
  "repositories": [Repository objects],
  "total_count": 42,
  "page": 1,
  "per_page": 30
}
```

#### GET /api/repositories/:owner/:repo
```json
Response: Single repository object with full details
```

#### POST /api/repositories
```json
Request:
{
  "name": "my-new-repo",
  "description": "Repository description",
  "private": false,
  "auto_init": true,
  "gitignore_template": "Node",
  "license_template": "MIT"
}

Response: Created repository object
```

### 3. Search Functionality

#### GET /api/search/repositories
```json
Query Parameters:
- ?q=react (required)
- ?sort=stars|forks|updated (default: best-match)
- ?order=desc|asc (default: desc)
- ?language=JavaScript (optional)
- ?page=1&per_page=30

Response:
{
  "total_count": 156,
  "incomplete_results": false,
  "items": [Repository objects]
}
```

#### GET /api/search/users
```json
Query Parameters:
- ?q=johndoe (required)
- ?page=1&per_page=30

Response:
{
  "total_count": 25,
  "items": [User objects]
}
```

### 4. Repository Content

#### GET /api/repositories/:owner/:repo/contents/:path
```json
Response:
{
  "name": "README.md",
  "path": "README.md",
  "sha": "abc123",
  "size": 1024,
  "type": "file",
  "content": "base64_encoded_content",
  "encoding": "base64"
}
```

#### GET /api/repositories/:owner/:repo/commits
```json
Response: Array of commit objects
```

### 5. Issues & Pull Requests

#### GET /api/repositories/:owner/:repo/issues
#### GET /api/repositories/:owner/:repo/pulls
#### POST /api/repositories/:owner/:repo/issues
#### POST /api/repositories/:owner/:repo/pulls

### 6. Social Features

#### POST /api/repositories/:owner/:repo/star
#### DELETE /api/repositories/:owner/:repo/star
#### GET /api/user/starred
#### POST /api/user/:username/follow
#### DELETE /api/user/:username/follow

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    login VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    bio TEXT,
    location VARCHAR(255),
    company VARCHAR(255),
    blog VARCHAR(255),
    twitter_username VARCHAR(255),
    avatar_url VARCHAR(255),
    public_repos INTEGER DEFAULT 0,
    followers_count INTEGER DEFAULT 0,
    following_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Repositories Table
```sql
CREATE TABLE repositories (
    id SERIAL PRIMARY KEY,
    owner_id INTEGER REFERENCES users(id),
    name VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    description TEXT,
    private BOOLEAN DEFAULT false,
    language VARCHAR(100),
    stargazers_count INTEGER DEFAULT 0,
    forks_count INTEGER DEFAULT 0,
    watchers_count INTEGER DEFAULT 0,
    size INTEGER DEFAULT 0,
    default_branch VARCHAR(100) DEFAULT 'main',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Additional Tables
- `repository_topics` (many-to-many relationship)
- `stars` (user-repository relationships)
- `follows` (user-user relationships)
- `issues`
- `pull_requests`
- `commits`
- `repository_files`

## Frontend Integration Plan

### 1. API Client Setup
- Replace mock data imports with API calls
- Implement authentication token management
- Add error handling and loading states
- Create API service layer in `/src/services/`

### 2. State Management
- Consider implementing Redux or Zustand for global state
- Handle authentication state across components
- Manage loading and error states

### 3. Real-time Features
- WebSocket integration for notifications
- Live updates for repository changes
- Real-time collaboration features

### 4. File Upload & Management
- Git operations (clone, push, pull)
- File editor with syntax highlighting
- Image and binary file handling

## Implementation Priority

### Phase 1: Core Features
1. User authentication and profile management
2. Repository CRUD operations
3. Basic search functionality
4. Repository content viewing

### Phase 2: Social Features
1. Star/unstar repositories
2. Follow/unfollow users
3. Repository forking
4. Issue tracking

### Phase 3: Advanced Features
1. Pull request management
2. Git operations
3. Real-time notifications
4. Advanced search and filtering

## Security Considerations
- JWT token-based authentication
- Rate limiting for API endpoints
- Input validation and sanitization
- CORS configuration
- SQL injection prevention
- XSS protection

## Performance Optimizations
- Database indexing strategy
- Caching layer (Redis)
- CDN for static assets
- Pagination for large datasets
- Lazy loading for components

This GitHub clone currently provides a complete frontend experience with authentic design and functionality. The backend integration can be implemented incrementally following this contract specification.