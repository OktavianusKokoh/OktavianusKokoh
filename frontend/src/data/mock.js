// Mock data for Instagram clone
export const mockUsers = [
  {
    id: 1,
    username: "alex_wonder",
    displayName: "Alex Wonder",
    profilePicture: "https://images.unsplash.com/photo-1656313826909-1f89d1702a81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlb3BsZSUyMGRpdmVyc2V8ZW58MHx8fHwxNzU1NjQ2MTMzfDA&ixlib=rb-4.1.0&q=85",
    bio: "Coffee enthusiast ☕ | Travel addict ✈️ | Life is beautiful 🌟",
    followers: 1234,
    following: 567,
    posts: 89,
    verified: false,
    isPrivate: false
  },
  {
    id: 2,
    username: "sarah_smile",
    displayName: "Sarah Johnson",
    profilePicture: "https://images.pexels.com/photos/4926674/pexels-photo-4926674.jpeg",
    bio: "Photographer 📸 | Dog lover 🐕 | Spreading positive vibes ✨",
    followers: 2567,
    following: 234,
    posts: 156,
    verified: true,
    isPrivate: false
  },
  {
    id: 3,
    username: "mike_adventures",
    displayName: "Mike Chen",
    profilePicture: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxwZW9wbGUlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU2NDYxNDB8MA&ixlib=rb-4.1.0&q=85",
    bio: "Adventure seeker 🏔️ | Fitness enthusiast 💪 | Living my best life",
    followers: 3456,
    following: 789,
    posts: 203,
    verified: false,
    isPrivate: false
  },
  {
    id: 4,
    username: "emma_creative",
    displayName: "Emma Rodriguez",
    profilePicture: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxwZW9wbGUlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU2NDYxNDB8MA&ixlib=rb-4.1.0&q=85",
    bio: "Artist 🎨 | Designer | Creating magic one pixel at a time ✨",
    followers: 4567,
    following: 345,
    posts: 234,
    verified: true,
    isPrivate: false
  },
  {
    id: 5,
    username: "david_tech",
    displayName: "David Smith",
    profilePicture: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxwZW9wbGUlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU2NDYxNDB8MA&ixlib=rb-4.1.0&q=85",
    bio: "Tech enthusiast 💻 | Startup founder | Building the future 🚀",
    followers: 5678,
    following: 456,
    posts: 167,
    verified: false,
    isPrivate: false
  }
];

export const mockPosts = [
  {
    id: 1,
    userId: 1,
    imageUrl: "https://images.unsplash.com/photo-1521511189395-b82252213754?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdCUyMHBlb3BsZSUyMGRpdmVyc2V8ZW58MHx8fHwxNzU1NjQ2MTMzfDA&ixlib=rb-4.1.0&q=85",
    caption: "Beautiful sunset walk today! 🌅 Nature never fails to amaze me. #sunset #nature #photography",
    likes: 124,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    comments: [
      { id: 1, userId: 2, text: "Amazing shot! 📸", timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000) },
      { id: 2, userId: 3, text: "Love this! Where was this taken?", timestamp: new Date(Date.now() - 30 * 60 * 1000) }
    ]
  },
  {
    id: 2,
    userId: 2,
    imageUrl: "https://images.unsplash.com/photo-1647970231365-3313b60b7039?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxwb3J0cmFpdCUyMHBlb3BsZSUyMGRpdmVyc2V8ZW58MHx8fHwxNzU1NjQ2MTMzfDA&ixlib=rb-4.1.0&q=85",
    caption: "Cozy vibes today ☕ Perfect weather for a good book and some coffee. What's everyone reading? #cozy #coffee #weekend",
    likes: 87,
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    comments: [
      { id: 3, userId: 1, text: "Love the aesthetic! 💕", timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000) },
      { id: 4, userId: 4, text: "Currently reading 'The Seven Husbands of Evelyn Hugo'!", timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) }
    ]
  },
  {
    id: 3,
    userId: 3,
    imageUrl: "https://images.unsplash.com/photo-1663250743287-f1979c44f741?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU2NDYxNDB8MA&ixlib=rb-4.1.0&q=85",
    caption: "Morning run complete! 🏃‍♂️ 5km done and feeling energized for the day. Who else is getting their workout in today? #fitness #morningrun #motivation",
    likes: 156,
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    comments: [
      { id: 5, userId: 4, text: "You're inspiring me to start running again! 🏃‍♀️", timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) },
      { id: 6, userId: 5, text: "Great job! I'm hitting the gym later 💪", timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000) }
    ]
  },
  {
    id: 4,
    userId: 4,
    imageUrl: "https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg",
    caption: "New artwork finished! 🎨 This piece took me 3 weeks to complete. Art is my therapy and my passion. #art #painting #creative #artist",
    likes: 203,
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    comments: [
      { id: 7, userId: 1, text: "This is absolutely stunning! 😍", timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000) },
      { id: 8, userId: 2, text: "Your talent never ceases to amaze me!", timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) },
      { id: 9, userId: 5, text: "Would love to see a time-lapse of your process!", timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) }
    ]
  },
  {
    id: 5,
    userId: 5,
    imageUrl: "https://images.unsplash.com/photo-1656313815939-6373a497bbf2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdCUyMHBlb3BsZSUyMGRpdmVyc2V8ZW58MHx8fHwxNzU1NjQ2MTMzfDA&ixlib=rb-4.1.0&q=85",
    caption: "Late night coding session 💻 Building something amazing! The grind never stops when you're passionate about what you do. #coding #startup #entrepreneur #techlife",
    likes: 89,
    timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000), // 10 hours ago
    comments: [
      { id: 10, userId: 3, text: "Keep pushing! Can't wait to see what you're building 🚀", timestamp: new Date(Date.now() - 9 * 60 * 60 * 1000) },
      { id: 11, userId: 1, text: "The dedication is real! 💪", timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000) }
    ]
  }
];

export const mockStories = [
  {
    id: 1,
    userId: 1,
    imageUrl: "https://images.unsplash.com/photo-1656313826909-1f89d1702a81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlb3BsZSUyMGRpdmVyc2V8ZW58MHx8fHwxNzU1NjQ2MTMzfDA&ixlib=rb-4.1.0&q=85",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    viewed: false
  },
  {
    id: 2,
    userId: 2,
    imageUrl: "https://images.pexels.com/photos/4926674/pexels-photo-4926674.jpeg",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    viewed: true
  },
  {
    id: 3,
    userId: 3,
    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxwZW9wbGUlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU2NDYxNDB8MA&ixlib=rb-4.1.0&q=85",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    viewed: false
  },
  {
    id: 4,
    userId: 4,
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxwZW9wbGUlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU2NDYxNDB8MA&ixlib=rb-4.1.0&q=85",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    viewed: false
  }
];

export const suggestedUsers = [
  {
    id: 6,
    username: "travel_maya",
    displayName: "Maya Patel",
    profilePicture: "https://images.unsplash.com/photo-1656313826909-1f89d1702a81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlb3BsZSUyMGRpdmVyc2V8ZW58MHx8fHwxNzU1NjQ2MTMzfDA&ixlib=rb-4.1.0&q=85",
    mutualConnections: 5
  },
  {
    id: 7,
    username: "food_explorer",
    displayName: "Marcus Johnson",
    profilePicture: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxwZW9wbGUlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU2NDYxNDB8MA&ixlib=rb-4.1.0&q=85",
    mutualConnections: 3
  },
  {
    id: 8,
    username: "fitness_life",
    displayName: "Jessica Kim",
    profilePicture: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxwZW9wbGUlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTU2NDYxNDB8MA&ixlib=rb-4.1.0&q=85",
    mutualConnections: 8
  }
];

// Helper function to get user by id
export const getUserById = (id) => {
  return mockUsers.find(user => user.id === id);
};

// Helper function to format timestamp
export const formatTimeAgo = (date) => {
  const now = new Date();
  const diffInMilliseconds = now - date;
  const diffInSeconds = Math.floor(diffInMilliseconds / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInDays > 0) {
    return `${diffInDays}d`;
  } else if (diffInHours > 0) {
    return `${diffInHours}h`;
  } else if (diffInMinutes > 0) {
    return `${diffInMinutes}m`;
  } else {
    return 'now';
  }
};