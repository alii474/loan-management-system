const db = require('./config/database');
db.query('SHOW TABLES', (err, results) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('Tables in database:', results);
  }
  process.exit();
});
