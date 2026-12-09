import { useState } from 'react';

export default function CompraCadastro({ onSalvar, onCancelar }) {
  const [fornecedorId, setFornecedorId] = useState('');
  const [formaPagamento, setFormaPagamento] = useState('Boleto');
  const [desconto, setDesconto] = useState(0);

  const [itens, setItens] = useState([]);
  const [novoItem, setNovoItem] = useState({ produtoId: '', quantidade: 1, valorUnitario: 0 });

  const handleAddItem = () => {
    if (!novoItem.produtoId || novoItem.quantidade <= 0 || novoItem.valorUnitario <= 0) {
      alert('Preencha os dados do item da compra corretamente.');
      return;
    }
    const totalItem = novoItem.quantidade * novoItem.valorUnitario;
    setItens([...itens, { ...novoItem, total: totalItem }]);
    setNovoItem({ produtoId: '', quantidade: 1, valorUnitario: 0 });
  };

  const subtotal = itens.reduce((acc, curr) => acc + curr.total, 0);
  const total = Math.max(0, subtotal - parseFloat(desconto || 0));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fornecedorId || itens.length === 0) {
      alert('Informe o fornecedor e adicione itens.');
      return;
    }

    onSalvar({
      fornecedorId: parseInt(fornecedorId),
      subtotal,
      desconto: parseFloat(desconto),
      total,
      formaPagamento,
      dataCompra: new Date().toISOString(),
      itens,
    });
  };

  return (
    <div className="card form-card">
      <h2>Registrar Nova Compra</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Fornecedor ID *</label>
            <input
              type="number"
              value={fornecedorId}
              onChange={(e) => setFornecedorId(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Forma de Pagamento *</label>
            <input
              type="text"
              value={formaPagamento}
              onChange={(e) => setFormaPagamento(e.target.value)}
              required
            />
          </div>
        </div>

        <h3 style={{ marginTop: '20px' }}>Itens da Compra</h3>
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
            <label>Quantidade Adquirida</label>
            <input
              type="number"
              step="0.01"
              value={novoItem.quantidade}
              onChange={(e) => setNovoItem({ ...novoItem, quantidade: parseFloat(e.target.value) || 0 })}
            />
          </div>

          <div className="form-group">
            <label>Valor Unitário Pago (R$)</label>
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
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={onCancelar}>
            Cancelar
          </button>
          <button type="submit" className="btn-success">
            Salvar Compra
          </button>
        </div>
      </form>
    </div>
  );
}