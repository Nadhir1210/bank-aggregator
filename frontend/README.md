# 🏦 Bank Aggregator - Frontend

A modern React application for managing and aggregating multiple bank accounts in one place.

## 📋 Features

✨ **Authentication**
- User registration with form validation
- Secure JWT-based login
- Token persistence with localStorage
- Protected routes for authenticated users

💰 **Bank Management**
- Connect multiple bank accounts
- View all connected banks and their accounts
- Real-time balance tracking
- Multi-currency support

📊 **Transactions**
- View all transactions across accounts
- Filter by transaction type (Debit/Credit)
- Transaction details with timestamps
- Category-based organization

🏷️ **Categories**
- Create custom transaction categories
- Color-coded categories for visual organization
- Icon support for better identification
- Delete categories (except defaults)

## 🛠 Tech Stack

- **Frontend Framework**: React 18.2.0 with TypeScript
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6
- **State Management**: Zustand 4.4.0
- **HTTP Client**: Axios 1.6.0
- **Routing**: React Router DOM 6.20.0

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation bar with links
│   │   └── ProtectedRoute.tsx  # Route guard component
│   ├── context/
│   │   └── authStore.ts        # Zustand auth state management
│   ├── pages/
│   │   ├── Login.tsx           # Login page
│   │   ├── Register.tsx        # Registration page
│   │   ├── Dashboard.tsx       # Main dashboard
│   │   ├── Transactions.tsx    # Transactions listing
│   │   └── Categories.tsx      # Category management
│   ├── services/
│   │   └── api.ts              # Axios API client with all endpoints
│   ├── App.tsx                 # Main app component with routing
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles with Tailwind
├── public/
├── index.html                  # HTML template
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
└── package.json               # Dependencies

```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Backend API running on `http://localhost:5000`

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Configure API endpoint** (optional)
Edit `.env` file if your backend runs on a different address:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

3. **Start development server**
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🔑 API Integration

All API calls are handled through the `api.ts` service with:
- Automatic JWT token injection via request interceptors
- Centralized error handling
- Typed responses for better IDE support

### Available Endpoints

The frontend connects to all 27 backend endpoints:

**Authentication** (2 endpoints)
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

**Banks** (4 endpoints)
- `GET /banks/list` - List all banks
- `POST /banks/connect` - Connect bank account
- `PUT /banks/:id` - Update bank
- `DELETE /banks/:id` - Delete bank

**Accounts** (5 endpoints)
- `GET /accounts/list` - List all accounts
- `GET /accounts/:id` - Get account details
- `POST /accounts/create` - Create account
- `PUT /accounts/:id` - Update account
- `DELETE /accounts/:id` - Delete account

**Categories** (4 endpoints)
- `GET /categories/list` - List all categories
- `POST /categories/create` - Create category
- `PUT /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

**Transactions** (8 endpoints)
- `GET /transactions/list` - List transactions with filters
- `GET /transactions/:id` - Get transaction details
- `POST /transactions/create` - Create transaction
- `PUT /transactions/:id` - Update transaction
- `DELETE /transactions/:id` - Delete transaction
- `POST /transactions/import` - Import transactions
- `POST /transactions/bulk-import` - Bulk import transactions
- `GET /transactions/aggregate` - Get aggregated data

**Advanced** (4 endpoints)
- `GET /advanced/statistics` - Get account statistics
- `POST /advanced/reconcile` - Reconcile transactions
- `GET /advanced/recommendations` - Get recommendations
- `POST /advanced/export` - Export data

## 🎯 Key Features Implementation

### 🔐 Authentication Flow
1. User registers with email and password
2. Backend validates and stores hashed password
3. Login returns JWT token
4. Token stored in localStorage and Zustand state
5. API requests automatically include token via interceptor
6. Protected routes redirect to login if no token

### 🏦 Bank Connection
1. User clicks "Add Bank" on Dashboard
2. Selects bank from dropdown (BNA, ATB, BIAT, etc.)
3. Enters institution ID and access token
4. API validates credentials and connects account
5. Connected banks and accounts displayed in real-time

### 💳 Transaction Management
1. Transactions loaded from all connected accounts
2. Filter by type (All, Debit, Credit)
3. View transaction details with category
4. Create custom categories for organization
5. Color-coded transaction types for quick identification

### 🎨 User Interface
- Responsive design with Tailwind CSS
- Gradient backgrounds and modern styling
- Hover effects and smooth transitions
- Loading states for async operations
- Error notifications for failed requests
- Mobile-friendly layouts

## 🔄 State Management (Zustand)

Auth store (`context/authStore.ts`):
```typescript
{
  user: User | null,           // Current user info
  token: string | null,        // JWT token
  isLoading: boolean,          // Loading state
  setUser: (user) => void,
  setToken: (token) => void,   // Saves to localStorage
  setLoading: (loading) => void,
  logout: () => void           // Clears all auth state
}
```

## 📝 Environment Variables

Create `.env` file in the root:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

### Port already in use
If port 5173 is busy, Vite will automatically try the next available port.

### API connection errors
- Ensure backend is running on port 5000
- Check CORS is enabled on backend
- Verify JWT token is valid (check localStorage in DevTools)

### Styling not applied
- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild with `npm run build`
- Check Tailwind config includes all template files

## 📚 Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run TypeScript type checking
```

## 🔒 Security Features

- ✅ JWT token-based authentication
- ✅ Protected routes that require authentication
- ✅ Token stored securely in localStorage
- ✅ Automatic token injection in API requests
- ✅ Logout clears all session data
- ✅ Form validation on registration
- ✅ Error handling without exposing sensitive info

## 🤝 Integration with Backend

The frontend expects the backend API running at:
```
http://localhost:5000/api
```

All responses should follow the format:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```

## 📦 Dependencies Overview

| Package | Version | Purpose |
|---------|---------|---------|
| react | 18.2.0 | UI library |
| react-router-dom | 6.20.0 | Client-side routing |
| axios | 1.6.0 | HTTP client |
| zustand | 4.4.0 | State management |
| tailwindcss | 3.3.6 | Utility-first CSS |
| typescript | 5.3.3 | Type safety |
| vite | 5.0.8 | Build tool |

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [React Router](https://reactrouter.com/en/main)

## 📞 Support

For issues or questions:
1. Check the backend API is running
2. Review browser console for error messages
3. Check `localStorage` for token validity
4. Verify API endpoint URLs in `services/api.ts`

## 📄 License

MIT License - See LICENSE file for details

---

**Happy banking! 🏦💰**
