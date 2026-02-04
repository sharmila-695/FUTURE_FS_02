# 🚀 Quick Verification & Testing Guide

## Pre-Flight Checklist

### 1. Environment Variables ✅
Check that both `.env` files are properly configured:

**Server (`server/.env`):**
```bash
MONGODB_URI=mongodb://localhost:27017/crm
JWT_SECRET=your-secret-key
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

**Client (`client/.env`):**
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

### 2. Database Setup ✅
Ensure MongoDB is running:
```bash
# Local MongoDB
mongod

# Or using MongoDB Atlas
# Update MONGODB_URI in .env with Atlas connection string
```

### 3. Dependencies Installation ✅

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

## Starting the Application

### Start Backend Server
```bash
cd server
npm run dev
```
Expected output:
```
[✓] MongoDB connected
[✓] Server running on port 5000 (development)
```

### Start Frontend (in new terminal)
```bash
cd client
npm start
# or
npm run dev
```
Expected output:
```
Compiled successfully!

You can now view crm-client in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

## Testing the Application

### 1. Authentication Flow

**Register New Account:**
1. Go to http://localhost:3000
2. Click "Register" (if no account exists)
3. Fill form with:
   - Name: Test User
   - Email: test@example.com
   - Password: Test123456 (must have uppercase, lowercase, number)
4. Click Register
5. Should redirect to Dashboard

**Login:**
1. Go to http://localhost:3000/login
2. Email: test@example.com
3. Password: Test123456
4. Click Login

### 2. Lead Management

**Create Lead:**
1. Click "+ New Lead" button
2. Fill form:
   - Name: John Doe
   - Email: john@example.com
   - Phone: (555) 123-4567
   - Company: ACME Corp
   - Source: website
3. Click "Create Lead"
4. Should show success message
5. Lead appears in list

**View Lead Details:**
1. Click on lead name in table
2. Should show full lead details
3. Can add notes
4. Can update status

**Update Lead:**
1. Click on lead to view details
2. Edit any field
3. Status can be changed (new → contacted → qualified → proposal_sent → converted/lost)
4. Click Save
5. Changes reflected in list

**Delete Lead:**
1. In lead list, click "Delete"
2. Confirm deletion
3. Lead removed from list

### 3. Filtering & Search

**Search:**
1. Type in search box: "john"
2. Should filter leads by name, email, or company
3. Clear search to show all

**Status Filter:**
1. Select "Contacted" from Status dropdown
2. Should show only contacted leads
3. Select "All Statuses" to reset

**Source Filter:**
1. Select "Email" from Source dropdown
2. Should show only email leads
3. Select "All Sources" to reset

### 4. Statistics Dashboard
1. Dashboard shows:
   - Total Leads
   - New Leads
   - Contacted Leads
   - Qualified Leads
   - Converted Leads
   - Lost Leads
   - Conversion Rate
   - Leads by Source

### 5. Error Handling

**Test Validation:**
1. Try creating lead with invalid email
2. Should show error: "Valid email is required"

**Test Rate Limiting:**
1. Make 5+ login attempts with wrong password
2. Should show: "Too many login attempts"

**Test Duplicate Prevention:**
1. Create two leads with same email
2. Should show: "Lead with this email already exists"

## API Testing

### Using Curl or Postman

**Get Authorization Token:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123456"}'
```

Response:
```json
{
  "status": "success",
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {...}
}
```

**Get All Leads:**
```bash
curl -X GET http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Create Lead:**
```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Jane Doe",
    "email":"jane@example.com",
    "phone":"(555)987-6543",
    "company":"Tech Inc",
    "source":"website"
  }'
```

**Get Statistics:**
```bash
curl -X GET http://localhost:5000/api/leads/stats \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Performance Testing

### 1. Large Dataset Test
```bash
# Create 100+ leads
for i in {1..100}; do
  curl -X POST http://localhost:5000/api/leads \
    -H "Authorization: Bearer YOUR_TOKEN" \
    -H "Content-Type: application/json" \
    -d "{\"name\":\"Lead $i\",\"email\":\"lead$i@example.com\"}"
done
```

### 2. Pagination Test
Visit: `http://localhost:5000/api/leads?page=2&limit=20`

### 3. Search Performance
Visit: `http://localhost:5000/api/leads?search=john`

## Database Verification

### Run Migrations
```bash
cd server
node scripts/migrate.js
```

Expected output:
```
Connected to MongoDB
Running migrations...
Migration 1: Adding userId to leads without it...
✓ Updated X leads with userId
Migration 2: Creating database indexes...
✓ Indexes synchronized
Migration 3: Cleaning up orphaned leads...
✓ All migrations completed
```

### Check Database
```javascript
// In MongoDB shell
use crm
db.leads.find().pretty()
db.users.find().pretty()
db.leads.getIndexes()
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm run dev
```

### MongoDB Connection Failed
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
mongod

# Or update MONGODB_URI to use MongoDB Atlas
```

### CORS Errors
Ensure `CLIENT_URL` in `.env` matches frontend URL:
```bash
CLIENT_URL=http://localhost:3000
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Security Verification

### 1. Rate Limiting Test
Try 6 login attempts quickly - should be blocked on 6th

### 2. Input Validation Test
- Empty email → validation error
- Invalid password → validation error
- Invalid phone → validation error
- XSS attempts → sanitized

### 3. Auth Test
- Access /api/leads without token → 401 error
- Access other user's data → not found

## Performance Metrics

Check browser console for:
- Network timing (XHR requests)
- Component render time
- Memory usage
- Page load time

## Success Indicators ✅

- [ ] Server starts without errors
- [ ] Frontend loads at localhost:3000
- [ ] Can register new account
- [ ] Can login with credentials
- [ ] Can create leads
- [ ] Can view leads list
- [ ] Can filter/search leads
- [ ] Can update lead status
- [ ] Can delete leads
- [ ] Statistics show correct counts
- [ ] Rate limiting works
- [ ] Error messages appear for invalid input
- [ ] Database indexes created
- [ ] Pagination works
- [ ] No CORS errors
- [ ] Authentication token works

---

## Next Steps

1. **Testing**: Run the test suite
   ```bash
   npm test
   ```

2. **Deployment**: Follow [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)

3. **Monitoring**: Set up error tracking and APM

4. **Scaling**: Implement caching and optimize queries for high load

---

**Document Version**: 2.0
**Last Updated**: February 4, 2026
**Status**: Production Ready
