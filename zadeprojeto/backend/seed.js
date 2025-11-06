// backend/seed.js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed...");

  // Categorias
  const roupas = await prisma.categoria.create({
    data: { nome: "Roupas Femininas" },
  });

  // Produtos
  await prisma.produto.createMany({
    data: [
      {
        nome: "Blazer Bege",
        descricao: "Blazer Bege de Botões Dourados, Feminino, Tam M",
        preco: 320.0,
        imagem: "/imagens/blazer-luxo.jpg",
        estoque: 10,
        categoriaId: roupas.id,
      },
      {
        nome: "Calça Pantalona Azul",
        descricao: "Calça Pantalona Azul Serenity, Tam P",
        preco: 290.0,
        imagem: "/imagens/calca-luxo.jpg",
        estoque: 15,
        categoriaId: roupas.id,
      },
    ],
  });

  // Usuário
  const usuario = await prisma.usuario.create({
    data: {
      nome: "Raissa Nathielly",
      email: "raissa@example.com",
      senha: "123456",
      endereco: "Rua Exemplo, 123",
      cidade: "São Paulo",
      estado: "SP",
      cep: "01234-567",
    },
  });

  // Curtidas
  await prisma.curtida.create({
    data: { usuarioId: usuario.id, produtoId: 1 },
  });

  // Pedido
  const pedido = await prisma.pedido.create({
    data: {
      usuarioId: usuario.id,
      total: 610.0,
      status: "PAGO",
      enderecoEntrega: "Rua Exemplo, 123 - São Paulo, SP",
    },
  });

  await prisma.itemPedido.createMany({
    data: [
      {
        pedidoId: pedido.id,
        produtoId: 1,
        quantidade: 1,
        precoUnitario: 320.0,
      },
      {
        pedidoId: pedido.id,
        produtoId: 2,
        quantidade: 1,
        precoUnitario: 290.0,
      },
    ],
  });

  console.log("✅ Seed concluído com sucesso!");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
