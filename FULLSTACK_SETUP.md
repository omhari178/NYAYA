# NyayaAI - Premium Full-Stack Legal AI Platform

## Complete Setup Guide

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```bash
cp .env.example .env
```

4. Configure .env:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nyayaai
JWT_SECRET=your_super_secret_jwt_key_change_in_production
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FRONTEND_URL=http://localhost:5173
```

5. Start MongoDB (if local)

6. Start backend:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to root folder

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start frontend:
```bash
npm run dev
```

### Gmail SMTP Setup

1. Go to Google Account settings
2. Enable 2-Factor Authentication
3. Generate App Password
4. Use App Password in SMTP_PASS

### Features Implemented

✅ OTP-based Authentication (No passwords)
✅ Email verification with Nodemailer
✅ JWT token authentication
✅ Protected routes (Dashboard, Chatbot)
✅ Premium Tailwind CSS design
✅ Responsive layout
✅ Large-scale homepage with 8 sections
✅ MongoDB user management
✅ Rate limiting
✅ Unique email/mobile validation
✅ OTP expiry (5 minutes)
✅ Resend OTP functionality

### Pages

1. Home - Premium landing page
2. Login - OTP-based
3. Signup - OTP-based
4. Dashboard - Protected
5. Chatbot - Protected
6. About
7. Contact
8. Features
9. Pricing

### API Endpoints

- POST /api/signup
- POST /api/verify-signup-otp
- POST /api/login
- POST /api/verify-login-otp
- POST /api/resend-otp
- GET /api/user (Protected)

### Security Features

- JWT authentication
- OTP expiry (5 minutes)
- Rate limiting (100 requests/15 min)
- Unique email/mobile validation
- CORS protection
- Token-based session management

### Production Deployment

1. Set environment variables
2. Use production MongoDB URI
3. Configure SMTP for production
4. Build frontend: npm run build
5. Deploy backend to Heroku/Railway
6. Deploy frontend to Vercel/Netlify

### Future Enhancements

- Admin panel for knowledge management
- ML model integration
- Document upload
- Case tracking
- Payment integration
- Multi-language support
