import { Router } from "express";
import { verificarToken } from "../middlewares/verificarToken.js";
import {
  criarUsuario,
  listarUsuarios,
  buscarUsuario,
  loginUsuario,
  atualizarUsuario,
  solicitarRedefinicaoSenha,
  redefinirSenha,
} from "../controllers/usuarioController.js";
import admin from "../firebase/firebaseAdmin.js";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

// ===============================
// 🔹 Registro / criação de usuário
// ===============================
router.post("/", criarUsuario);

// ===============================
// 🔹 Login normal (email/senha)
// ===============================
router.post("/login", loginUsuario);

// ===============================
// 🔥 Login via Google (Firebase)
// ===============================
router.post("/login-google", async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) return res.status(400).json({ error: "Token não enviado" });

    // Verifica o token com o Firebase Admin SDK
    const decoded = await admin.auth().verifyIdToken(token);
    const { uid, name, email, picture } = decoded;

    // Busca o usuário no banco
    let usuario = await prisma.usuario.findUnique({ where: { email } });

    // Se não existir, cria automaticamente
    if (!usuario) {
      usuario = await prisma.usuario.create({
        data: {
          nome: name || "Usuário Google",
          email,
          senha: "google-auth",
          foto: picture || null,
        },
      });
    }

    res.json({
      message: "Login Google validado com sucesso",
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
    });
  } catch (error) {
    console.error("Erro ao validar login Google:", error);
    res.status(401).json({ error: "Token inválido ou expirado" });
  }
});

// ===============================
// 🔄 Recuperação de senha
// ===============================
router.post("/esqueci-senha", solicitarRedefinicaoSenha);
router.post("/redefinir-senha/:token", redefinirSenha);

// ===============================
// 🔹 Atualizar perfil de usuário
// ===============================
router.put("/:id", verificarToken, atualizarUsuario);

// ===============================
// 🔹 Listar todos os usuários
// ===============================
router.get("/", listarUsuarios);

// ===============================
// 🔹 Buscar usuário por ID
// ===============================
router.get("/:id", verificarToken, buscarUsuario);

export default router;
