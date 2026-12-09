import './Menu.css';

export default function Menu({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'home', label: 'Início / Visão Geral', category: null },
    
    // Cadastros
    { id: 'clientes', label: 'Clientes', category: 'Cadastrados' },
    { id: 'fornecedores', label: 'Fornecedores', category: 'Cadastrados' },
    { id: 'produtos', label: 'Produtos', category: 'Cadastrados' },
    
    // Movimentações
    { id: 'vendas', label: 'Vendas (PDV)', category: 'Movimentações' },
    { id: 'compras', label: 'Compras', category: 'Movimentações' },
    
    // Financeiro
    { id: 'contas-pagar', label: 'Contas a Pagar', category: 'Financeiro' },
    { id: 'contas-receber', label: 'Contas a Receber', category: 'Financeiro' },
  ];

  // Agrupar itens por categoria para renderizar com os títulos
  const categories = [
    { name: null, items: menuItems.filter(i => i.category === null) },
    { name: 'Cadastros', items: menuItems.filter(i => i.category === 'Cadastrados') },
    { name: 'Movimentações', items: menuItems.filter(i => i.category === 'Movimentações') },
    { name: 'Financeiro', items: menuItems.filter(i => i.category === 'Financeiro') },
  ];

  return (
    <aside className="menu-sidebar">
      <nav className="menu-nav">
        {categories.map((cat, index) => (
          <div key={index} className="menu-section">
            {cat.name && <div className="menu-section-title">{cat.name}</div>}
            <div className="menu-list">
              {cat.items.map((item) => (
                <button
                  key={item.id}
                  className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}