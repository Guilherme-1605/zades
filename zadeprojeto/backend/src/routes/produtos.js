import { Router } from "express";
import { criarProduto, listarProdutos, buscarProduto } from "../controllers/produtoController.js";

const router = Router();

router.post("/", criarProduto);
router.get("/", listarProdutos);
router.get("/:id", buscarProduto);

export default router;
