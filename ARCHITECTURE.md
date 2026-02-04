# Mini CRM - Complete System Architecture

## 🏗️ System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT BROWSER                          │
│                     (React.js Frontend)                          │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Login      │  │  Dashboard   │  │ Lead Detail  │          │
│  │   Register   │  │  Statistics  │  │ Add Notes    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTP/HTTPS
                         │ Axios Requests
                         │
    ┌────────────────────▼────────────────────┐
    │     API GATEWAY                         │
    │  CORS Configuration                     │
    │  Error Handling                         │
    └────────────────────┬────────────────────┘
                         │
    ┌────────────────────▼────────────────────┐
    │                                          │
    │        EXPRESS.JS BACKEND SERVER         │
    │        (Node.js Application)             │
    │                                          │
    │  ┌──────────────────────────────────┐   │
    │  │      Route Handlers               │   │
    │  │  ┌──────────┐  ┌──────────┐      │   │
    │  │  │ Auth API │  │ Lead API │      │   │
    │  │  └──────────┘  └──────────┘      │   │
    │  └────────────┬──────────────────────┘   │
    │               │                          │
    │  ┌────────────▼──────────────────────┐   │
    │  │      Middleware Layer              │   │
    │  │  ┌─────────────────────────────┐  │   │
    │  │  │  JWT Authentication         │  │   │
    │  │  │  Input Validation           │  │   │
    │  │  │  Error Handling             │  │   │
    │  │  └─────────────────────────────┘  │   │
    │  └────────────┬──────────────────────┘   │
    │               │                          │
    │  ┌────────────▼──────────────────────┐   │
    │  │      Business Logic Layer          │   │
    │  │  ┌──────────┐  ┌──────────┐      │   │
    │  │  │ Auth     │  │ Lead     │      │   │
    │  │  │ Controller│ │ Controller│     │   │
    │  │  └──────────┘  └──────────┘      │   │
    │  └────────────┬──────────────────────┘   │
    │               │                          │
    │  ┌────────────▼──────────────────────┐   │
    │  │      Data Access Layer             │   │
    │  │  ┌──────────┐  ┌──────────┐      │   │
    │  │  │ User     │  │ Lead     │      │   │
    │  │  │ Model    │  │ Model    │      │   │
    │  │  │(Mongoose)│  │(Mongoose)│      │   │
    │  │  └──────────┘  └──────────┘      │   │
    │  └────────────┬──────────────────────┘   │
    │               │                          │
    └───────────────┼──────────────────────────┘
                    │ MongoDB
                    │ Connection
                    │
    ┌───────────────▼──────────────────────┐
    │       MONGODB DATABASE                │
    │                                       │
    │  ┌──────────────────────────────┐    │
    │  │      Collections             │    │
    │  │  ┌─────────────────────────┐ │    │
    │  │  │ users (Accounts)        │ │    │
    │  │  │  - name                 │ │    │
    │  │  │  - email                │ │    │
    │  │  │  - password (hashed)    │ │    │
    │  │  │  - role                 │ │    │
    │  │  └─────────────────────────┘ │    │
    │  │  ┌─────────────────────────┐ │    │
    │  │  │ leads (Lead Data)       │ │    │
    │  │  │  - name                 │ │    │
    │  │  │  - email                │ │    │
    │  │  │  - status               │ │    │
    │  │  │  - notes[]              │ │    │
    │  │  │  - budget               │ │    │
    │  │  │  - tags[]               │ │    │
    │  │  └─────────────────────────┘ │    │
    │  └──────────────────────────────┘    │
    └───────────────────────────────────────┘
```

## 🔄 Data Flow Examples

### 1. User Registration Flow
```
User Input (Name, Email, Password)
    ↓
React Form → POST /api/auth/register
    ↓
Express Middleware (Validation)
    ↓
Auth Controller (Create User)
    ↓
User Model (Hash Password)
    ↓
MongoDB (Save User)
    ↓
JWT Token Generated
    ↓
Response with Token
    ↓
React Stores Token in localStorage
    ↓
Redirect to Dashboard
```

### 2. Create Lead Flow
```
User Fills Form (Name, Email, etc.)
    ↓
React Component Validates
    ↓
POST /api/leads with Token in Header
    ↓
JWT Middleware Validates Token
    ↓
Input Validation Middleware
    ↓
Lead Controller (createLead)
    ↓
Lead Model (Create Document)
    ↓
MongoDB Stores Lead
    ↓
Response with Lead Data
    ↓
React Updates UI (Table)
    ↓
Success Notification
```

### 3. Update Lead Status Flow
```
User Clicks Status Dropdown
    ↓
React Detects Change
    ↓
PUT /api/leads/:id with Updated Status
    ↓
JWT Validation
    ↓
Lead Controller (updateLead)
    ↓
Mongoose Updates Document
    ↓
Sets Updated Timestamps
    ↓
MongoDB Saves Changes
    ↓
Response with Updated Lead
    ↓
React Re-renders Component
    ↓
UI Shows New Status Badge
```

### 4. Add Note Flow
```
User Types Note in Textarea
    ↓
React State Updates
    ↓
User Clicks "Add Note"
    ↓
POST /api/leads/:id/notes
    ↓
Middleware Validates
    ↓
Note Added to Lead.notes Array
    ↓
createdBy User ID Stored
    ↓
Timestamp Recorded Automatically
    ↓
MongoDB Updates Array
    ↓
Response with Updated Lead
    ↓
React Refreshes Notes List
    ↓
New Note Appears with Timestamp
```

## 🔐 Authentication Flow

```
┌─────────────────────────────────────┐
│  User Submits Login Form            │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Server Receives Credentials        │
│  - Find User in Database            │
│  - Compare Passwords (bcryptjs)     │
└──────────────┬──────────────────────┘
               │
               ▼
        ┌──────────────┐
        │ Valid User?  │
        └──┬───────┬──┘
       YES│       │NO
          │       │
          ▼       ▼
    ┌─────────┐ ┌──────────┐
    │Generate │ │Return    │
    │JWT Token│ │Error 401 │
    └────┬────┘ └──────────┘
         │
         ▼
┌─────────────────────────────────────┐
│  Token Stored in Browser            │
│  localStorage.setItem('token', jwt) │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Subsequent Requests Include Token  │
│  Authorization: Bearer <token>      │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Server Middleware Validates Token  │
│  - Verify Signature                 │
│  - Check Expiration                 │
└──────────────┬──────────────────────┘
               │
        ┌──────┴──────┐
        │             │
       ▼              ▼
    ┌───────┐    ┌──────────┐
    │Valid  │    │Expired/  │
    │Continue   │Invalid    │
    └───────┘    │Return 401│
                 │Logout    │
                 └──────────┘
```

## 🎯 Component Hierarchy

```
App
├── Router Setup
│   ├── Login Route
│   │   └── Login Component
│   │       └── Form Input
│   │
│   ├── Register Route
│   │   └── Register Component
│   │       └── Form Input
│   │
│   ├── Protected Dashboard Route
│   │   └── Dashboard Component
│   │       ├── Navbar (User Info, Logout)
│   │       ├── Statistics Cards
│   │       │   ├── Total Leads
│   │       │   ├── New Leads
│   │       │   ├── Converted
│   │       │   └── Conversion Rate
│   │       ├── Filters
│   │       │   ├── Search Bar
│   │       │   ├── Status Filter
│   │       │   └── Source Filter
│   │       ├── Lead Form (Conditional)
│   │       │   └── Form Fields
│   │       └── Leads List Component
│   │           └── Table Row for Each Lead
│   │               └── Action Buttons (View, Delete)
│   │
│   └── Protected Lead Detail Route
│       └── LeadDetail Component
│           ├── Header (Name, Status Badge)
│           ├── Contact Info Card
│           ├── Lead Details Card
│           ├── Timeline Card
│           ├── Tags Section
│           ├── Edit Form (Conditional)
│           └── Notes Section
│               ├── Add Note Form
│               └── Notes List
│                   └── Note Item (Created By, Timestamp)
```

## 📊 API Endpoint Map

```
/api/auth
├── POST /register          → Create new user account
├── POST /login             → Login and get JWT token
└── GET /me                 → Get current user info

/api/leads
├── GET /                   → Get all leads (with filters, pagination)
├── GET /:id                → Get single lead details
├── POST /                  → Create new lead
├── PUT /:id                → Update lead information
├── DELETE /:id             → Delete lead
├── POST /:id/notes         → Add note to lead
└── GET /stats              → Get dashboard statistics
```

## 🗄️ Database Collections

### Users Collection
```
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin|user),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Leads Collection
```
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  company: String,
  source: String (enum),
  status: String (enum),
  budget: Number,
  notes: [
    {
      content: String,
      createdBy: ObjectId (ref: User),
      createdAt: Date
    }
  ],
  followUpDate: Date,
  lastContactedAt: Date,
  convertedAt: Date,
  assignedTo: ObjectId (ref: User),
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 Component Data Flow

```
Parent Component (Dashboard)
    │
    ├── State: leads, loading, filters
    │
    ├── useEffect: Fetch data on mount
    │
    ├── Pass Props to Child Components:
    │   │
    │   ├── StatisticsCard
    │   │   └── Props: statistics, loading
    │   │
    │   ├── LeadsList
    │   │   ├── Props: leads, loading, onDelete
    │   │   └── Internal: Map leads to table rows
    │   │
    │   ├── LeadForm
    │   │   ├── Props: onSubmit, onCancel
    │   │   └── Internal: Form state, validation
    │   │
    │   └── Filter Components
    │       ├── Search input
    │       ├── Status select
    │       └── Source select
    │
    └── Event Handlers:
        ├── handleSearchChange
        ├── handleFilterChange
        ├── handleCreateLead
        └── handleDeleteLead
```

## 🔄 State Management Pattern

```
Component State (React Hooks)
    │
    ├── leads: []           → Lead data from API
    ├── loading: false      → Loading indicator
    ├── error: null         → Error messages
    ├── message: null       → Success messages
    ├── showForm: false     → Show/hide form
    ├── searchTerm: ""      → Search input
    ├── statusFilter: ""    → Status filter
    └── sourceFilter: ""    → Source filter

State Updates via:
    │
    ├── useEffect Hooks     → Fetch data when dependencies change
    ├── Event Handlers      → User interactions
    └── API Responses       → Success/error updates
```

## 🎯 Routing Structure

```
/ (Protected)
└── Dashboard
    ├── No URL change when viewing leads
    ├── Leads table shown
    ├── Filters available

/leads/:id (Protected)
└── LeadDetail
    ├── Full lead information
    ├── Edit capability
    ├── Notes section
    └── Status updates

/login (Public)
└── Login Form

/register (Public)
└── Registration Form

All other routes → Redirect based on auth status
```

## 🔐 Security Layers

```
Request Flow Security:
    │
    ├── CORS Check
    │   └── Allowed origins configured
    │
    ├── Request Validation
    │   ├── Content-Type check
    │   └── JSON parse validation
    │
    ├── Authentication (for protected routes)
    │   ├── Token extraction from header
    │   ├── JWT signature verification
    │   └── Token expiration check
    │
    ├── Input Validation
    │   ├── Required fields check
    │   ├── Email format validation
    │   ├── Data type validation
    │   └── Length restrictions
    │
    ├── Business Logic
    │   ├── Authorization checks
    │   └── Data consistency checks
    │
    ├── Database Query
    │   ├── Mongoose schema validation
    │   └── Database constraints
    │
    └── Response
        ├── Error handling
        ├── Safe error messages
        └── No sensitive data leak
```

## 📈 Scaling Considerations

```
Current Architecture:
    Single Node.js Server
    Single MongoDB Instance
    Client-side state management

Scalable To:
    ├── Load Balancer
    │   └── Multiple Node.js Servers
    │
    ├── MongoDB Replica Set
    │   └── Database failover
    │
    ├── Caching Layer
    │   └── Redis for session/data caching
    │
    ├── CDN
    │   └── Static asset delivery
    │
    ├── Message Queue
    │   └── Async job processing
    │
    └── Microservices
        ├── Auth Service
        ├── Lead Service
        └── Analytics Service
```

## 📊 Performance Optimizations

```
Current Implementations:
    ├── Database Indexes
    │   ├── Email index (unique)
    │   ├── Status index
    │   └── CreatedAt index (sorting)
    │
    ├── Pagination
    │   └── Limit results per request
    │
    ├── Frontend Optimization
    │   ├── React lazy loading
    │   └── Conditional rendering
    │
    └── API Optimization
        ├── Selective field querying
        ├── Response compression ready
        └── Connection pooling ready

Future Optimizations:
    ├── Response caching
    ├── Request debouncing
    ├── Image optimization
    ├── Code splitting
    └── Service workers
```

---

This architecture supports a real-world CRM system handling thousands of leads efficiently and securely!
