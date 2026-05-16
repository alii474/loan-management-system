-- Create OTP verification table for password reset
USE loan_management;

CREATE TABLE IF NOT EXISTS otp_verification (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    cnic_number VARCHAR(20) NOT NULL,
    contact_value VARCHAR(100) NOT NULL, -- email or phone
    contact_type ENUM('email', 'phone') NOT NULL,
    otp_code VARCHAR(6) NOT NULL,
    expiry_time TIMESTAMP NOT NULL,
    is_used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_otp_code (otp_code),
    INDEX idx_cnic_contact (cnic_number, contact_value),
    INDEX idx_expiry (expiry_time)
);

-- Clean up expired OTPs (optional - can be run as a scheduled job)
-- DELETE FROM otp_verification WHERE expiry_time < NOW() OR is_used = TRUE;
