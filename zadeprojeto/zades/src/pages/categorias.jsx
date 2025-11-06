import estilos from "./Categorias.module.css";
import Topo from '../components/Topo';
import Footer from "../components/Footer";
import { useNavigate } from 'react-router-dom';

export default function Categorias() {

     const navigate = useNavigate();
    return (
        <>
        <Topo />
        <div className={estilos.container}>
            {/* Seção principal */}
            <section className={estilos.hero}>
                <h1 className={estilos.titulo}>Nossas Categorias</h1>
                <p className={estilos.subtitulo}>Descubra a moda que combina com você</p>

                <div className={estilos.botoes}>
                    <button className={`${estilos.botao} ${estilos.feminina}`}>👠 Moda Feminina</button>
                    <button className={`${estilos.botao} ${estilos.masculina}`}>👔 Moda Masculina</button>
                    <button className={`${estilos.botao} ${estilos.acessorios}`}>💍 Acessórios</button>
                </div>
            </section>

            {/* Seção de categorias */}
            <section className={estilos.categorias}>
                <h2>Explore nossas Categorias</h2>
                <p>Escolha a categoria que mais combina com seu estilo e descubra produtos únicos e elegantes</p>

                <div className={estilos.grid}>
                    <div className={estilos.card}>
                        <img src="../../../joias-imagem.jpg" alt="Acessórios" />
                        <span>Acessórios</span>
                    </div>
                    <div className={estilos.card}>
                        <img src="../../../calcas-imagem.png" alt="Calças" />
                        <span>Calças</span>
                    </div>
                    <div className={estilos.card}>
                        <img src="../../../casacos-imagem.png" alt="Casacos" />
                        <span>Casacos</span>
                    </div>
                    <div className={estilos.card}>
                        <img src="../../../vestidos-imagem.png" alt="Vestidos" />
                        <span>Vestidos</span>
                    </div>
                </div>
            </section>

            {/* Seção final */}
            <section className={estilos.final}>
                <h2>Explore nossa Coleção Completa</h2>
                <p>Selecione uma categoria acima ou navegue por todos os nossos produtos</p>
                <button className={estilos.verProdutos} onClick={() => navigate("/produtos")}>Ver todos os produtos</button>
            </section>
           
        </div>
        <Footer />
        </>
    );
}
