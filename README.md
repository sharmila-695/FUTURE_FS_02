# Mini CRM - Client Lead Management System

A full-stack Client Lead Management System (Mini CRM) built with the MERN stack. This tool helps businesses track, manage, and convert incoming leads from website contact forms into customers.

![Status Badge](https://img.shields.io/badge/status-active-success)
![Node Version](https://img.shields.io/badge/node-%3E%3D14-brightgreen)
![React Version](https://img.shields.io/badge/react-18.2.0-blue)

## 🎯 Features

### Core Features
- ✅ **Lead Management** - Create, read, update, and delete leads
- ✅ **Lead Status Tracking** - Track lead progress (New → Contacted → Converted)
- ✅ **Follow-up Notes** - Add and track follow-up notes for each lead
- ✅ **Lead Search & Filter** - Search by name, email, company; filter by status and source
- ✅ **Contact Information** - Store name, email, phone, company details
- ✅ **Admin Authentication** - Secure login system with JWT tokens
- ✅ **Dashboard Analytics** - View key metrics (total leads, conversion rates)

### Advanced Features
- 📊 **Statistics Dashboard** - Real-time analytics and conversion metrics
- 🏷️ **Tags & Categorization** - Tag leads for better organization
- 💰 **Budget Tracking** - Track potential deal values
- 👤 **Team Assignment** - Assign leads to team members
- 📅 **Timestamp Tracking** - Automatic tracking of creation and conversion dates
- 🔔 **Follow-up Reminders** - Set follow-up dates for leads
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices

## 🛠️ Tech Stack

### Frontend
- **React.js** 18.2.0 - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Development Tools
- **Git** - Version control
- **VS Code** - Code editor
- **Nodemon** - Development server auto-reload

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB (local or cloud) - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Git - [Download](https://git-scm.com/downloads)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/mini-crm.git
cd mini-crm
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd server
npm install
```

#### Configure Environment Variables
Create a `.env` file in the server directory:
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```env
MONGODB_URI=mongodb://localhost:27017/crm
JWT_SECRET=your_super_secret_key_here
PORT=5000
NODE_ENV=development
```

#### Start MongoDB
Make sure MongoDB is running on your system:

**Windows (if installed locally):**
```bash
mongod
```

**Using MongoDB Atlas (Cloud):**
Update `MONGODB_URI` in `.env` to your MongoDB Atlas connection string.

#### Start Backend Server
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

In a new terminal, navigate to the client directory:

```bash
cd client
npm install
```

#### Configure Environment Variables
Create a `.env` file in the client directory:
```bash
cp .env.example .env
```

The default configuration should work:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

#### Start React Development Server
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### 4. Access the Application

1. Open your browser and go to `http://localhost:3000`
2. Create a new account or login
3. Start managing leads!

## 📚 Usage Guide

### Creating a Lead

1. Click the **"+ New Lead"** button on the dashboard
2. Fill in the lead information:
   - **Name** (required) - Lead's full name
   - **Email** (required) - Contact email
   - **Phone** - Contact phone number
   - **Company** - Company name
   - **Source** - Where the lead came from
   - **Status** - Current lead status
   - **Budget** - Potential deal value
   - **Tags** - Custom tags for categorization

3. Click **"Create Lead"** to save

### Managing Leads

#### View All Leads
- See a complete list of all leads on the dashboard
- Leads are sorted by creation date (newest first)

#### Search & Filter
- **Search Box** - Search by name, email, or company
- **Status Filter** - Filter leads by status
- **Source Filter** - Filter leads by source
- Filters work together for powerful searching

#### Update Lead Status
- Click on a lead to view details
- Select a new status from the dropdown
- Status options:
  - **New** - Recently added lead
  - **Contacted** - You've reached out to the lead
  - **Qualified** - Lead is interested and qualified
  - **Proposal Sent** - You've sent a proposal
  - **Converted** - Lead became a customer
  - **Lost** - Lead chose a competitor

#### Add Follow-up Notes
1. Click on a lead to view details
2. Scroll to "Follow-up Notes" section
3. Enter your note in the text area
4. Click **"Add Note"**
5. Notes are timestamped with user information

#### Edit Lead Information
1. Click on a lead to view details
2. Click the **"Edit"** button
3. Modify the information
4. Click **"Update Lead"** to save

#### Delete a Lead
1. Click the **"Delete"** button (either from dashboard or lead detail page)
2. Confirm the deletion

### Viewing Analytics

The dashboard shows key metrics:
- **Total Leads** - Total number of leads in the system
- **New Leads** - Leads with "New" status
- **Contacted** - Leads you've reached out to
- **Converted** - Customers acquired
- **Lost** - Leads that didn't convert
- **Conversion Rate** - Percentage of leads converted

## 🏗️ Project Structure

```
mini-crm/
├── server/                 # Backend
│   ├── models/            # Database schemas
│   │   ├── User.js        # User model
│   │   └── Lead.js        # Lead model
│   ├── controllers/       # Business logic
│   │   ├── authController.js
│   │   └── leadController.js
│   ├── routes/            # API routes
│   │   ├── auth.js
│   │   └── leads.js
│   ├── middleware/        # Express middleware
│   │   └── auth.js
│   ├── server.js          # Entry point
│   ├── package.json
│   └── .env
│
├── client/                 # Frontend
│   ├── public/            # Static files
│   │   └── index.html
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── LeadForm.js
│   │   │   ├── LeadsList.js
│   │   │   ├── StatisticsCard.js
│   │   │   └── ProtectedRoute.js
│   │   ├── pages/         # Page components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   └── LeadDetail.js
│   │   ├── services/      # API services
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env
│
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Leads
- `GET /api/leads` - Get all leads (with filtering/pagination)
- `GET /api/leads/:id` - Get lead by ID
- `POST /api/leads` - Create new lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead
- `POST /api/leads/:id/notes` - Add note to lead
- `GET /api/leads/stats` - Get lead statistics

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes requiring authentication
- Secure token storage in localStorage
- CORS configuration
- Input validation

## 🧪 Testing the Application

### Test Account
You can create your own account or test with default credentials:
```
Email: test@example.com
Password: password123
```

### Sample Data
After logging in, create a few sample leads to test:
1. Fill in the form with sample data
2. Create leads from different sources
3. Update their statuses
4. Add follow-up notes
5. View analytics

## 🚀 Deployment

### Backend Deployment (Heroku example)
```bash
cd server
heroku create your-app-name
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri
git push heroku main
```

### Frontend Deployment (Vercel example)
```bash
cd client
vercel deploy
```

## 📖 MongoDB Setup

### Local MongoDB
1. Download MongoDB Community from https://www.mongodb.com/try/download/community
2. Install and run the MongoDB service
3. Verify connection: `mongosh` in terminal

### MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `.env` with your connection string

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💡 Future Enhancements

- Email notifications for new leads
- SMS integration for follow-ups
- Lead scoring system
- Automated lead assignment
- Sales pipeline visualization
- Export to CSV/PDF
- Custom fields
- Role-based access control
- Batch operations
- Integration with email services

## 🆘 Troubleshooting

### Port already in use
```bash
# Find process on port 5000
lsof -i :5000
# Kill the process
kill -9 <PID>
```

### MongoDB connection error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify IP whitelist in MongoDB Atlas

### React not connecting to backend
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in `.env`
- Check CORS settings in backend

### Dependencies issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the code comments
3. Open an issue on GitHub

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [JWT Authentication](https://jwt.io/)

---

**Built with ❤️ for lead management**

*This Mini CRM demonstrates real-world full-stack development patterns used by agencies, freelancers, and startups worldwide.*
