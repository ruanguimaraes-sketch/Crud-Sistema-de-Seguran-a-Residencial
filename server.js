const express = require('express');
const app = express();
app.use(express.json());

let clientes = [];
let id = 1;

app.post('/clientes', (req, res) => {
    const { nome, telefone, email, endereco } = req.body;

    const novoCliente = {
        id: id++,
        nome,
        telefone,
        email,
        endereco
    };

    clientes.push(novoCliente);
    res.status(201).json(novoCliente);
});

app.get('/clientes', (req, res) => {
    res.json(clientes);
});

app.get('/clientes/:id', (req, res) => {
    const cliente = clientes.find(c => c.id == req.params.id);

    if (!cliente) {
        return res.status(404).json({ mensagem: 'Cliente não encontrado' });
    }

    res.json(cliente);
});

app.put('/clientes/:id', (req, res) => {
    const cliente = clientes.find(c => c.id == req.params.id);

    if (!cliente) {
        return res.status(404).json({ mensagem: 'Cliente não encontrado' });
    }

    const { nome, telefone, email, endereco } = req.body;

    cliente.nome = nome || cliente.nome;
    cliente.telefone = telefone || cliente.telefone;
    cliente.email = email || cliente.email;
    cliente.endereco = endereco || cliente.endereco;

    res.json(cliente);
});

app.delete('/clientes/:id', (req, res) => {
    const index = clientes.findIndex(c => c.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ mensagem: 'Cliente não encontrado' });
    }

    clientes.splice(index, 1);
    res.json({ mensagem: 'Cliente removido com sucesso' });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});