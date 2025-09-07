# AY Rwanda Backend API Documentation

## 🚀 Overview
Complete REST API for the Adventist Youth Rwanda website with comprehensive features for youth ministry management.

**Base URL**: `http://localhost:5001/api`
**Version**: 2.0.0

---

## 📚 Core Content APIs

### 🎯 Events API (`/api/events`)
Manage youth events, camps, and activities.


```http
GET    /api/events          # Get all events
GET    /api/events/:id      # Get event by ID
POST   /api/events          # Create new event
PUT    /api/events/:id      # Update event
DELETE /api/events/:id      # Delete event
```

**Event Object Structure:**
```json
{
  "id": "string",
  "title": "Youth Leadership Camp",
  "description": "Leadership development program",
  "date": "2025-01-15",
  "location": "Kigali",
  "image": "url",
  "category": "leadership",
  "maxParticipants": 50,
  "registrationDeadline": "2025-01-10",
  "status": "upcoming"
}
```

### 📢 Announcements API (`/api/announcements`)
Manage important announcements and news.

```http
GET    /api/announcements          # Get all announcements
GET    /api/announcements/:id      # Get announcement by ID
POST   /api/announcements          # Create announcement
PUT    /api/announcements/:id      # Update announcement
DELETE /api/announcements/:id      # Delete announcement
```

### 🙏 Devotions API (`/api/devotions`)
Manage daily devotions and spiritual content.

```http
GET    /api/devotions          # Get all devotions
GET    /api/devotions/:id      # Get devotion by ID
GET    /api/devotions/daily    # Get today's devotion
POST   /api/devotions          # Create devotion
PUT    /api/devotions/:id      # Update devotion
DELETE /api/devotions/:id      # Delete devotion
```

### 📖 Bible Verses API (`/api/verses`)
Manage daily Bible verses and scripture.

```http
GET    /api/verses          # Get all verses
GET    /api/verses/:id      # Get verse by ID
GET    /api/verses/daily    # Get today's verse
POST   /api/verses          # Create verse
PUT    /api/verses/:id      # Update verse
DELETE /api/verses/:id      # Delete verse
```

---

## 👥 User Management APIs

### 🔐 Users API (`/api/users`)
User authentication, registration, and profile management.

```http
# Authentication
POST   /api/users/login     # User login
POST   /api/users/register  # User registration

# Profile Management
GET    /api/users/profile   # Get user profile
PUT    /api/users/profile   # Update user profile

# Admin Routes (Protected)
GET    /api/users           # Get all users
GET    /api/users/:id       # Get user by ID
POST   /api/users           # Create user
PUT    /api/users/:id       # Update user
DELETE /api/users/:id       # Delete user
```

**User Object Structure:**
```json
{
  "id": "string",
  "username": "string",
  "email": "string",
  "firstName": "string",
  "lastName": "string",
  "role": "youth|leader|admin",
  "club": "string",
  "phone": "string",
  "dateOfBirth": "date",
  "profileImage": "url"
}
```

---

## 🏃‍♂️ Community Features APIs

### 🎪 Clubs API (`/api/clubs`)
Manage youth clubs and activities.

```http
# Public Routes
GET    /api/clubs                    # Get all clubs
GET    /api/clubs/:id                # Get club by ID
GET    /api/clubs/:id/members        # Get club members
GET    /api/clubs/:id/activities     # Get club activities

# Admin Routes (Protected)
POST   /api/clubs                    # Create club
PUT    /api/clubs/:id                # Update club
DELETE /api/clubs/:id                # Delete club
POST   /api/clubs/:id/members        # Add member to club
DELETE /api/clubs/:id/members/:memberId  # Remove member
```

**Club Object Structure:**
```json
{
  "id": "string",
  "name": "Pathfinders",
  "description": "Youth development club",
  "ageRange": "10-15",
  "meetingTime": "Saturdays 2:00 PM",
  "location": "Church Hall",
  "leader": "string",
  "members": ["array"],
  "activities": ["array"],
  "image": "url"
}
```

### 📝 Event Registrations API (`/api/registrations`)
Manage event registrations and approvals.

```http
# Public Routes
POST   /api/registrations                    # Register for event
GET    /api/registrations/user/:userId       # Get user registrations

# Admin Routes (Protected)
GET    /api/registrations                    # Get all registrations
GET    /api/registrations/stats              # Get registration statistics
GET    /api/registrations/event/:eventId     # Get registrations for event
GET    /api/registrations/:id                # Get registration by ID
PUT    /api/registrations/:id                # Update registration
DELETE /api/registrations/:id                # Delete registration
PUT    /api/registrations/:id/approve        # Approve registration
PUT    /api/registrations/:id/reject         # Reject registration
```

**Registration Object Structure:**
```json
{
  "id": "string",
  "eventId": "string",
  "userId": "string",
  "status": "pending|approved|rejected",
  "registrationDate": "date",
  "emergencyContact": {
    "name": "string",
    "phone": "string",
    "relationship": "string"
  },
  "specialNeeds": "string",
  "dietaryRestrictions": "string"
}
```

---

## 📚 Resource Management APIs

### 📖 Library API (`/api/library`)
Manage books, resources, and categories.

```http
# Public Routes
GET    /api/library                    # Get all books
GET    /api/library/search             # Search books
GET    /api/library/featured           # Get featured books
GET    /api/library/today-lesson       # Get today's lesson
GET    /api/library/categories         # Get book categories
GET    /api/library/categories/:categoryId  # Get books by category
GET    /api/library/:id                # Get book by ID

# Admin Routes (Protected)
POST   /api/library                    # Create book
PUT    /api/library/:id                # Update book
DELETE /api/library/:id                # Delete book
POST   /api/library/categories         # Create category
PUT    /api/library/categories/:id     # Update category
DELETE /api/library/categories/:id     # Delete category
```

**Book Object Structure:**
```json
{
  "id": "string",
  "title": "string",
  "author": "string",
  "description": "string",
  "category": "string",
  "isbn": "string",
  "pages": "number",
  "language": "string",
  "coverImage": "url",
  "pdfUrl": "url",
  "featured": "boolean",
  "available": "boolean"
}
```

---

## 📞 Communication APIs

### 📧 Contact API (`/api/contact`)
Handle contact form submissions and inquiries.

```http
# Public Routes
POST   /api/contact                    # Submit contact form

# Admin Routes (Protected)
GET    /api/contact                    # Get all contacts
GET    /api/contact/stats              # Get contact statistics
GET    /api/contact/:id                # Get contact by ID
PUT    /api/contact/:id                # Update contact
DELETE /api/contact/:id                # Delete contact
PUT    /api/contact/:id/read           # Mark as read
PUT    /api/contact/:id/replied        # Mark as replied
```

**Contact Object Structure:**
```json
{
  "id": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "subject": "string",
  "message": "string",
  "status": "new|read|replied",
  "submittedAt": "date",
  "readAt": "date",
  "repliedAt": "date"
}
```

---

## 🔒 Authentication & Security

### JWT Token Structure
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "24h",
  "user": {
    "id": "string",
    "username": "string",
    "role": "string"
  }
}
```

### Protected Routes
- All POST, PUT, DELETE operations require authentication
- Admin routes require admin role
- User profile routes require user authentication

---

## 📊 Response Formats

### Success Response
```json
{
  "success": true,
  "data": {},
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

### Pagination Response
```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Variables
Create `.env` file:
```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
JWT_SECRET=your_jwt_secret_here
```

### 3. Start Server
```bash
npm run dev
```

### 4. Test API
```bash
curl http://localhost:5000/api/health
```

---

## 🔧 Development Features

- **CORS Enabled**: Frontend integration ready
- **Helmet Security**: Security headers
- **Morgan Logging**: Request logging
- **Error Handling**: Comprehensive error management
- **Input Validation**: Request validation
- **Rate Limiting**: API protection (configurable)

---

## 📈 Future Enhancements

- **Real-time Notifications**: WebSocket integration
- **File Upload**: Image and document management
- **Email Integration**: Automated email responses
- **Analytics**: Usage statistics and insights
- **Mobile App API**: Mobile-specific endpoints
- **Multi-language**: Internationalization support
