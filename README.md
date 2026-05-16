# 🏦 Loan Management System

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-00000f?style=for-the-badge&logo=mysql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

</div>

<div align="center">

![Status](https://img.shields.io/badge/Status-Production--Ready-success?style=flat-square)
![Currency](https://img.shields.io/badge/Currency-PKR--Supported-blue?style=flat-square)
![Security](https://img.shields.io/badge/Security-JWT--RateLimited-red?style=flat-square)
![UI](https://img.shields.io/badge/Design-Premium--Glassmorphism-purple?style=flat-square)
![Fullstack](https://img.shields.io/badge/Stack-Fullstack-orange?style=flat-square)

</div>

---

## 🚀 Overview
A premium, full-stack financial application designed to streamline the loan application and management process. This system features real-time EMI calculations, automated repayment schedules, and robust security protocols—all wrapped in a stunning, modern user interface.

### 🏷️ Project Tags
`loan-management` • `emi-calculator` • `financial-app` • `authentication` • `responsive-design` • `premium-ui` • `javascript` • `fullstack`

---

## ✨ Key Features
- **💎 Premium UI**: Modern design with glassmorphism, animations, and responsive layout.
- **🧮 EMI Calculator**: Real-time loan repayment estimation using reducing balance logic.
- **🔒 Authentication**: Secure login/signup with JWT, password hashing, and rate limiting.
- **🛠️ Admin Dashboard**: Comprehensive controls for loan approval and user management.
- **🇵🇰 PKR Localization**: Custom-tailored for the Pakistani market (CNIC & PKR support).

## 🛠️ Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Vite.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL with Connection Pooling.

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
