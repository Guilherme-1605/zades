import { Link, useNavigate } from "react-router-dom";
import estilos from "./Login.module.css";
import Footer from "../components/Footer";
import React, { useState } from "react";

import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase/firebase";

// 🔗 URL fixa do backend
const API_URL = "http://localhost:5000";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);

  // 🔒 Função para salvar dados do usuário no localStorage
  const salvarUsuarioLocal = (usuario, tipo = "usuario") => {
    localStorage.setItem("tipoUsuario", tipo);
    localStorage.setItem("usuarioId", usuario.id);
    localStorage.setItem("usuarioNome", usuario.nome);
    localStorage.setItem("usuarioEmail", usuario.email);
  };

  // 🔐 Login manual (email/senha)
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }

    setCarregando(true);

    // 🧠 Login do admin (local)
    if (email === "admin@loja.com" && senha === "admin123") {
      salvarUsuarioLocal(
        { id: 0, nome: "Administrador", email: "admin@loja.com" },
        "admin"
      );
      alert("Bem-vindo, administrador!");
      navigate("/admin");
      setCarregando(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/usuarios/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.erro || "Email ou senha inválidos.");
        return;
      }

      salvarUsuarioLocal(data);
      alert(`Bem-vindo, ${data.nome}!`);
      navigate("/produtos");
    } catch (error) {
      console.error("Erro ao conectar ao backend:", error);
      alert("Erro de conexão. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  };

  // 🔥 Login com Google (Firebase)
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const token = await result.user.getIdToken();

      const response = await fetch(`${API_URL}/usuarios/login-google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.erro || "Erro ao logar com Google");

      const usuario = data.usuario || data;
      salvarUsuarioLocal(usuario);
      alert(`Bem-vindo, ${usuario.nome}!`);
      navigate("/produtos");
    } catch (error) {
      console.error("Erro ao autenticar com Google:", error);
      alert("Erro ao autenticar com Google.");
    }
  };

  return (
    <>
      <section className={estilos.loginSection}>
        <div className={estilos.imagemLateral} />

        <div className={estilos.card}>
          <button
            className={estilos.voltar}
            type="button"
            onClick={() => navigate("/")}
          >
            &#8592; Voltar para Início
          </button>

          <h1>Bem-Vindo (a) de Volta</h1>
          <p>Faça Login para Continuar</p>

          <form className={estilos.form} onSubmit={handleLogin}>
            <label htmlFor="email">E-mail:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              id="senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />

            <button type="submit" className={estilos.botao} disabled={carregando}>
              {carregando ? "Verificando..." : "Entrar"}
            </button>

            <div className={estilos.links}>
              <Link to="/EsqueciSenha">Esqueci a senha</Link>
              <Link to="/cadastro">Cadastrar</Link>
            </div>
          </form>

          <button onClick={handleGoogleLogin} className={estilos.googleBtn}>
            Entrar com Google
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}
