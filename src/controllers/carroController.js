const { getCarros, getCarroById, createCarro, updateCarro, deleteCarro } = require('../models/carroModel');

async function listCarros(req, res) {
    try {
        const carros = await getCarros();
        res.json(carros);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao listar carros' });
    }
}

async function getCarroByIdController(req, res) {
    try {
        const carro = await getCarroById(req.params.id);
        if (!carro) {
            return res.status(404).json({ error: 'Carro não encontrado' });
        }
        res.json(carro);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao buscar carro' });
    }
}

async function createCarroController(req, res) {
    try {
        const { marca, modelo } = req.body;
        if (!marca || !modelo) {
            return res.status(400).json({ error: 'Marca e modelo são obrigatórios' });
        }
        const result = await createCarro(marca, modelo);
        res.status(201).json({ id: result.insertId, marca, modelo });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao criar carro' });
    }
}

async function updateCarroController(req, res) {
    try {
        const { marca, modelo } = req.body;
        if (!marca || !modelo) {
            return res.status(400).json({ error: 'Marca e modelo são obrigatórios' });
        }
        const result = await updateCarro(req.params.id, marca, modelo);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Carro não encontrado' });
        }
        res.json({ id: req.params.id, marca, modelo });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao atualizar carro' });
    }
}

async function deleteCarroController(req, res) {
    try {
        const result = await deleteCarro(req.params.id);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Carro não encontrado' });
        }
        res.json({ message: 'Carro deletado com sucesso' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao deletar carro' });
    }
}

module.exports = { listCarros, getCarroByIdController, createCarroController, updateCarroController, deleteCarroController };
