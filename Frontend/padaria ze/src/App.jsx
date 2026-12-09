import { useState } from 'react';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home/Home';
import ClienteLista from './pages/Clientes/ClienteLista';
import FornecedorLista from './pages/Fornecedores/FornecedorLista';
import ProdutoLista from './pages/Produtos/ProdutoLista';
import VendaLista from './pages/Vendas/VendaLista';
import CompraLista from './pages/Compras/CompraLista';
import ContaPagarLista from './pages/ContasPagar/ContaPagarLista';
import ContaReceberLista from './pages/ContasReceber/ContaReceberLista';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} />;
      case 'clientes':
        return <ClienteLista />;
      case 'fornecedores':
        return <FornecedorLista />;
      case 'produtos':
        return <ProdutoLista />;
      case 'vendas':
        return <VendaLista />;
      case 'compras':
        return <CompraLista />;
      case 'contas-pagar':
        return <ContaPagarLista />;
      case 'contas-receber':
        return <ContaReceberLista />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <MainLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </MainLayout>
  );
}