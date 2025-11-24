import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Criar categoria
export const criarCategoria = async (req, res) => {
  try {
    const { nome } = req.body;

    if (!nome) {
      return res.status(400).json({ error: "O nome da categoria é obrigatório." });
    }

    const categoria = await prisma.categoria.create({
      data: { nome },
    });

    return res.status(201).json(categoria);
  } catch (error) {
    console.error("Erro ao criar categoria:", error);
    return res.status(500).json({ error: "Erro interno no servidor." });
  }
};

// Listar categorias
export const listarCategorias = async (req, res) => {
  try {
    const categorias = await prisma.categoria.findMany();
    return res.json(categorias);
  } catch (error) {
    console.error("Erro ao listar categorias:", error);
    return res.status(500).json({ error: "Erro interno no servidor." });
  }
};
