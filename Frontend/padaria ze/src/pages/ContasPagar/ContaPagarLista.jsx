import { useState, useEffect } from 'react';
import { contaPagarService } from '../../services/contaPagarService';
import ContaPagarCadastro from './ContaPagarCadastro';

export default function ContaPagarLista() {
  const [contas, setContas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('lista');
  const [paraEditar, setParaEditar] = useState(null);

  const carregar = async () => {
    setLoading(true);
    try {
      const dados = await contaPagarService.listar();
      setContas(dados);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  const handleSalvar = async (formData) => {
    try {
      if (paraEditar) {
        await contaPagarService.atualizar(paraEditar.id, formData);
      } else {
        await contaPagarService.criar(formData);
      }
      await carregar();
      setView('lista');
    } catch (err) {
      alert(err.message);
    }
  };

  const formatMoney = (val) =>
    Number(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  if (view === 'formulario') {
    return (
      <ContaPagarCadastro
        contaParaEditar={paraEditar}
        onSalvar={handleSalvar}
        onCancelar={() => setView('lista')}
      />
    );
  }

  return (
    <div className="page-container">
      <header className="page-header flex-header">
        <div>
          <h2>Contas a Pagar</h2>
          <p>Acompanhamento de despesas e obrigações financeiras.</p>
        </div>
        <button
          className="btn-success"
          onClick={() => {
            setParaEditar(null);
            setView('formulario');
          }}
        >
          + Nova Conta
        </button>
      </header>

      <div className="card table-card">
        {loading ? (
          <div className="empty-message">Carregando contas...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Descrição</th>
                <th>Fornecedor</th>
                <th>Categoria</th>
                <th>Valor</th>
                <th>Vencimento</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {contas.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-message">
                    Nenhuma conta a pagar encontrada.
                  </td>
                </tr>
              ) : (
                contas.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td><strong>{c.descricao}</strong></td>
                    <td>{c.fornecedor}</td>
                    <td>{c.categoria}</td>
                    <td>{formatMoney(c.valor)}</td>
                    <td>{new Date(c.dataVencimento).toLocaleDateString('pt-BR')}</td>
                    <td>
                      <span className={`status-pill ${c.status === 'paga' ? 'active' : 'inactive'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button
                        className="btn-secondary btn-sm"
                        onClick={() => {
                          setParaEditar(c);
                          setView('formulario');
                        }}
                      >
                        Editar
                      </button>
                    </td>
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