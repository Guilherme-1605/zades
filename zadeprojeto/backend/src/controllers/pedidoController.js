import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const criarPedido = async (req, res) => {
  try {
    const { usuarioId, total, enderecoEntrega, itens } = req.body;

    const pedido = await prisma.pedido.create({
      data: {
        usuarioId,
        total,
        enderecoEntrega,
        itens: {
          create: itens.map((item) => ({
            produtoId: item.produtoId,
            quantidade: item.quantidade,
            precoUnitario: item.precoUnitario,
          })),
        },
      },
      include: { itens: true },
    });

    res.status(201).json(pedido);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

export const listarPedidos = async (req, res) => {
  try {
    const pedidos = await prisma.pedido.findMany({
      include: { itens: true, usuario: true },
    });
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};
