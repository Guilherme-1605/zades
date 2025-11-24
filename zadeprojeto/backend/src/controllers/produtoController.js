import { PrismaClient } from "@prisma/client";
import multer from "multer";
import path from "path";
import fs from "fs";

const prisma = new PrismaClient();
const uploadDir = path.resolve("uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Configuração do Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}${path.extname(file.originalname)}`);
  }
});

export const upload = multer({ storage });

/* Criar produto */
export const criarProduto = async (req, res) => {
  try {
    const { nome, descricao, preco, estoque } = req.body;

    if (!nome || !preco) {
      return res.status(400).json({ erro: "Nome e preço são obrigatórios" });
    }

    const imagem = req.file ? `/uploads/${req.file.filename}` : null;

    const produto = await prisma.produto.create({
      data: {
        nome,
        descricao: descricao || "",
        preco: Number(preco),
        estoque: Number(estoque) || 0,
        imagem,
      }
    });

    return res.status(201).json(produto);
  } catch (error) {
    console.error("❌ Erro ao criar produto:", error);
    return res.status(500).json({ erro: "Erro ao criar produto" });
  }
};

/* Listar produtos */
export const listarProdutos = async (req, res) => {
  try {
    const produtos = await prisma.produto.findMany({
      orderBy: { id: "desc" }
    });

    return res.json(produtos);
  } catch (error) {
    console.error("❌ Erro ao listar produtos:", error);
    return res.status(500).json({ erro: "Erro ao listar produtos" });
  }
};

/* Buscar produto por ID */
export const buscarProdutoPorId = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ erro: "ID inválido" });
    }

    const produto = await prisma.produto.findUnique({
      where: { id }
    });

    if (!produto) {
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    return res.json(produto);
  } catch (error) {
    console.error("❌ Erro ao buscar produto:", error);
    return res.status(500).json({ erro: "Erro ao buscar produto" });
  }
};

/* Atualizar produto */
export const atualizarProduto = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nome, descricao, preco, estoque } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ erro: "ID inválido" });
    }

    if (!nome || !preco) {
      return res.status(400).json({ erro: "Nome e preço são obrigatórios" });
    }

    const imagem = req.file ? `/uploads/${req.file.filename}` : undefined;

    const produto = await prisma.produto.update({
      where: { id },
      data: {
        nome,
        descricao: descricao || "",
        preco: Number(preco),
        estoque: Number(estoque) || 0,
        ...(imagem && { imagem }),
      }
    });

    return res.json(produto);
  } catch (error) {
    console.error("❌ Erro ao atualizar produto:", error);
    return res.status(500).json({ erro: "Erro ao atualizar produto" });
  }
};

/* Deletar produto */
export const deletarProduto = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ erro: "ID inválido" });
    }

    await prisma.produto.delete({
      where: { id }
    });

    return res.json({ mensagem: "Produto removido com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao deletar produto:", error);
    return res.status(500).json({ erro: "Erro ao deletar produto" });
  }
};
