const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const logger = require('./middlewares/logger');

const app = express();

// Habilitar CORS
app.use(cors());

//Middleware que Intercepta o JSON
app.use(express.json());

//Middleware Global
app.use(logger);

//Rotas
app.use(routes);

module.exports = app;