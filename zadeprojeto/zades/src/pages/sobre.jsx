import estilos from "./Sobre.module.css";
import Footer from "../components/Footer";
import Topo from '../components/Topo';

export default function Sobre() {
  return (
    <>

      <Topo />
      <section className={estilos.banner}>
        <div className={estilos.textoBanner}>
          <h1>Sobre a Zade’s</h1>
          <p>Servindo a Você</p>
        </div>
      </section>

      <section className={estilos.historia}>
        <div className={estilos.texto}>
          <h2>Nossa História</h2>
          <p>
            Fundada em 2020, a ZADE’S nasceu do sonho de redefinir a elegância no
            mundo da moda. Nossa jornada começou com a visão de criar roupas que
            além de vestirem o corpo, transformam e empoderam a alma de quem as usa.
          </p>
          <p>
            Desde o início, nosso compromisso tem sido com a qualidade excepcional,
            design contemporâneo e sustentabilidade. Cada peça da nossa coleção é
            cuidadosamente selecionada para refletir a nossa essência, sempre
            mantendo o toque único que define a identidade ZADE’S.
          </p>
          <p>
            Hoje, somos mais que uma marca de roupas – somos um estilo de vida que
            celebra a individualidade, a confiança e a elegância atemporal.
          </p>
          <button className={estilos.botao}>Explorar nossa coleção</button>
        </div>

        <div className={estilos.imagem}>
          <img src="./login-imagem.jpg" alt="Mulher vestindo terno branco elegante" />
        </div>
      </section>

      <Footer />
    </>
  );
}
