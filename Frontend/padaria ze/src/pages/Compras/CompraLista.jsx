import { useState, useEffect } from 'react';
import { compraService } from '../../services/compraService';
import CompraCadastro from './CompraCadastro';

export default function CompraLista() {
  const [compras, setCompras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('lista');

  const carregar = async () => {
    setLoading(true);
    try {
      const dados = await compraService.listar();
      setCompras(dados);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  const handleSalvar = async (dadosCompra) => {
    try {
      await compraService.criar(dadosCompra);
      await carregar();
      setView('lista');
    } catch (err) {
      alert(err.message);
    }
  };

  const formatMoney = (val) =>
    Number(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  if (view === 'formulario') {
    return <CompraCadastro onSalvar={handleSalvar} onCancelar={() => setView('lista')} />;
  }

  return (
    <div className="page-container">
      <header className="page-header flex-header">
        <div>
          <h2>Compras de Fornecedores</h2>
          <p>Registros de entradas de mercadorias e insumos.</p>
        </div>
        <button className="btn-success" onClick={() => setView('formulario')}>
          + Nova Compra
        </button>
      </header>

      <div className="card table-card">
        {loading ? (
          <div className="empty-message">Carregando compras...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Fornecedor ID</th>
                <th>Subtotal</th>
                <th>Desconto</th>
                <th>Total</th>
                <th>Forma Pagamento</th>
                <th>Data</th>
              </tr>
            </thead>
            <tbody>
              {compras.length === 0 ? (
                <tr>
                  <td colSpan="7" className="empty-message">
                    Nenhuma compra registrada.
                  </td>
                </tr>
              ) : (
                compras.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.fornecedorId}</td>
                    <td>{formatMoney(c.subtotal)}</td>
                    <td>{formatMoney(c.desconto)}</td>
                    <td><strong>{formatMoney(c.total)}</strong></td>
                    <td>{c.formaPagamento}</td>
                    <td>{new Date(c.dataCompra).toLocaleString('pt-BR')}</td>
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