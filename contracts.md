# Instagram Clone - Frontend & Backend Integration Contracts

## API Endpoints Required

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration  
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/users/:id/posts` - Get user's posts
- `GET /api/users/suggestions` - Get suggested users
- `POST /api/users/:id/follow` - Follow a user
- `DELETE /api/users/:id/follow` - Unfollow a user

### Posts
- `GET /api/posts` - Get feed posts (paginated)
- `POST /api/posts` - Create new post
- `GET /api/posts/:id` - Get single post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like/unlike post
- `GET /api/posts/:id/likes` - Get post likes

### Comments
- `GET /api/posts/:id/comments` - Get post comments
- `POST /api/posts/:id/comments` - Add comment
- `DELETE /api/comments/:id` - Delete comment

### Stories
- `GET /api/stories` - Get stories from followed users
- `POST /api/stories` - Create new story
- `GET /api/stories/:id` - Get single story
- `POST /api/stories/:id/view` - Mark story as viewed

## Mock Data to Replace

### Current Mock Files Location: `/app/frontend/src/data/mock.js`

1. **mockUsers** - Replace with real user data from database
2. **mockPosts** - Replace with real posts from database  
3. **mockStories** - Replace with real stories from database
4. **suggestedUsers** - Replace with algorithm-based suggestions

## Database Models Required

### User Model
```javascript
{
  id: ObjectId,
  username: String (unique),
  email: String (unique), 
  displayName: String,
  bio: String,
  profilePicture: String (URL),
  followers: [ObjectId] (references to User),
  following: [ObjectId] (references to User), 
  verified: Boolean,
  isPrivate: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Post Model
```javascript
{
  id: ObjectId,
  userId: ObjectId (reference to User),
  imageUrl: String,
  caption: String,
  likes: [ObjectId] (references to User),
  location: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model
```javascript
{
  id: ObjectId,
  postId: ObjectId (reference to Post),
  userId: ObjectId (reference to User), 
  text: String,
  createdAt: Date
}
```

### Story Model
```javascript
{
  id: ObjectId,
  userId: ObjectId (reference to User),
  imageUrl: String,
  views: [ObjectId] (references to User),
  expiresAt: Date (24 hours from creation),
  createdAt: Date
}
```

## Frontend Integration Changes

### Authentication Context (`/app/frontend/src/context/AuthContext.js`)
- Replace mock login/signup with real API calls
- Add token management (localStorage/cookies)
- Add token refresh logic

### Components to Update
1. **Feed Component** - Replace mock posts with API data
2. **Stories Component** - Replace mock stories with API data  
3. **Profile Component** - Replace mock user data with API data
4. **Suggestions Component** - Replace mock suggestions with API data
5. **Post Component** - Connect like/comment actions to API

### API Service Layer
Create `/app/frontend/src/services/api.js` for:
- Centralized API calls with axios
- Token handling
- Error handling
- Request/response interceptors

## File Upload Strategy
- Posts: Use multipart/form-data for image uploads
- Stories: Same upload mechanism as posts
- Profile pictures: Same upload mechanism
- Store files in cloud storage (AWS S3) or local storage initially

## Real-time Features (Future Enhancement)
- WebSocket connection for real-time likes, comments
- Real-time story views
- Live notifications

## Authentication Flow
1. User logs in → Get JWT token → Store in localStorage
2. All API requests include Authorization header
3. Token expiry handling with refresh tokens
4. Logout clears stored tokens

## Error Handling
- Network errors → Show toast notifications
- Authentication errors → Redirect to login
- Validation errors → Show inline form errors
- Server errors → Show generic error message

This contract ensures seamless integration between the current frontend implementation and the backend to be developed.