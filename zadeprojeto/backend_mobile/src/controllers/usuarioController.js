import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import admin from "../firebase/firebaseAdmin.js";
import nodemailer from "nodemailer";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

/* ============================================================
   🧩 CRIAR NOVO USUÁRIO (cadastro manual)
============================================================ */
export const criarUsuario = async (req, res) => {
  try {
    const { nome, email, senha, telefone, endereco, foto } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ erro: "Nome, email e senha são obrigatórios" });
    }

    const usuarioExistente = await prisma.usuario.findUnique({ where: { email } });
    if (usuarioExistente) {
      return res.status(400).json({ erro: "Email já cadastrado" });
    }

    const senhaHasheada = await bcrypt.hash(senha, 10);

    const usuario = await prisma.usuario.create({
      data: { nome, email, senha: senhaHasheada, telefone, endereco, foto },
    });

    // Remove o campo senha antes de retornar
    const { senha: _, ...usuarioSemSenha } = usuario;
    res.status(201).json(usuarioSemSenha);
  } catch (error) {
    console.error("❌ Erro ao criar usuário:", error);
    res.status(500).json({ erro: "Erro interno ao criar usuário" });
  }
};

/* ============================================================
   🔐 LOGIN NORMAL (email + senha)
============================================================ */
export const loginUsuario = async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ erro: "Preencha email e senha" });
    }

    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario) return res.status(404).json({ erro: "Email não cadastrado" });

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    if (!senhaCorreta) return res.status(401).json({ erro: "Senha incorreta" });

    // Gera o Token JWT
    const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
      expiresIn: "7d", // Token expira em 7 dias
    });

    const { senha: _, ...usuarioSemSenha } = usuario;
    res.status(200).json({ usuario: usuarioSemSenha, token });
  } catch (error) {
    console.error("❌ Erro ao realizar login:", error);
    res.status(500).json({ erro: "Erro ao realizar login" });
  }
};

/* ============================================================
   🔥 LOGIN COM GOOGLE (Firebase Auth)
============================================================ */
export const loginGoogle = async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) return res.status(400).json({ erro: "Token não enviado" });

    const decoded = await admin.auth().verifyIdToken(token);
    const { email, name, picture } = decoded;

    if (!email) {
      return res.status(400).json({ erro: "Token inválido: email não encontrado" });
    }

    let usuario = await prisma.usuario.findUnique({ where: { email } });

    // Cria o usuário se ainda não existir
    if (!usuario) {
      usuario = await prisma.usuario.create({
        data: {
          nome: name || "Usuário Google",
          email,
          senha: await bcrypt.hash("google-auth", 10), // Evita texto puro
          foto: picture || null,
        },
      });
    }

    const { senha, ...usuarioSemSenha } = usuario;
    res.status(200).json({ usuario: usuarioSemSenha });
  } catch (error) {
    console.error("❌ Erro ao validar login com Google:", error);
    res.status(500).json({ erro: "Erro ao validar login com Google" });
  }
};

/* ============================================================
   🔄 ESQUECI MINHA SENHA (enviar e-mail com token)
============================================================ */
export const solicitarRedefinicaoSenha = async (req, res) => {
  const { email } = req.body;

  try {
    if (!email) return res.status(400).json({ erro: "Email é obrigatório" });

    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario) return res.status(404).json({ erro: "Usuário não encontrado" });

    const token = crypto.randomBytes(32).toString("hex");
    const expiracao = new Date(Date.now() + 3600000); // 1 hora

    await prisma.usuario.update({
      where: { email },
      data: { resetToken: token, resetTokenExpira: expiracao },
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const link = `http://localhost:5173/redefinir-senha/${token}`;
    await transporter.sendMail({
      to: email,
      from: process.env.EMAIL_USER,
      subject: "Redefinição de senha - Loja Online",
      html: `
        <p>Você solicitou a redefinição de senha.</p>
        <p>Clique no link abaixo para redefinir:</p>
        <a href="${link}" target="_blank">${link}</a>
        <p>O link expira em 1 hora.</p>
      `,
    });

    res.json({ mensagem: "E-mail de redefinição enviado!" });
  } catch (error) {
    console.error("❌ Erro ao enviar e-mail de redefinição:", error);
    res.status(500).json({ erro: "Erro ao enviar e-mail de redefinição" });
  }
};

/* ============================================================
   🔐 REDEFINIR SENHA COM TOKEN
============================================================ */
export const redefinirSenha = async (req, res) => {
  const { token } = req.params;
  const { novaSenha } = req.body;

  try {
    if (!novaSenha) {
      return res.status(400).json({ erro: "Nova senha obrigatória" });
    }

    const usuario = await prisma.usuario.findFirst({
      where: {
        resetToken: token,
        resetTokenExpira: { gt: new Date() },
      },
    });

    if (!usuario) {
      return res.status(400).json({ erro: "Token inválido ou expirado" });
    }

    const senhaCriptografada = await bcrypt.hash(novaSenha, 10);

    await prisma.usuario.update({
      where: { id: usuario.id },
      data: {
        senha: senhaCriptografada,
        resetToken: null,
        resetTokenExpira: null,
      },
    });

    res.json({ mensagem: "Senha redefinida com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao redefinir senha:", error);
    res.status(500).json({ erro: "Erro ao redefinir senha" });
  }
};

/* ============================================================
   🧍 LISTAR TODOS OS USUÁRIOS
============================================================ */
export const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        endereco: true,
        foto: true,
        criadoEm: true,
      },
    });

    res.json(usuarios);
  } catch (error) {
    console.error("❌ Erro ao listar usuários:", error);
    res.status(500).json({ erro: "Erro ao listar usuários" });
  }
};

/* ============================================================
   🔎 BUSCAR USUÁRIO POR ID
============================================================ */
export const buscarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await prisma.usuario.findUnique({
      where: { id: Number(id) },
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        endereco: true,
        foto: true,
        pedido: {
          select: {
            id: true,
            total: true,
            status: true,
            dataPedido: true,
          },
          orderBy: { dataPedido: "desc" },
        },
      },
    });

    if (!usuario) return res.status(404).json({ erro: "Usuário não encontrado" });
    res.json(usuario);
  } catch (error) {
    console.error("❌ Erro ao buscar usuário:", error);
    res.status(500).json({ erro: "Erro ao buscar usuário" });
  }
};

/* ============================================================
   ✏️ ATUALIZAR PERFIL DO USUÁRIO
============================================================ */
export const atualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email, telefone, endereco, foto } = req.body;

    const usuarioAtualizado = await prisma.usuario.update({
      where: { id: Number(id) },
      data: { nome, email, telefone, endereco, foto },
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        endereco: true,
        foto: true,
      },
    });

    res.status(200).json(usuarioAtualizado);
  } catch (error) {
    console.error("❌ Erro ao atualizar usuário:", error);
    res.status(500).json({ erro: "Erro ao atualizar usuário" });
  }
};
