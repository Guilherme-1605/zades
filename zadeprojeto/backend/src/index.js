import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Rotas
import usuarioRoutes from "./routes/usuarios.js";
import produtoRoutes from "./routes/produtos.js";
import carrinhoRoutes from "./routes/carrinho.js";
import pedidoRoutes from "./routes/pedidos.js";
import authRoutes from "./routes/auth.js";
import categoriaRoutes from "./routes/categorias.js";

dotenv.config();

const app = express();

// Necessário para resolver "__dirname" em módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🟢 Middleware de log (para depuração)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// 🟣 Middlewares base
app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

// 🖼️ Servir imagens da pasta uploads
app.use("/uploads", express.static(path.resolve(__dirname, "../uploads")));

// 🟢 Rotas principais
app.use("/auth", authRoutes);
app.use("/usuarios", usuarioRoutes);
app.use("/produtos", produtoRoutes);
app.use("/carrinho", carrinhoRoutes);
app.use("/pedidos", pedidoRoutes);
app.use("/categorias", categoriaRoutes);  // ✅ AGORA ESTÁ CORRETO

// 🧪 Rota de teste
app.get("/", (req, res) => {
  res.send("✅ API funcionando corretamente!");
});

// 🔥 Tratamento de rotas inexistentes
app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada" });
});

// 🧩 Tratamento de erros internos
app.use((err, req, res, next) => {
  console.error("Erro interno:", err);
  res.status(500).json({ erro: "Erro interno no servidor" });
});

// 🚀 Inicialização do servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
