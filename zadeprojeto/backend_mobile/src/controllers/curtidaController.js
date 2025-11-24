import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// 🟢 Adicionar produto à lista de curtidas
export const adicionarCurtida = async (req, res) => {
  try {
    const { usuarioId, produtoId } = req.body;

    if (!usuarioId || !produtoId) {
      return res.status(400).json({ erro: "Usuário e produto são obrigatórios." });
    }

    // Verifica se o produto já está curtido
    const existente = await prisma.curtida.findUnique({
      where: {
        usuarioId_produtoId: {
          usuarioId: Number(usuarioId),
          produtoId: Number(produtoId),
        },
      },
    });

    if (existente) {
      return res.status(409).json({ mensagem: "Produto já está na lista de curtidas." });
    }

    const curtida = await prisma.curtida.create({
      data: {
        usuarioId: Number(usuarioId),
        produtoId: Number(produtoId),
      },
    });

    res.status(201).json(curtida);
  } catch (error) {
    console.error("❌ Erro ao adicionar curtida:", error);
    res.status(500).json({ erro: "Erro interno ao adicionar curtida." });
  }
};

// 🟡 Listar produtos curtidos por um usuário
export const listarCurtidas = async (req, res) => {
  try {
    const { usuarioId } = req.params;

    if (!usuarioId) {
      return res.status(400).json({ erro: "ID do usuário é obrigatório." });
    }

    const curtidas = await prisma.curtida.findMany({
      where: { usuarioId: Number(usuarioId) },
      include: { produto: true }, // Inclui os dados do produto
      orderBy: { criadoEm: "desc" },
    });

    res.json(curtidas);
  } catch (error) {
    console.error("❌ Erro ao listar curtidas:", error);
    res.status(500).json({ erro: "Erro interno ao listar curtidas." });
  }
};

// 🔴 Remover produto da lista de curtidas
export const removerCurtida = async (req, res) => {
  try {
    const { usuarioId, produtoId } = req.body;

    if (!usuarioId || !produtoId) {
      return res.status(400).json({ erro: "Usuário e produto são obrigatórios." });
    }

    await prisma.curtida.delete({
      where: {
        usuarioId_produtoId: {
          usuarioId: Number(usuarioId),
          produtoId: Number(produtoId),
        },
      },
    });

    res.json({ mensagem: "Produto removido das curtidas com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao remover curtida:", error);
    res.status(500).json({ erro: "Erro interno ao remover curtida." });
  }
};
