import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  Heart,
  Clock,
  Package,
  Settings,
  LogOut,
} from "lucide-react";
import estilos from "./Topo.module.css";
import { useState } from "react";

export default function Topo() {
  const navigate = useNavigate();
  const [mostrarMenu, setMostrarMenu] = useState(false);

  const handleSearch = () => alert("Pesquisar ainda não implementado");
  const handleCart = () => navigate("/carrinho");

  return (
    <header className={estilos.topo}>
      {/* Logo */}
      <div className={estilos.logo}>
        <h1>
          <Link to="/" className={estilos.logoLink}>
            Zade’s
          </Link>
        </h1>
      </div>

      {/* Menu principal */}
      <nav className={estilos.menu}>
        <Link to="/produtos">Produtos</Link>
        <Link to="/categorias">Categorias</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>

      {/* Ícones + Perfil */}
      <div className={estilos.icones}>
        <button aria-label="Pesquisar" onClick={handleSearch}>
          <Search size={22} />
        </button>
        <button aria-label="Carrinho" onClick={handleCart}>
          <ShoppingCart size={22} />
        </button>

        {/* Avatar com menu suspenso */}
        <div
          className={estilos.perfilContainer}
            onMouseEnter={() => {
            clearTimeout(window.dropdownTimeout);
            setMostrarMenu(true);
          }}
          onMouseLeave={() => {
            window.dropdownTimeout = setTimeout(() => {
              setMostrarMenu(false);
            }, 300); // tempo de atraso em milissegundos (0.4s)
          }}
        >
          <div className={estilos.avatarCircle}>RN</div>

          {mostrarMenu && (
            <div className={estilos.dropdownMenu}>
              <Link to="/carrinho">
                <ShoppingCart size={18} /> Carrinho
              </Link>
              <Link to="/curtidos">
                <Heart size={18} /> Curtidos
              </Link>
              <Link to="/historicopedidos">
                <Clock size={18} /> Histórico
              </Link>
              <Link to="/andamentopedido">
                <Package size={18} /> Pedidos em Andamento
              </Link>
              <Link to="/perfil">
                <Settings size={18} /> Configurações
              </Link>
              <hr />
              <Link to="/" className={estilos.sair}>
                <LogOut size={18} /> Sair
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
