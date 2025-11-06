import estilos from "./ConfiguracoesConta.module.css";
import { Link, useNavigate } from "react-router-dom";


export default function ConfiguracoesConta() {
  const navigate = useNavigate();

  return (
    <div className={estilos.container}>
      {/* Cabeçalho */}
      <header className={estilos.header}>
        <h1 className={estilos.titulo}>Configurações da Conta</h1>
      </header>

      {/* Conteúdo principal */}
      <section className={estilos.conteudo}>
        <div className={estilos.formulario}>
          <label>Nome:</label>
          <input type="text" value="Maria da Costa Silva" readOnly />

          <label>Email:</label>
          <input type="email" value="maria@email.com" readOnly />

          <label>Telefone:</label>
          <input type="text" value="12 99998-7654" readOnly />

          <label>Endereço:</label>
          <input type="text" value="Rua Exemplo, 123 São Paulo-SP" readOnly />

          <div className={estilos.botoes}>
            <button className={estilos.salvar}><Link to="/perfil">Salvar</Link></button>
            <button className={estilos.sair}><Link to="/">Sair da Conta</Link></button>
          </div>
        </div>

        <div className={estilos.fotoPerfil}>
          <img src="/perfil.png" alt="Foto de perfil" />
          <button className={estilos.alterarFoto}>Alterar Foto</button>
        </div>
      </section>

      {/* Rodapé */}
      <footer className={estilos.footer}>
        <div className={estilos.coluna}>
          <h4>Zade’s</h4>
          <p>Elegância e sofisticação em cada peça. Destaque sua personalidade através da moda.</p>
        </div>

        <div className={estilos.coluna}>
          <h4>Atendimento</h4>
          <p>Central de Ajuda</p>
          <p>Troca e Devoluções</p>
          <p>Frete Grátis</p>
          <p>Contato</p>
        </div>

        <div className={estilos.coluna}>
          <h4>Institucional</h4>
          <p>Sobre a Zade’s</p>
          <p>Política e Privacidade</p>
          <p>Termos de uso</p>
          <button className={estilos.botaoAmarelo}>Siga-nos</button>
        </div>
      </footer>
    </div>
  );
}
