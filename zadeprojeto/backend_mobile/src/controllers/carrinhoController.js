import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// 🟢 Adicionar produto ao carrinho
export const adicionarAoCarrinho = async (req, res) => {
  try {
    const { usuarioId, produtoId, quantidade } = req.body;

    if (!usuarioId || !produtoId)
      return res.status(400).json({ erro: "Usuário e produto são obrigatórios." });

    // Verifica se já existe o produto no carrinho do usuário
    const existente = await prisma.carrinho.findFirst({
      where: { usuarioId, produtoId },
    });

    let item;
    if (existente) {
      // Atualiza quantidade se já existir
      item = await prisma.carrinho.update({
        where: { id: existente.id },
        data: { quantidade: existente.quantidade + (quantidade || 1) },
      });
    } else {
      // Cria novo item
      item = await prisma.carrinho.create({
        data: { usuarioId, produtoId, quantidade: quantidade || 1 },
      });
    }

    res.status(201).json(item);
  } catch (error) {
    console.error("❌ Erro ao adicionar ao carrinho:", error);
    res.status(400).json({ erro: error.message });
  }
};

// 🟡 Listar itens do carrinho do usuário
export const listarCarrinho = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    if (!usuarioId) return res.status(400).json({ erro: "ID do usuário é obrigatório." });

    const itens = await prisma.carrinho.findMany({
      where: { usuarioId: Number(usuarioId) },
      include: { produto: true },
    });

    res.json(itens);
  } catch (error) {
    console.error("❌ Erro ao listar carrinho:", error);
    res.status(500).json({ erro: error.message });
  }
};

// 🟠 Atualizar quantidade de um item
export const atualizarQuantidade = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantidade } = req.body;

    const item = await prisma.carrinho.update({
      where: { id: Number(id) },
      data: { quantidade },
    });

    res.json(item);
  } catch (error) {
    console.error("❌ Erro ao atualizar quantidade:", error);
    res.status(400).json({ erro: error.message });
  }
};

// 🔴 Remover produto do carrinho
export const removerItem = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.carrinho.delete({ where: { id: Number(id) } });
    res.json({ mensagem: "Item removido com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao remover item:", error);
    res.status(400).json({ erro: error.message });
  }
};

// ⚫ Esvaziar todo o carrinho de um usuário
export const limparCarrinho = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    await prisma.carrinho.deleteMany({ where: { usuarioId: Number(usuarioId) } });
    res.json({ mensagem: "Carrinho esvaziado!" });
  } catch (error) {
    console.error("❌ Erro ao limpar carrinho:", error);
    res.status(500).json({ erro: error.message });
  }
};
