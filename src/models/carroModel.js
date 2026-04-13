const pool = require('../config/mysql');

async function getCarros() {
    const [rows] = await pool.query('SELECT * FROM carros');
    return rows;
}

async function getCarroById(id) {
    const [rows] = await pool.query('SELECT * FROM carros WHERE id = ?', [id]);
    return rows[0];
}

async function createCarro(marca, modelo) {
    const [result] = await pool.query('INSERT INTO carros (marca, modelo) VALUES (?, ?)', [marca, modelo]);
    return result;
}

async function updateCarro(id, marca, modelo) {
    const [result] = await pool.query('UPDATE carros SET marca = ?, modelo = ? WHERE id = ?', [marca, modelo, id]);
    return result;
}

async function deleteCarro(id) {
    const [result] = await pool.query('DELETE FROM carros WHERE id = ?', [id]);
    return result;
}

module.exports = { getCarros, getCarroById, createCarro, updateCarro, deleteCarro };
