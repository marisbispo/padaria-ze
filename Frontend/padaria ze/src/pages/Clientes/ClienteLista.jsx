import { useState, useEffect } from 'react';
import { clienteService } from '../../services/clienteService';
import ClienteCadastro from './ClienteCadastro';

export default function ClienteLista() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // 'lista' ou 'formulario'
  const [view, setView] = useState('lista'); 
  const [clienteParaEditar, setClienteParaEditar] = useState(null);

  const carregarClientes = async () => {
    setLoading(true);
    setError(null);
    try {
      const dados = await clienteService.listar();
      setClientes(dados);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarClientes();
  }, []);

  const handleNovo = () => {
    setClienteParaEditar(null);
    setView('formulario');
  };

  const handleEditar = (cliente) => {
    setClienteParaEditar(cliente);
    setView('formulario');
  };

  const handleExcluir = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este cliente?')) return;
    try {
      await clienteService.excluir(id);
      setClientes(clientes.filter((c) => c.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSalvar = async (formData) => {
    try {
      if (clienteParaEditar) {
        await clienteService.atualizar(clienteParaEditar.id, formData);
      } else {
        await clienteService.criar(formData);
      }
      await carregarClientes();
      setView('lista');
    } catch (err) {
      alert(err.message);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return isNaN(date.getTime())
      ? dateString
      : date.toLocaleString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
  };

  if (view === 'formulario') {
    return (
      <ClienteCadastro
        clienteParaEditar={clienteParaEditar}
        onSalvar={handleSalvar}
        onCancelar={() => setView('lista')}
      />
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Cadastro de Clientes</h2>
          <p>Gerencie os clientes cadastrados no sistema.</p>
        </div>
        <button className="btn-success" onClick={handleNovo}>
          + Novo Cliente
        </button>
      </div>

      {error && (
        <div className="error-banner">
          ⚠️ {error} — <button onClick={carregarClientes}>Tentar Novamente</button>
        </div>
      )}

      <div className="card table-card">
        {loading ? (
          <div className="empty-message">Carregando clientes...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>CPF</th>
                <th>Telefone</th>
                <th>E-mail</th>
                <th>Cidade/UF</th>
                <th>Status</th>
                <th>Data Cadastro</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.length === 0 ? (
                <tr>
                  <td colSpan="9" className="empty-message">
                    Nenhum cliente cadastrado.
                  </td>
                </tr>
              ) : (
                clientes.map((cliente) => (
                  <tr key={cliente.id}>
                    <td>{cliente.id}</td>
                    <td><strong>{cliente.nome}</strong></td>
                    <td>{cliente.cpf || '-'}</td>
                    <td>{cliente.telefone || '-'}</td>
                    <td>{cliente.email || '-'}</td>
                    <td>
                      {cliente.cidade
                        ? `${cliente.cidade}/${cliente.estado || ''}`
                        : '-'}
                    </td>
                    <td>
                      <span
                        className={`status-pill ${
                          cliente.ativo ? 'active' : 'inactive'
                        }`}
                      >
                        {cliente.ativo ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td>{formatDate(cliente.dataCadastro)}</td>
                    <td className="actions-cell">
                      <button
                        className="btn-secondary btn-sm"
                        onClick={() => handleEditar(cliente)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn-danger btn-sm"
                        onClick={() => handleExcluir(cliente.id)}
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