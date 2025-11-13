import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import {router as authRouter} from './routes/auth.routes.js';
import {router as produtoRouter} from './routes/produtos.routes.js'
import {router as vendasRouter} from './routes/vendas.routes.js'
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

app.use('/api/auth', authRouter);
app.use('/api/produtos', produtoRouter);
app.use('/api/vendas', vendasRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});