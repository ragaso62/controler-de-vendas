import { db } from '../db.js';

export async function registrarVenda(req, res) {
    try{
        const {id_venda, id_cliente, id_produto, quantidade, data_venda, valor_total } =
            req.body;

        await db.query(
            'INSERT INTO vendas (id_venda, id_cliente, id_produto, quantidade, data_venda, valor_total) VALUES (?, ?, ?, ?, ?)',
            [id_venda, id_cliente, id_produto, quantidade, data_venda, valor_total]    
        );

        res.json({message: 'Venda registrada com sucesso!'});
    } catch (error) {
        res.status(500).json({error: 'Erro ao registrar venda'});
    }  
}

export async function listarVendas(req, res) {
    const [rows] = await db.query(`
        SELECT v.id, p.nome AS produto, ve.nome AS cliente, v.quantidade, v.valor_total, v.data_venda
        FROM vendas v
        JOIN produtos p ON v.id_produto = p.id
        JOIN clientes ve ON v.id_cliente = ve.id
        ORDER BY v.data_venda DESC
        `);
    res.json(rows);
}