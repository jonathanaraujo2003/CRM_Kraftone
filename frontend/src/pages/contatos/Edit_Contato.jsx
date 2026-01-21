// src/pages/Contatos/EditarContato.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

export default function Edit_Contato() {
  const { id } = useParams(); // pega o ID da URL: /contatos/editar/3
  const navigate = useNavigate();
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const username = "Jonathan Lemos";

  // Dados simulados (depois vem do backend ou contexto)
  const [formData, setFormData] = useState({
    nome: '',
    funcao: '',
    empresa: '',
    email: '',
    celular: '',
    fixo: '',
    tipo: 'C',
    observacoes: ''
  });

  // Simula busca do contato pelo ID
  useEffect(() => {
    // Aqui você vai fazer fetch do backend: GET /api/contatos/:id
    const dadosMock = {
      1: { nome: "Jonathan Lemos", funcao: "Desenvolvedor", empresa: "Kraftone Group", email: "jonathan@kraftone.com.br", celular: "(11) 99999-9999", fixo: "(11) 3333-3333", tipo: "C", observacoes: "Responsável pelo sistema" },
      2: { nome: "Maria Silva", funcao: "Gerente", empresa: "Cliente VIP", email: "maria@email.com", celular: "(21) 98888-8888", fixo: "", tipo: "C", observacoes: "Prefere contato por e-mail" },
      // ... outros contatos
    };

    const contato = dadosMock[id] || dadosMock[1];
    setFormData(contato);
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setToast({ show: true, message: 'Contato atualizado com sucesso!', type: 'success' });
    setTimeout(() => navigate('/contatos'), 1500);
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
      <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
        Menu
      </button>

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

      <header className="internal-header">
        <div className="header-content">
          <div className="header-logo">
            <img src="/logo_branco.png" alt="Logo" className="header-logo-img" />
          </div>
          <nav className="top-nav">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path} className={`nav-link ${item.path === "/contatos" ? "active" : ""}`}>
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="user-profile">
            <div className="user-avatar">{username[0].toUpperCase()}</div>
            <div className="greeting">
              <small>Olá,</small>
              <strong>{username.split(' ')[0]}</strong>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content" style={{ paddingTop: '6rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1rem' }}>
          <h1 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', color: 'white', textShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>
            Editar Contato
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

              {/* Nome + Função */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Nome do Contato *</label>
                  <input type="text" name="nome" value={formData.nome} onChange={handleChange} required className="form-input" />
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Função *</label>
                  <input type="text" name="funcao" value={formData.funcao} onChange={handleChange} required className="form-input" />
                </div>
              </div>

              {/* Empresa + Email */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Nome do Cliente *</label>
                  <input type="text" name="empresa" value={formData.empresa} onChange={handleChange} list="clientes" required className="form-input" />
                  <datalist id="clientes">
                    <option value="Kraftone Group" />
                    <option value="Cliente VIP" />
                    <option value="Fornecedor XYZ" />
                  </datalist>
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" />
                </div>
              </div>

              {/* Celular + Fixo */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Telefone Celular</label>
                  <input type="text" name="celular" value={formData.celular} onChange={handleChange} placeholder="(11) 99999-9999" className="form-input" />
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Telefone Fixo</label>
                  <input type="text" name="fixo" value={formData.fixo} onChange={handleChange} placeholder="(11) 3333-3333" className="form-input" />
                </div>
              </div>

              {/* Tipo + Observações */}
              <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Tipo</label>
                  <select name="tipo" value={formData.tipo} onChange={handleChange} className="form-input" style={{ height: '48px' }}>
                    <option value="C">C</option>
                    <option value="F">F</option>
                  </select>
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>Observações</label>
                  <textarea name="observacoes" value={formData.observacoes} onChange={handleChange} rows="4" className="form-input" style={{ resize: 'vertical' }} />
                </div>
              </div>

              {/* Botões */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link to="/contatos" className="internal-btn">
                  Cancelar
                </Link>
                <button type="submit" className="internal-btn" style={{border: '0px'}}>
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </>
  );
}