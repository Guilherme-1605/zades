import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const criarProduto = async (req, res) => {
  try {
    const { nome, descricao, preco, imagem, estoque, categoriaId } = req.body;
    const produto = await prisma.produto.create({
      data: { nome, descricao, preco, imagem, estoque, categoriaId },
    });
    res.status(201).json(produto);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

export const listarProdutos = async (req, res) => {
  try {
    const produtos = await prisma.produto.findMany({ include: { categoria: true } });
    res.json(produtos);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const buscarProduto = async (req, res) => {
  try {
    const { id } = req.params;
    const produto = await prisma.produto.findUnique({
      where: { id: Number(id) },
      include: { categoria: true },
    });
    if (!produto) return res.status(404).json({ erro: "Produto não encontrado" });
    res.json(produto);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};
