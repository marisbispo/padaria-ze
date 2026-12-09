import { useState } from 'react';

export default function FornecedorCadastro({ clienteParaEditar, onSalvar, onCancelar }) {
  const [formData, setFormData] = useState(() => {
    if (clienteParaEditar) {
      return { ...clienteParaEditar };
    }
    return {
      razaoSocial: '',
      nomeFantasia: '',
      cnpj: '',
      inscricaoEstadual: '',
      contato: '',
      telefone: '',
      email: '',
      endereco: '',
      cidade: '',
      estado: 'SP',
      cep: '',
      ativo: true,
    };
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSalvar(formData);
  };

  return (
    <div className="card form-card">
      <h2>{clienteParaEditar ? 'Editar Fornecedor' : 'Novo Fornecedor'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Razão Social *</label>
            <input
              type="text"
              name="razaoSocial"
              maxLength={255}
              value={formData.razaoSocial}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Nome Fantasia *</label>
            <input
              type="text"
              name="nomeFantasia"
              maxLength={255}
              value={formData.nomeFantasia}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>CNPJ *</label>
            <input
              type="text"
              name="cnpj"
              maxLength={18}
              value={formData.cnpj}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Inscrição Estadual *</label>
            <input
              type="text"
              name="inscricaoEstadual"
              maxLength={20}
              value={formData.inscricaoEstadual}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Pessoa de Contato *</label>
            <input
              type="text"
              name="contato"
              maxLength={150}
              value={formData.contato}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Telefone *</label>
            <input
              type="text"
              name="telefone"
              maxLength={20}
              value={formData.telefone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>E-mail *</label>
            <input
              type="email"
              name="email"
              maxLength={255}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>CEP *</label>
            <input
              type="text"
              name="cep"
              maxLength={9}
              value={formData.cep}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Endereço Completo *</label>
            <input
              type="text"
              name="endereco"
              maxLength={255}
              value={formData.endereco}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Cidade *</label>
            <input
              type="text"
              name="cidade"
              maxLength={100}
              value={formData.cidade}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Estado (UF) *</label>
            <input
              type="text"
              name="estado"
              maxLength={2}
              value={formData.estado}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="ativo"
                checked={formData.ativo}
                onChange={handleChange}
              />
              Fornecedor Ativo
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={onCancelar}>
            Cancelar
          </button>
          <button type="submit" className="btn-success">
            Salvar Fornecedor
          </button>
        </div>
      </form>
    </div>
  );
}