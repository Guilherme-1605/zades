import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  // O token é enviado no cabeçalho Authorization como "Bearer [token]"
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ erro: "Acesso negado. Token não fornecido." });
  }

  const token = authHeader.split(" ")[1]; // Pega o token após "Bearer"

  if (!token) {
    return res.status(401).json({ erro: "Acesso negado. Formato de token inválido." });
  }

  try {
    // Verifica e decodifica o token usando a chave secreta
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Adiciona o ID do usuário decodificado ao objeto de requisição
    req.usuarioId = decoded.id; 
    
    next();
  } catch (error) {
    console.error("❌ Erro na verificação do token:", error);
    return res.status(403).json({ erro: "Token inválido ou expirado." });
  }
};
