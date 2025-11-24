import { Router } from "express";
import {
  adicionarAoCarrinho,
  listarCarrinho,
  atualizarQuantidade,
  removerItem,
  limparCarrinho,
} from "../controllers/carrinhoController.js";

const router = Router();

// Rotas do carrinho
router.post("/", adicionarAoCarrinho);
router.get("/:usuarioId", listarCarrinho);
router.put("/:id", atualizarQuantidade);
router.delete("/:id", removerItem);
router.delete("/usuario/:usuarioId", limparCarrinho);

export default router;
