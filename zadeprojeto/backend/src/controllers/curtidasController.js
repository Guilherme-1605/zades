const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function listarCurtidasDoUsuario(req, res) {
  try {
    const userId = req.userId; // extraído pelo middleware auth (veja abaixo)
    if (!userId) return res.status(401).json({ error: "Não autenticado" });

    const curtidas = await prisma.curtida.findMany({
      where: { usuarioId: userId },
      include: { produto: true },
      orderBy: { criadoEm: "desc" },
    });

    return res.json(curtidas); // frontend tratará e mapeará
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao buscar curtidas" });
  }
}

async function criarCurtida(req, res) {
  try {
    const userId = req.userId;
    const { produtoId } = req.body;
    if (!userId) return res.status(401).json({ error: "Não autenticado" });
    if (!produtoId) return res.status(400).json({ error: "produtoId obrigatório" });

    // tentativa de criar (a constraint @@unique no prisma evita duplicata)
    const curtida = await prisma.curtida.create({
      data: { usuarioId: userId, produtoId: Number(produtoId) },
      include: { produto: true },
    });

    return res.status(201).json(curtida);
  } catch (err) {
    console.error(err);
    // se duplicado, prisma vai lançar erro - trate como já existe
    return res.status(400).json({ error: "Não foi possível curtir (já curtido?)", details: err.message });
  }
}

async function removerCurtida(req, res) {
  try {
    const userId = req.userId;
    const produtoId = Number(req.params.produtoId);
    if (!userId) return res.status(401).json({ error: "Não autenticado" });

    // encontra a curtida
    const existente = await prisma.curtida.findUnique({
      where: { usuarioId_produtoId: { usuarioId: userId, produtoId } },
    });

    if (!existente) return res.status(404).json({ error: "Curtida não encontrada" });

    await prisma.curtida.delete({
      where: { id: existente.id },
    });

    return res.json({ success: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao remover curtida" });
  }
}

module.exports = {
  listarCurtidasDoUsuario,
  criarCurtida,
  removerCurtida,
};
