import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const adicionarAoCarrinho = async (req, res) => {
  try {
    const { usuarioId, produtoId, quantidade } = req.body;
    const item = await prisma.carrinho.create({
      data: { usuarioId, produtoId, quantidade },
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

export const listarCarrinho = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    const itens = await prisma.carrinho.findMany({
      where: { usuarioId: Number(usuarioId) },
      include: { produto: true },
    });
    res.json(itens);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};
