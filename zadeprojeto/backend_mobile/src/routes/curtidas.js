import { Router } from "express";
import {
  adicionarCurtida,
  listarCurtidas,
  removerCurtida,
} from "../controllers/curtidaController.js";
import { verificarToken } from "../middlewares/verificarToken.js"; // Assumindo que você tem um middleware de autenticação

const router = Router();

// Rota para adicionar um produto à lista de curtidas
router.post("/", verificarToken, adicionarCurtida);

// Rota para listar todos os produtos curtidos de um usuário
router.get("/:usuarioId", verificarToken, listarCurtidas);

// Rota para remover um produto da lista de curtidas
router.delete("/", verificarToken, removerCurtida);

export default router;
