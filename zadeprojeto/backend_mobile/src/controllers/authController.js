import { PrismaClient } from "@prisma/client";
import nodemailer from "nodemailer";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();
const prisma = new PrismaClient();

// =============================
// 📧 Configuração do Nodemailer
// =============================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ===================================
// 📌 Enviar e-mail de recuperação
// POST /auth/EsqueciSenha
// ===================================
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const usuario = await prisma.usuario.findUnique({
      where: { email },
    });

    if (!usuario) {
      return res.status(404).json({ mensagem: "E-mail não encontrado." });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expira = new Date(Date.now() + 3600000); // 1h

    await prisma.usuario.update({
      where: { email },
      data: {
        resetToken: token,
        resetTokenExpira: expira,
      },
    });

    const link = `${process.env.FRONTEND_URL}/RedefinirSenha/${token}`;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Redefinição de Senha",
      html: `
        <h2>Redefinição de Senha</h2>
        <p>Clique no botão abaixo para redefinir sua senha:</p>
        <a href="${link}" style="
          padding: 10px 20px;
          background: #4f46e5;
          color: white;
          text-decoration: none;
          border-radius: 5px;
        ">Redefinir Senha</a>
        <p>Se você não fez essa solicitação, ignore este e-mail.</p>
      `,
    });

    return res.json({ mensagem: "E-mail enviado com sucesso!" });
  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);
    return res.status(500).json({ mensagem: "Erro ao enviar e-mail." });
  }
};

// ===================================
// 📌 Redefinir senha
// POST /auth/RedefinirSenha/:token
// ===================================
export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { novaSenha } = req.body;

  try {
    const usuario = await prisma.usuario.findFirst({
      where: {
        resetToken: token,
        resetTokenExpira: { gt: new Date() },
      },
    });

    if (!usuario) {
      return res.status(400).json({ mensagem: "Token inválido ou expirado." });
    }

    await prisma.usuario.update({
      where: { id: usuario.id },
      data: {
        senha: novaSenha,
        resetToken: null,
        resetTokenExpira: null,
      },
    });

    return res.json({ mensagem: "Senha redefinida com sucesso!" });
  } catch (error) {
    console.error("Erro ao redefinir senha:", error);
    return res.status(500).json({ mensagem: "Erro ao redefinir senha." });
  }
};
