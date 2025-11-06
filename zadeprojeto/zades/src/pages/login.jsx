import { Link, useNavigate } from "react-router-dom";
import estilos from "./Login.module.css";
import Footer from "../components/Footer";
import React, { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }

    setCarregando(true);

    // 🔐 Login do admin (opcional)
    const ADMIN_EMAIL = "admin@loja.com";
    const ADMIN_SENHA = "admin123";
    if (email === ADMIN_EMAIL && senha === ADMIN_SENHA) {
      localStorage.setItem("tipoUsuario", "admin");
      alert("Bem-vindo, administrador!");
      navigate("/admin");
      setCarregando(false);
      return;
    }

    try {
      // Chama o backend
      const response = await fetch("http://localhost:5000/usuarios/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Mostra erro retornado pelo backend
        alert(data.erro);
        setCarregando(false);
        return;
      }

      // Login bem-sucedido
      localStorage.setItem("tipoUsuario", "usuario");
      localStorage.setItem("usuarioId", data.id); // opcional, útil para pegar info do usuário
      alert(`Bem-vindo, ${data.nome}!`);
      navigate("/produtos");
    } catch (error) {
      console.error("Erro ao conectar ao backend:", error);
      alert("Erro de conexão. Tente novamente.");
    } finally {
      setCarregando(false);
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
              name="email"
              placeholder="Digite seu e-mail"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />

            <button type="submit" className={estilos.botao} disabled={carregando}>
              {carregando ? "Verificando..." : "Entrar"}
            </button>

            <div className={estilos.links}>
              <a href="#">Esqueci a senha</a>
              <Link to="/cadastro">Cadastrar</Link>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}