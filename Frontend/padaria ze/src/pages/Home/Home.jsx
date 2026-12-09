import './Home.css';

export default function Home({ setActiveTab }) {
  return (
    <div className="home-container">
      <header className="page-header">
        <h2>Painel Principal</h2>
        <p>Bem-vindo ao sistema de gestão da Padoca do Zé.</p>
      </header>

      {/* Cards de Resumo */}
      <div className="summary-cards">
        <div className="card">
          <h4>Clientes cadastrados</h4>
          <span className="card-value">0</span>
        </div>
        <div className="card">
          <h4>Produtos cadastrados</h4>
          <span className="card-value">0</span>
        </div>
        <div className="card">
          <h4>Vendas de hoje</h4>
          <span className="card-value">R$ 0,00</span>
        </div>
        <div className="card">
          <h4>Valores pendentes</h4>
          <span className="card-value text-danger">R$ 0,00</span>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="quick-actions">
        <h3>Ações Rápidas</h3>
        <div className="actions-grid">
          <button className="btn-success" onClick={() => setActiveTab('vendas')}>
            + Nova Venda
          </button>
          <button className="btn-success" onClick={() => setActiveTab('clientes')}>
            + Novo Cliente
          </button>
          <button className="btn-success" onClick={() => setActiveTab('produtos')}>
            + Novo Produto
          </button>
        </div>
      </div>
    </div>
  );
}