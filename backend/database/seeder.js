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
        console.error('Error seeding database:', error.message);
    }
};

module.exports = { seedCategories };
