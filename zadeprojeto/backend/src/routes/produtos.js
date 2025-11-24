import { Router } from "express";
import {
  criarProduto,
  listarProdutos,
  atualizarProduto,
  deletarProduto,
  upload,
  buscarProdutoPorId
} from "../controllers/produtoController.js";

const router = Router();

// 🟢 Criar produto (upload de foto)
router.post("/", upload.single("foto"), criarProduto);

// 🟡 Listar produtos
router.get("/", listarProdutos);

// 🟡 Buscar 1 produto
router.get("/:id", buscarProdutoPorId);

// 🟠 Atualizar produto
router.put("/:id", upload.single("foto"), atualizarProduto);

// 🔴 Deletar produto
router.delete("/:id", deletarProduto);

export default router;
