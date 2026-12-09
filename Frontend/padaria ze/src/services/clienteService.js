// URL base da tua API (podes alterar quando o backend estiver no ar)
const API_URL = 'http://localhost:5000/api/clientes';

export const clienteService = {
  // Listar todos os clientes
  async listar() {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Erro ao buscar clientes.');
    return await response.json();
  },

  // Buscar cliente por ID
  async buscarPorId(id) {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error('Erro ao buscar cliente.');
    return await response.json();
  },

  // Criar novo cliente
  async criar(dadosCliente) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dadosCliente),
    });
    if (!response.ok) throw new Error('Erro ao cadastrar cliente.');
    return await response.json();
  },

  // Atualizar cliente existente
  async atualizar(id, dadosCliente) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dadosCliente),
    });
    if (!response.ok) throw new Error('Erro ao atualizar cliente.');
    return await response.json();
  },

  // Excluir cliente
  async excluir(id) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Erro ao excluir cliente.');
    return true;
  },
};