# 🚀 AI Resume Grader

A modern, full-stack web application that intelligently grades and analyzes resumes using AI-powered technology. This platform provides comprehensive resume evaluation, job matching, and detailed scoring with actionable feedback.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Architecture](#architecture)
- [Backend Documentation](#backend-documentation)
  - [API Endpoints](#api-endpoints)
  - [Database Models](#database-models)
  - [Core Services](#core-services)
- [Frontend Documentation](#frontend-documentation)
  - [Components](#components)
  - [Pages](#pages)
  - [Routing](#routing)
- [Environment Configuration](#environment-configuration)
- [Usage Guide](#usage-guide)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### Core Features
- **AI-Powered Resume Analysis** - Intelligent grading using OpenAI's GPT API
- **Resume Upload & Parsing** - Support for PDF and DOCX formats
- **Text Extraction** - Advanced document parsing with formatting preservation
- **Job Matching** - AI-based job role matching and recommendations
- **User Authentication** - Secure JWT-based authentication system
- **Admin Dashboard** - Comprehensive admin panel for system management
- **Score Visualization** - Beautiful charts and metrics display
- **Email Notifications** - Real-time email alerts for important events
- **User Profiles** - Personalized user profiles with resume history

### Security Features
- Password hashing with bcryptjs
- JWT token authentication
- CORS protection
- Helmet security headers
- Role-based access control (Admin/User)

---

## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js >= 18.0.0
- **Framework:** Express.js 4.19.2
- **Database:** MongoDB (via Mongoose 8.4.1)
- **Authentication:** JWT (jsonwebtoken 9.0.2)
- **Password Hashing:** bcryptjs 2.4.3
- **File Upload:** Multer 1.4.5
- **Document Parsing:** 
  - PDF: pdf-parse 1.1.1
  - DOCX: mammoth 1.7.2
- **AI Integration:** OpenAI API 4.51.0
- **Email Service:** Nodemailer 8.0.11
- **Security:** 
  - Helmet 7.1.0 (HTTP headers)
  - CORS 2.8.5 (Cross-Origin)
- **Logging:** Morgan 1.10.0
- **Environment:** dotenv 16.4.5
- **Development:** Nodemon 3.1.3

### Frontend
- **Framework:** React 18.3.1
- **Build Tool:** Vite 5.2.11
- **Routing:** React Router DOM 6.23.1
- **HTTP Client:** Axios 1.7.2
- **Styling:** 
  - Tailwind CSS 3.4.4
  - PostCSS 8.4.38
  - Autoprefixer 10.4.19
- **Icons:** Lucide React 0.395.0
- **Language:** JavaScript (ES6+, JSX)

---

## 📁 Project Structure

```
ai-resume-grader/
├── backend/                          # Express.js backend API
│   ├── src/
│   │   ├── index.js                 # Application entry point
│   │   ├── config/
│   │   │   └── db.js                # MongoDB connection configuration
│   │   ├── controllers/
│   │   │   ├── adminController.js   # Admin operations
│   │   │   ├── authController.js    # Authentication logic
│   │   │   └── resumeController.js  # Resume processing
│   │   ├── middleware/
│   │   │   ├── auth.js              # JWT verification
│   │   │   ├── errorHandler.js      # Global error handling
│   │   │   └── upload.js            # File upload configuration
│   │   ├── models/
│   │   │   ├── Resume.js            # Resume schema
│   │   │   └── User.js              # User schema
│   │   ├── routes/
│   │   │   ├── adminRoutes.js       # Admin endpoints
│   │   │   ├── authRoutes.js        # Authentication endpoints
│   │   │   └── resumeRoutes.js      # Resume endpoints
│   │   ├── services/
│   │   │   ├── aiService.js         # OpenAI integration
│   │   │   ├── emailService.js      # Email notifications
│   │   │   └── extractorService.js  # Document parsing
│   │   └── uploads/                 # File storage directory
│   ├── package.json                 # Backend dependencies
│   └── .env.example                 # Environment variables template
│
├── frontend/                         # React.js frontend SPA
│   ├── src/
│   │   ├── main.jsx                 # React entry point
│   │   ├── App.jsx                  # Main app component
│   │   ├── index.css                # Global styles
│   │   ├── components/
│   │   │   ├── Footer.jsx           # Footer component
│   │   │   ├── LoadingSpinner.jsx   # Loading indicator
│   │   │   ├── Navbar.jsx           # Navigation bar
│   │   │   ├── ProgressCircular.jsx # Progress visualization
│   │   │   ├── ProtectedRoute.jsx   # Route protection
│   │   │   └── ScoreCards.jsx       # Score display cards
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Authentication context
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx   # Admin panel
│   │   │   ├── AnalysisResult.jsx   # Resume analysis display
│   │   │   ├── Dashboard.jsx        # User dashboard
│   │   │   ├── Home.jsx             # Landing page
│   │   │   ├── JobMatch.jsx         # Job matching page
│   │   │   ├── Login.jsx            # Login page
│   │   │   ├── NotFound.jsx         # 404 page
│   │   │   ├── Profile.jsx          # User profile
│   │   │   ├── Register.jsx         # Registration page
│   │   │   └── Upload.jsx           # Resume upload page
│   │   └── api/                     # API client configuration
│   ├── index.html                   # HTML template
│   ├── package.json                 # Frontend dependencies
│   ├── vite.config.js               # Vite configuration
│   ├── tailwind.config.js           # Tailwind CSS config
│   └── postcss.config.js            # PostCSS config
│
├── README.md                         # This file
├── UPLOAD_BUG_FIX.md               # Resume upload fix documentation
└── UPLOAD_FIX_COMPLETE.md          # Fix completion summary
```

---

## 📋 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm** v9.0.0 or higher (comes with Node.js)
- **MongoDB** (Local or MongoDB Atlas cloud account)
- **Git** ([Download](https://git-scm.com/))
- **OpenAI API Key** ([Get here](https://platform.openai.com/api-keys))
- **Email Service Credentials** (Gmail, SendGrid, etc.)

---

## 🚀 Installation & Setup

### Clone the Repository

```bash
git clone <repository-url>
cd ai-resume-grader
```

### Backend Setup

#### 1. Navigate to Backend Directory
```bash
cd backend
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Create Environment Configuration
```bash
cp .env.example .env
```

#### 4. Configure Environment Variables
Edit `.env` with your credentials:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/ai-resume-grader
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-resume-grader

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRY=7d

# OpenAI Configuration
OPENAI_API_KEY=sk-your_openai_api_key_here
OPENAI_MODEL=gpt-4

# Email Configuration
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# File Upload
MAX_FILE_SIZE=5242880  # 5MB in bytes
UPLOAD_DIR=./uploads
```

#### 5. Start Backend Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The backend will be available at `http://localhost:5000`

### Frontend Setup

#### 1. Navigate to Frontend Directory
```bash
cd frontend
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Create Environment Configuration
```bash
cp .env.example .env
```

#### 4. Configure Environment Variables
Edit `.env` with:

```env
VITE_API_BASE=http://localhost:5000/api
```

#### 5. Start Frontend Development Server
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

#### 6. Build for Production
```bash
npm run build
```

Output will be in the `dist/` directory

---

## 🏗 Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (React)                          │
│  Components → Pages → Context (Auth) → API Client (Axios)       │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTP/REST
┌────────────────────────▼────────────────────────────────────────┐
│                  Backend (Express.js)                            │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Routes → Middleware (Auth, Upload) → Controllers         │   │
│  └────┬────────────────────────────────────────────────────┘   │
│       │                                                         │
│  ┌────▼────────────────────────────────────────────────────┐   │
│  │ Services Layer                                           │   │
│  │ • aiService (OpenAI Integration)                         │   │
│  │ • extractorService (PDF/DOCX Parsing)                    │   │
│  │ • emailService (Notifications)                           │   │
│  └────┬─────────────────────────────────────────────────────┘   │
│       │                                                         │
│  ┌────▼────────────────────────────────────────────────────┐   │
│  │ Database Layer (Mongoose Models)                         │   │
│  │ • User (Authentication & Profile)                        │   │
│  │ • Resume (Resume Data & Analysis)                        │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
   ┌────▼────┐    ┌──────▼───────┐   ┌───▼────────┐
   │ MongoDB  │    │ OpenAI API   │   │ Email      │
   │ Database │    │ (GPT Models) │   │ Service    │
   └──────────┘    └──────────────┘   └────────────┘
```

### Data Flow

1. **User Upload** → Frontend sends resume file → Backend receives & stores
2. **File Processing** → extractorService parses PDF/DOCX → Text extracted
3. **AI Analysis** → Text sent to OpenAI → Returns scores & recommendations
4. **Database Storage** → Results saved to MongoDB
5. **Results Display** → Frontend fetches & displays analysis
6. **Email Notification** → User notified via email

---

## 🔌 Backend Documentation

### API Endpoints

#### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/register` | Register new user | ❌ |
| POST | `/login` | User login | ❌ |
| POST | `/refresh-token` | Refresh JWT token | ✅ |
| POST | `/logout` | Logout user | ✅ |

**Register Example:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Login Example:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}

# Response:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "6507...",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

#### Resume Routes (`/api/resumes`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/upload` | Upload & analyze resume | ✅ |
| GET | `/` | Get all user resumes | ✅ |
| GET | `/:id` | Get specific resume | ✅ |
| DELETE | `/:id` | Delete resume | ✅ |
| POST | `/:id/job-match` | Get job matches | ✅ |

**Upload Resume Example:**
```bash
POST /api/resumes/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
- file: <resume.pdf or resume.docx>
- jobTitle: "Senior Software Engineer" (optional)
```

#### Admin Routes (`/api/admin`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/stats` | Get system statistics | ✅ Admin |
| GET | `/users` | List all users | ✅ Admin |
| DELETE | `/users/:id` | Delete user | ✅ Admin |
| GET | `/logs` | View system logs | ✅ Admin |

### Database Models

#### User Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String ('user' or 'admin'),
  profileComplete: Boolean,
  resumes: [ObjectId], // References to Resume documents
  createdAt: Date,
  updatedAt: Date
}
```

#### Resume Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId, // Reference to User
  fileName: String,
  fileType: String ('pdf' or 'docx'),
  filePath: String,
  extractedText: String,
  
  // Analysis Results
  overallScore: Number (0-100),
  scores: {
    format: Number,
    content: Number,
    experience: Number,
    skills: Number,
    achievement: Number
  },
  
  feedback: {
    strengths: [String],
    improvements: [String],
    recommendations: [String]
  },
  
  jobMatches: [{
    jobTitle: String,
    matchPercentage: Number,
    requiredSkills: [String],
    missingSkills: [String]
  }],
  
  uploadedAt: Date,
  analyzedAt: Date,
  updatedAt: Date
}
```

### Core Services

#### aiService.js
- `analyzeResume(text)` - AI resume analysis
- `scoreResume(analysis)` - Calculate resume score
- `matchJobs(text, jobTitle)` - Find matching jobs
- `generateFeedback(analysis)` - Generate improvement suggestions

#### extractorService.js
- `extractFromPDF(filePath)` - Parse PDF files
- `extractFromDOCX(filePath)` - Parse DOCX files
- `cleanText(text)` - Clean extracted text

#### emailService.js
- `sendAnalysisEmail(user, results)` - Email analysis results
- `sendWelcomeEmail(user)` - Welcome new users
- `sendNotification(email, subject, message)` - Generic notifications

---

## 🎨 Frontend Documentation

### Pages

#### Home.jsx
- Landing page with feature overview
- Call-to-action buttons for registration/login
- Feature highlights and benefits

#### Register.jsx
- User registration form
- Email validation
- Password strength indicator
- Auto-login after registration

#### Login.jsx
- Email and password authentication
- Error handling and user feedback
- "Remember me" functionality
- Redirect to dashboard on success

#### Dashboard.jsx
- User resume history
- Recent analysis results
- Quick statistics
- Navigation to other features

#### Upload.jsx
- Resume file upload interface
- Drag-and-drop functionality
- File type validation
- Upload progress indicator
- Error handling for upload failures

#### AnalysisResult.jsx
- Display resume analysis scores
- Visual score representation
- Strengths and weaknesses
- Actionable recommendations
- Download report option

#### JobMatch.jsx
- Display job matching results
- Match percentage visualization
- Required vs. missing skills
- Recommendations for each job

#### AdminDashboard.jsx
- System statistics
- User management
- Resume analysis logs
- System health monitoring

#### Profile.jsx
- User profile information
- Edit profile details
- Resume history
- Account settings

#### NotFound.jsx
- 404 error page
- Navigation back to home

### Components

#### Navbar.jsx
- Top navigation bar
- User authentication status
- Navigation links based on role
- Logout functionality

#### Footer.jsx
- Footer information
- Links and copyright

#### LoadingSpinner.jsx
- Loading indicator
- Used during data fetching

#### ProgressCircular.jsx
- Circular progress visualization
- Score display component

#### ScoreCards.jsx
- Display individual scores
- Category breakdown visualization

#### ProtectedRoute.jsx
- Route protection for authenticated users
- Redirect to login if unauthorized
- Role-based access control

### Context & State Management

#### AuthContext.jsx
- Global authentication state
- User information storage
- Login/logout functionality
- Token management
- Role-based access checks

```javascript
// Usage in components
const { user, login, logout, isAuthenticated } = useContext(AuthContext);
```

### Routing

```
/                          → Home (public)
/register                  → Register (public)
/login                     → Login (public)
/dashboard                 → Dashboard (protected - user)
/upload                    → Upload (protected - user)
/analysis/:id              → Analysis Result (protected - user)
/job-match                 → Job Matching (protected - user)
/profile                   → User Profile (protected - user)
/admin                     → Admin Dashboard (protected - admin)
/*                         → NotFound (404)
```

---

## 🔐 Environment Configuration

### Backend .env Variables

```env
# Server
PORT=5000                              # Server port
NODE_ENV=development                   # Environment mode

# Database
MONGODB_URI=mongodb://...              # MongoDB connection string

# Authentication
JWT_SECRET=your_secret_key             # JWT signing key
JWT_EXPIRY=7d                          # Token expiration time

# AI Service
OPENAI_API_KEY=sk-...                  # OpenAI API key
OPENAI_MODEL=gpt-4                     # OpenAI model

# Email Service
EMAIL_SERVICE=gmail                    # Email provider
EMAIL_USER=your_email@gmail.com        # Sender email
EMAIL_PASSWORD=app_password            # App-specific password

# CORS
FRONTEND_URL=http://localhost:5173     # Frontend URL

# File Upload
MAX_FILE_SIZE=5242880                  # Max file size (bytes)
UPLOAD_DIR=./uploads                   # Upload directory
```

### Frontend .env Variables

```env
VITE_API_BASE=http://localhost:5000/api  # Backend API base URL
```

---

## 💡 Usage Guide

### For Users

1. **Register** - Create an account with email and password
2. **Upload Resume** - Navigate to upload page and select resume file
3. **Wait for Analysis** - AI analyzes your resume (1-2 minutes)
4. **View Results** - Check scores, feedback, and recommendations
5. **Job Matching** - Get AI-matched job positions based on resume
6. **Download Report** - Save analysis as PDF

### For Administrators

1. **Login** - Access admin dashboard
2. **View Statistics** - Monitor system usage and metrics
3. **Manage Users** - View, edit, or delete user accounts
4. **View Analytics** - Analyze resume submission patterns
5. **System Monitoring** - Check system health and logs

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Guidelines
- Follow ESLint rules
- Write clear commit messages
- Add comments for complex logic
- Test your changes locally

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🆘 Troubleshooting

### Common Issues

**Backend won't start**
- Check MongoDB connection string
- Verify Node.js version >= 18.0.0
- Check environment variables in .env

**Frontend build errors**
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear npm cache: `npm cache clean --force`

**Resume upload fails**
- Check file size (max 5MB)
- Verify file format (PDF or DOCX)
- Check backend upload directory permissions

**AI analysis not working**
- Verify OpenAI API key is valid
- Check API quota and billing
- Review OpenAI rate limits

---

## 📞 Support

For issues or questions, please:
1. Check existing issues in the repository
2. Create a new GitHub issue with detailed description
3. Include error messages and steps to reproduce

---

**Last Updated:** December 2024
**Version:** 1.0.0
