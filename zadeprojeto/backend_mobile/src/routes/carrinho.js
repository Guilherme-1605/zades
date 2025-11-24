import { Router } from "express";
import { verificarToken } from "../middlewares/verificarToken.js";
import {
  adicionarAoCarrinho,
  listarCarrinho,
  atualizarQuantidade,
  removerItem,
  limparCarrinho,
} from "../controllers/carrinhoController.js";

const router = Router();

// Rotas do carrinho
router.post("/", verificarToken, adicionarAoCarrinho);
router.get("/:usuarioId", verificarToken, listarCarrinho);
router.put("/:id", verificarToken, atualizarQuantidade);
router.delete("/:id", verificarToken, removerItem);
router.delete("/usuario/:usuarioId", verificarToken, limparCarrinho);

export default router;
