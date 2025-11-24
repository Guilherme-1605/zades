import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const navigate = useNavigate();

  const API_URL = "http://localhost:5000";

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem("");

    try {
      const resposta = await fetch(`${backendURL}/auth/EsqueciSenha`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const dados = await resposta.json();
      setMensagem(dados.mensagem);
    } catch (error) {
      setMensagem("Erro ao enviar solicitação.");
    }
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Esqueci minha senha</h2>

      <form onSubmit={handleSubmit}>
        <label>Email cadastrado:</label><br />
        <input
          type="email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", width: "250px" }}
        />

        <br /><br />

        <button type="submit">Enviar link de recuperação</button>
      </form>

      {mensagem && <p>{mensagem}</p>}

      <br />
      <button onClick={() => navigate("/login")}>Voltar ao login</button>
    </div>
  );
}
