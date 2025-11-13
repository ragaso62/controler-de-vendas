import express from 'express';
import { registrarVenda, listarVendas } from '../controllers/vendas.controller.js';

export const router = express.Router();

router.post('/', registrarVenda);
router.get('/', listarVendas);