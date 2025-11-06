import React, { useEffect, useState } from "react";
import estilos from "./Admin.module.css";
import { Link, useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("tipoUsuario");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const [aba, setAba] = useState("usuarios");
  const [loading, setLoading] = useState(false);

  const [usuarios, setUsuarios] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [pedidos, setPedidos] = useState([]);

  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ nome: "", descricao: "", preco: "", quantidade: "", fotoFile: null, fotoPreview: null });

  const [mensagem, setMensagem] = useState(null);

  const backendURL = "http://localhost:5000";

  // ----- Carrega dados do backend
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [rUsuarios, rProdutos, rPedidos] = await Promise.all([
          fetch(`${backendURL}/usuarios`),
          fetch(`${backendURL}/produtos`),
          fetch(`${backendURL}/pedidos`)
        ]);

        if (!rUsuarios.ok || !rProdutos.ok || !rPedidos.ok) throw new Error("Erro ao conectar com backend");

        setUsuarios(await rUsuarios.json());
        setProdutos(await rProdutos.json());
        setPedidos(await rPedidos.json());
      } catch (err) {
        console.error("Erro ao buscar dados:", err);
        setMensagem({ tipo: "erro", texto: "Não foi possível carregar dados do backend." });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // ----- Modal Produto
  const abrirModalNovo = () => {
    setEditando(null);
    setForm({ nome: "", descricao: "", preco: "", quantidade: "", fotoFile: null, fotoPreview: null });
    setModalAberto(true);
  };

  const abrirModalEditar = (p) => {
    setEditando(p);
    setForm({ ...p, fotoFile: null, fotoPreview: p.foto || null });
    setModalAberto(true);
  };

  const fecharModal = () => setModalAberto(false);

  const handleFormChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "foto") {
      const file = files[0];
      setForm((prev) => ({
        ...prev,
        fotoFile: file || null,
        fotoPreview: file ? URL.createObjectURL(file) : prev.fotoPreview
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // ----- Salvar Produto (POST ou PUT)
  const salvarProduto = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("nome", form.nome);
      formData.append("descricao", form.descricao);
      formData.append("preco", form.preco);
      formData.append("quantidade", form.quantidade);
      if (form.fotoFile) formData.append("foto", form.fotoFile);

      let res;
      if (editando) {
        res = await fetch(`${backendURL}/produtos/${editando.id}`, { method: "PUT", body: formData });
      } else {
        res = await fetch(`${backendURL}/produtos`, { method: "POST", body: formData });
      }

      if (!res.ok) throw new Error("Erro ao salvar produto");

      // Atualiza lista de produtos
      const r = await fetch(`${backendURL}/produtos`);
      if (r.ok) setProdutos(await r.json());

      setMensagem({ tipo: "sucesso", texto: editando ? "Produto atualizado" : "Produto adicionado" });
      fecharModal();
    } catch (err) {
      console.error(err);
      setMensagem({ tipo: "erro", texto: "Erro ao salvar produto" });
    }
  };

  // ----- Excluir produto
  const excluirProduto = async (id) => {
    if (!window.confirm("Deseja realmente excluir este produto?")) return;
    try {
      const res = await fetch(`${backendURL}/produtos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erro ao deletar produto");

      setProdutos((ant) => ant.filter((p) => p.id !== id));
      setMensagem({ tipo: "sucesso", texto: "Produto excluído" });
    } catch (err) {
      console.error(err);
      setMensagem({ tipo: "erro", texto: "Erro ao excluir produto" });
    }
  };

  // ----- Atualizar situação do pedido
  const atualizarSituacao = async (id, situacao) => {
    try {
      const res = await fetch(`${backendURL}/pedidos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situacao })
      });
      if (!res.ok) throw new Error("Erro ao atualizar pedido");

      const r = await fetch(`${backendURL}/pedidos`);
      if (r.ok) setPedidos(await r.json());
      setMensagem({ tipo: "sucesso", texto: "Situação atualizada" });
    } catch (err) {
      console.error(err);
      setPedidos((ant) => ant.map((p) => (p.id === id ? { ...p, situacao } : p)));
      setMensagem({ tipo: "sucesso", texto: "Situação atualizada (local)" });
    }
  };

  useEffect(() => {
    if (!mensagem) return;
    const t = setTimeout(() => setMensagem(null), 3500);
    return () => clearTimeout(t);
  }, [mensagem]);

  // ---------- Render ----------
  return (
    <div className={estilos.dashboardFull}>
      <aside className={estilos.sidebar}>
        <div className={estilos.brand}><h3>Zade's Admin</h3></div>
        <nav className={estilos.menu}>
          <button className={aba === "usuarios" ? estilos.active : ""} onClick={() => setAba("usuarios")}>👥 Usuários</button>
          <button className={aba === "produtos" ? estilos.active : ""} onClick={() => setAba("produtos")}>📦 Produtos</button>
          <button className={aba === "pedidos" ? estilos.active : ""} onClick={() => setAba("pedidos")}>🧾 Pedidos</button>
        </nav>
      </aside>

      <main className={estilos.main}>
        <header className={estilos.header}>
          <div>
            <h1>Painel Administrativo</h1>
            <p className={estilos.sub}>Visão geral e gerenciamento</p>
          </div>
          <div className={estilos.headerActions}>
            <button className={estilos.botao} onClick={handleLogout}>Sair</button>
          </div>
        </header>

        {loading && <p>Carregando dados...</p>}
        {mensagem && <div className={`${estilos.toast} ${estilos[mensagem.tipo] || ""}`}>{mensagem.texto}</div>}

        {/* ABAS */}
        {aba === "usuarios" && (
          <section className={estilos.section}>
            <h2>Usuários cadastrados</h2>
            <div className={estilos.grid}>
              {usuarios.map((u) => (
                <div key={u.id} className={estilos.userCard}>
                  <img src={p.imagem || "https://via.placeholder.com/80"} alt={p.nome} />
                  <div>
                    <strong>{u.nome}</strong>
                    <div className={estilos.small}>{u.email}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {aba === "produtos" && (
          <section className={estilos.section}>
            <div className={estilos.sectionHeader}>
              <h2>Produtos em estoque</h2>
              <div>
                <button className={estilos.btnPrimary} onClick={abrirModalNovo}>+ Novo produto</button>
              </div>
            </div>

            <div className={estilos.tableWrap}>
              <table className={estilos.table}>
                <thead>
                  <tr><th>Foto</th><th>Nome</th><th>Descrição</th><th>Preço</th><th>Qtd</th><th>Ações</th></tr>
                </thead>
                <tbody>
                  {produtos.map((p) => (
                    <tr key={p.id}>
                      <td className={estilos.tdImg}><img src={p.foto || "https://via.placeholder.com/80"} alt={p.nome} /></td>
                      <td>{p.nome}</td>
                      <td>{p.descricao}</td>
                      <td>R$ {Number(p.preco).toFixed(2)}</td>
                      <td>{p.quantidade}</td>
                      <td className={estilos.actions}>
                        <button className={estilos.btnEdit} onClick={() => abrirModalEditar(p)}>Editar</button>
                        <button className={estilos.btnDelete} onClick={() => excluirProduto(p.id)}>Excluir</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {aba === "pedidos" && (
          <section className={estilos.section}>
            <h2>Pedidos</h2>
            <div className={estilos.gridCol}>
              {pedidos.map((pd) => (
                <div key={pd.id} className={estilos.orderCard}>
                  <div className={estilos.orderHeader}>
                    <strong>{pd.usuario_nome}</strong>
                    <span className={estilos.small}>{pd.endereco}</span>
                  </div>
                  <div className={estilos.small}><em>{pd.itens}</em></div>
                  <div>Valor: <strong>{Number(pd.valor_total).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</strong></div>
                  <div>Situação: <strong>{pd.situacao}</strong></div>
                  <select value={pd.situacao} onChange={(e) => atualizarSituacao(pd.id, e.target.value)} className={estilos.select}>
                    <option>Pendente</option>
                    <option>Em preparo</option>
                    <option>Enviado</option>
                    <option>Entregue</option>
                  </select>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* MODAL Produto */}
        {modalAberto && (
          <div className={estilos.modalOverlay} onClick={fecharModal}>
            <div className={estilos.modal} onClick={(e) => e.stopPropagation()}>
              <h3>{editando ? "Editar produto" : "Adicionar produto"}</h3>
              <form onSubmit={salvarProduto} className={estilos.form}>
                <input name="nome" value={form.nome} onChange={handleFormChange} placeholder="Nome" />
                <input name="descricao" value={form.descricao} onChange={handleFormChange} placeholder="Descrição" />
                <input name="preco" type="number" value={form.preco} onChange={handleFormChange} placeholder="Preço" step="0.01" />
                <input name="quantidade" type="number" value={form.quantidade} onChange={handleFormChange} placeholder="Quantidade" />
                <input name="foto" type="file" accept="image/*" onChange={handleFormChange} />
                {form.fotoPreview && <img src={form.fotoPreview} alt="preview" className={estilos.preview} />}
                <div className={estilos.modalActions}>
                  <button type="submit" className={estilos.btnPrimary}>{editando ? "Salvar" : "Adicionar"}</button>
                  <button type="button" className={estilos.btnGhost} onClick={fecharModal}>Cancelar</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}