import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase'; // ajuste o caminho pro seu firebase.js
import { signOut } from 'firebase/auth';

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState({ show: false,message: '', type: "success" });
  const [userInitial, setUserInitial] = useState('?'); // primeira letra do usuário logado
  const navigate = useNavigate();

  // Pega o usuário logado do Firebase
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      const email = currentUser.email || '';
      const initial = email.charAt(0).toUpperCase() || 'U'; // fallback se não tiver email
      setUserInitial(initial);
    } else {
      // Se não tiver usuário (improvável por causa do ProtectedRoute), volta pro login
      navigate('/login');
    }
  }, [navigate]);
  

  // Toast de login
  useEffect(() => {
    // Verifica se acabou de logar
    const justLoggedIn = localStorage.getItem('justLoggedIn');

    if (justLoggedIn === 'true') {
      setToast({ show: true, message: "Login com sucesso!!", type: "success" });
      localStorage.removeItem('justLoggedIn'); // limpa pra não mostrar de novo
    }

    // Fecha o toast automaticamente após 4 segundos
    if (toast.show) {
      const timer = setTimeout(() => setToast({ show: false, message: '', type: '' }), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const menuItems = [
    { text: "Contatos", path: "/contatos" },
    { text: "Clientes", path: "/clientes" },
    { text: "Fornecedores", path: "/fornecedores" },
    { text: "Lead / Proposta / Encomenda", path: "/leads" },
    { text: "Configuração", path: "/config" },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('user'); // limpa o que salvamos antes
      navigate('/login');
    } catch (error) {
      console.error("Erro ao deslogar:", error);
    }
  };

  return (
    <>
      {/* Overlay escuro quando sidebar abre no mobile */}
      {sidebarOpen && (
        <div 
          className="overlay open" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button 
          className="close-sidebar" 
          onClick={() => setSidebarOpen(false)}
          style={{ 
            position: 'absolute', top: '1rem', right: '1rem', 
            background: 'transparent', border: 'none', 
            color: 'white', fontSize: '2rem', cursor: 'pointer' 
          }}
        >
          X
        </button>
        
        <img src="/logo_branco.png" alt="Logo" className="sidebar-logo" />
        <ul style={{ listStyle: 'none', padding: 0, marginTop: '2rem' }}>
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link 
                to={item.path} 
                className="menu-item" 
                onClick={() => setSidebarOpen(false)}
              >
                {item.text}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Header fixo */}
      <header className="header" style={{background: 'none', backdropFilter: 'none', borderBottom: 'none'}}>
        {/* Logo no canto esquerdo */}
        <div className="header-logo">
          <img src="/logo_branco.png" alt="Logo" className="header-logo-img" />
        </div>

        {/* Espaço no meio */}
        <div style={{ flex: 1 }}></div>

        {/* Perfil do usuário no canto direito com hover para logout */}
        <div className="user-profile" style={{ position: 'relative' }}>
          <div 
            className="user-avatar" 
            style={{ cursor: 'pointer' }}
            title={auth.currentUser?.email}
          >
            {userInitial}
          </div>

          {/* Botão de logout aparece no hover */}
          <div 
            className="logout-dropdown"
            style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              background: '#222',
              color: 'white',
              padding: '10px 20px',
              borderRadius: '8px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
              display: 'none', // só aparece no hover
              zIndex: 1000,
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
            onClick={handleLogout}
            onMouseEnter={e => e.currentTarget.style.display = 'block'}
            onMouseLeave={e => e.currentTarget.style.display = 'none'}
          >
            Desconectar
          </div>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="main-content">
        <h1 className="page-title">MENU</h1>

        {/* Botões um embaixo do outro */}
        <div className="buttons-stack">
          {menuItems.map((item, index) => (
            <Link 
              key={index} 
              to={item.path} 
              className="btn-primary stacked"
            >
              {item.text}
            </Link>
          ))}
        </div>
      </main>

      {/* Toast */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </>
  );
}