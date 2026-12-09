import { useState, useEffect } from 'react';
import { fornecedorService } from '../../services/fornecedorService';
import FornecedorCadastro from './FornecedorCadastro';

export default function FornecedorLista() {
  const [fornecedores, setFornecedores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState('lista');
  const [paraEditar, setParaEditar] = useState(null);

  const carregar = async () => {
    setLoading(true);
    setError(null);
    try {
      const dados = await fornecedorService.listar();
      setFornecedores(dados);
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
        await fornecedorService.atualizar(paraEditar.id, formData);
      } else {
        await fornecedorService.criar(formData);
      }
      await carregar();
      setView('lista');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleExcluir = async (id) => {
    if (!window.confirm('Confirma a exclusão deste fornecedor?')) return;
    try {
      await fornecedorService.excluir(id);
      setFornecedores(fornecedores.filter((f) => f.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (view === 'formulario') {
    return (
      <FornecedorCadastro
        clienteParaEditar={paraEditar}
        onSalvar={handleSalvar}
        onCancelar={() => setView('lista')}
      />
    );
  }

  return (
    <div className="page-container">
      <header className="page-header flex-header">
        <div>
          <h2>Cadastro de Fornecedores</h2>
          <p>Gerencie as empresas fornecedoras da padaria.</p>
        </div>
        <button
          className="btn-success"
          onClick={() => {
            setParaEditar(null);
            setView('formulario');
          }}
        >
          + Novo Fornecedor
        </button>
      </header>

      {error && <div className="error-banner">⚠️ {error}</div>}

      <div className="card table-card">
        {loading ? (
          <div className="empty-message">Carregando fornecedores...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Razão Social</th>
                <th>Nome Fantasia</th>
                <th>CNPJ</th>
                <th>Contato</th>
                <th>Telefone</th>
                <th>E-mail</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {fornecedores.length === 0 ? (
                <tr>
                  <td colSpan="9" className="empty-message">
                    Nenhum fornecedor cadastrado.
                  </td>
                </tr>
              ) : (
                fornecedores.map((f) => (
                  <tr key={f.id}>
                    <td>{f.id}</td>
                    <td><strong>{f.razaoSocial}</strong></td>
                    <td>{f.nomeFantasia}</td>
                    <td>{f.cnpj}</td>
                    <td>{f.contato}</td>
                    <td>{f.telefone}</td>
                    <td>{f.email}</td>
                    <td>
                      <span className={`status-pill ${f.ativo ? 'active' : 'inactive'}`}>
                        {f.ativo ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button
                        className="btn-secondary btn-sm"
                        onClick={() => {
                          setParaEditar(f);
                          setView('formulario');
                        }}
                      >
                        Editar
                      </button>
                      <button
                        className="btn-danger btn-sm"
                        onClick={() => handleExcluir(f.id)}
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