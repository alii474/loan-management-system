# Loan Management System - Complete Setup Guide

## 🚀 Project Overview
A full-stack Loan Management System with React frontend, Node.js backend, and MySQL database.

## 📋 Features Implemented
- ✅ User Authentication (Login/Signup)
- ✅ Admin Dashboard with User Management
- ✅ Loan Application & Approval System
- ✅ OTP-based Password Reset
- ✅ Role-based Access Control
- ✅ Modern UI with Tailwind CSS
- ✅ Real-time Loan Status Tracking

## 🛠️ Tech Stack
**Frontend:**
- React 18 + TypeScript
- Vite (Build Tool)
- Tailwind CSS
- React Router
- Axios
- Lucide Icons

**Backend:**
- Node.js + Express
- MySQL Database
- JWT Authentication
- bcryptjs
- Nodemailer

## 📁 Project Structure
```
loan-management-system/
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middlewares/
│   ├── config/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── services/
│   └── package.json
└── database_schema.sql
```

## 🔧 Setup Instructions

### 1. Database Setup
```bash
# Create database and tables
mysql -u root -p < database_schema.sql

# Add unique constraints
mysql -u root -p loan_management < add_unique_constraints.sql

# Add password reset columns
mysql -u root -p loan_management < add_reset_columns.sql

# Add OTP verification table
mysql -u root -p loan_management < add_otp_table.sql
```

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
Backend runs on: **http://localhost:5001**

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: **http://localhost:5175**

## 👤 Default Credentials
**Admin:**
- Email: admin@loan.com
- Password: password

**Test User:**
- Email: john@example.com
- Password: password

## 🔐 Security Features
- JWT-based Authentication
- Password Hashing with bcrypt
- Unique Email & CNIC Constraints
- Role-based Access Control
- OTP Verification for Password Reset
- Protected API Routes

## 📱 Application Flow

### User Flow:
1. **Signup** → Register with CNIC, email, phone
2. **Login** → Authenticate with credentials
3. **Dashboard** → View loan applications
4. **Apply Loan** → Submit new loan request
5. **Track Status** → Monitor loan approval

### Admin Flow:
1. **Admin Login** → Access admin panel
2. **User Management** → View, edit, delete users
3. **Loan Management** → Approve/reject loans
4. **System Overview** → Monitor all activities

## 🔄 Password Reset Flow
1. **CNIC + Email/Phone** → User enters identity
2. **OTP Generation** → 6-digit code sent
3. **OTP Verification** → User enters code
4. **Password Reset** → Set new password

## 🗄️ Database Schema
- **users** - User accounts with roles
- **loans** - Loan applications
- **payments** - Payment schedules
- **otp_verification** - OTP codes for password reset

## 🚨 Important Notes
- **Development Mode**: OTP codes shown in console
- **Production**: Configure email/SMS service
- **Security**: Change JWT_SECRET in production
- **Database**: Update MySQL credentials in .env

## 🧪 Testing
```bash
# Test API endpoints
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@loan.com","password":"password"}'

# Test OTP generation
curl -X POST http://localhost:5001/api/otp/generate \
  -H "Content-Type: application/json" \
  -d '{"cnicNumber":"42101-1234567-1","contactValue":"john@example.com"}'
```

## 🎯 Next Steps for Production
1. Configure real email/SMS service
2. Set up production database
3. Configure environment variables
4. Deploy to hosting platform
5. Set up SSL certificates

## 📞 Support
For issues, check the console logs and verify:
- Database connection
- API endpoints
- Environment variables
- Database table creation

---
**Project Status**: ✅ Complete (Database setup required for full functionality)
