import { Router } from "express";
import { verificarToken } from "../middlewares/verificarToken.js";
import { criarPedido, listarPedidos } from "../controllers/pedidoController.js";

const router = Router();

// 🟢 Criar novo pedido
router.post("/", verificarToken, criarPedido);

// 🟣 Listar pedidos (todos ou de um usuário via ?usuarioId=)
router.get("/", verificarToken, listarPedidos);

export default router;
