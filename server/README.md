# Mini CRM - Backend API

Express.js backend server for the Mini CRM application.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure your environment variables in `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/crm
JWT_SECRET=your_super_secret_key_here
PORT=5000
NODE_ENV=development
```

### Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

Server will run on `http://localhost:5000`

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "role": "admin"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "admin"
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword"
}

Response: 200 OK
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { ... }
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>

Response: 200 OK
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "admin"
}
```

### Lead Endpoints

#### Get All Leads
```
GET /api/leads?status=new&source=website&search=john&limit=20&page=1
Authorization: Bearer <token>

Response: 200 OK
{
  "leads": [
    {
      "_id": "...",
      "name": "John Smith",
      "email": "john.smith@example.com",
      "phone": "+1234567890",
      "company": "Acme Corp",
      "source": "website",
      "status": "new",
      "budget": 5000,
      "notes": [],
      "tags": ["urgent", "b2b"],
      "createdAt": "2024-01-26T10:30:00Z",
      "updatedAt": "2024-01-26T10:30:00Z"
    }
  ],
  "pagination": {
    "total": 100,
    "page": 1,
    "pages": 5
  }
}
```

#### Get Single Lead
```
GET /api/leads/:id
Authorization: Bearer <token>

Response: 200 OK
{ ... lead object ... }
```

#### Create Lead
```
POST /api/leads
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+1234567890",
  "company": "Tech Inc",
  "source": "website",
  "budget": 10000,
  "tags": ["enterprise", "urgent"]
}

Response: 201 Created
{ ... lead object ... }
```

#### Update Lead
```
PUT /api/leads/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "contacted",
  "budget": 15000,
  "tags": ["enterprise", "high-priority"]
}

Response: 200 OK
{ ... updated lead object ... }
```

#### Delete Lead
```
DELETE /api/leads/:id
Authorization: Bearer <token>

Response: 200 OK
{ "message": "Lead deleted successfully" }
```

#### Add Note to Lead
```
POST /api/leads/:id/notes
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "Called client, very interested in proposal"
}

Response: 200 OK
{ ... lead object with new note ... }
```

#### Get Lead Statistics
```
GET /api/leads/stats
Authorization: Bearer <token>

Response: 200 OK
{
  "totalLeads": 250,
  "newLeads": 50,
  "contactedLeads": 80,
  "convertedLeads": 75,
  "lostLeads": 45,
  "conversionRate": 30,
  "leadsBySource": [
    { "_id": "website", "count": 120 },
    { "_id": "email", "count": 80 },
    { "_id": "phone", "count": 30 },
    { "_id": "referral", "count": 20 }
  ]
}
```

## 🗄️ Database Schema

### User Schema
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['admin', 'user'], default: 'user'),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### Lead Schema
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  phone: String,
  company: String,
  source: String (enum: ['website', 'email', 'phone', 'referral', 'social_media', 'other']),
  status: String (enum: ['new', 'contacted', 'qualified', 'proposal_sent', 'converted', 'lost']),
  budget: Number,
  notes: [{
    content: String,
    createdBy: ObjectId (ref: User),
    createdAt: Date
  }],
  followUpDate: Date,
  lastContactedAt: Date,
  convertedAt: Date,
  assignedTo: ObjectId (ref: User),
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### How it works:
1. User registers or logs in
2. Server returns a JWT token
3. Client includes token in `Authorization: Bearer <token>` header
4. Server validates token on protected routes
5. Token expires after 7 days

### Token Structure:
```
Header.Payload.Signature

Payload contains:
{
  "id": "user_id",
  "email": "user@example.com",
  "role": "admin",
  "iat": 1234567890,
  "exp": 1234654290
}
```

## 🛡️ Error Handling

Standard HTTP status codes are used:

```
200 OK - Request successful
201 Created - Resource created
400 Bad Request - Invalid input
401 Unauthorized - Missing/invalid token
403 Forbidden - Access denied
404 Not Found - Resource not found
500 Internal Server Error - Server error
```

Error response format:
```json
{
  "message": "Error description"
}
```

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variables
- **cors** - Cross-origin requests
- **express-validator** - Input validation

## 🧪 Testing with Postman/cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "admin"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Create Lead (with token)
```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "company": "Acme",
    "source": "website"
  }'
```

## 📋 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/crm |
| JWT_SECRET | Secret for JWT signing | your_super_secret_key |
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |

## 🚀 Deployment

### Heroku Deployment
```bash
heroku create your-app-name
heroku config:set JWT_SECRET=your_secret_key
heroku config:set MONGODB_URI=your_mongodb_uri
git push heroku main
```

### Railway/Render Deployment
Follow provider-specific guides but ensure environment variables are set.

## 📞 Support

For issues and questions, please refer to the main README.md file.
