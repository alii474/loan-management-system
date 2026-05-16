# 🏦 Loan Management System

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![MySQL](https://img.shields.io/badge/MySQL-00000f?style=for-the-badge&logo=mysql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

</div>

---

## 🚀 Overview
A premium, full-stack financial application designed to streamline the loan application and management process. This system features real-time EMI calculations, automated repayment schedules, and robust security protocols—all wrapped in a stunning, modern user interface.

## ✨ Key Features
- **Premium UI**: Modern design with glassmorphism, animations, and responsive layout.
- **EMI Calculator**: Real-time loan repayment estimation using reducing balance logic.
- **Authentication**: Secure login/signup with JWT, password hashing, and rate limiting.
- **Admin Dashboard**: Comprehensive controls for loan approval and user management.
- **PKR Localization**: Custom-tailored for the Pakistani market (CNIC & PKR support).

## 🛠️ Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Vite.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL with Connection Pooling.

## 📦 Topics
`react`, `nodejs`, `express`, `mysql`, `typescript`, `loan-management`, `emi-calculator`, `fullstack`, `tailwind-css`, `javascript`, `financial-app`, `authentication`, `jwt`, `responsive-design`, `premium-ui`

---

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
3. Run the server: `npm start`

### 4. Frontend Setup
1. Navigate to the `frontend` folder.
2. Install dependencies: `npm install`
3. Run the app: `npm run dev`

## 🛡️ Security Features
- **Rate Limiting**: Protects against brute-force attacks on auth routes.
- **Input Validation**: Manual server-side validation for data integrity.
- **CORS Protection**: Restricted API access to authorized frontend origins.

## 📄 License
MIT
