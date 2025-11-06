import { Router } from "express";
import { 
  criarUsuario, 
  listarUsuarios, 
  buscarUsuario,
  loginUsuario,
  atualizarUsuario
} from "../controllers/usuarioController.js";

const router = Router();

// Registro / criação de usuário
router.post("/", criarUsuario);

// Login de usuário
router.post("/login", loginUsuario);

// Atualizar perfil do usuário
router.put("/:id", atualizarUsuario);

// Listar todos os usuários
router.get("/", listarUsuarios);

// Buscar usuário por ID
router.get("/:id", buscarUsuario);

export default router;
