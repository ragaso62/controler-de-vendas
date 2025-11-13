import { db } from '../db.js';

export async function listarProdutos(req, res) {
    const [rows] = await db.query('SELECT * FROM produtos');
    res.json(rows);
}

export async function adicionarProduto(req, res) {
    const { nome, categoria, preco, estoque } = req.body;
    await db.query(
        'INSERT INTO produtos (nome, categoria, preco, estoque) VALUES (?, ?, ?, ?)',
        [nome, categoria, preco, estoque]
    );
    res.json({ message: 'Produto adicionado com sucesso' });
}