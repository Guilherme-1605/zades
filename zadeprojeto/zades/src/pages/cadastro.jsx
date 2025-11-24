import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import estilos from "./Cadastro.module.css";
import Footer from "../components/Footer";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase/firebase";

export default function Cadastro() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: "",
    dataNascimento: "",
    contato: "",
    senha: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Envia cadastro manual
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { nome, dataNascimento, contato, senha } = form;

    const isEmail = contato.includes("@");

    const novoUsuario = {
      nome,
      senha,
      email: isEmail ? contato : null,
      telefone: !isEmail ? contato : null,
      dataNascimento,
      endereco: "",
      foto: "",
    };

    try {
      const response = await fetch("http://localhost:5000/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoUsuario),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.erro || "Erro ao cadastrar");

      alert("✅ Cadastro realizado com sucesso!");
      navigate("/login");
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      alert("❌ Erro: " + error.message);
    }
  };

  // 🔥 Cadastro/Login com Google
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const token = await result.user.getIdToken();

      const response = await fetch("http://localhost:5000/usuarios/login-google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Erro ao logar com Google");

      const usuario = data.usuario || data;
      localStorage.setItem("tipoUsuario", "usuario");
      localStorage.setItem("usuarioId", usuario.id);
      localStorage.setItem("usuarioNome", usuario.nome);
      localStorage.setItem("usuarioEmail", usuario.email);

      alert(`Bem-vindo, ${usuario.nome}!`);
      navigate("/produtos");
    } catch (error) {
      console.error("Erro no login com Google:", error);
      alert("Falha ao conectar com o Google.");
    }
  };

  return (
    <>
      <div className={estilos.fundo}>
        <div className={estilos.overlay}></div>

        <div className={estilos.container}>
          <button
            className={estilos.voltar}
            type="button"
            onClick={() => navigate("/login")}
          >
            &#8592; Voltar para Login
          </button>

          <h2 className={estilos.titulo}>
            Bem-vindo(a) à <span>Zade’s</span>
          </h2>
          <p className={estilos.subtitulo}>
            Cadastre-se para estar sempre na moda ✨
          </p>

          <form className={estilos.formulario} onSubmit={handleSubmit}>
            <label htmlFor="nome">Nome completo:</label>
            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              required
            />

            <label htmlFor="dataNascimento">Data de nascimento:</label>
            <input
              type="date"
              name="dataNascimento"
              value={form.dataNascimento}
              onChange={handleChange}
              required
            />

            <label htmlFor="contato">E-mail ou telefone:</label>
            <input
              type="text"
              name="contato"
              value={form.contato}
              onChange={handleChange}
              required
            />

            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              name="senha"
              value={form.senha}
              onChange={handleChange}
              required
            />

            <button type="submit" className={estilos.formulariobtn}>
              Cadastrar
            </button>

            <div className={estilos.divisor}>
              <span>ou</span>
            </div>

            <button
              type="button"
              className={estilos.googleBtn}
              onClick={handleGoogleLogin}
            >
              <FcGoogle size={22} /> Fazer Login com o Google
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
