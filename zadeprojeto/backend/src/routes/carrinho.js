import { Router } from "express";
import { adicionarAoCarrinho, listarCarrinho } from "../controllers/carrinhoController.js";

const router = Router();

router.post("/", adicionarAoCarrinho);
router.get("/:usuarioId", listarCarrinho);

export default router;