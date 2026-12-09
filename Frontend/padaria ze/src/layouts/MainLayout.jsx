import Header from '../components/Header/Header';
import Menu from '../components/Menu/Menu';
import Footer from '../components/Footer/Footer';
import './MainLayout.css';

export default function MainLayout({ children, activeTab, setActiveTab }) {
  return (
    <div className="layout-wrapper">
      <Header />
      <div className="layout-body">
        <Menu activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="layout-content">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}