import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <h1>PADOCA DO ZÉ</h1>
        <span className="header-subtitle">Sistema de Gestão</span>
      </div>

      <div className="header-info">
        <div className="status-badge">
          <span className="status-dot"></span>
          <span>Caixa 01 - Aberto</span>
        </div>
        <div className="user-profile">
          <span className="user-avatar">Z</span>
          <span className="user-name">Zé Padeiro</span>
        </div>
      </div>
    </header>
  );
}