import { useState, useEffect } from 'react';
import { produtoService } from '../../services/produtoService';
import ProdutoCadastro from './ProdutoCadastro';

export default function ProdutoLista() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState('lista');
  const [paraEditar, setParaEditar] = useState(null);

  const carregar = async () => {
    setLoading(true);
    setError(null);
    try {
      const dados = await produtoService.listar();
      setProdutos(dados);
    } catch (err) {
      setError(err.message);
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
        await produtoService.atualizar(paraEditar.id, formData);
      } else {
        await produtoService.criar(formData);
      }
      await carregar();
      setView('lista');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleExcluir = async (id) => {
    if (!window.confirm('Deseja realmente excluir este produto?')) return;
    try {
      await produtoService.excluir(id);
      setProdutos(produtos.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const formatMoney = (val) =>
    Number(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  if (view === 'formulario') {
    return (
      <ProdutoCadastro
        produtoParaEditar={paraEditar}
        onSalvar={handleSalvar}
        onCancelar={() => setView('lista')}
      />
    );
  }

  return (
    <div className="page-container">
      <header className="page-header flex-header">
        <div>
          <h2>Cadastro de Produtos</h2>
          <p>Controle de estoque e preços dos produtos da padaria.</p>
        </div>
        <button
          className="btn-success"
          onClick={() => {
            setParaEditar(null);
            setView('formulario');
          }}
        >
          + Novo Produto
        </button>
      </header>

      {error && <div className="error-banner">⚠️ {error}</div>}

      <div className="card table-card">
        {loading ? (
          <div className="empty-message">Carregando produtos...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Código</th>
                <th>Nome</th>
                <th>Marca</th>
                <th>Estoque</th>
                <th>Preço</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-message">
                    Nenhum produto cadastrado.
                  </td>
                </tr>
              ) : (
                produtos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.codigoBarras}</td>
                    <td><strong>{p.nome}</strong></td>
                    <td>{p.marca}</td>
                    <td>{p.estoque} un</td>
                    <td>{formatMoney(p.preco)}</td>
                    <td>{p.status}</td>
                    <td className="actions-cell">
                      <button
                        className="btn-secondary btn-sm"
                        onClick={() => {
                          setParaEditar(p);
                          setView('formulario');
                        }}
                      >
                        Editar
                      </button>
                      <button
                        className="btn-danger btn-sm"
                        onClick={() => handleExcluir(p.id)}
                      >
                        Excluir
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