import estilos from './Home.module.css';
import Topo from '../../components/Topo';
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';


export default function Home() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <>
  <header className={estilos.topo}>
      {/* Logo */}
      <div className={estilos.logo}>
        <h1>Zades</h1>
      </div>

     
    </header>
      
      <div className={estilos.container}>
        {/* Seção Hero */}
        <section className={estilos.hero}>
          <div className={estilos.overlay}></div>
          <div className={estilos.textoHero}>
            <h1>Zade’s</h1>
            <p>Elegância Moderna</p>
              <button className={estilos.botaoHero} onClick={() => navigate('/login')}>Login</button>
          </div>
        </section>

      {/* Seção História */}
      <section className={estilos.historia}>
        <div className={estilos.texto}>
          <h2>A História de Zade’s</h2>
          <p>
            Fundada com o propósito de unir elegância e conforto, a Zade’s nasceu para
            oferecer uma experiência única em moda. Cada peça é cuidadosamente criada
            pensando na mulher moderna, que valoriza o estilo e a autenticidade.
          </p>
          <button className={estilos.botaoAmarelo}><Link to="/login">Saiba Mais</Link></button>
        </div>
        <div className={estilos.imagem}>
          <img src="../../../public/inicio-imagem.jpg" alt="História da Zade’s" />
        </div>
      </section>

      {/* Rodapé */}
      <footer className={estilos.footer}>
        <div>
          <h4>Zade’s</h4>
          <p>Moda com autenticidade e elegância.</p>
          <p>© 2025 Zade’s Store</p>
        </div>

        <div>
          <h4>Informações</h4>
          <p>Sobre Nós</p>
          <p>Contato</p>
          <p>Política de Privacidade</p>
        </div>

        <div>
          <h4>Redes Sociais</h4>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>TikTok</p>
          <button className={estilos.botaoAmarelo}>Siga-nos</button>
        </div>
      </footer>
    </div>
    </>
  );
}

