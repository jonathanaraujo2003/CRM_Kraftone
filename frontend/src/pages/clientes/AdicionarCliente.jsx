import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { collection, addDoc, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { auth, db } from '../../firebase'; // ajuste o caminho se necessário
import { signOut } from 'firebase/auth';

export default function AdicionarCliente() {
  const navigate = useNavigate();
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userInitial, setUserInitial] = useState('?');

  const [formData, setFormData] = useState({
    nome_empresa: '',
    telefone_geral: '',
    endereco: '',
    estado: '',
    pais: '', // valor padrão
    num_fiscal: '',
    site: '',
    observacoes: ''
  });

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validação básica
    if (!formData.nome_empresa.trim()) {
      setToast({ show: true, message: 'O nome da empresa é obrigatório!', type: 'error' });
      return;
    }

    try {
      // Gera o próximo num_cliente (maior atual + 1)
      const q = query(collection(db, "clientes"), orderBy("num_cliente", "desc"), limit(1));
      const querySnapshot = await getDocs(q);
      let nextNum = 1;
      if (!querySnapshot.empty) {
        const lastDoc = querySnapshot.docs[0].data();
        nextNum = (lastDoc.num_cliente || 0) + 1;
      }

      // Salva no Firestore
      await addDoc(collection(db, "clientes"), {
        num_cliente: nextNum,
        nome_empresa: formData.nome_empresa.trim(),
        telefone_geral: formData.telefone_geral.trim() || null,
        endereco: formData.endereco.trim() || null,
        estado: formData.estado.trim() || null,
        pais: formData.pais.trim() || null,
        num_fiscal: formData.num_fiscal.trim() || null,
        site: formData.site.trim() || null,
        observacoes: formData.observacoes.trim() || null,
        createdAt: new Date()
      });

      setToast({ show: true, message: 'Cliente adicionado com sucesso!', type: 'success' });
      setTimeout(() => navigate('/clientes'), 1800);
    } catch (err) {
      console.error("Erro ao adicionar cliente:", err);
      setToast({ show: true, message: 'Erro ao adicionar cliente: ' + err.message, type: 'error' });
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
      {/* Botão Menu Mobile */}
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
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1rem' }}>
          <h1 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', color: 'white', textShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>
            Adicionar Cliente
          </h1>

          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(12px)',
            borderRadius: '16px',
            padding: '2.5rem',
            boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
            border: '1px solid rgba(255,255,255,0.15)'
          }}>
            <form onSubmit={handleSubmit}>

              {/* Linha 1: Empresa + Telefone Geral */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>
                    Nome do Cliente *
                  </label>
                  <input type="text" name="nome_empresa" value={formData.nome_empresa} onChange={handleChange} required className="form-input" />
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>
                    Telefone Geral
                  </label>
                  <input type="text" name="telefone_geral" value={formData.telefone_geral} onChange={handleChange} placeholder="(11) 3333-3333" className="form-input" />
                </div>
              </div>

              {/* Linha 2: Endereço */}
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>
                  Endereço
                </label>
                <input type="text" name="endereco" value={formData.endereco} onChange={handleChange} className="form-input" />
              </div>

              {/* Linha 3: Estado + País + Identificação Fiscal */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>
                    Estado
                  </label>
                  <input type="text" name="estado" value={formData.estado} onChange={handleChange} className="form-input" />
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>
                    País
                  </label>
                  <input type="text" name="pais" value={formData.pais} onChange={handleChange} className="form-input" />
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>
                    Identificação Fiscal
                  </label>
                  <input type="text" name="num_fiscal" value={formData.num_fiscal} onChange={handleChange} className="form-input" />
                </div>
              </div>

              {/* Linha 4: Site */}
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>
                  Site
                </label>
                <input type="text" name="site" value={formData.site} onChange={handleChange} placeholder="www.empresa.com.br" className="form-input" />
              </div>

              {/* Observações */}
              <div style={{ marginBottom: '2.5rem' }}>
                <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>
                  Observações
                </label>
                <textarea
                  name="observacoes"
                  value={formData.observacoes}
                  onChange={handleChange}
                  rows="5"
                  className="form-input"
                  style={{ resize: 'vertical' }}
                />
              </div>

              {/* Botões */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link to="/clientes" className="internal-btn">
                  Voltar
                </Link>
                <button type="submit" className="internal-btn" style={{ border: '0px' }}>
                  Adicionar Cliente
                </button>
              </div>
            </form>
          </div>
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