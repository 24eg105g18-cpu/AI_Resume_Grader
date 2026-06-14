# Backend - AI Resume Grader

Express.js REST API backend for the AI Resume Grader application. This service handles resume processing, AI analysis, user authentication, and file management.

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Directory Structure](#directory-structure)
- [Dependencies](#dependencies)
- [Configuration](#configuration)
- [API Documentation](#api-documentation)
- [Database Models](#database-models)
- [Services](#services)
- [Middleware](#middleware)
- [Error Handling](#error-handling)
- [Development](#development)

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Fill in environment variables
# Edit .env with your configurations

# Start development server
npm run dev

# Or start production server
npm start
```

Server will run on `http://localhost:5000`

---

## 📁 Directory Structure

```
backend/
├── src/
│   ├── index.js                    # Application entry point
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js       # Authentication logic
│   │   ├── resumeController.js     # Resume operations
│   │   └── adminController.js      # Admin operations
│   ├── middleware/
│   │   ├── auth.js                 # JWT verification
│   │   ├── errorHandler.js         # Global error handling
│   │   └── upload.js               # Multer configuration
│   ├── models/
│   │   ├── User.js                 # User schema
│   │   └── Resume.js               # Resume schema
│   ├── routes/
│   │   ├── authRoutes.js           # Auth endpoints
│   │   ├── resumeRoutes.js         # Resume endpoints
│   │   └── adminRoutes.js          # Admin endpoints
│   ├── services/
│   │   ├── aiService.js            # OpenAI integration
│   │   ├── emailService.js         # Email sending
│   │   └── extractorService.js     # Document parsing
│   └── uploads/                    # File storage directory
├── package.json
├── .env.example
└── README.md
```

---

## 📦 Dependencies

### Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^4.19.2 | Web framework |
| mongoose | ^8.4.1 | MongoDB ODM |
| jsonwebtoken | ^9.0.2 | JWT authentication |
| bcryptjs | ^2.4.3 | Password hashing |
| multer | ^1.4.5 | File uploads |
| openai | ^4.51.0 | AI integration |
| pdf-parse | ^1.1.1 | PDF parsing |
| mammoth | ^1.7.2 | DOCX parsing |
| nodemailer | ^8.0.11 | Email sending |
| cors | ^2.8.5 | CORS handling |
| helmet | ^7.1.0 | Security headers |
| morgan | ^1.10.0 | HTTP logging |
| dotenv | ^16.4.5 | Environment variables |

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| nodemon | ^3.1.3 | Auto-reload on changes |

---

## ⚙️ Configuration

### Environment Variables (.env)

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/ai-resume-grader
# or MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-resume-grader

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRY=7d

# OpenAI
OPENAI_API_KEY=sk-your_openai_api_key
OPENAI_MODEL=gpt-4

# Email Service (Gmail example)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password  # Use app password, not regular password

# CORS & Frontend
FRONTEND_URL=http://localhost:5173

# File Upload
MAX_FILE_SIZE=5242880  # 5MB in bytes
UPLOAD_DIR=./uploads
```

### Database Setup

#### Using MongoDB Atlas (Recommended)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create cluster and database
3. Get connection string
4. Update `MONGODB_URI` in .env

#### Using Local MongoDB
```bash
# On Windows
# Start MongoDB service in Services panel
# or run: mongod

# Connection string:
MONGODB_URI=mongodb://localhost:27017/ai-resume-grader
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 👤 Auth Endpoints

### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "650...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}

Response (200):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "650...",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

### Refresh Token
```
POST /auth/refresh-token
Authorization: Bearer <old_token>

Response (200):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Logout
```
POST /auth/logout
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 📄 Resume Endpoints

### Upload Resume
```
POST /resumes/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
- file: <resume.pdf or resume.docx> (required)
- jobTitle: "Senior Developer" (optional)

Response (201):
{
  "success": true,
  "resume": {
    "_id": "650...",
    "fileName": "resume.pdf",
    "fileType": "pdf",
    "uploadedAt": "2024-01-15T10:30:00Z",
    "status": "analyzing"
  },
  "message": "Resume uploaded. Analyzing..."
}
```

### Get All User Resumes
```
GET /resumes
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "resumes": [
    {
      "_id": "650...",
      "fileName": "resume.pdf",
      "overallScore": 85,
      "uploadedAt": "2024-01-15T10:30:00Z",
      "analyzedAt": "2024-01-15T10:35:00Z"
    }
  ]
}
```

### Get Resume Details
```
GET /resumes/:resumeId
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "resume": {
    "_id": "650...",
    "fileName": "resume.pdf",
    "fileType": "pdf",
    "extractedText": "...",
    "overallScore": 85,
    "scores": {
      "format": 90,
      "content": 85,
      "experience": 80,
      "skills": 88,
      "achievement": 82
    },
    "feedback": {
      "strengths": ["Clear structure", "Relevant experience"],
      "improvements": ["Add more metrics", "Include certifications"],
      "recommendations": ["Highlight achievements", "Use action verbs"]
    },
    "jobMatches": [
      {
        "jobTitle": "Senior Developer",
        "matchPercentage": 92,
        "requiredSkills": ["Node.js", "React"],
        "missingSkills": []
      }
    ]
  }
}
```

### Get Job Matches
```
POST /resumes/:resumeId/job-match
Authorization: Bearer <token>
Content-Type: application/json

{
  "jobTitle": "Senior Developer"
}

Response (200):
{
  "success": true,
  "matches": [
    {
      "jobTitle": "Senior Developer",
      "matchPercentage": 92,
      "requiredSkills": ["Node.js", "React", "MongoDB"],
      "missingSkills": ["Docker"],
      "recommendations": ["Learn Docker for better fit"]
    }
  ]
}
```

### Delete Resume
```
DELETE /resumes/:resumeId
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Resume deleted successfully"
}
```

---

## 👨‍💼 Admin Endpoints

### Get System Statistics
```
GET /admin/stats
Authorization: Bearer <admin_token>

Response (200):
{
  "success": true,
  "stats": {
    "totalUsers": 150,
    "totalResumes": 450,
    "averageScore": 82.5,
    "activeUsers": 45,
    "uploads": {
      "today": 12,
      "thisWeek": 85,
      "thisMonth": 320
    }
  }
}
```

### List All Users
```
GET /admin/users
Authorization: Bearer <admin_token>
Query: ?page=1&limit=20&search=john

Response (200):
{
  "success": true,
  "users": [
    {
      "_id": "650...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "resumeCount": 3,
      "createdAt": "2024-01-10T00:00:00Z"
    }
  ],
  "total": 150,
  "pages": 8
}
```

### Delete User
```
DELETE /admin/users/:userId
Authorization: Bearer <admin_token>

Response (200):
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## 💾 Database Models

### User Schema

```javascript
{
  _id: ObjectId,
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  profileComplete: {
    type: Boolean,
    default: false
  },
  resumes: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Resume'
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

### Resume Schema

```javascript
{
  _id: ObjectId,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fileName: String,
  fileType: {
    type: String,
    enum: ['pdf', 'docx'],
    required: true
  },
  filePath: String,
  extractedText: String,
  
  // AI Analysis Results
  overallScore: {
    type: Number,
    min: 0,
    max: 100
  },
  scores: {
    format: Number,
    content: Number,
    experience: Number,
    skills: Number,
    achievement: Number
  },
  
  // Feedback
  feedback: {
    strengths: [String],
    improvements: [String],
    recommendations: [String]
  },
  
  // Job Matching
  jobMatches: [{
    jobTitle: String,
    matchPercentage: Number,
    requiredSkills: [String],
    missingSkills: [String]
  }],
  
  uploadedAt: {
    type: Date,
    default: Date.now
  },
  analyzedAt: Date,
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

---

## 🔧 Services

### aiService.js

Handles all OpenAI AI interactions:

```javascript
// Analyze resume and get scores
const analysis = await aiService.analyzeResume(resumeText);

// Score individual categories
const scores = await aiService.scoreResume(analysis);

// Match resume to jobs
const matches = await aiService.matchJobs(resumeText, jobTitle);

// Generate improvement feedback
const feedback = await aiService.generateFeedback(analysis);
```

### extractorService.js

Handles document parsing:

```javascript
// Extract text from PDF
const text = await extractorService.extractFromPDF(filePath);

// Extract text from DOCX
const text = await extractorService.extractFromDOCX(filePath);

// Clean extracted text
const cleanedText = extractorService.cleanText(rawText);
```

### emailService.js

Handles email notifications:

```javascript
// Send analysis results email
await emailService.sendAnalysisEmail(user, results);

// Send welcome email
await emailService.sendWelcomeEmail(user);

// Send generic notification
await emailService.sendNotification(email, subject, message);
```

---

## 🛡️ Middleware

### auth.js

JWT authentication middleware:

```javascript
// Usage in routes:
router.post('/protected-route', auth, controller.method);

// Verifies JWT token
// Adds user info to req.user
// Supports role checking
```

### errorHandler.js

Global error handling middleware:

```javascript
// Usage at end of app.js:
app.use(errorHandler);

// Catches all errors
// Logs errors
// Sends appropriate responses
```

### upload.js

Multer file upload configuration:

```javascript
// Usage in routes:
router.post('/upload', upload.single('file'), controller.upload);

// Validates file type
// Sets file size limits
// Stores files in upload directory
```

---

## ⚠️ Error Handling

### Error Response Format

```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400
}
```

### Common Error Codes

| Status | Error | Reason |
|--------|-------|--------|
| 400 | Bad Request | Invalid input data |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists (e.g., email) |
| 413 | Payload Too Large | File size exceeds limit |
| 500 | Server Error | Unexpected error |

---

## 🔨 Development

### Scripts

```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Install dependencies
npm install
```

### Development Workflow

1. **Make changes** to source files in `src/`
2. **Nodemon** automatically restarts the server
3. **Test** using Postman, Thunder Client, or curl
4. **Check logs** in terminal output
5. **Fix errors** and repeat

### Testing with Curl

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"Test123!"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Test123!"}'

# Upload resume
curl -X POST http://localhost:5000/api/resumes/upload \
  -H "Authorization: Bearer <TOKEN>" \
  -F "file=@resume.pdf"
```

---

## 🐛 Troubleshooting

### MongoDB Connection Issues

**Error: "MongooseError: Cannot connect to MongoDB"**

- Check MongoDB is running
- Verify connection string in .env
- Check network/firewall settings
- For MongoDB Atlas: whitelist IP address

### OpenAI API Issues

**Error: "401 Invalid API Key"**

- Verify API key in .env
- Check API key is active
- Ensure quota is available

**Error: "429 Rate limit exceeded"**

- Wait before making new requests
- Check API usage

### File Upload Issues

**Error: "413 Payload Too Large"**

- Check file size (max 5MB)
- Increase `MAX_FILE_SIZE` in .env

**Error: "Unsupported file type"**

- Only PDF and DOCX supported
- Check file extension

---

## 📞 Support

For issues or questions:

1. Check error messages in terminal
2. Verify environment variables
3. Check database connection
4. Review API documentation above
5. Create an issue in GitHub

---

**Last Updated:** December 2024
**Version:** 1.0.0
