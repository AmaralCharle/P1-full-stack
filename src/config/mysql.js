const mysql = require('mysql2/promise');

const host = process.env.MYSQL_HOST || 'localhost';
const port = process.env.MYSQL_PORT ? parseInt(process.env.MYSQL_PORT, 10) : 3307;
const user = process.env.MYSQL_USER || 'user_fullstack';
const password = process.env.MYSQL_PASSWORD || 'password123';
const database = process.env.MYSQL_DATABASE || 'loja_de_carros';

const pool = mysql.createPool({
    host,
    user,
    password,
    database,
    port,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function initMySQL() {
    const maxRetries = 10;
    const retryDelayMs = 2000;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const createTableQuery = `
                CREATE TABLE IF NOT EXISTS carros (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    marca VARCHAR(255) NOT NULL,
                    modelo VARCHAR(255) NOT NULL
                ) ENGINE=InnoDB;
            `;
            await pool.query(createTableQuery);
            console.log('MySQL: tabela `carros` verificada/criada.');
            return;
        } catch (error) {
            console.error(`Tentativa ${attempt} - erro ao inicializar MySQL:`, error.message || error);
            if (attempt === maxRetries) {
                console.error('Número máximo de tentativas atingido. Falhando inicialização do MySQL.');
                throw error;
            }
            await new Promise(res => setTimeout(res, retryDelayMs));
        }
    }
}

// anexar função de inicialização ao pool para compatibilidade com imports existentes
pool.init = initMySQL;

module.exports = pool;
