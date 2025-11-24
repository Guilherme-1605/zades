import React, { useEffect, useMemo, useRef, useState } from "react";
import estilos from "./Admin.module.css";
import { useNavigate } from "react-router-dom";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

/*
  Admin.jsx
  - Dashboard com cards animados
  - Gráfico de vendas (gera série a partir de pedidos)
  - Tabela de usuários / produtos / pedidos
  - Modal de produto (upload usa campo "foto")
  - Navegação lateral (dashboard, usuários, produtos, pedidos, categorias, configurações)
*/

export default function Admin() {
  const navigate = useNavigate();
  const backendURL = "http://localhost:5000";

  const [aba, setAba] = useState("dashboard");
  const [loading, setLoading] = useState(false);

  // Dados
  const [usuarios, setUsuarios] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [categorias, setCategorias] = useState([]);

  // Totais (animados)
  const [totalUsuarios, setTotalUsuarios] = useState(0);
  const [totalProdutos, setTotalProdutos] = useState(0);
  const [totalPedidos, setTotalPedidos] = useState(0);
  const [totalCategorias, setTotalCategorias] = useState(0);

  // Modal produto
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    preco: "",
    quantidade: "",
    fotoFile: null,
    fotoPreview: null,
    categoriaId: "",
  });

  const [mensagem, setMensagem] = useState(null);

  // small refs
  const mountedRef = useRef(true);

  // carregar listas
  const carregarTudo = async () => {
    setLoading(true);
    try {
      const [rUsuarios, rProdutos, rPedidos, rCategorias] = await Promise.all([
        fetch(`${backendURL}/usuarios`),
        fetch(`${backendURL}/produtos`),
        fetch(`${backendURL}/pedidos`),
        fetch(`${backendURL}/categorias`),
      ]);

      const [dUsuarios, dProdutos, dPedidos, dCategorias] = await Promise.all([
        rUsuarios.ok ? rUsuarios.json() : [],
        rProdutos.ok ? rProdutos.json() : [],
        rPedidos.ok ? rPedidos.json() : [],
        rCategorias.ok ? rCategorias.json() : [],
      ]);

      if (!mountedRef.current) return;

      setUsuarios(dUsuarios);
      setProdutos(dProdutos);
      setPedidos(dPedidos);
      setCategorias(dCategorias);

      // set totals (will animate via useEffect)
      setTotalUsuarios(dUsuarios.length);
      setTotalProdutos(dProdutos.length);
      setTotalPedidos(dPedidos.length);
      setTotalCategorias(dCategorias.length);
    } catch (err) {
      console.warn("Erro ao carregar dados:", err);
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    carregarTudo();
    return () => {
      mountedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // helper avatar
  const avatarSrc = (u) =>
    u?.foto ? `${backendURL}${u.foto}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(u?.nome ?? "User")}&background=111827&color=fff&size=128`;

  // Modal produto handlers
  const abrirModalNovo = () => {
    setEditando(null);
    setForm({
      nome: "",
      descricao: "",
      preco: "",
      quantidade: 0,
      fotoFile: null,
      fotoPreview: null,
      categoriaId: categorias[0]?.id ?? "",
    });
    setModalAberto(true);
  };

  const abrirModalEditar = (p) => {
    setEditando(p);
    setForm({
      nome: p.nome || "",
      descricao: p.descricao || "",
      preco: p.preco ?? "",
      quantidade: p.estoque ?? p.quantidade ?? 0,
      fotoFile: null,
      fotoPreview: p.foto ? `${backendURL}${p.foto}` : p.imagem ? `${backendURL}${p.imagem}` : null,
      categoriaId: p.categoriaId ?? p.categoria?.id ?? "",
    });
    setModalAberto(true);
  };

  const fecharModal = () => setModalAberto(false);

  const handleFormChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "foto") {
      const file = files[0];
      setForm((s) => ({
        ...s,
        fotoFile: file || null,
        fotoPreview: file ? URL.createObjectURL(file) : s.fotoPreview,
      }));
    } else {
      setForm((s) => ({ ...s, [name]: value }));
    }
  };

  const salvarProduto = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append("nome", form.nome);
      fd.append("descricao", form.descricao || "");
      fd.append("preco", form.preco || 0);
      fd.append("estoque", form.quantidade || 0);
      fd.append("categoriaId", form.categoriaId || "");
      // use campo 'foto' porque backend está com upload.single('foto')
      if (form.fotoFile) fd.append("foto", form.fotoFile);

      let res;
      if (editando) {
        res = await fetch(`${backendURL}/produtos/${editando.id}`, {
          method: "PUT",
          body: fd,
        });
      } else {
        res = await fetch(`${backendURL}/produtos`, { method: "POST", body: fd });
      }

      if (!res.ok) {
        const text = await res.text().catch(() => null);
        throw new Error(text || "Erro ao salvar produto");
      }

      setMensagem({ tipo: "sucesso", texto: editando ? "Produto atualizado." : "Produto criado." });
      fecharModal();
      carregarTudo();
    } catch (err) {
      console.warn(err);
      setMensagem({ tipo: "erro", texto: "Falha ao salvar (ver console)." });
    }
  };

  const excluirProduto = async (id) => {
    if (!window.confirm("Deseja excluir este produto?")) return;
    try {
      const res = await fetch(`${backendURL}/produtos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erro ao excluir");
      setMensagem({ tipo: "sucesso", texto: "Produto excluído." });
      carregarTudo();
    } catch (err) {
      console.warn(err);
      setMensagem({ tipo: "erro", texto: "Falha ao excluir (ver console)." });
    }
  };

  const atualizarSituacao = async (id, status) => {
    try {
      const res = await fetch(`${backendURL}/pedidos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Erro");
      setMensagem({ tipo: "sucesso", texto: "Status atualizado." });
      carregarTudo();
    } catch (err) {
      console.warn(err);
      setMensagem({ tipo: "erro", texto: "Não foi possível atualizar." });
    }
  };

  // animação números (contador suave)
  const useAnimatedCount = (target, duration = 700) => {
    const [value, setValue] = useState(0);
    useEffect(() => {
      let raf = null;
      const start = performance.now();
      const from = Number(value);
      const diff = target - from;
      const tick = (t) => {
        const p = Math.min(1, (t - start) / duration);
        setValue(Math.floor(from + diff * p));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => raf && cancelAnimationFrame(raf);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [target]);
    return value;
  };

  const animatedUsuarios = useAnimatedCount(totalUsuarios);
  const animatedProdutos = useAnimatedCount(totalProdutos);
  const animatedPedidos = useAnimatedCount(totalPedidos);
  const animatedCategorias = useAnimatedCount(totalCategorias);

  useEffect(() => {
    if (!mensagem) return;
    const t = setTimeout(() => setMensagem(null), 3500);
    return () => clearTimeout(t);
  }, [mensagem]);

  // gerar dados de vendas por dia (últimos 7 dias) a partir de pedidos
  const vendasSerie = useMemo(() => {
    const days = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      days.push({ day: key, total: 0 });
    }
    pedidos.forEach((p) => {
      const date = new Date(p.dataPedido || p.createdAt || p.created_at || p.data || Date.now());
      const key = date.toISOString().slice(0, 10);
      const item = days.find((x) => x.day === key);
      if (item) item.total += Number(p.total || 0);
    });
    return days.map((d) => ({ ...d, total: Number(d.total.toFixed(2)) }));
  }, [pedidos]);

  // pedidos recentes
  const pedidosRecentes = pedidos
    .slice()
    .sort((a, b) => new Date(b.dataPedido || b.createdAt || 0) - new Date(a.dataPedido || a.createdAt || 0))
    .slice(0, 6);

  // status classes (usado no CSS)
  const statusClass = (s) => {
    if (!s) return estilos.statusPending;
    const st = String(s).toUpperCase();
    if (st === "PENDENTE") return estilos.statusPending;
    if (st === "PAGO") return estilos.statusPaid;
    if (st === "ENVIADO") return estilos.statusShipped;
    if (st === "ENTREGUE") return estilos.statusDelivered;
    if (st === "CANCELADO") return estilos.statusCancelled;
    return estilos.statusPending;
  };

  return (
    <div className={estilos.dashboardFull}>
      <aside className={estilos.sidebar}>
        <div className={estilos.brand}>
          <div className={estilos.logoPlaceholder}>Z</div>
          <h3>Zade's Admin</h3>
        </div>

        <nav className={estilos.menu}>
          <button className={aba === "dashboard" ? estilos.active : ""} onClick={() => setAba("dashboard")}>
            📊 Dashboard
          </button>
          <button className={aba === "usuarios" ? estilos.active : ""} onClick={() => setAba("usuarios")}>
            👥 Usuários
          </button>
          <button className={aba === "produtos" ? estilos.active : ""} onClick={() => setAba("produtos")}>
            📦 Produtos
          </button>
          <button className={aba === "pedidos" ? estilos.active : ""} onClick={() => setAba("pedidos")}>
            🧾 Pedidos
          </button>
          <button className={aba === "categorias" ? estilos.active : ""} onClick={() => setAba("categorias")}>
            🗂️ Categorias
          </button>
          <button className={aba === "configuracoes" ? estilos.active : ""} onClick={() => setAba("configuracoes")}>
            ⚙️ Configurações
          </button>

          <button
            className={estilos.logoutBtn}
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
          >
            Sair
          </button>
        </nav>

        <div className={estilos.sidebarFooter}>
          <small>
            Conectado ao: <strong>local</strong>
          </small>
        </div>
      </aside>

      <main className={estilos.main}>
        <header className={estilos.headerDark}>
          <div>
            <h1 className={estilos.title}>Painel Administrativo</h1>
            <p className={estilos.subtitle}>Visão geral — tema escuro premium</p>
          </div>

          <div className={estilos.headerActions}>
            <div className={estilos.searchBox}>
              <input placeholder="Pesquisar..." className={estilos.searchInput} onChange={() => {}} />
            </div>
            <div className={estilos.userMini}>
              <img src={avatarSrc(usuarios[0] || { nome: "Admin" })} alt="admin" />
            </div>
          </div>
        </header>

        {mensagem && <div className={`${estilos.toast} ${estilos[mensagem.tipo] || ""}`}>{mensagem.texto}</div>}
        {loading && <div className={estilos.loading}>Carregando...</div>}

        {/* DASHBOARD */}
        {aba === "dashboard" && (
          <>
            <section className={estilos.statsRow}>
              <div className={`${estilos.statCard} ${estilos.animateIn}`}>
                <div className={estilos.statTop}>
                  <div className={estilos.statIcon}>👥</div>
                  <div className={estilos.statTitle}>Usuários</div>
                </div>
                <div className={estilos.statValue}>{animatedUsuarios}</div>
                <div className={estilos.statFooter}>Novos esta semana</div>
              </div>

              <div className={`${estilos.statCard} ${estilos.animateIn}`}>
                <div className={estilos.statTop}>
                  <div className={estilos.statIcon}>📦</div>
                  <div className={estilos.statTitle}>Produtos</div>
                </div>
                <div className={estilos.statValue}>{animatedProdutos}</div>
                <div className={estilos.statFooter}>Em estoque</div>
              </div>

              <div className={`${estilos.statCard} ${estilos.animateIn}`}>
                <div className={estilos.statTop}>
                  <div className={estilos.statIcon}>🧾</div>
                  <div className={estilos.statTitle}>Pedidos</div>
                </div>
                <div className={estilos.statValue}>{animatedPedidos}</div>
                <div className={estilos.statFooter}>Últimos 7 dias</div>
              </div>

              <div className={`${estilos.statCard} ${estilos.animateIn}`}>
                <div className={estilos.statTop}>
                  <div className={estilos.statIcon}>🗂️</div>
                  <div className={estilos.statTitle}>Categorias</div>
                </div>
                <div className={estilos.statValue}>{animatedCategorias}</div>
                <div className={estilos.statFooter}>Criadas</div>
              </div>
            </section>

            <section className={estilos.mainGrid}>
              <div className={estilos.panel}>
                <h3 className={estilos.panelTitle}>Vendas (últimos 7 dias)</h3>
                <div style={{ width: "100%", height: 220 }}>
                  <ResponsiveContainer>
                    <LineChart data={vendasSerie}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" tickFormatter={(d) => d.slice(5)} />
                      <YAxis />
                      <Tooltip formatter={(v) => `R$ ${Number(v).toFixed(2)}`} />
                      <Line type="monotone" dataKey="total" stroke="#0ea5a4" strokeWidth={3} dot={{ r: 2 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={estilos.panel}>
                <h3 className={estilos.panelTitle}>Pedidos recentes</h3>
                <div className={estilos.recentList}>
                  {pedidosRecentes.length === 0 && <div className={estilos.empty}>Nenhum pedido recente</div>}
                  {pedidosRecentes.map((p) => (
                    <div key={p.id} className={estilos.recentItem}>
                      <div>
                        <div className={estilos.recentTitle}>Pedido #{p.id}</div>
                        <div className={estilos.small}>Cliente: {p.usuario?.nome ?? p.usuarioId}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div className={estilos.recentAmount}>R$ {Number(p.total ?? 0).toFixed(2)}</div>
                        <div className={`${estilos.statusPill} ${statusClass(p.status ?? p.situacao)}`}>{(p.status ?? p.situacao) || "PENDENTE"}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* USUÁRIOS */}
        {aba === "usuarios" && (
          <section className={estilos.section}>
            <h2 className={estilos.sectionTitle}>Usuários cadastrados</h2>
            <div className={estilos.tableWrap}>
              <table className={estilos.table}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Usuário</th>
                    <th>Email</th>
                    <th>Criado em</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((u) => (
                    <tr key={u.id}>
                      <td>{u.id}</td>
                      <td className={estilos.tdUser}>
                        <img src={avatarSrc(u)} alt={u.nome} />
                        <div>
                          <div className={estilos.userName}>{u.nome}</div>
                          <div className={estilos.small}>{u.telefone || ""}</div>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td>{new Date(u.criadoEm).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* PRODUTOS */}
        {aba === "produtos" && (
          <section className={estilos.section}>
            <div className={estilos.sectionHeader}>
              <h2 className={estilos.sectionTitle}>Produtos</h2>
              <div>
                <button className={estilos.btnPrimary} onClick={abrirModalNovo}>
                  + Novo produto
                </button>
              </div>
            </div>

            <div className={estilos.tableWrap}>
              <table className={estilos.table}>
                <thead>
                  <tr>
                    <th>Imagem</th>
                    <th>Nome</th>
                    <th>Descrição</th>
                    <th>Preço</th>
                    <th>Estoque</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {produtos.map((p) => (
                    <tr key={p.id}>
                      <td className={estilos.tdImg}>
                        <img src={p.imagem ? `${backendURL}${p.imagem}` : p.foto ? `${backendURL}${p.foto}` : "/placeholder.png"} alt={p.nome} />
                      </td>
                      <td>{p.nome}</td>
                      <td>{p.descricao}</td>
                      <td>R$ {Number(p.preco).toFixed(2)}</td>
                      <td>{p.estoque ?? p.quantidade ?? 0}</td>
                      <td className={estilos.actions}>
                        <button className={estilos.btnEdit} onClick={() => abrirModalEditar(p)}>
                          Editar
                        </button>
                        <button className={estilos.btnDelete} onClick={() => excluirProduto(p.id)}>
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* PEDIDOS */}
        {aba === "pedidos" && (
          <section className={estilos.section}>
            <h2 className={estilos.sectionTitle}>Pedidos</h2>
            <div className={estilos.tableWrap}>
              <table className={estilos.table}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Cliente</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {pedidos.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.usuario?.nome ?? p.usuarioId}</td>
                      <td>R$ {Number(p.total).toFixed(2)}</td>
                      <td>
                        <span className={`${estilos.statusPill} ${statusClass(p.status ?? p.situacao)}`}>{(p.status ?? p.situacao) || "PENDENTE"}</span>
                      </td>
                      <td className={estilos.actions}>
                        <select className={estilos.select} defaultValue={p.status ?? p.situacao} onChange={(e) => atualizarSituacao(p.id, e.target.value)}>
                          <option value="PENDENTE">PENDENTE</option>
                          <option value="PAGO">PAGO</option>
                          <option value="ENVIADO">ENVIADO</option>
                          <option value="ENTREGUE">ENTREGUE</option>
                          <option value="CANCELADO">CANCELADO</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* CATEGORIAS */}
        {aba === "categorias" && (
          <section className={estilos.section}>
            <div className={estilos.sectionHeader}>
              <h2 className={estilos.sectionTitle}>Categorias</h2>
              <button
                className={estilos.btnPrimary}
                onClick={() => {
                  const nome = prompt("Nome da categoria:");
                  if (!nome) return;
                  // criar categoria simples (sem modal)
                  fetch(`${backendURL}/categorias`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ nome }),
                  })
                    .then((r) => {
                      if (!r.ok) throw new Error("Erro");
                      return r.json();
                    })
                    .then(() => {
                      setMensagem({ tipo: "sucesso", texto: "Categoria criada." });
                      carregarTudo();
                    })
                    .catch((err) => {
                      console.warn(err);
                      setMensagem({ tipo: "erro", texto: "Erro ao criar categoria." });
                    });
                }}
              >
                + Nova categoria
              </button>
            </div>

            <div className={estilos.grid}>
              {categorias.map((c) => (
                <div key={c.id} className={estilos.userCard}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700 }}>{c.nome}</div>
                    <div className={estilos.small}>{c.produtoCount ? `${c.produtoCount} produtos` : ""}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      className={estilos.btnEdit}
                      onClick={() => {
                        const novo = prompt("Novo nome da categoria:", c.nome);
                        if (!novo) return;
                        fetch(`${backendURL}/categorias/${c.id}`, {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ nome: novo }),
                        })
                          .then((r) => {
                            if (!r.ok) throw new Error("Erro");
                            return r.json();
                          })
                          .then(() => {
                            setMensagem({ tipo: "sucesso", texto: "Categoria atualizada." });
                            carregarTudo();
                          })
                          .catch((err) => {
                            console.warn(err);
                            setMensagem({ tipo: "erro", texto: "Erro ao atualizar." });
                          });
                      }}
                    >
                      Editar
                    </button>
                    <button
                      className={estilos.btnDelete}
                      onClick={() => {
                        if (!window.confirm("Excluir categoria?")) return;
                        fetch(`${backendURL}/categorias/${c.id}`, { method: "DELETE" })
                          .then((r) => {
                            if (!r.ok) throw new Error("Erro");
                            return r.json();
                          })
                          .then(() => {
                            setMensagem({ tipo: "sucesso", texto: "Categoria excluída." });
                            carregarTudo();
                          })
                          .catch((err) => {
                            console.warn(err);
                            setMensagem({ tipo: "erro", texto: "Erro ao excluir." });
                          });
                      }}
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CONFIGURAÇÕES */}
        {aba === "configuracoes" && (
          <section className={estilos.section}>
            <h2 className={estilos.sectionTitle}>Configurações</h2>
            <div className={estilos.panel}>
              <label className={estilos.configItem}>
                <div>
                  <div style={{ fontWeight: 700 }}>Modo de manutenção</div>
                  <div className={estilos.small}>Ative quando quiser bloquear compras temporariamente</div>
                </div>
                <input type="checkbox" onChange={() => alert("Toggle de manutenção (ajuste no backend)")} />
              </label>

              <label className={estilos.configItem}>
                <div>
                  <div style={{ fontWeight: 700 }}>Notificações por email</div>
                  <div className={estilos.small}>Enviar alertas quando pedido novo</div>
                </div>
                <input type="checkbox" onChange={() => alert("Toggle notificaçõess (back-end)")} />
              </label>

              <div style={{ marginTop: 12 }}>
                <button
                  className={estilos.btnPrimary}
                  onClick={() => {
                    alert("Salvar configurações (implemente endpoint no backend)");
                  }}
                >
                  Salvar configurações
                </button>
              </div>
            </div>
          </section>
        )}

        {/* MODAL */}
        {modalAberto && (
          <div className={estilos.modalOverlay} onClick={fecharModal}>
            <div className={estilos.modal} onClick={(e) => e.stopPropagation()}>
              <h3>{editando ? "Editar Produto" : "Adicionar Produto"}</h3>
              <form className={estilos.form} onSubmit={salvarProduto}>
                <input name="nome" value={form.nome} onChange={handleFormChange} placeholder="Nome" />
                <input name="descricao" value={form.descricao} onChange={handleFormChange} placeholder="Descrição" />
                <input name="preco" type="number" value={form.preco} onChange={handleFormChange} placeholder="Preço" step="0.01" />
                <input name="quantidade" type="number" value={form.quantidade} onChange={handleFormChange} placeholder="Quantidade" />
                <select name="categoriaId" value={form.categoriaId} onChange={handleFormChange} className={estilos.select}>
                  <option value="">Selecione categoria</option>
                  {categorias.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </select>

                <input name="foto" type="file" accept="image/*" onChange={handleFormChange} />
                {form.fotoPreview && <img src={form.fotoPreview} alt="preview" className={estilos.preview} />}

                <div className={estilos.modalActions}>
                  <button type="submit" className={estilos.btnPrimary}>
                    {editando ? "Salvar" : "Adicionar"}
                  </button>
                  <button type="button" className={estilos.btnGhost} onClick={fecharModal}>
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
