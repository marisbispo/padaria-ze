import { useState } from 'react';

export default function VendaCadastro({ onSalvar, onCancelar }) {
  const [caixaId, setCaixaId] = useState(1);
  const [clienteId, setClienteId] = useState('');
  const [formaPagamento, setFormaPagamento] = useState('PIX');
  const [desconto, setDesconto] = useState(0);
  const [valorRecebido, setValorRecebido] = useState(0);

  // Lista dinâmica de Itens da Venda
  const [itens, setItens] = useState([]);
  const [novoItem, setNovoItem] = useState({ produtoId: '', quantidade: 1, valorUnitario: 0 });

  const handleAddItem = () => {
    if (!novoItem.produtoId || novoItem.quantidade <= 0 || novoItem.valorUnitario <= 0) {
      alert('Preencha os dados do item corretamente.');
      return;
    }
    const totalItem = novoItem.quantidade * novoItem.valorUnitario;
    setItens([...itens, { ...novoItem, total: totalItem }]);
    setNovoItem({ produtoId: '', quantidade: 1, valorUnitario: 0 });
  };

  const subtotal = itens.reduce((acc, curr) => acc + curr.total, 0);
  const total = Math.max(0, subtotal - parseFloat(desconto || 0));
  const troco = Math.max(0, parseFloat(valorRecebido || 0) - total);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (itens.length === 0) {
      alert('Adicione pelo menos um item na venda.');
      return;
    }

    onSalvar({
      caixaId: parseInt(caixaId),
      clienteId: clienteId ? parseInt(clienteId) : null,
      subtotal,
      desconto: parseFloat(desconto),
      total,
      formaPagamento,
      valorRecebido: parseFloat(valorRecebido),
      troco,
      itens,
    });
  };

  return (
    <div className="card form-card">
      <h2>Registrar Nova Venda</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Caixa ID *</label>
            <input
              type="number"
              value={caixaId}
              onChange={(e) => setCaixaId(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Cliente ID (Opcional)</label>
            <input
              type="number"
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
              placeholder="Deixe em branco se não identificado"
            />
          </div>

          <div className="form-group">
            <label>Forma de Pagamento *</label>
            <select
              value={formaPagamento}
              onChange={(e) => setFormaPagamento(e.target.value)}
              required
            >
              <option value="Dinheiro">Dinheiro</option>
              <option value="PIX">PIX</option>
              <option value="Cartão de Débito">Cartão de Débito</option>
              <option value="Cartão de Crédito">Cartão de Crédito</option>
            </select>
          </div>
        </div>

        {/* Adicionar Itens */}
        <h3 style={{ marginTop: '20px' }}>Itens da Venda</h3>
        <div className="form-grid" style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
          <div className="form-group">
            <label>Produto ID</label>
            <input
              type="number"
              value={novoItem.produtoId}
              onChange={(e) => setNovoItem({ ...novoItem, produtoId: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Quantidade</label>
            <input
              type="number"
              step="0.01"
              value={novoItem.quantidade}
              onChange={(e) => setNovoItem({ ...novoItem, quantidade: parseFloat(e.target.value) || 0 })}
            />
          </div>

          <div className="form-group">
            <label>Valor Unitário (R$)</label>
            <input
              type="number"
              step="0.01"
              value={novoItem.valorUnitario}
              onChange={(e) => setNovoItem({ ...novoItem, valorUnitario: parseFloat(e.target.value) || 0 })}
            />
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button type="button" className="btn-secondary" onClick={handleAddItem}>
              + Adicionar Item
            </button>
          </div>
        </div>

        {/* Tabela de Itens Incluídos */}
        <table className="data-table" style={{ marginTop: '15px' }}>
          <thead>
            <tr>
              <th>Produto ID</th>
              <th>Qtd</th>
              <th>Unitário</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {itens.map((item, idx) => (
              <tr key={idx}>
                <td>{item.produtoId}</td>
                <td>{item.quantidade}</td>
                <td>R$ {item.valorUnitario.toFixed(2)}</td>
                <td>R$ {item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totais */}
        <div className="form-grid" style={{ marginTop: '20px' }}>
          <div className="form-group">
            <label>Subtotal: R$ {subtotal.toFixed(2)}</label>
          </div>
          <div className="form-group">
            <label>Desconto (R$)</label>
            <input
              type="number"
              step="0.01"
              value={desconto}
              onChange={(e) => setDesconto(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Total Final: R$ {total.toFixed(2)}</label>
          </div>
          <div className="form-group">
            <label>Valor Recebido (R$) *</label>
            <input
              type="number"
              step="0.01"
              value={valorRecebido}
              onChange={(e) => setValorRecebido(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Troco: R$ {troco.toFixed(2)}</label>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={onCancelar}>
            Cancelar
          </button>
          <button type="submit" className="btn-success">
            Finalizar Venda
          </button>
        </div>
      </form>
    </div>
  );
}