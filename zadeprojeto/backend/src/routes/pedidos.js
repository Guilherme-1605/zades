import { Router } from "express";
import { criarPedido, listarPedidos } from "../controllers/pedidoController.js";

const router = Router();

// 🟢 Criar novo pedido
router.post("/", criarPedido);

// 🟣 Listar pedidos (todos ou de um usuário via ?usuarioId=)
router.get("/", listarPedidos);

export default router;
