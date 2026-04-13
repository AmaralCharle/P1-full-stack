const mongoose = require('mongoose');

async function connectionMongoDB() {
    try {
        const host = process.env.MONGO_HOST || 'localhost';
        const port = process.env.MONGO_PORT || '27017';
        const db = process.env.MONGO_DB || 'meuBanco';
        const uri = process.env.MONGO_URI || `mongodb://${host}:${port}/${db}`;

        await mongoose.connect(uri);
        console.log('MongoDB conectado com sucesso!');
        console.log(mongoose.connection.client.s.url);
    } catch (error) {
        console.error(error);
        throw error;
    }
}

module.exports = connectionMongoDB;