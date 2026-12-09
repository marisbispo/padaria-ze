import { useState, useEffect } from 'react';
import { vendaService } from '../../services/vendaService';
import VendaCadastro from './VendaCadastro';

export default function VendaLista() {
  const [vendas, setVendas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('lista');

  const carregar = async () => {
    setLoading(true);
    try {
      const dados = await vendaService.listar();
      setVendas(dados);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  const handleSalvar = async (dadosVenda) => {
    try {
      await vendaService.criar(dadosVenda);
      await carregar();
      setView('lista');
    } catch (err) {
      alert(err.message);
    }
  };

  const formatMoney = (val) =>
    Number(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  if (view === 'formulario') {
    return <VendaCadastro onSalvar={handleSalvar} onCancelar={() => setView('lista')} />;
  }

  return (
    <div className="page-container">
      <header className="page-header flex-header">
        <div>
          <h2>Registro de Vendas</h2>
          <p>Consulte as vendas efetuadas na padaria.</p>
        </div>
        <button className="btn-success" onClick={() => setView('formulario')}>
          + Nova Venda
        </button>
      </header>

      <div className="card table-card">
        {loading ? (
          <div className="empty-message">Carregando vendas...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Caixa</th>
                <th>Cliente ID</th>
                <th>Subtotal</th>
                <th>Desconto</th>
                <th>Total</th>
                <th>Pagamento</th>
                <th>Data</th>
              </tr>
            </thead>
            <tbody>
              {vendas.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-message">
                    Nenhuma venda registrada.
                  </td>
                </tr>
              ) : (
                vendas.map((v) => (
                  <tr key={v.id}>
                    <td>{v.id}</td>
                    <td>{v.caixaId}</td>
                    <td>{v.clienteId || 'Não Informado'}</td>
                    <td>{formatMoney(v.subtotal)}</td>
                    <td>{formatMoney(v.desconto)}</td>
                    <td><strong>{formatMoney(v.total)}</strong></td>
                    <td>{v.formaPagamento}</td>
                    <td>{new Date(v.dataVenda).toLocaleString('pt-BR')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}