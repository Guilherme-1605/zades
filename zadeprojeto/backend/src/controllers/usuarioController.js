import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Criar novo usuário
export const criarUsuario = async (req, res) => {
  try {
    const { nome, email, senha, telefone, endereco, foto } = req.body;

    const usuarioExistente = await prisma.usuario.findUnique({ where: { email } });
    if (usuarioExistente) {
      return res.status(400).json({ erro: "Email já cadastrado" });
    }

    const senhaHasheada = await bcrypt.hash(senha, 10);

    const usuario = await prisma.usuario.create({
      data: { nome, email, senha: senhaHasheada, telefone, endereco, foto },
    });

    const { senha: _, ...usuarioSemSenha } = usuario;
    res.status(201).json(usuarioSemSenha);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// Listar todos os usuários
export const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany({
      select: { id: true, nome: true, email: true, telefone: true, endereco: true, foto: true },
    });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// Buscar usuário por ID
export const buscarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await prisma.usuario.findUnique({
      where: { id: Number(id) },
      select: { id: true, nome: true, email: true, telefone: true, endereco: true, foto: true },
    });
    if (!usuario) return res.status(404).json({ erro: "Usuário não encontrado" });
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// Login de usuário
export const loginUsuario = async (req, res) => {
  try {
    const { email, senha } = req.body;
    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario) return res.status(404).json({ erro: "Email não cadastrado" });

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    if (!senhaCorreta) return res.status(401).json({ erro: "Senha incorreta" });

    const { senha: _, ...usuarioSemSenha } = usuario;
    res.status(200).json(usuarioSemSenha);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// Atualizar usuário
export const atualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email, telefone, endereco, foto } = req.body;

    const usuarioAtualizado = await prisma.usuario.update({
      where: { id: Number(id) },
      data: { nome, email, telefone, endereco, foto },
      select: { id: true, nome: true, email: true, telefone: true, endereco: true, foto: true },
    });

    res.status(200).json(usuarioAtualizado);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};
