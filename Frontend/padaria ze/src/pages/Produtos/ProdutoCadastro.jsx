import { useState } from 'react';

export default function ProdutoCadastro({ produtoParaEditar, onSalvar, onCancelar }) {
  const [formData, setFormData] = useState(() => {
    if (produtoParaEditar) {
      return { ...produtoParaEditar };
    }
    return {
      nome: '',
      descricao: '',
      estoque: 0,
      preco: 0.0,
      codigoBarras: '',
      marca: '',
      status: 1,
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
      <h2>{produtoParaEditar ? 'Editar Produto' : 'Novo Produto'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Nome do Produto *</label>
            <input
              type="text"
              name="nome"
              maxLength={255}
              value={formData.nome}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Código de Barras / Código Interno *</label>
            <input
              type="text"
              name="codigoBarras"
              maxLength={50}
              value={formData.codigoBarras}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Marca *</label>
            <input
              type="text"
              name="marca"
              maxLength={100}
              value={formData.marca}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Preço de Venda (R$) *</label>
            <input
              type="number"
              step="0.01"
              name="preco"
              value={formData.preco}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Quantidade em Estoque *</label>
            <input
              type="number"
              name="estoque"
              value={formData.estoque}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Status (Numérico) *</label>
            <input
              type="number"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Descrição *</label>
            <textarea
              name="descricao"
              rows="3"
              maxLength={500}
              value={formData.descricao}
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
            Salvar Produto
          </button>
        </div>
      </form>
    </div>
  );
}