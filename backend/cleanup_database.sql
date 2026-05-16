-- Database Cleanup Script
-- This will delete all user records and related data
-- WARNING: This will permanently delete all data!

USE loan_management;

-- First delete all payments (they depend on loans)
DELETE FROM payments;

-- Then delete all loans (they depend on users)
DELETE FROM loans;

-- Finally delete all users (except admin if you want to keep it)
-- Option 1: Delete all users including admin
DELETE FROM users;

-- Option 2: Keep admin user and delete others
-- DELETE FROM users WHERE email != 'admin@loan.com';

-- Reset auto-increment counters
ALTER TABLE users AUTO_INCREMENT = 1;
ALTER TABLE loans AUTO_INCREMENT = 1;
ALTER TABLE payments AUTO_INCREMENT = 1;

-- Show remaining records
SELECT COUNT(*) as user_count FROM users;
SELECT COUNT(*) as loan_count FROM loans;
SELECT COUNT(*) as payment_count FROM payments;
