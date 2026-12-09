const API_URL = 'http://localhost:5000/api/contas-receber';

export const contaReceberService = {
  async listar() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Erro ao buscar contas a receber.');
    return res.json();
  },
  async criar(dados) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (!res.ok) throw new Error('Erro ao cadastrar conta a receber.');
    return res.json();
  },
  async atualizar(id, dados) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (!res.ok) throw new Error('Erro ao atualizar conta.');
    return res.json();
  },
};