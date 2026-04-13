const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const carroController = require('../controllers/carroController');
const validateUser = require('../middlewares/validateuser');

// GET - Listar todos os usuários
router.get('/users', userController.listUsers);

// GET - Listar usuário por ID
router.get('/users/:id', userController.getUserById);

// POST - Criar um novo usuário
router.post('/users', validateUser, userController.createUser);

// PUT - Atualizar um usuário
router.put('/users/:id', validateUser, userController.updateUser);

// DELETE - Remover um usuário
router.delete('/users/:id', userController.deleteUser);

// Rotas de Carros
// GET - Listar todos os carros
router.get('/carros', carroController.listCarros);

// GET - Listar carro por ID
router.get('/carros/:id', carroController.getCarroByIdController);

// POST - Criar um novo carro
router.post('/carros', carroController.createCarroController);

// PUT - Atualizar um carro
router.put('/carros/:id', carroController.updateCarroController);

// DELETE - Remover um carro
router.delete('/carros/:id', carroController.deleteCarroController);

module.exports = router;