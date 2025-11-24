import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// 🟢 Criar novo pedido
export const criarPedido = async (req, res) => {
  try {
    const { usuarioId, enderecoEntrega, itens, metodoPagamento, observacoes } = req.body;

    // Verificação de campos obrigatórios
    if (!usuarioId || !itens || itens.length === 0) {
      return res.status(400).json({ erro: "Dados do pedido inválidos." });
    }

    // Verifica se o usuário existe
    const usuarioExiste = await prisma.usuario.findUnique({
      where: { id: usuarioId },
    });

    if (!usuarioExiste) {
      return res.status(404).json({ erro: "Usuário não encontrado." });
    }

    // Calcula o total do pedido
    const total = itens.reduce(
      (acc, item) => acc + item.precoUnitario * item.quantidade,
      0
    );

    // Cria o pedido com os itens vinculados
    const pedido = await prisma.pedido.create({
      data: {
        usuarioId,
        total,
        enderecoEntrega: enderecoEntrega || usuarioExiste.endereco || "Não informado",
        metodoPagamento: metodoPagamento || "Não informado",
        observacoes: observacoes || null,
        status: "PENDENTE",
        itempedido: {
          create: itens.map((item) => ({
            produtoId: item.produtoId,
            quantidade: item.quantidade,
            precoUnitario: item.precoUnitario,
          })),
        },
      },
      include: {
        itempedido: {
          include: { produto: true },
        },
      },
    });

    // Limpa o carrinho após finalizar o pedido
    await prisma.carrinho.deleteMany({
      where: { usuarioId },
    });

    res.status(201).json(pedido);
  } catch (error) {
    console.error("❌ Erro ao criar pedido:", error);
    res.status(400).json({ erro: error.message });
  }
};

// 🟣 Listar todos os pedidos
export const listarPedidos = async (req, res) => {
  try {
    const pedidos = await prisma.pedido.findMany({
      include: {
        usuario: true,
        itempedido: {
          include: { produto: true },
        },
      },
      orderBy: { id: "desc" },
    });

    res.json(pedidos);
  } catch (error) {
    console.error("❌ Erro ao listar pedidos:", error);
    res.status(500).json({ erro: error.message });
  }
};

// 🟠 Listar pedidos de um usuário específico (para a página de perfil)
export const listarPedidosUsuario = async (req, res) => {
  try {
    const { usuarioId } = req.params;

    if (!usuarioId) {
      return res.status(400).json({ erro: "ID do usuário não fornecido." });
    }

    const pedidos = await prisma.pedido.findMany({
      where: { usuarioId: Number(usuarioId) },
      include: {
        itempedido: {
          include: { produto: true },
        },
      },
      orderBy: { id: "desc" },
    });

    res.json(pedidos);
  } catch (error) {
    console.error("❌ Erro ao buscar pedidos do usuário:", error);
    res.status(500).json({ erro: error.message });
  }
};
