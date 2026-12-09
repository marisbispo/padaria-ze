import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <span>Padoca do Zé &copy; {new Date().getFullYear()}</span>
        <span className="footer-separator">|</span>
        <span>Sistema de Gestão Integrado</span>
      </div>
      <div>
        <span className="footer-status">Status do Servidor: <strong>Online</strong></span>
      </div>
    </footer>
  );
}