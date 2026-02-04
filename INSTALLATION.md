# Mini CRM - Installation Guide

This guide walks you through setting up the Mini CRM application for development.

## 📋 System Requirements

- **Windows/macOS/Linux** - Any operating system with Node.js support
- **Node.js** - Version 14.0 or higher ([Download](https://nodejs.org/))
- **MongoDB** - Either local installation or MongoDB Atlas cloud account ([MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **Git** - For version control ([Download](https://git-scm.com/))
- **Text Editor** - VS Code recommended ([Download](https://code.visualstudio.com/))

## 🔧 Step-by-Step Installation

### 1. Install Node.js and npm

**Windows:**
- Download installer from https://nodejs.org/
- Run the installer
- Follow the installation wizard
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

**macOS:**
```bash
# Using Homebrew
brew install node
```

**Linux:**
```bash
# Using apt (Ubuntu/Debian)
sudo apt update
sudo apt install nodejs npm

# Using yum (CentOS/RHEL)
sudo yum install nodejs npm
```

### 2. Install MongoDB

**Option A: Local MongoDB Installation**

**Windows:**
1. Download from https://www.mongodb.com/try/download/community
2. Run MSI installer
3. Choose "Run MongoDB as a Service"
4. Complete installation

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Note for later setup

### 3. Clone the Repository

```bash
git clone https://github.com/yourusername/mini-crm.git
cd mini-crm
```

### 4. Setup Backend

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your settings
# Windows:
notepad .env
# macOS/Linux:
nano .env
```

**Edit `.env` file:**
```env
# MongoDB local
MONGODB_URI=mongodb://localhost:27017/crm

# OR MongoDB Atlas (replace with your connection string)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crm

# JWT Secret (create a random string)
JWT_SECRET=your_super_secret_key_here_change_in_production

# Server port
PORT=5000

# Environment
NODE_ENV=development
```

**Generate JWT Secret:**
```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 5. Start Backend Server

Make sure MongoDB is running, then:

```bash
# From server directory
npm run dev
```

You should see:
```
MongoDB connected
Server running on port 5000
```

**Keep this terminal open!**

### 6. Setup Frontend

**In a new terminal:**

```bash
# Navigate to client directory from project root
cd client

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Verify .env content (usually already configured)
# Should contain:
# REACT_APP_API_URL=http://localhost:5000/api
```

### 7. Start Frontend Server

```bash
# From client directory
npm start
```

Browser will automatically open to `http://localhost:3000`

## ✅ Verification Checklist

- [ ] Node.js installed (`node --version` shows v14+)
- [ ] npm installed (`npm --version` shows v6+)
- [ ] MongoDB running (check service status)
- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 3000
- [ ] Can access http://localhost:3000 in browser
- [ ] Login page displays correctly

## 🎯 First Time Setup

1. **Create Test Account**
   - Click "Register" on the login page
   - Fill in details:
     - Name: Your Name
     - Email: your@email.com
     - Password: Something secure
     - Role: Admin
   - Click "Register"

2. **Create Sample Lead**
   - Click "+ New Lead"
   - Fill in sample data
   - Click "Create Lead"

3. **Test Features**
   - View lead in table
   - Click lead to view details
   - Add a follow-up note
   - Update status
   - Edit lead information

## 🚨 Troubleshooting Setup Issues

### Port Already in Use

**Port 5000 (Backend):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

**Port 3000 (Frontend):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### MongoDB Not Running

**Windows:**
```bash
# Check service
sc query MongoDB

# Start service
net start MongoDB
```

**macOS:**
```bash
# Start MongoDB
brew services start mongodb-community

# Check status
brew services list
```

**Linux:**
```bash
# Start service
sudo systemctl start mongodb

# Check status
sudo systemctl status mongodb
```

### CORS Error

If you see CORS error in browser:
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in client `.env`
- Restart frontend server

### Module not found

```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and lock file
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Database Connection Error

1. Check MongoDB is running
2. Verify `MONGODB_URI` in `.env`
3. For MongoDB Atlas:
   - Check IP whitelist
   - Verify username/password
   - Test connection string in MongoDB Compass

## 📚 Next Steps

1. Read the main [README.md](../README.md)
2. Review [Backend API](../server/README.md) documentation
3. Check [Frontend Guide](../client/README.md)
4. Explore the codebase
5. Make your first customization

## 🆘 Still Having Issues?

1. Check the troubleshooting section in README.md
2. Review error messages in terminal
3. Search similar issues on GitHub
4. Consult MongoDB documentation
5. Check Node.js/npm versions compatibility

## 💡 Development Tips

- Keep both terminal windows visible for debugging
- Use browser DevTools (F12) for frontend debugging
- Check backend logs in server terminal for API errors
- Use MongoDB Compass to view database directly
- Test API endpoints with Postman

---

**Next:** Follow the [Getting Started](../README.md#-quick-start) guide in the main README.md
