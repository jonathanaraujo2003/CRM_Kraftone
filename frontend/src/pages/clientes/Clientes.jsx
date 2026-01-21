import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '../../firebase'; // ajuste o caminho se necessário
import { signOut } from 'firebase/auth';

export default function Clientes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userInitial, setUserInitial] = useState('?');
  const navigate = useNavigate();

  // Pega a primeira letra do usuário logado
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      const email = currentUser.email || '';
      const initial = email.charAt(0).toUpperCase() || 'U';
      setUserInitial(initial);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  // Carrega clientes do Firestore
  useEffect(() => {
    const fetchClientes = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "clientes"));
        const lista = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setClientes(lista);
      } catch (err) {
        console.error("Erro ao carregar clientes:", err);
        setToast({ show: true, message: 'Erro ao carregar clientes: ' + err.message, type: 'error' });
      } finally {
        setLoading(false);
      }
    };

    fetchClientes();
  }, []);

  // Excluir cliente do Firestore
  const handleDelete = async (id, nomeEmpresa) => {
    if (window.confirm(`Tem certeza que deseja excluir o cliente "${nomeEmpresa}"?`)) {
      try {
        await deleteDoc(doc(db, "clientes", id));
        setClientes(prev => prev.filter(c => c.id !== id));
        setToast({ show: true, message: 'Cliente excluído com sucesso!', type: 'success' });
        setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
      } catch (err) {
        console.error("Erro ao excluir:", err);
        setToast({ show: true, message: 'Erro ao excluir cliente: ' + err.message, type: 'error' });
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('user');
      navigate('/login');
    } catch (error) {
      console.error("Erro ao deslogar:", error);
    }
  };

  // Filtra (busca em qualquer campo)
  const filteredClientes = clientes.filter(cliente =>
    Object.values(cliente).some(value =>
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Contatos", path: "/contatos" },
    { name: "Clientes", path: "/clientes" },
    { name: "Fornecedores", path: "/fornecedores" },
    { name: "Lead/Proposta/Encomenda", path: "/leads" },
    { name: "Configuração", path: "/config" },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
        Menu
      </button>

      {/* Sidebar Mobile */}
      {sidebarOpen && <div className="overlay open" onClick={() => setSidebarOpen(false)} />}
      <nav className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button onClick={() => setSidebarOpen(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'white', fontSize: '2rem', cursor: 'pointer' }}>X</button>
        <ul style={{ listStyle: 'none', padding: 0, marginTop: '4rem' }}>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link to={item.path} className="menu-item" onClick={() => setSidebarOpen(false)}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* HEADER */}
      <header className="internal-header">
        <div className="header-content">
          <div className="header-logo">
            <img src="/logo_branco.png" alt="Kraftone" className="header-logo-img" />
          </div>
          <nav className="top-nav">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path} className={`nav-link ${item.path === "/clientes" ? "active" : ""}`}>
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="user-profile" style={{ position: 'relative' }}>
            <div className="user-avatar" style={{ cursor: 'pointer' }}>
              {userInitial}
            </div>

            {/* Dropdown de logout no hover */}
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
                display: 'none',
                zIndex: 1000,
                cursor: 'pointer'
              }}
              onClick={handleLogout}
              onMouseEnter={e => e.currentTarget.style.display = 'block'}
              onMouseLeave={e => e.currentTarget.style.display = 'none'}
            >
              Desconectar
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content" style={{ paddingTop: '6rem' }}>
        <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '0 1rem' }}>
          <h1 className="page-title" style={{ fontSize: '2.5rem', textAlign: 'center' }}>
            Clientes
          </h1>

          {/* BARRA DE AÇÕES */}
          <div className="internal-action-bar">
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/" className="internal-btn">Voltar</Link>
              <Link to="/clientes/adicionar" className="internal-btn">Adicionar Cliente</Link>
            </div>

            <div className="internal-search">
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* TABELA */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem' }}>Carregando clientes...</div>
          ) : filteredClientes.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#aaa' }}>
              Nenhum cliente encontrado.
            </div>
          ) : (
            <div className="internal-table-container">
              <table className="internal-table">
                <thead>
                  <tr>
                    <th>Número</th>
                    <th>Empresa</th>
                    <th>Telefone Geral</th>
                    <th>Endereço</th>
                    <th>Estado</th>
                    <th>País</th>
                    <th>Identificação Fiscal</th>
                    <th>Site</th>
                    <th>Observações</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClientes.map((cliente) => (
                    <tr key={cliente.id}>
                      <td>{cliente.num_cliente}</td>
                      <td>{cliente.nome_empresa}</td>
                      <td>{cliente.telefone_geral || '-'}</td>
                      <td>{cliente.endereco || '-'}</td>
                      <td>{cliente.estado || '-'}</td>
                      <td>{cliente.pais || '-'}</td>
                      <td>{cliente.num_fiscal || '-'}</td>
                      <td>
                        {cliente.site ? (
                          <a href={`https://${cliente.site}`} target="_blank" rel="noopener noreferrer" style={{ color: '#c90f02', textDecoration: 'underline' }}>
                            {cliente.site}
                          </a>
                        ) : '-'}
                      </td>
                      <td>{cliente.observacoes || '-'}</td>
                      <td className="actions-cell">
                        <button
                          onClick={() => handleDelete(cliente.id, cliente.nome_empresa)}
                          className="action-btn"
                          title="Excluir"
                        >
                          <img src="/lixeira.png" alt="Excluir" />
                        </button>

                        <Link
                          to={`/clientes/editar/${cliente.id}`}
                          className="action-btn"
                          title="Editar"
                        >
                          <img src="/editar.png" alt="Editar" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* TOAST */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </>
  );
}