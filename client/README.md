# Mini CRM - Frontend

React.js frontend for the Mini CRM application.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Running backend server (http://localhost:5000)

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
REACT_APP_API_URL=http://localhost:5000/api
```

### Running the Application

**Development mode**:
```bash
npm start
```

Application will open at `http://localhost:3000`

**Build for production**:
```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── LeadForm.js      # Form for creating/editing leads
│   ├── LeadForm.css
│   ├── LeadsList.js     # Table of leads
│   ├── LeadsList.css
│   ├── StatisticsCard.js # Dashboard statistics
│   ├── StatisticsCard.css
│   └── ProtectedRoute.js # Authentication wrapper
│
├── pages/              # Page components
│   ├── Login.js        # Login page
│   ├── Register.js     # Registration page
│   ├── Dashboard.js    # Main dashboard
│   ├── Dashboard.css
│   ├── LeadDetail.js   # Individual lead detail page
│   ├── LeadDetail.css
│   ├── Auth.css        # Auth pages styling
│   └── Auth.css
│
├── services/           # API integration
│   └── api.js          # Axios instance and API functions
│
├── App.js              # Root component
├── App.css
├── index.js            # Entry point
├── index.css           # Global styles
└── README.md           # This file
```

## 🎨 Components

### LeadForm
Reusable form for creating and editing leads.

**Props:**
- `lead` (optional) - Lead object for editing
- `onSubmit` (required) - Callback function for form submission
- `onCancel` (optional) - Callback function for cancel button

**Example:**
```jsx
<LeadForm 
  onSubmit={(data) => handleCreateLead(data)}
  onCancel={() => setShowForm(false)}
/>
```

### LeadsList
Table component displaying leads with pagination and actions.

**Props:**
- `leads` (required) - Array of lead objects
- `loading` (required) - Loading state
- `onDelete` (required) - Callback for delete action

**Example:**
```jsx
<LeadsList 
  leads={leads}
  loading={loading}
  onDelete={handleDeleteLead}
/>
```

### StatisticsCard
Dashboard statistics cards showing key metrics.

**Props:**
- `statistics` (required) - Statistics object
- `loading` (required) - Loading state

**Example:**
```jsx
<StatisticsCard 
  statistics={statistics}
  loading={loading}
/>
```

### ProtectedRoute
HOC to protect routes requiring authentication.

**Example:**
```jsx
<ProtectedRoute isAuthenticated={isAuthenticated}>
  <Dashboard />
</ProtectedRoute>
```

## 🔄 API Service

The `api.js` service provides pre-configured Axios instance with:
- Automatic token injection in headers
- Error handling and redirection
- Base URL configuration
- Request/response interceptors

**Usage:**
```javascript
import { leadAPI, authAPI } from '../services/api';

// Get leads
const response = await leadAPI.getLeads({ status: 'new' });

// Create lead
await leadAPI.createLead({ name: 'John', email: 'john@test.com' });
```

## 📱 Pages

### Login (`/login`)
User login page with email/password authentication.

**Features:**
- Email/password input validation
- JWT token storage
- Automatic redirect to dashboard
- Link to registration

### Register (`/register`)
User registration page for new accounts.

**Features:**
- Full name input
- Email validation
- Password confirmation
- Role selection (user/admin)
- Link to login

### Dashboard (`/`)
Main application dashboard showing all leads.

**Features:**
- Lead statistics cards
- Search bar (name, email, company)
- Filter by status and source
- Sortable lead table
- Create/edit/delete leads
- Responsive design

### Lead Detail (`/leads/:id`)
Detailed view of individual lead.

**Features:**
- Complete lead information
- Edit functionality
- Status updates
- Follow-up notes
- Timeline (created, contacted, converted)
- Tags display
- Delete option

## 🎨 Styling

The application uses CSS3 with:
- Custom CSS modules per component
- Global styles in `index.css`
- Responsive grid and flexbox layouts
- CSS variables for colors
- Gradient backgrounds
- Smooth transitions and animations
- Mobile-first approach

### Color Scheme
- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Success: `#28a745` (Green)
- Danger: `#dc3545` (Red)
- Info: `#007bff` (Blue)

## 🔐 Authentication Flow

1. User registers/logs in
2. Backend returns JWT token
3. Token stored in localStorage
4. Token included in all API requests
5. Protected routes check authentication
6. Automatic logout on token expiration

## 📊 State Management

Uses React hooks for state management:
- `useState` - Component state
- `useEffect` - Side effects
- `useNavigate` - Route navigation
- `useParams` - Route parameters

## 🌐 API Integration

### Auth API
```javascript
authAPI.login(email, password)
authAPI.register(name, email, password, role)
authAPI.getCurrentUser()
```

### Lead API
```javascript
leadAPI.getLeads(filters)        // Get all leads with filters
leadAPI.getLead(id)              // Get single lead
leadAPI.createLead(data)         // Create new lead
leadAPI.updateLead(id, data)     // Update lead
leadAPI.deleteLead(id)           // Delete lead
leadAPI.addNote(id, content)     // Add note to lead
leadAPI.getStatistics()          // Get dashboard statistics
```

## 🎯 Features Walkthrough

### Creating a Lead
1. Click "New Lead" button
2. Fill out form fields
3. Click "Create Lead"
4. Lead appears in table

### Searching Leads
1. Type in search box
2. Results filter in real-time
3. Also works with status/source filters

### Managing Lead Status
1. Click on lead in table
2. Select new status from dropdown
3. Status updates immediately
4. Conversion date tracked automatically

### Adding Notes
1. Click on lead detail
2. Scroll to "Follow-up Notes"
3. Type note in textarea
4. Click "Add Note"
5. Note appears with timestamp

## 🧪 Testing

### Create Test Data
```javascript
// Sample lead
{
  name: "Test Company",
  email: "test@company.com",
  phone: "+1234567890",
  company: "Acme Inc",
  source: "website",
  budget: 50000
}
```

### Test User
```
Email: test@example.com
Password: password123
```

## 🚀 Building for Production

```bash
# Build optimized production bundle
npm run build

# Creates 'build' folder with:
# - Minified JavaScript
# - Optimized CSS
# - Compressed images
# - Source maps

# Deploy the 'build' folder to hosting service
```

## 📦 Dependencies

- **react** - UI library
- **react-dom** - React DOM rendering
- **react-router-dom** - Client-side routing
- **axios** - HTTP client

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Troubleshooting

### Port 3000 already in use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### API not connecting
- Check backend is running on port 5000
- Verify `REACT_APP_API_URL` in `.env`
- Check browser console for CORS errors

### Dependencies issues
```bash
# Clear cache
npm cache clean --force
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Build errors
```bash
# Clear build cache
rm -rf build

# Rebuild
npm run build
```

## 📈 Performance Optimizations

- React lazy loading for routes
- Memoization of components
- Efficient re-renders with hooks
- Optimized bundle size
- CSS minification
- Image optimization

## 🚀 Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Connect GitHub repo
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Configure environment variables
5. Deploy

### GitHub Pages
```bash
# Update package.json
"homepage": "https://yourusername.github.io/mini-crm"

# Build and deploy
npm run build
gh-pages -d build
```

## 📞 Support

For issues and questions, refer to the main README.md file.
