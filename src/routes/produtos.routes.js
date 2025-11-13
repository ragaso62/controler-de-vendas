import express from 'express';
import { listarProdutos, adicionarProduto} from '../controllers/produtos.controller.js';

export const router = express.Router();

router.get('/', listarProdutos);
router.post('/', adicionarProduto);