import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css';
import Home from './pages/Home';
import Login from './pages/login'; // certifique-se que o caminho e nome do arquivo estão corretos
import Cadastro from './pages/cadastro'; // adicione esta linha
import Categorias from './pages/categorias';
import Sobre from './pages/sobre';
import Produtos from './pages/produtos';
import Perfil from './pages/perfil';
import HistoricoPedidos from './pages/historicopedidos';
import FinalizarCompra from './pages/finalizarcompra';
import Curtidos from './pages/curtidos';
import ConfigiracoesConta from './pages/configuracoesconta';
import Carrinho from './pages/carrinho';
import Pagamento from './pages/pagamento';
import AndamentoPedido from './pages/andamentopedido';
import Admin from './pages/admin';
import ProdutoDetalhe from './pages/produtodetalhe';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/historicopedidos" element={<HistoricoPedidos />} />
        <Route path="/finalizarcompra" element={<FinalizarCompra />} />
        <Route path="/curtidos" element={<Curtidos />} />
        <Route path="/configuracoesconta" element={<ConfigiracoesConta />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/pagamento" element={<Pagamento />} />
        <Route path="/andamentopedido" element={<AndamentoPedido />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/produto/:id" element={<ProdutoDetalhe />} />
      </Routes>


      
    </BrowserRouter>
  </StrictMode>
);
