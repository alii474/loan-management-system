const db = require('./config/database');

const alterTable = async () => {
    try {
        console.log('Checking database columns...');
        const [columns] = await db.promise().query('SHOW COLUMNS FROM users');
        const columnNames = columns.map(c => c.Field);

        const newColumns = [
            { name: 'father_name', type: 'VARCHAR(100)' },
            { name: 'phone_number', type: 'VARCHAR(20)' },
            { name: 'home_address', type: 'TEXT' },
            { name: 'permanent_address', type: 'TEXT' },
            { name: 'cnic_number', type: 'VARCHAR(20) UNIQUE' }
        ];

        for (const col of newColumns) {
            if (!columnNames.includes(col.name)) {
                console.log(`Adding column: ${col.name}`);
                await db.promise().query(`ALTER TABLE users ADD COLUMN ${col.name} ${col.type}`);
            }
        }

        // Also ensure email is nullable if it was NOT NULL
        const emailCol = columns.find(c => c.Field === 'email');
        if (emailCol && emailCol.Null === 'NO') {
            console.log('Making email column nullable...');
            await db.promise().query('ALTER TABLE users MODIFY COLUMN email VARCHAR(100) UNIQUE NULL');
        }

        console.log('Database updated successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Migration error:', error);
        process.exit(1);
    }
};

alterTable();
