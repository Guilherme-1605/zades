import { useState } from "react";
import { useNavigate } from "react-router-dom";
import estilos from "./Cadastro.module.css";
import Footer from "../components/Footer";

export default function Cadastro() {
  const navigate = useNavigate();

  // estado para armazenar os dados do formulário
  const [form, setForm] = useState({
    nome: "",
    dataNascimento: "",
    contato: "",
    senha: "",
  });

  // Função que atualiza o estado quando o usuário digita
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Função que envia os dados para o backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    // separa os campos
    const { nome, dataNascimento, contato, senha } = form;

    // detecta se é email ou telefone
    const isEmail = contato.includes("@");

    const novoUsuario = {
      nome,
      senha,
      email: isEmail ? contato : null,
      telefone: !isEmail ? contato : null,
      endereco: "", // opcional
      foto: "", // opcional
    };

    try {
      const response = await fetch("http://localhost:5000/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoUsuario),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.erro || "Erro ao cadastrar usuário.");
        return;
      }

      alert("✅ Cadastro realizado com sucesso!");
      navigate("/login");
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      alert("❌ Erro de conexão com o servidor.");
    }
  };

  return (
    <>
      <div className={estilos.fundo}>
        <div className={estilos.overlay}></div>

        <div className={estilos.container}>
          {/* Botão de voltar */}
          <button
            className={estilos.voltar}
            type="button"
            onClick={() => navigate("/login")}
          >
            &#8592; Voltar para Login
          </button>

          {/* Título e subtítulo */}
          <h2 className={estilos.titulo}>
            Bem-vindo(a) à <span>Zade’s</span>
          </h2>
          <p className={estilos.subtitulo}>
            Cadastre-se para estar sempre na moda ✨
          </p>

          {/* Formulário de cadastro */}
          <form className={estilos.formulario} onSubmit={handleSubmit}>
            <label htmlFor="nome">Nome completo:</label>
            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Digite seu nome"
              value={form.nome}
              onChange={handleChange}
              required
            />

            <label htmlFor="dataNascimento">Data de nascimento:</label>
            <input
              type="date"
              id="dataNascimento"
              name="dataNascimento"
              value={form.dataNascimento}
              onChange={handleChange}
              required
            />

            <label htmlFor="contato">E-mail ou telefone:</label>
            <input
              type="text"
              id="contato"
              name="contato"
              placeholder="Digite seu e-mail ou telefone"
              value={form.contato}
              onChange={handleChange}
              required
            />

            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Crie sua senha"
              value={form.senha}
              onChange={handleChange}
              required
            />

            <button type="submit">Cadastrar</button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
