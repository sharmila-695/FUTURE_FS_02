# 🚀 Mini CRM - Quick Start Guide

Welcome to your complete Mini CRM system! This guide will get you up and running in minutes.

## ⚡ 5-Minute Quick Start

### Step 1: Install MongoDB
Choose one:
- **Local**: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- **Cloud**: Use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)

### Step 2: Backend Setup
```bash
cd server
npm install
cp .env.example .env

# Edit .env and set:
# MONGODB_URI=mongodb://localhost:27017/crm
# JWT_SECRET=your_random_secret_key

npm run dev
```

You'll see: "Server running on port 5000"

### Step 3: Frontend Setup (New Terminal)
```bash
cd client
npm install
npm start
```

Browser will open to http://localhost:3000

### Step 4: Create Account & Test
1. Click "Register"
2. Fill in details and create account
3. Create a test lead
4. Explore all features!

**Done! Your CRM is running! 🎉**

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [README.md](./README.md) | Complete project overview |
| [INSTALLATION.md](./INSTALLATION.md) | Detailed setup instructions |
| [GITHUB_SETUP.md](./GITHUB_SETUP.md) | Push to GitHub guide |
| [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) | Project details & features |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute |
| [server/README.md](./server/README.md) | Backend API docs |
| [client/README.md](./client/README.md) | Frontend guide |

## 🎯 Key Features to Try

1. **Create Lead** - Add a new lead from contact form
2. **Search** - Find leads by name, email, or company
3. **Filter** - View leads by status or source
4. **Update Status** - Track lead progression
5. **Add Notes** - Track follow-ups and conversations
6. **View Analytics** - See conversion metrics

## 🔧 Troubleshooting

### Issue: Port 5000 in use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Issue: MongoDB not connecting
- Ensure MongoDB is running
- Check connection string in `.env`
- For Atlas: verify IP whitelist

### Issue: Dependencies not installing
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📁 Important Files

**Backend:**
- `server/server.js` - Main server
- `server/models/Lead.js` - Lead database schema
- `server/routes/leads.js` - Lead API endpoints

**Frontend:**
- `client/src/pages/Dashboard.js` - Main page
- `client/src/components/LeadsList.js` - Leads table
- `client/src/services/api.js` - API client

## 🌐 API Testing

Test API with curl:
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Create Lead (replace TOKEN with your token)
curl -X POST http://localhost:5000/api/leads \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com"}'
```

## 💾 Database

### MongoDB Collections
- **users** - User accounts
- **leads** - Lead information

### Sample Lead
```javascript
{
  "name": "Acme Corporation",
  "email": "contact@acme.com",
  "phone": "+1234567890",
  "company": "Acme Inc",
  "source": "website",
  "status": "new",
  "budget": 50000,
  "tags": ["enterprise", "urgent"],
  "notes": []
}
```

## 🎓 What You'll Learn

- Full-stack development (MERN)
- REST API design
- JWT authentication
- React components
- Database design
- Git workflow

## 🚀 Next Steps

1. ✅ Get the app running
2. ✅ Create test data
3. ✅ Explore all features
4. ✅ Read documentation
5. ⬜ Customize styling
6. ⬜ Add new features
7. ⬜ Deploy to production
8. ⬜ Push to GitHub

## 🎨 Customization Ideas

- Change color scheme in CSS
- Add company logo
- Customize email templates
- Add more lead fields
- Create custom reports
- Add SMS notifications

## 📊 Project Stats

- **Backend**: 350+ lines of code
- **Frontend**: 800+ lines of code
- **Documentation**: 1500+ lines
- **Total Files**: 40+
- **Features**: 20+

## 💡 Tips

- Use browser DevTools (F12) to debug
- Check browser console for errors
- Check terminal for API logs
- Use Postman to test API endpoints
- Read code comments for insights

## 🆘 Need Help?

1. Check the documentation files
2. Review code comments
3. Check browser console for errors
4. Check terminal for API logs
5. Verify MongoDB is running

## 🌟 Features Overview

### Lead Management
- ✅ Create, read, update, delete leads
- ✅ Track lead status (6 stages)
- ✅ Store contact information
- ✅ Track budget/deal value
- ✅ Tag leads for organization

### Communication
- ✅ Add timestamped notes
- ✅ Track contact history
- ✅ Set follow-up dates
- ✅ View conversation timeline

### Organization
- ✅ Search across all fields
- ✅ Filter by status/source
- ✅ Pagination support
- ✅ Custom tags

### Analytics
- ✅ Total leads count
- ✅ Status breakdown
- ✅ Conversion rate
- ✅ Leads by source

### Security
- ✅ User authentication
- ✅ JWT tokens
- ✅ Protected routes
- ✅ Password hashing

## 🎯 Daily Workflow

1. **Morning**: Check dashboard for new leads
2. **Review**: View leads by status
3. **Action**: Update status of contacted leads
4. **Follow-up**: Add notes from conversations
5. **Reporting**: Review conversion metrics

## 📈 Success Metrics

Track your sales with:
- Total leads
- Conversion rate
- Leads by source
- New leads daily
- Follow-ups completed

## 🎉 Congratulations!

You now have a professional CRM system ready to manage your business leads!

---

**Quick Links:**
- 📖 [Full Documentation](./README.md)
- 🔧 [Backend API](./server/README.md)
- ⚛️ [Frontend Guide](./client/README.md)
- 🐙 [GitHub Setup](./GITHUB_SETUP.md)
- 📝 [Installation](./INSTALLATION.md)

**Built with**: React • Node.js • Express • MongoDB • ❤️
