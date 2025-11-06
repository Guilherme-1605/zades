import estilos from "./Footer.module.css";

export default function Footer() {
  return (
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
  );
}
