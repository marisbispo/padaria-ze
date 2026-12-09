const API_URL = 'http://localhost:5000/api/vendas';

export const vendaService = {
  async listar() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Erro ao buscar vendas.');
    return res.json();
  },
  async criar(dadosVenda) {
    // dadosVenda inclui: caixaId, clienteId, subtotal, desconto, total, formaPagamento, valorRecebido, troco, itens
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dadosVenda),
    });
    if (!res.ok) throw new Error('Erro ao registrar venda.');
    return res.json();
  },
};