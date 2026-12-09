const API_URL = 'http://localhost:5000/api/produtos';

export const produtoService = {
  async listar() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Erro ao buscar produtos.');
    return res.json();
  },
  async criar(dados) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (!res.ok) throw new Error('Erro ao cadastrar produto.');
    return res.json();
  },
  async atualizar(id, dados) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (!res.ok) throw new Error('Erro ao atualizar produto.');
    return res.json();
  },
  async excluir(id) {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Erro ao excluir produto.');
    return true;
  },
};