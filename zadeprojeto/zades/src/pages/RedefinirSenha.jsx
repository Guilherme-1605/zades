import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function RedefinirSenha() {
  const { token } = useParams();
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const navigate = useNavigate();

  const backendURL = "http://localhost:5000";

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem("");

    if (senha !== confirmarSenha) {
      setMensagem("As senhas não coincidem!");
      return;
    }

    try {
      const resposta = await fetch(`${backendURL}/auth/RedefinirSenha/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ novaSenha: senha }),
      });

      const dados = await resposta.json();
      setMensagem(dados.mensagem);

      if (resposta.ok) {
        setTimeout(() => navigate("/login"), 2000);
      }

    } catch (error) {
      setMensagem("Erro ao redefinir senha.");
    }
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Redefinir Senha</h2>

      <form onSubmit={handleSubmit}>

        <label>Nova senha:</label><br />
        <input
          type="password"
          value={senha}
          required
          onChange={(e) => setSenha(e.target.value)}
          style={{ padding: "10px", width: "250px" }}
        />

        <br /><br />

        <label>Confirmar nova senha:</label><br />
        <input
          type="password"
          value={confirmarSenha}
          required
          onChange={(e) => setConfirmarSenha(e.target.value)}
          style={{ padding: "10px", width: "250px" }}
        />

        <br /><br />

        <button type="submit">Redefinir senha</button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
