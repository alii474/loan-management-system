const db = require('./config/database');
const bcrypt = require('bcryptjs');

async function createAdmin() {
  try {
    const password = 'password';
    const hashedPassword = await bcrypt.hash(password, 10);
    const email = 'admin@loan.com';

    // Delete existing admin to be sure
    await db.promise().query('DELETE FROM users WHERE email = ?', [email]);

    // Insert new admin
    await db.promise().query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Admin', email, hashedPassword, 'admin']
    );

    console.log('✅ Admin user (admin@loan.com / password) ensured in database.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  }
}

createAdmin();
