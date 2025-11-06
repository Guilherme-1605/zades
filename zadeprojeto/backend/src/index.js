import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import usuarioRoutes from "./routes/usuarios.js";
import produtoRoutes from "./routes/produtos.js";
import carrinhoRoutes from "./routes/carrinho.js";
import pedidoRoutes from "./routes/pedidos.js";

dotenv.config();

const app = express();

// Middleware para log de requisições (opcional, ajuda a depurar)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Habilita JSON e CORS
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173", // endereço do frontend
  credentials: true,
}));

// Rotas principais
app.use("/usuarios", usuarioRoutes);
app.use("/produtos", produtoRoutes);
app.use("/carrinho", carrinhoRoutes);
app.use("/pedidos", pedidoRoutes);

// Rota de teste da API
app.get("/", (req, res) => res.send("✅ API funcionando corretamente!"));

// Inicia o servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
