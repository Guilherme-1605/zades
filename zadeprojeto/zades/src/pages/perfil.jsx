import React, { useEffect, useState } from "react";
import estilos from "./Perfil.module.css";
import Topo from "../components/Topo";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

import {
  User,
  Shield,
  MapPin,
  Heart,
  Receipt,
  MessageSquare,
  ShoppingCart,
} from "lucide-react";

export default function Perfil() {
  const navigate = useNavigate();
  const backendURL = "http://localhost:5000";

  // estado
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  // fallback caso backend caia
  const MOCK = {
    nome: "Usuário",
    email: "email@exemplo.com"
  };

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch(`${backendURL}/usuario/me`, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Erro ao carregar usuário");
        return await res.json();
      })
      .then((data) => {
        if (!mounted) return;
        setUsuario(data);
      })
      .catch((err) => {
        console.warn("Falha ao buscar usuário, usando mock.", err);
        if (mounted) setUsuario(MOCK);
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [navigate]);

  if (loading) {
    return (
      <>
        <Topo />
        <div className={estilos.container}>
          <p style={{ padding: 40, textAlign: "center" }}>
            Carregando informações…
          </p>
        </div>
        <Footer />
      </>
    );
  }

  if (!usuario) {
    return (
      <>
        <Topo />
        <div className={estilos.container}>
          <p style={{ padding: 40, textAlign: "center" }}>
            Não foi possível carregar os dados.
          </p>
        </div>
        <Footer />
      </>
    );
  }

  const primeiraLetra = (nome) => nome?.split(" ")[0][0];
  const segundaLetra = (nome) => nome?.split(" ")[1]?.[0];

  return (
    <>
      <Topo />
      <div className={estilos.container}>

        {/* CARD PERFIL */}
        <div className={estilos.cardPerfil}>
          <div className={estilos.avatarContainer}>
            <div className={estilos.avatarCircle}>
              <span>
                {primeiraLetra(usuario.nome)}
                {segundaLetra(usuario.nome)}
              </span>
            </div>

            <div className={estilos.infoNome}>
              <h2>{usuario.nome}</h2>
              <p>{usuario.email}</p>
            </div>
          </div>
        </div>

        {/* SEÇÕES */}
        <div className={estilos.gridSecoes}>
          <div className={estilos.cardSecao} onClick={() => navigate("ConfiguracoesConta")}>
            <User className={estilos.icone} />
            <div>
              <h4>Suas informações</h4>
              <p>Nome de preferência e seus dados pessoais.</p>
            </div>
          </div>

          <div className={estilos.cardSecao} onClick={() => navigate("Carrinho")}>
            <ShoppingCart className={estilos.icone} />
            <div>
              <h4>Meu carrinho</h4>
              <p>Produtos adicionados e ainda não comprados.</p>
            </div>
          </div>

          <div className={estilos.cardSecao} onClick={() => navigate("Curtidos")}>
            <Heart className={estilos.icone} />
            <div>
              <h4>Meus curtidos</h4>
              <p>Favoritos salvos.</p>
            </div>
          </div>

          <div className={estilos.cardSecao} onClick={() => navigate("HistoricoPedidos")}>
            <Receipt className={estilos.icone} />
            <div>
              <h4>Histórico de pedidos</h4>
              <p>Pedidos já realizados.</p>
            </div>
          </div>

          <div className={estilos.cardSecao}>
            <MapPin className={estilos.icone} />
            <div>
              <h4>Endereços</h4>
              <p>Gerencie seus endereços.</p>
            </div>
          </div>

          <div className={estilos.cardSecao}>
            <Shield className={estilos.icone} />
            <div>
              <h4>Privacidade</h4>
              <p>Gerencie seus dados e permissões.</p>
            </div>
          </div>

          <div className={estilos.cardSecao}>
            <MessageSquare className={estilos.icone} />
            <div>
              <h4>Comunicações</h4>
              <p>Notificações e preferências.</p>
            </div>
          </div>
        </div>

        <p className={estilos.cancelarConta}>
          Você pode <a href="/">cancelar sua conta</a> quando quiser.
        </p>
      </div>
      <Footer />
    </>
  );
}
