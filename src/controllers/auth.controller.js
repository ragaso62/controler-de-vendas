import bcrypt from 'bcryptjs';
import { db } from '../db.js';

export const register = async (req, res) => {
    try {
        const { nome, email, senha, telefone, endereco } = req.body;
        if (!nome || !email || !senha || !telefone || !endereco)
            return res.status(400).json({ message: 'Todos os campos são obrigatórios.' });

        const hash = await bcrypt.hash(senha, 10);
        await db.query(
            'INSERT INTO clientes (nome, email, senha, telefone, endereco) VALUES (?, ?, ?, ?, ?)',
            [nome, email, hash, telefone, endereco]
        );
        res.json({menssage: "Vendedor cadastrado com sucesso!"})
    } catch (err) {
        res.status(500).json({ message: 'Erro ao cadastrar vendedor.' });
    }
}

export async function login(req, res) {
    try {
        const { email, senha } = req.body;
        const [rows] = await db.query('SELECT * FROM clientes WHERE email = ?', [email]);
        if (rows.length === 0)
            return res.status(404).json({ message: 'Email ou senha incorretos.' });
        
        const valido = await bcrypt.compare(senha, rows[0].senha);
        if (!valido)
            return res.status(401).json({ message: 'senha incorreta.' });  

        res.json({
            menssage: 'Login realizado com sucesso.',
            vendedor: {id: rows[0].id, nome: rows[0].nome, email: rows[0].email, telefone: rows[0].telefone, endereco: rows[0].endereco}
            });
    }catch (err) {
        res.status(500).json({ message: 'Erro ao realizar login.' });
    }
}