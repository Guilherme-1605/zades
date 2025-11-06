import { Link, useNavigate } from "react-router-dom";
import { Search, User, ShoppingCart } from "lucide-react";
import estilos from "./Topo.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';

export default function Topo() {
  const navigate = useNavigate();

  const handleSearch = () => alert("Pesquisar ainda não implementado");
  const handleCart = () => navigate("/carrinho");
  const handleUser = () => navigate("/perfil");

  return (
    <header className={estilos.topo}>
      {/* Logo */}
      <div className={estilos.logo}>
  <h1>
    <Link to="/" className={estilos.logoLink}>Zade’s</Link>
  </h1>
</div>

      {/* Menu */}
      <nav className={estilos.menu}>
        <Link to="/produtos">Produtos</Link>
        <Link to="/categorias">Categorias</Link>
        <Link to="/sobre">Sobre</Link>
        <Link to="/perfil">Perfil</Link>
      </nav>

      {/* Ícones */}
      <div className={estilos.icones}>
        <button aria-label="Pesquisar" onClick={handleSearch}>
          <Search size={24} />
        </button>
        <button aria-label="Carrinho" onClick={handleCart}>
          <ShoppingCart size={24} />
        </button>
         <button aria-label="Usuário" onClick={handleUser}>
    <FontAwesomeIcon icon={faUser} size="lg" />
  </button>
      </div>
    </header>
  );
}
