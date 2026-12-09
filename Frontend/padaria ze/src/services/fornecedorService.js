const API_URL = 'http://localhost:5000/api/fornecedores';

export const fornecedorService = {
  async listar() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Erro ao buscar fornecedores.');
    return res.json();
  },

  async buscarPorId(id) {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error('Erro ao buscar fornecedor.');
    return res.json();
  },

  async criar(dados) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (!res.ok) throw new Error('Erro ao cadastrar fornecedor.');
    return res.json();
  },

  async atualizar(id, dados) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (!res.ok) throw new Error('Erro ao atualizar fornecedor.');
    return res.json();
  },

  async excluir(id) {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Erro ao excluir fornecedor.');
    return true;
  },
};