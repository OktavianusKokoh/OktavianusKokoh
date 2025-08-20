// Mock data for GitHub clone

export const mockUser = {
  id: 1,
  login: "johndoe",
  name: "John Doe",
  avatar_url: "https://avatars.githubusercontent.com/u/1?v=4",
  bio: "Software Engineer passionate about open source",
  location: "San Francisco, CA",
  company: "Tech Corp",
  blog: "https://johndoe.dev",
  twitter_username: "johndoe",
  public_repos: 42,
  public_gists: 8,
  followers: 128,
  following: 96,
  created_at: "2018-01-01T00:00:00Z"
};

export const mockRepositories = [
  {
    id: 1,
    name: "awesome-react-hooks",
    full_name: "johndoe/awesome-react-hooks",
    description: "A collection of useful React hooks for modern applications",
    private: false,
    html_url: "https://github.com/johndoe/awesome-react-hooks",
    stargazers_count: 2543,
    watchers_count: 2543,
    forks_count: 189,
    language: "JavaScript",
    updated_at: "2025-01-15T10:30:00Z",
    created_at: "2024-03-12T14:20:00Z",
    topics: ["react", "hooks", "frontend", "javascript"],
    visibility: "public"
  },
  {
    id: 2,
    name: "python-data-analysis",
    full_name: "johndoe/python-data-analysis",
    description: "Data analysis tools and utilities built with Python and pandas",
    private: false,
    html_url: "https://github.com/johndoe/python-data-analysis",
    stargazers_count: 1876,
    watchers_count: 1876,
    forks_count: 234,
    language: "Python",
    updated_at: "2025-01-10T08:45:00Z",
    created_at: "2024-01-20T09:15:00Z",
    topics: ["python", "data-science", "pandas", "analysis"],
    visibility: "public"
  },
  {
    id: 3,
    name: "docker-microservices",
    full_name: "johndoe/docker-microservices",
    description: "Complete microservices architecture with Docker and Kubernetes",
    private: false,
    html_url: "https://github.com/johndoe/docker-microservices",
    stargazers_count: 987,
    watchers_count: 987,
    forks_count: 156,
    language: "Go",
    updated_at: "2025-01-08T16:22:00Z",
    created_at: "2024-05-05T11:30:00Z",
    topics: ["docker", "kubernetes", "microservices", "go"],
    visibility: "public"
  },
  {
    id: 4,
    name: "ml-algorithms",
    full_name: "johndoe/ml-algorithms",
    description: "Implementation of machine learning algorithms from scratch",
    private: false,
    html_url: "https://github.com/johndoe/ml-algorithms",
    stargazers_count: 3421,
    watchers_count: 3421,
    forks_count: 567,
    language: "Python",
    updated_at: "2025-01-12T13:18:00Z",
    created_at: "2023-08-14T15:45:00Z",
    topics: ["machine-learning", "algorithms", "python", "ai"],
    visibility: "public"
  },
  {
    id: 5,
    name: "vue-component-library",
    full_name: "johndoe/vue-component-library",
    description: "Reusable Vue.js components for rapid development",
    private: false,
    html_url: "https://github.com/johndoe/vue-component-library",
    stargazers_count: 672,
    watchers_count: 672,
    forks_count: 89,
    language: "Vue",
    updated_at: "2025-01-05T12:10:00Z",
    created_at: "2024-07-22T10:05:00Z",
    topics: ["vue", "components", "frontend", "ui"],
    visibility: "public"
  },
  {
    id: 6,
    name: "blockchain-wallet",
    full_name: "johndoe/blockchain-wallet",
    description: "Secure cryptocurrency wallet with multi-chain support",
    private: true,
    html_url: "https://github.com/johndoe/blockchain-wallet",
    stargazers_count: 0,
    watchers_count: 0,
    forks_count: 0,
    language: "Rust",
    updated_at: "2025-01-14T09:30:00Z",
    created_at: "2024-11-03T14:20:00Z",
    topics: ["blockchain", "cryptocurrency", "wallet", "rust"],
    visibility: "private"
  }
];

export const mockTrendingRepos = [
  {
    id: 101,
    name: "shadcn/ui",
    full_name: "shadcn/ui",
    description: "Beautifully designed components built with Radix UI and Tailwind CSS",
    stargazers_count: 45672,
    language: "TypeScript",
    stargazers_today: 234
  },
  {
    id: 102,
    name: "vercel/next.js",
    full_name: "vercel/next.js",
    description: "The React Framework for the Web",
    stargazers_count: 98543,
    language: "JavaScript",
    stargazers_today: 189
  },
  {
    id: 103,
    name: "microsoft/vscode",
    full_name: "microsoft/vscode",
    description: "Visual Studio Code",
    stargazers_count: 145623,
    language: "TypeScript",
    stargazers_today: 156
  }
];

export const mockLanguages = [
  { name: "JavaScript", percentage: 35, color: "#f1e05a" },
  { name: "Python", percentage: 28, color: "#3572A5" },
  { name: "TypeScript", percentage: 18, color: "#2b7489" },
  { name: "Go", percentage: 10, color: "#00ADD8" },
  { name: "Rust", percentage: 6, color: "#dea584" },
  { name: "Vue", percentage: 3, color: "#2c3e50" }
];

export const mockCommits = [
  {
    id: "abc123",
    message: "feat: add new authentication system",
    author: "johndoe",
    date: "2025-01-15T10:30:00Z",
    sha: "abc123def456"
  },
  {
    id: "def456",
    message: "fix: resolve memory leak in data processor",
    author: "johndoe",
    date: "2025-01-14T16:45:00Z",
    sha: "def456ghi789"
  },
  {
    id: "ghi789",
    message: "docs: update README with new installation steps",
    author: "johndoe",
    date: "2025-01-13T09:15:00Z",
    sha: "ghi789jkl012"
  }
];

export const mockIssues = [
  {
    id: 1,
    number: 42,
    title: "Bug: Application crashes on large file upload",
    body: "When uploading files larger than 100MB, the application crashes...",
    state: "open",
    labels: ["bug", "high-priority"],
    assignee: null,
    created_at: "2025-01-10T14:30:00Z",
    updated_at: "2025-01-15T09:20:00Z",
    comments: 5
  },
  {
    id: 2,
    number: 41,
    title: "Feature Request: Dark mode support",
    body: "It would be great to have a dark mode option for better UX...",
    state: "open",
    labels: ["enhancement", "ui"],
    assignee: "johndoe",
    created_at: "2025-01-08T11:15:00Z",
    updated_at: "2025-01-12T16:45:00Z",
    comments: 12
  },
  {
    id: 3,
    number: 40,
    title: "Documentation: API reference incomplete",
    body: "The API documentation is missing several endpoints...",
    state: "closed",
    labels: ["documentation"],
    assignee: null,
    created_at: "2025-01-05T08:20:00Z",
    updated_at: "2025-01-14T12:30:00Z",
    comments: 3
  }
];

export const mockPullRequests = [
  {
    id: 1,
    number: 15,
    title: "Add user authentication middleware",
    body: "This PR adds JWT-based authentication middleware for API routes...",
    state: "open",
    draft: false,
    mergeable: true,
    user: {
      login: "johndoe",
      avatar_url: "https://avatars.githubusercontent.com/u/1?v=4"
    },
    created_at: "2025-01-12T14:20:00Z",
    updated_at: "2025-01-15T10:45:00Z",
    additions: 234,
    deletions: 56,
    changed_files: 8
  },
  {
    id: 2,
    number: 14,
    title: "Fix responsive design issues on mobile",
    body: "Resolves layout problems on small screen devices...",
    state: "open",
    draft: true,
    mergeable: false,
    user: {
      login: "janedoe",
      avatar_url: "https://avatars.githubusercontent.com/u/2?v=4"
    },
    created_at: "2025-01-10T09:30:00Z",
    updated_at: "2025-01-14T16:15:00Z",
    additions: 89,
    deletions: 123,
    changed_files: 5
  }
];

export const mockNotifications = [
  {
    id: 1,
    subject: {
      title: "New issue opened: Bug in user dashboard",
      type: "Issue"
    },
    repository: {
      name: "awesome-react-hooks",
      full_name: "johndoe/awesome-react-hooks"
    },
    unread: true,
    updated_at: "2025-01-15T11:30:00Z"
  },
  {
    id: 2,
    subject: {
      title: "Pull request merged: Add new feature",
      type: "PullRequest"
    },
    repository: {
      name: "python-data-analysis",
      full_name: "johndoe/python-data-analysis"
    },
    unread: false,
    updated_at: "2025-01-14T15:45:00Z"
  }
];