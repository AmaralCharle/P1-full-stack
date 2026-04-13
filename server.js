const app = require('./src/app');
const connectmongo = require('./src/config/mongo');
const mysqlPool = require('./src/config/mysql');


const PORT = 3000;

async function startServer() {
    // Conectar ao MongoDB
    await connectmongo();

    // Inicializar MySQL (criar tabelas se necessário)
    if (mysqlPool && typeof mysqlPool.init === 'function') {
        await mysqlPool.init();
    }

    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta: ${PORT}`);
    });
}

startServer()
