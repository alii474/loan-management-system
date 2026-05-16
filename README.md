# 🏦 Loan Management System

A premium, full-stack Loan Management System built with **React (Vite)**, **Node.js (Express)**, and **MySQL**. This system features EMI calculations, user dashboards, administrative controls, and robust security measures.

## ✨ Features
- **Premium UI**: Modern design with glassmorphism, animations, and responsive layout.
- **EMI Calculator**: Real-time loan repayment estimation.
- **Authentication**: Secure login/signup with JWT and password hashing.
- **Admin Dashboard**: Approve/Reject loans and manage users.
- **Security**: Rate limiting, input validation, and CORS protection.
- **PKR Support**: Fully localized for Pakistani currency.

## 🛠️ Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons.
- **Backend**: Node.js, Express, MySQL, JWT, Bcrypt.

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd loan-management-system
```

### 2. Setup Database
1. Create a MySQL database named `loan_management`.
2. Run the `database_schema.sql` script to create tables and insert default data.

### 3. Backend Setup
1. Navigate to the `backend` folder.
2. Install dependencies: `npm install`
3. Configure `.env`:
   ```env
   PORT=5001
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=loan_management
   JWT_SECRET=your_secure_secret
   FRONTEND_URL=http://localhost:5173
   ```
4. Run the server: `npm start`

### 4. Frontend Setup
1. Navigate to the `frontend` folder.
2. Install dependencies: `npm install`
3. Configure `.env`:
   ```env
   VITE_API_URL=http://localhost:5001/api
   ```
4. Run the app: `npm run dev`

## 🛡️ Security Features
- **Rate Limiting**: Protects against brute-force attacks.
- **Input Validation**: Ensures data integrity on all endpoints.
- **CORS**: Restricts API access to authorized origins.

## 📄 License
MIT
