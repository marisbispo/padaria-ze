const API_URL = 'http://localhost:5000/api/compras';

export const compraService = {
  async listar() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Erro ao buscar compras.');
    return res.json();
  },
  async criar(dadosCompra) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dadosCompra),
    });
    if (!res.ok) throw new Error('Erro ao registrar compra.');
    return res.json();
  },
};