const db = require('../config/database');

const seedCategories = async () => {
    try {
        // Check if categories already exist
        const [rows] = await db.execute('SELECT COUNT(*) as count FROM Categorias');
        const count = rows[0].count;

        if (count === 0) {
            console.log('Seeding table: Categorias...');

            const categories = [
                ['Camisetas', 'Camisetas, tops y polos'],
                ['Pantalones', 'Pantalones, vaqueros y mallas'],
                ['Zapatos', 'Calzado deportivo, formal y sandalias'],
                ['Accesorios', 'Bolsos, cinturones, bufandas y joyas'],
                ['Abrigos', 'Chaquetas, parkas y abrigos de invierno'],
                ['Vestidos', 'Vestidos de fiesta, casuales y faldas'],
                ['Jerseys', 'Jerseys, sudaderas y cardigans'],
                ['Ropa Interior', 'Calcetines, ropa interior y pijama'],
                ['Deporte', 'Ropa específica para ejercicio'],
                ['Trajes', 'Ropa formal y de etiqueta']
            ];

            const query = 'INSERT INTO Categorias (nombre, descripcion) VALUES (?, ?)';

            for (const category of categories) {
                await db.execute(query, category);
            }

            console.log('Successfully seeded Categorias table.');
        } else {
            console.log('Categorias table already has data. Skipping seeding.');
        }
    } catch (error) {
        console.error('Error seeding categories:', error.message);
    }
};

const seedTestUser = async () => {
    try {
        const bcrypt = require('bcryptjs');

        // Check if any user exists
        const [rows] = await db.execute('SELECT COUNT(*) as count FROM Usuarios');
        const count = rows[0].count;

        if (count === 0) {
            console.log('Seeding table: Usuarios (Test User)...');

            const email = 'user@example.com';
            const plainPassword = 'password123';
            const salt = await bcrypt.genSalt(10);
            const passwordHash = await bcrypt.hash(plainPassword, salt);

            const query = 'INSERT INTO Usuarios (email, password_hash) VALUES (?, ?)';
            await db.execute(query, [email, passwordHash]);

            console.log(`Successfully seeded Usuarios table with test user: ${email}`);
        } else {
            console.log('Usuarios table already has data. Skipping test user seeding.');
        }
    } catch (error) {
        console.error('Error seeding test user:', error.message);
    }
};

module.exports = { seedCategories, seedTestUser };
