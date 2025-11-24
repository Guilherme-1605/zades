import estilos from "./ConfiguracoesConta.module.css";
import { useState } from "react";
import { AiOutlineExclamationCircle, AiOutlineCheckCircle } from "react-icons/ai";
import Topo from "../components/Topo";
import Footer from "../components/Footer";

export default function ConfiguracoesConta() {
  const [emailValidado, setEmailValidado] = useState(false);
  const [telefoneValidado, setTelefoneValidado] = useState(true);
  const [foto, setFoto] = useState("/perfil.png");

  // Estados para pop-up
  const [modalAberto, setModalAberto] = useState(false);
  const [campoEditando, setCampoEditando] = useState("");
  const [valor, setValor] = useState("");

  // Dados simulados (poderia vir do backend)
  const [dados, setDados] = useState({
    email: "ra.nathiielly@gmail.com",
    telefone: "+55 12 99110-9891",
    usuario: "RN20251106143833",
    endereco: {
      pais: "Brasil",
      estado: "SP",
      cidade: "São Paulo",
      bairro: "Jardim das Flores",
      rua: "Rua Exemplo, 123",
      cep: "01234-567",
      complemento: "Casa",
    },
  });

  const handleFoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFoto(URL.createObjectURL(file));
    }
  };

  const abrirModal = (campo) => {
    setCampoEditando(campo);
    setValor("");
    setModalAberto(true);
  };

  const salvarAlteracao = () => {
    if (!valor.trim()) {
      alert("Preencha o campo antes de salvar.");
      return;
    }

    // Atualiza o estado dependendo do campo
    setDados((prev) => {
      if (campoEditando === "email") return { ...prev, email: valor };
      if (campoEditando === "telefone") return { ...prev, telefone: valor };
      if (campoEditando === "usuario") return { ...prev, usuario: valor };
      if (campoEditando.startsWith("endereco.")) {
        const campoEndereco = campoEditando.split(".")[1];
        return {
          ...prev,
          endereco: { ...prev.endereco, [campoEndereco]: valor },
        };
      }
      if (campoEditando === "senha") {
        alert("Senha alterada com sucesso!");
        return prev;
      }
      return prev;
    });

    setModalAberto(false);
  };

  return (
    <>
      <Topo />

      <div className={estilos.container}>
        <div className={estilos.header}>
          <p className={estilos.breadcrumb}>Meu perfil &gt; Dados da sua conta</p>
          <h1>Dados da sua conta</h1>
        </div>

        <div className={estilos.layout}>
          {/* ===== Foto de Perfil lateral ===== */}
          <aside className={estilos.perfilLateral}>
            <img src={foto} alt="Foto de perfil" className={estilos.fotoLateral} />
            <input type="file" accept="image/*" onChange={handleFoto} />
          </aside>

          {/* ===== Área principal ===== */}
          <div className={estilos.dados}>
            {/* ===== E-mail ===== */}
            <div className={estilos.card}>
              <div className={estilos.cardHeader}>
                <div
                  className={`${estilos.status} ${
                    emailValidado ? estilos.validado : estilos.naoValidado
                  }`}
                >
                  {emailValidado ? (
                    <>
                      <AiOutlineCheckCircle size={18} /> Validado
                    </>
                  ) : (
                    <>
                      <AiOutlineExclamationCircle size={18} /> Não validado
                    </>
                  )}
                </div>
              </div>

              <div className={estilos.info}>
                <h3>E-mail</h3>
                <p>{dados.email}</p>
              </div>

              <div className={estilos.botoes}>
                {!emailValidado && (
                  <button className={`${estilos.botao} ${estilos.validar}`}>Validar</button>
                )}
                <button
                  className={`${estilos.botao} ${estilos.alterar}`}
                  onClick={() => abrirModal("email")}
                >
                  Alterar
                </button>
              </div>
            </div>

            {/* ===== Telefone ===== */}
            <div className={estilos.card}>
              <div className={estilos.cardHeader}>
                <div
                  className={`${estilos.status} ${
                    telefoneValidado ? estilos.validado : estilos.naoValidado
                  }`}
                >
                  {telefoneValidado ? (
                    <>
                      <AiOutlineCheckCircle size={18} /> Validado
                    </>
                  ) : (
                    <>
                      <AiOutlineExclamationCircle size={18} /> Não validado
                    </>
                  )}
                </div>
              </div>

              <div className={estilos.info}>
                <h3>Telefone</h3>
                <p>{dados.telefone}</p>
              </div>

               <div className={estilos.botoes}>
                {!emailValidado && (
                  <button className={`${estilos.botao} ${estilos.validar}`}>Validar</button>
                )}
                <button
                  className={`${estilos.botao} ${estilos.alterar}`}
                  onClick={() => abrirModal("telefone")}
                >
                  Alterar
                </button>
              </div>
            </div>

            {/* ===== Nome de usuário ===== */}
            <div className={estilos.card}>
              <div className={estilos.info}>
                <h3>Nome de usuário</h3>
                <p>{dados.usuario}</p>
              </div>
              <div className={estilos.botoes}>
                <button
                  className={`${estilos.botao} ${estilos.alterar}`}
                  onClick={() => abrirModal("usuario")}
                >
                  Alterar
                </button>
              </div>
            </div>

            {/* ===== Endereço ===== */}
            <div className={estilos.card}>
              <div className={estilos.info}>
                <h3>Endereço</h3>
                <div className={estilos.endereco}>
                  {Object.entries(dados.endereco).map(([chave, valor]) => (
                    <div key={chave}>
                      <strong>{chave[0].toUpperCase() + chave.slice(1)}:</strong> {valor}
                      <button
                        className={estilos.editarEndereco}
                        onClick={() => abrirModal(`endereco.${chave}`)}
                      >
                        ✏️
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ===== Senha ===== */}
            <div className={estilos.card}>
              <div className={estilos.info}>
                <h3>Senha</h3>
                <p>********</p>
              </div>
              <div className={estilos.botoes}>
                <button
                  className={`${estilos.botao} ${estilos.alterar}`}
                  onClick={() => abrirModal("senha")}
                >
                  Alterar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Modal de edição ===== */}
      {modalAberto && (
        <div className={estilos.modalOverlay}>
          <div className={estilos.modal}>
            <h2>Alterar {campoEditando.replace("endereco.", "").toUpperCase()}</h2>
            <input className={estilos.inputModal}
              type={campoEditando === "senha" ? "password" : "text"}
              placeholder ="Digite o novo valor"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
            />
            <div className={estilos.modalBotoes}>
              <button onClick={salvarAlteracao} className={estilos.salvar}>
                Salvar
              </button>
              <button onClick={() => setModalAberto(false)} className={estilos.cancelar}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
