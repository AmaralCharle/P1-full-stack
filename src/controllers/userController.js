const User = require('../models/userModel');

async function listUsers(req, res) {
    const users = await User.find();
    res.json(users);
}

async function getUserById(req, res) {
    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
    }
    res.json(user);
}

//CreateUser
async function createUser(req, res) {
    const { nome } = req.body;
    const newUser = new User({ nome });
    await newUser.save();
    res.status(201).json(newUser);
}

async function updateUser(req, res) {
    const { nome } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { nome }, { new: true });

    if (!user) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
    }
    res.json(user);
}

async function deleteUser(req, res) {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
    }
    res.json({ message: 'Usuário deletado com sucesso' });
}

module.exports = { listUsers, getUserById, createUser, updateUser, deleteUser };
