-- Add unique constraints for email and CNIC
-- This ensures no duplicate emails or CNIC numbers

USE loan_management;

-- Add unique constraint for email (if not already exists)
ALTER TABLE users 
ADD CONSTRAINT unique_email UNIQUE (email);

-- Add unique constraint for CNIC (if not already exists)  
ALTER TABLE users 
ADD CONSTRAINT unique_cnic UNIQUE (cnic_number);

-- Show constraints
SELECT 
    CONSTRAINT_NAME,
    COLUMN_NAME,
    TABLE_NAME
FROM 
    INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
WHERE 
    TABLE_NAME = 'users' 
    AND CONSTRAINT_NAME != 'PRIMARY';
