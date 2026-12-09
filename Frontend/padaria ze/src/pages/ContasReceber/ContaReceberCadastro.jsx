import { useState } from 'react';

export default function ContaReceberCadastro({ contaParaEditar, onSalvar, onCancelar }) {
  const [formData, setFormData] = useState(() => {
    if (contaParaEditar) {
      return { ...contaParaEditar };
    }
    return {
      descricao: '',
      valor: 0.0,
      dataVencimento: '',
      dataRecebimento: '',
      categoria: '',
      cliente: '',
      status: 'pendente',
      formaRecebimento: '',
      observacao: '',
    };
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSalvar(formData);
  };

  return (
    <div className="card form-card">
      <h2>{contaParaEditar ? 'Editar Conta a Receber' : 'Nova Conta a Receber'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Descrição *</label>
            <input
              type="text"
              name="descricao"
              maxLength={255}
              value={formData.descricao}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Valor (R$) *</label>
            <input
              type="number"
              step="0.01"
              name="valor"
              value={formData.valor}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Data Vencimento *</label>
            <input
              type="datetime-local"
              name="dataVencimento"
              value={formData.dataVencimento}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Data Recebimento (Opcional)</label>
            <input
              type="datetime-local"
              name="dataRecebimento"
              value={formData.dataRecebimento}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Categoria *</label>
            <input
              type="text"
              name="categoria"
              maxLength={100}
              value={formData.categoria}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Cliente *</label>
            <input
              type="text"
              name="cliente"
              maxLength={255}
              value={formData.cliente}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Status *</label>
            <select name="status" value={formData.status} onChange={handleChange} required>
              <option value="pendente">Pendente</option>
              <option value="recebido">Recebido</option>
              <option value="vencido">Vencido</option>
            </select>
          </div>

          <div className="form-group">
            <label>Forma de Recebimento *</label>
            <input
              type="text"
              name="formaRecebimento"
              maxLength={50}
              value={formData.formaRecebimento}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Observação *</label>
            <textarea
              name="observacao"
              rows="3"
              value={formData.observacao}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={onCancelar}>
            Cancelar
          </button>
          <button type="submit" className="btn-success">
            Salvar Recebimento
          </button>
        </div>
      </form>
    </div>
  );
}