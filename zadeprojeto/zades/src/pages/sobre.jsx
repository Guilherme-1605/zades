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
          Fundada em 2020, a ZADE’S nasceu do sonho de redefinir a elegância e transformar a maneira como as pessoas se expressam através da moda. Desde o início, nossa missão foi criar peças que vão além do vestir — roupas que contam histórias, despertam confiança e refletem a essência única de cada pessoa.
          </p>
          <p>
            Desde o início, nosso compromisso tem sido com a qualidade excepcional,
            design contemporâneo e sustentabilidade. Cada peça da nossa coleção é
            cuidadosamente selecionada para refletir a nossa essência, sempre
            mantendo o toque único que define a identidade ZADE’S.
          </p>
          <p>
          A ZADE’S surgiu da paixão por unir design contemporâneo, qualidade impecável e sustentabilidade, sem abrir mão da sofisticação. Cada coleção é desenvolvida com atenção a cada detalhe — desde a escolha dos tecidos até o corte e o acabamento — para garantir conforto, estilo e durabilidade.
          </p>
          <p>
          Mais do que uma marca, somos um movimento de autenticidade e empoderamento. Acreditamos que a moda é uma extensão da personalidade e que se vestir bem é um ato de amor-próprio. Por isso, buscamos inspirar nossos clientes a explorarem sua individualidade e a se sentirem bem em cada momento do dia.
          </p>
          <p>
          Hoje, a ZADE’S é sinônimo de inovação, elegância e propósito. Crescemos com o apoio de uma comunidade apaixonada por estilo e autenticidade, e continuamos evoluindo, guiados pelo compromisso de oferecer uma experiência única a cada cliente.
          </p>
          <p>
          Nosso olhar está voltado para o futuro — um futuro onde a moda é mais consciente, inclusiva e inspiradora.
          </p>
          <h4>
          ZADE’S é mais do que vestir bem.
          </h4>
          <h4>
          É viver com atitude, confiança e elegância atemporal.
          </h4>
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
