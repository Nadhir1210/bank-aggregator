# 🚀 Frontend Development Guide

Complete guide for developing and maintaining the Bank Aggregator frontend application.

## 📋 Table of Contents

1. [Setup & Installation](#setup--installation)
2. [Project Structure](#project-structure)
3. [Development Workflow](#development-workflow)
4. [Component Architecture](#component-architecture)
5. [State Management](#state-management)
6. [API Integration](#api-integration)
7. [Styling Guide](#styling-guide)
8. [Testing](#testing)
9. [Deployment](#deployment)
10. [Troubleshooting](#troubleshooting)

---

## Setup & Installation

### Prerequisites
- Node.js 16.x or higher
- npm 7.x or higher
- Backend API running on port 5000

### Initial Setup

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Environment Configuration

Create `.env` file in the frontend root:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api

# Optional: Debug mode
VITE_DEBUG=false
```

---

## Project Structure

### Directory Layout

```
frontend/
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── Navbar.tsx          # Navigation component
│   │   ├── ProtectedRoute.tsx  # Route guard wrapper
│   │   └── ...                 # Other components
│   │
│   ├── context/                # State management (Zustand)
│   │   └── authStore.ts        # Authentication store
│   │
│   ├── pages/                  # Page components (one per route)
│   │   ├── Login.tsx           # /login
│   │   ├── Register.tsx        # /register
│   │   ├── Dashboard.tsx       # /dashboard
│   │   ├── Transactions.tsx    # /transactions
│   │   └── Categories.tsx      # /categories
│   │
│   ├── services/               # API and external services
│   │   └── api.ts              # Axios instance + API endpoints
│   │
│   ├── App.tsx                 # Root component with routing
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
│
├── public/                     # Static assets
├── index.html                  # HTML template
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript config
├── tailwind.config.js         # Tailwind CSS config
├── postcss.config.js          # PostCSS plugins
└── package.json               # Dependencies

```

### File Naming Conventions

- **Components**: PascalCase (e.g., `UserProfile.tsx`)
- **Pages**: PascalCase (e.g., `Dashboard.tsx`)
- **Services**: camelCase (e.g., `api.ts`)
- **Hooks**: camelCase with "use" prefix (e.g., `useAuth.ts`)
- **Types**: PascalCase with "Type" suffix (e.g., `UserType.ts`)

---

## Development Workflow

### Starting Development

```bash
# Start dev server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking (no emit)
npm run check
```

### Code Organization Rules

#### ✅ DO:
- Keep components small and focused (~200 lines max)
- Use TypeScript for type safety
- Extract repeated logic into custom hooks
- Keep state management centralized
- Use Tailwind classes for styling

#### ❌ DON'T:
- Create deeply nested component hierarchies
- Pass props more than 2-3 levels deep
- Mix business logic with UI components
- Use inline styles (use Tailwind instead)
- Ignore TypeScript errors

### Adding New Pages

1. **Create the page component**
```typescript
// src/pages/NewPage.tsx
import React, { useState, useEffect } from 'react';

export const NewPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page content */}
    </div>
  );
};
```

2. **Add route in App.tsx**
```typescript
<Route
  path="/newpage"
  element={
    <ProtectedRoute>
      <NewPage />
    </ProtectedRoute>
  }
/>
```

3. **Add navigation link in Navbar.tsx**
```typescript
{ path: '/newpage', label: '🔗 New Page' }
```

---

## Component Architecture

### Page Component Template

```typescript
import React, { useState, useEffect } from 'react';
import { someAPI } from '../services/api';

interface PageData {
  id: string;
  name: string;
}

export const MyPage: React.FC = () => {
  const [data, setData] = useState<PageData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const res = await someAPI.list();
      setData(res.data.items);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Page Title</h1>
      {error && <ErrorAlert message={error} />}
      {/* Content */}
    </div>
  );
};
```

### Reusable Component Example

```typescript
interface AlertProps {
  message: string;
  type?: 'error' | 'success' | 'warning';
}

export const Alert: React.FC<AlertProps> = ({ message, type = 'error' }) => {
  const bgColor = {
    error: 'bg-red-100 border-red-400 text-red-700',
    success: 'bg-green-100 border-green-400 text-green-700',
    warning: 'bg-yellow-100 border-yellow-400 text-yellow-700',
  }[type];

  return (
    <div className={`border px-4 py-3 rounded mb-4 ${bgColor}`}>
      {message}
    </div>
  );
};
```

---

## State Management

### Zustand Store Structure

Located in `src/context/authStore.ts`:

```typescript
import { create } from 'zustand';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface AuthStore {
  // State
  user: User | null;
  token: string | null;
  isLoading: boolean;

  // Actions
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,

  setUser: (user) => set({ user }),

  setToken: (token) => {
    localStorage.setItem('token', token);
    set({ token });
  },

  setLoading: (loading) => set({ isLoading: loading }),

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },
}));
```

### Using the Store

```typescript
// In a component
const { user, token, setUser, logout } = useAuthStore();

// Selector syntax (recommended for performance)
const user = useAuthStore((state) => state.user);
const setToken = useAuthStore((state) => state.setToken);
```

---

## API Integration

### API Service Structure

File: `src/services/api.ts`

```typescript
import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - adds JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API endpoint groups
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (firstName: string, lastName: string, email: string, password: string) =>
    api.post('/auth/register', { firstName, lastName, email, password }),
};

export const banksAPI = {
  list: () => api.get('/banks/list'),
  connect: (bankData: any) => api.post('/banks/connect', bankData),
  update: (id: string, data: any) => api.put(`/banks/${id}`, data),
  delete: (id: string) => api.delete(`/banks/${id}`),
};
```

### Making API Calls

```typescript
// In a component
const handleLogin = async (email: string, password: string) => {
  try {
    const response = await authAPI.login(email, password);
    const { user, token } = response.data;
    useAuthStore.setState({ user, token });
  } catch (error: any) {
    console.error(error.response?.data?.message);
  }
};
```

---

## Styling Guide

### Tailwind CSS Conventions

We use Tailwind CSS for all styling. Key principles:

#### ✅ DO:
```typescript
// Use utility classes
<div className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
  Button
</div>

// Responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Items */}
</div>

// Consistent spacing (4px grid)
<div className="mb-8 px-4 py-8">
```

#### ❌ DON'T:
```typescript
// Avoid inline styles
<div style={{ backgroundColor: 'blue' }}>

// Don't use arbitrary values excessively
<div className="w-[243px]">

// Avoid custom CSS
<style>{`
  .custom { color: red; }
`}</style>
```

### Common Patterns

#### Card Component
```typescript
<div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
  {/* Content */}
</div>
```

#### Form Input
```typescript
<div className="mb-4">
  <label className="block font-semibold mb-2">Label</label>
  <input
    type="text"
    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
    placeholder="Placeholder"
  />
</div>
```

#### Button Variants
```typescript
// Primary
<button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
  Primary

// Secondary
<button className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300">
  Secondary

// Danger
<button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
  Delete
```

---

## Testing

### Manual Testing Checklist

Before committing:

- [ ] Component renders without errors
- [ ] API calls work correctly
- [ ] Form validation works
- [ ] Error messages display properly
- [ ] Responsive design works on mobile
- [ ] Navigation works as expected
- [ ] Protected routes redirect properly

### Testing API Integration

```bash
# Start backend on port 5000
cd ../backend
npm run dev

# In another terminal, start frontend
cd ../frontend
npm run dev

# Test login flow manually:
# 1. Navigate to /login
# 2. Enter credentials
# 3. Should redirect to /dashboard
# 4. Token should be in localStorage
```

---

## Deployment

### Build Process

```bash
# Create production build
npm run build

# This generates optimized files in the `dist/` folder
# Output includes:
# - index.html
# - assets/*.js (minified)
# - assets/*.css (minified)
```

### Deploy to Production

Options:

1. **Vercel** (Recommended)
```bash
npm install -g vercel
vercel
```

2. **Netlify**
```bash
npm install -g netlify-cli
netlify deploy
```

3. **Traditional Hosting**
```bash
# Copy dist/ contents to your server's public directory
# Configure server to serve index.html for all routes (SPA routing)
```

### Environment Setup for Production

Create `.env.production`:
```
VITE_API_BASE_URL=https://api.yourserver.com/api
```

---

## Troubleshooting

### Common Issues

#### Issue: Page doesn't load, blank white screen
**Solution:**
- Check browser console for errors (F12)
- Verify API base URL in `.env`
- Clear cache and rebuild

#### Issue: API calls fail with 401 Unauthorized
**Solution:**
- Check token is in localStorage
- Verify token hasn't expired
- Clear localStorage and re-login
- Check backend is running

#### Issue: Styling not applied
**Solution:**
- Clear browser cache
- Rebuild: `npm run build`
- Check Tailwind config includes all template paths
- Restart dev server

#### Issue: Component state not updating
**Solution:**
- Check useState is being used correctly
- Verify state updates happen in event handlers
- Check useEffect dependencies
- Use React DevTools to inspect state

#### Issue: CORS errors from API
**Solution:**
- This is a backend issue
- Ensure backend has CORS enabled
- Check backend is running on port 5000
- Verify API base URL is correct

### Debug Mode

Enable debug logging:

```typescript
// In any component
const DEBUG = true;

if (DEBUG) {
  console.log('Current state:', data);
  console.log('API response:', response);
}
```

Or globally in `.env`:
```
VITE_DEBUG=true
```

### Getting Help

1. **Check browser console** (F12 → Console)
2. **Inspect network tab** (F12 → Network)
3. **Check localStorage** (F12 → Application → LocalStorage)
4. **Review component state** (React DevTools)
5. **Check backend logs** for API errors

---

## Performance Optimization

### Code Splitting

Lazy load pages for better performance:

```typescript
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));

// In routes
<Suspense fallback={<div>Loading...</div>}>
  <Dashboard />
</Suspense>
```

### Memoization

Prevent unnecessary re-renders:

```typescript
import { memo } from 'react';

const ExpensiveComponent = memo(({ data }) => {
  // Only re-renders if 'data' prop changes
  return <div>{data}</div>;
});
```

---

## Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Happy developing! 🚀**
