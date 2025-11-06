import { Link, useNavigate } from "react-router-dom";
import estilos from "./Cadastro.module.css";
import Footer from "../components/Footer";

export default function Cadastro() {
  const navigate = useNavigate();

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
          <form className={estilos.formulario}>
            <label htmlFor="nome">Nome completo:</label>
            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Digite seu nome"
              required
            />

            <label htmlFor="dataNascimento">Data de nascimento:</label>
            <input
              type="date"
              id="dataNascimento"
              name="dataNascimento"
              required
            />

            <label htmlFor="contato">E-mail ou telefone:</label>
            <input
              type="text"
              id="contato"
              name="contato"
              placeholder="Digite seu e-mail ou telefone"
              required
            />

            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Crie sua senha"
              required
            />

            <button type="button" onClick={() => navigate("/login")}>
              Cadastrar
            </button>
          </form>
        </div>
      </div>
     
    </>
  );
}
