import estilos from "./Perfil.module.css";
import { Link } from "react-router-dom";
import Topo from "../components/Topo";
import Footer from "../components/Footer";
import { useState, useEffect } from "react";

export default function Perfil() {
  const [usuario, setUsuario] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    const usuarioId = localStorage.getItem("usuarioId");
    if (usuarioId) {
      fetch(`http://localhost:5000/usuarios/${usuarioId}`)
        .then((res) => res.json())
        .then((data) => {
          setUsuario({
            ...data,
            foto: data.foto || "/perfil.png",
            endereco: data.endereco || "Não informado",
          });
          setEditData({
            ...data,
            foto: data.foto || "/perfil.png",
            endereco: data.endereco || "Não informado",
          });
        })
        .catch((err) => console.error("Erro ao buscar usuário:", err));
    }
  }, []);

  const abrirModal = () => {
    setEditData(usuario);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const fecharModal = () => setIsModalOpen(false);
  const ativarEdicao = () => setIsEditing(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setEditData((prev) => ({ ...prev, foto: imageUrl }));
    }
  };

  const resetFoto = () => setEditData({ ...editData, foto: usuario.foto });

  const salvarAlteracoes = async () => {
    try {
      const usuarioId = localStorage.getItem("usuarioId");
      if (!usuarioId) return;

      const response = await fetch(`http://localhost:5000/usuarios/${usuarioId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });

      if (!response.ok) {
        const erroData = await response.json();
        alert("Erro ao salvar: " + erroData.erro);
        return;
      }

      const data = await response.json();
      setUsuario(data);
      setIsModalOpen(false);
      setIsEditing(false);
      alert("Perfil atualizado com sucesso!");
    } catch (error) {
      console.error("Erro ao salvar alterações:", error);
      alert("Erro de conexão. Tente novamente.");
    }
  };

  if (!usuario) return <p>Carregando perfil...</p>;

  return (
    <>
      <Topo />
      <div className={estilos.container}>
        <div className={estilos.banner}>
          <img src="/banner.png" alt="Banner" />
        </div>

        <div className={estilos.cardPerfil}>
          <div className={estilos.avatarContainer}>
            <img className={estilos.avatar} src={usuario.foto} alt="Perfil" />
            <div className={estilos.infoNome}>
              <h2>{usuario.nome}</h2>
              <p>{usuario.email}</p>
            </div>
          </div>

          <button className={estilos.botaoEditar} onClick={abrirModal}>
            ✏️ Editar Perfil
          </button>

          <div className={estilos.infoContainer}>
            <p><strong>Endereço:</strong> {usuario.endereco}</p>
            <p><strong>Telefone:</strong> {usuario.telefone}</p>
          </div>
        </div>

        <div className={estilos.atalhos}>
          <h3>Atalhos</h3>
          <div className={estilos.gridAtalhos}>
            <Link className={estilos.atalho} to="/carrinho">🛒 Carrinho</Link>
            <Link className={estilos.atalho} to="/curtidos">❤️ Curtidos</Link>
            <Link className={estilos.atalho} to="/historicopedidos">📜 Histórico</Link>
            <Link className={estilos.atalho} to="/andamentopedido">💳 Pedidos</Link>
            <Link className={estilos.atalho} to="/configuracoesconta">⚙️ Configurações</Link>
          </div>
        </div>

        {isModalOpen && editData && (
          <div className={estilos.modalOverlay}>
            <div className={estilos.modal}>
              <button className={estilos.fechar} onClick={fecharModal}>×</button>
              <h2>Editar Perfil</h2>

              <div className={estilos.modalContent}>
                <div className={estilos.fotoContainer}>
                  <img src={editData.foto} alt="Preview" />
                  {isEditing && (
                    <div className={estilos.fotoBotoes}>
                      <label className={estilos.botaoFoto}>
                        Alterar foto
                        <input type="file" accept="image/*" onChange={handleFotoChange} hidden />
                      </label>
                      <button className={estilos.botaoFoto} onClick={resetFoto}>Resetar</button>
                    </div>
                  )}
                </div>

                <label>Nome</label>
                <input type="text" name="nome" value={editData.nome} onChange={handleChange} disabled={!isEditing} />

                <label>E-mail</label>
                <input type="email" name="email" value={editData.email} onChange={handleChange} disabled={!isEditing} />

                <label>Telefone</label>
                <input type="text" name="telefone" value={editData.telefone} onChange={handleChange} disabled={!isEditing} />

                <label>Endereço</label>
                <input type="text" name="endereco" value={editData.endereco} onChange={handleChange} disabled={!isEditing} />

                {!isEditing ? (
                  <button className={estilos.botaoEditarModal} onClick={ativarEdicao}>✏️ Editar</button>
                ) : (
                  <button className={estilos.botaoSalvar} onClick={salvarAlteracoes}>💾 Salvar Alterações</button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}