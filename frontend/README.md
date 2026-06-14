# Frontend - AI Resume Grader

React-based single-page application for the AI Resume Grader. Modern, responsive UI built with React 18, Vite, Tailwind CSS, and Lucide React icons.

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Directory Structure](#directory-structure)
- [Dependencies](#dependencies)
- [Configuration](#configuration)
- [Pages & Routes](#pages--routes)
- [Components](#components)
- [Context & State Management](#context--state-management)
- [Styling](#styling)
- [API Integration](#api-integration)
- [Development](#development)
- [Building & Deployment](#building--deployment)

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev

# Open browser to http://localhost:5173
```

---

## 📁 Directory Structure

```
frontend/
├── src/
│   ├── main.jsx                    # React entry point
│   ├── App.jsx                     # Main app component with routing
│   ├── index.css                   # Global styles
│   ├── components/
│   │   ├── Footer.jsx              # Footer component
│   │   ├── LoadingSpinner.jsx      # Loading indicator
│   │   ├── Navbar.jsx              # Navigation bar
│   │   ├── ProgressCircular.jsx    # Circular progress
│   │   ├── ProtectedRoute.jsx      # Route protection wrapper
│   │   └── ScoreCards.jsx          # Score display cards
│   ├── context/
│   │   └── AuthContext.jsx         # Global auth state
│   ├── pages/
│   │   ├── AdminDashboard.jsx      # Admin panel
│   │   ├── AnalysisResult.jsx      # Resume analysis results
│   │   ├── Dashboard.jsx           # User dashboard
│   │   ├── Home.jsx                # Landing page
│   │   ├── JobMatch.jsx            # Job matching results
│   │   ├── Login.jsx               # Login page
│   │   ├── NotFound.jsx            # 404 page
│   │   ├── Profile.jsx             # User profile page
│   │   ├── Register.jsx            # Registration page
│   │   └── Upload.jsx              # Resume upload page
│   └── api/                        # API client configuration
├── index.html                      # HTML template
├── package.json                    # Dependencies
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind CSS config
├── postcss.config.js               # PostCSS configuration
└── README.md
```

---

## 📦 Dependencies

### Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.3.1 | UI framework |
| react-dom | ^18.3.1 | React DOM rendering |
| react-router-dom | ^6.23.1 | Routing |
| axios | ^1.7.2 | HTTP client |
| tailwindcss | ^3.4.4 | Utility CSS |
| lucide-react | ^0.395.0 | Icon library |

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| vite | ^5.2.11 | Build tool |
| @vitejs/plugin-react | ^4.3.0 | React plugin |
| postcss | ^8.4.38 | CSS processor |
| autoprefixer | ^10.4.19 | PostCSS plugin |
| eslint | latest | Code linter |

---

## ⚙️ Configuration

### Environment Variables (.env)

```env
# Backend API URL
VITE_API_BASE=http://localhost:5000/api
```

### Vite Configuration

`vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
})
```

### Tailwind CSS

`tailwind.config.js`:
- Configured for React
- Custom color scheme
- Extended theme options
- Dark mode support (optional)

---

## 🗺️ Pages & Routes

### Route Structure

```
/                          Home (public)
/register                  Register page (public)
/login                     Login page (public)
/dashboard                 User dashboard (protected)
/upload                    Resume upload (protected)
/analysis/:id              Analysis results (protected)
/job-match                 Job matching (protected)
/profile                   User profile (protected)
/admin                     Admin dashboard (protected, admin only)
/404 or /*                 Not found page
```

---

### Page Documentation

#### 🏠 Home.jsx

Landing page for unauthenticated users.

**Features:**
- Feature highlights
- Call-to-action buttons
- Service overview
- Navigation to login/register

**Key Components:**
- Hero section
- Features showcase
- CTAs (Call To Action)
- Footer

#### 📝 Register.jsx

User registration page.

**Features:**
- Email input field
- Password input field
- Password strength indicator
- Form validation
- Error messages
- Auto-login after successful registration

**Form Fields:**
```javascript
{
  name: String,          // Full name
  email: String,         // Email address
  password: String,      // Min 8 characters
  confirmPassword: String // Must match password
}
```

**Validation Rules:**
- Name: Required, min 2 characters
- Email: Valid email format
- Password: Min 8 chars, 1 uppercase, 1 number

#### 🔐 Login.jsx

User login page.

**Features:**
- Email input
- Password input
- Remember me checkbox
- Error handling
- Link to registration
- Auto-redirect to dashboard on success

**Form Fields:**
```javascript
{
  email: String,      // User email
  password: String    // User password
}
```

#### 📊 Dashboard.jsx

Main user dashboard showing resume history and stats.

**Features:**
- Resume list/history
- Recent analysis results
- Quick statistics
- Navigation to upload/analyze
- Sorting and filtering

**Display:**
- Resume name
- Upload date
- Overall score
- Status (analyzing/completed)
- Actions (view, download, delete)

#### ⬆️ Upload.jsx

Resume upload and processing page.

**Features:**
- File upload input
- Drag-and-drop support
- File type validation
- File size display
- Upload progress indicator
- Error handling
- Job title input (optional)

**Accepted Formats:**
- PDF (.pdf)
- DOCX (.docx)

**Max Size:** 5MB

**Upload Process:**
```
1. Select file
2. Optionally enter job title
3. Click upload
4. File uploaded to backend
5. Backend analyzes resume
6. Results displayed
```

#### 📈 AnalysisResult.jsx

Display detailed resume analysis results.

**Features:**
- Overall score display
- Score breakdown by category
- Strengths list
- Improvement suggestions
- Recommendations
- Download report button
- View job matches link

**Score Categories:**
- Format (layout, structure)
- Content (relevance, clarity)
- Experience (depth, relevance)
- Skills (technical, soft)
- Achievement (metrics, impact)

**Display Components:**
- Circular progress indicators
- Score cards
- Text sections
- Action buttons

#### 💼 JobMatch.jsx

Display AI-matched job positions.

**Features:**
- Job match results
- Match percentage visualization
- Required skills list
- Missing skills highlighted
- Recommendations to improve match

**Match Information:**
- Job title
- Match percentage
- Required skills
- Missing skills
- Improvement suggestions

#### 👤 Profile.jsx

User profile page.

**Features:**
- Display profile information
- Edit profile details
- Resume history
- Account settings
- Logout button

**Editable Fields:**
- Name
- Email
- Bio/Summary

#### 👨‍💼 AdminDashboard.jsx

Admin control panel.

**Features:**
- System statistics
- User management
- Resume analytics
- System health monitoring

**Displays:**
- Total users
- Total resumes analyzed
- Average scores
- Active users
- Recent uploads

#### 404 NotFound.jsx

Page not found error page.

**Features:**
- Clear error message
- Navigation back to home
- Logo/branding

---

## 🧩 Components

### Component Library

#### Navbar.jsx

Top navigation bar component.

```javascript
<Navbar />
```

**Features:**
- Logo/branding
- Navigation links
- User menu (if logged in)
- Responsive design
- Mobile menu toggle

**Props:** None (uses AuthContext)

#### Footer.jsx

Footer component.

```javascript
<Footer />
```

**Features:**
- Copyright info
- Links section
- About information

#### LoadingSpinner.jsx

Loading indicator component.

```javascript
<LoadingSpinner />
// or with custom text
<LoadingSpinner text="Analyzing your resume..." />
```

**Props:**
- `text` (string, optional) - Loading message

#### ProgressCircular.jsx

Circular progress visualization.

```javascript
<ProgressCircular score={85} label="Overall Score" />
```

**Props:**
- `score` (number) - Score value (0-100)
- `label` (string) - Score label
- `color` (string, optional) - Color theme

#### ScoreCards.jsx

Display individual score cards.

```javascript
<ScoreCards scores={scoresObject} />
```

**Props:**
- `scores` (object) - Scores data
  ```javascript
  {
    format: 90,
    content: 85,
    experience: 80,
    skills: 88,
    achievement: 82
  }
  ```

**Features:**
- Individual score cards
- Category labels
- Visual indicators
- Responsive grid

#### ProtectedRoute.jsx

Route protection wrapper.

```javascript
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

**Features:**
- Authentication check
- Redirect to login if not authenticated
- Role-based access (optional)
- Admin-only routes

**Props:**
- `children` (component) - Component to protect
- `requiredRole` (string, optional) - Required role ('admin', 'user')

---

## 🎯 Context & State Management

### AuthContext.jsx

Global authentication state management using React Context API.

```javascript
const AuthContext = createContext();

// Usage in components
const { user, login, logout, isAuthenticated, loading } = useContext(AuthContext);
```

**Context Values:**

```javascript
{
  user: {
    id: String,
    name: String,
    email: String,
    role: String ('user' | 'admin')
  },
  isAuthenticated: Boolean,
  loading: Boolean,
  error: String | null,
  login: Function,      // (email, password) => Promise
  logout: Function,     // () => void
  register: Function,   // (name, email, password) => Promise
  updateUser: Function  // (userData) => Promise
}
```

**Example Usage:**

```javascript
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) return <div>Please log in</div>;

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

## 🎨 Styling

### Tailwind CSS

Utility-first CSS framework for rapid UI development.

**Key Features:**
- Responsive design
- Dark mode support (configurable)
- Custom color palette
- Built-in components
- Mobile-first approach

**Common Utility Classes:**

```html
<!-- Flexbox -->
<div class="flex justify-center items-center gap-4">

<!-- Spacing -->
<div class="p-4 m-2 mb-8">

<!-- Colors -->
<div class="bg-blue-500 text-white">

<!-- Responsive -->
<div class="md:flex lg:grid">

<!-- States -->
<button class="hover:bg-blue-600 active:bg-blue-700">
```

### Custom Styles

Global styles in `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom component styles */
.btn-primary { /* ... */ }
.card { /* ... */ }
```

---

## 🔌 API Integration

### Axios Configuration

API client setup in `src/api/client.js` or similar:

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
```

### API Endpoints

**Authentication:**
```javascript
// Register
POST /auth/register
{ name, email, password }

// Login
POST /auth/login
{ email, password }

// Logout
POST /auth/logout
```

**Resumes:**
```javascript
// Upload
POST /resumes/upload
FormData with file

// Get all
GET /resumes

// Get one
GET /resumes/:id

// Delete
DELETE /resumes/:id

// Job match
POST /resumes/:id/job-match
{ jobTitle }
```

**Admin:**
```javascript
// Stats
GET /admin/stats

// Users
GET /admin/users
DELETE /admin/users/:id
```

### Error Handling

```javascript
try {
  const response = await api.post('/auth/login', credentials);
  // Handle success
} catch (error) {
  if (error.response?.status === 401) {
    // Unauthorized - redirect to login
  } else if (error.response?.status === 400) {
    // Bad request - show form errors
  } else {
    // Network or server error
  }
}
```

---

## 🔨 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Development Server

```bash
npm run dev
```

- Starts at `http://localhost:5173`
- Hot Module Replacement (HMR)
- Auto-refresh on file changes
- Access from other machines: `http://your-ip:5173`

### Debugging

**Browser DevTools:**
- React Developer Tools extension
- Vue DevTools (has React support)
- Network tab for API calls
- Console for errors

**VS Code:**
- Debugger for Chrome extension
- Set breakpoints
- Step through code

---

## 🏗️ Building & Deployment

### Development Build

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

Creates optimized `dist/` directory with:
- Minified JavaScript
- Optimized CSS
- Compressed assets
- Source maps (optional)

### Preview Production Build

```bash
npm run preview
```

Serve built files locally for testing.

### Deployment Options

#### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### 2. Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

#### 3. Traditional Hosting (nginx, Apache)

1. Build: `npm run build`
2. Upload `dist/` to server
3. Configure web server to serve `index.html` for SPA routing

**nginx configuration:**
```nginx
server {
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

#### 4. Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

---

## 🐛 Troubleshooting

### Common Issues

**Error: "Cannot find module"**
- Run: `npm install`
- Clear node_modules: `rm -rf node_modules && npm install`

**Vite dev server won't start**
- Check port 5173 is available
- Kill other processes on that port

**Styles not loading**
- Restart dev server
- Clear browser cache
- Check Tailwind config

**API calls failing**
- Verify backend is running
- Check `VITE_API_BASE` in .env
- Check CORS settings in backend

**Production build errors**
- Check `npm run build` output
- Verify all imports are correct
- Check for console errors

### Performance Optimization

**Code Splitting:**
```javascript
// Lazy load components
const Dashboard = lazy(() => import('./pages/Dashboard'));

<Suspense fallback={<LoadingSpinner />}>
  <Dashboard />
</Suspense>
```

**Image Optimization:**
- Use optimized image formats
- Lazy load images
- Compress assets

**Bundle Analysis:**
```bash
npm install --save-dev rollup-plugin-visualizer
```

---

## 📚 Best Practices

1. **Component Organization** - One component per file
2. **Props Validation** - Use TypeScript or PropTypes
3. **Error Boundaries** - Catch component errors
4. **Performance** - Use React.memo, useCallback
5. **State Management** - Keep state as low as possible
6. **Naming** - Clear, descriptive names
7. **Comments** - Document complex logic
8. **Testing** - Unit and integration tests

---

## 📞 Support

For issues or questions:

1. Check browser console for errors
2. Check network tab for API issues
3. Verify backend is running
4. Check environment variables
5. Review component props
6. Create GitHub issue with details

---

**Last Updated:** December 2024
**Version:** 1.0.0
