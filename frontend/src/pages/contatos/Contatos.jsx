import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contatos() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Colunas reais
  const column_names = [
    "Numero", "Nome", "Cliente", "Tipo", "Email",
    "Telefone Celular", "Telefone Fixo", "Função", "Observações"
  ];

  // Dados de exemplo (depois vem do backend)
  const [data] = useState([
    [1, "Jonathan Lemos", "Kraftone Group", "Administrador", "jonathan@kraftonegroup.com", "(11) 99999-9999", "(11) 3333-3333", "Desenvolvedor", "Responsável pelo sistema"],
    [2, "Maria Silva", "Cliente VIP", "Cliente", "maria@email.com", "(21) 98888-8888", "", "Gerente", "Prefere contato por e-mail"],
    [3, "Pedro Santos", "Fornecedor XYZ", "Fornecedor", "pedro@xyz.com", "(31) 97777-7777", "(31) 3222-2222", "Vendas", "Entrega toda quinta"],
    [4, "Ana Costa", "Kraftone Group", "Colaborador", "ana@kraftone.com.br", "(11) 95555-5555", "", "Financeiro", "Horário: 9h-18h"],
    [5, "Carlos Oliveira", "Parceiro ABC", "Parceiro", "carlos@abc.com", "(11) 96666-6666", "(11) 3444-4444", "Consultor", "Reunião marcada dia 30"],
  ]);

  const filteredData = data.filter(row =>
    row.some(cell => cell.toString().toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const showToast = (msg, type = 'success') => {
    setToast({ show: true, message: msg, type });
    setTimeout(() => setToast({ show: false, message: '', type }), 4000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este contato?')) {
      showToast('Contato excluído com sucesso!', 'success');
      // Depois vai pro backend
    }
  };

  const username = "Jonathan Lemos";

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
      <button className="mobile-menu-btn header-menu-btn" onClick={() => setSidebarOpen(true)}>
        Menu
      </button>

      {/* Overlay + Sidebar */}
      {sidebarOpen && <div className="overlay open" onClick={() => setSidebarOpen(false)} />}
      <nav className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button 
          className="close-sidebar" 
          onClick={() => setSidebarOpen(false)}
          style={{ 
            position: 'absolute', top: '4rem', right: '1rem', 
            background: 'transparent', border: 'none', 
            color: 'white', fontSize: '2rem', cursor: 'pointer' 
          }}
        >
          X
        </button>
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

      {/* HEADER INTERNO MODERNO */}
      <header className="internal-header">
        <div className="header-content">
          <div className="header-logo">
            <img src="/logo_branco.png" alt="Logo" className="header-logo-img" />
          </div>

          <nav className="top-nav">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${item.path === "/contatos" ? "active" : ""}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="user-profile">
            <div className="user-avatar">{username[0].toUpperCase()}</div>
            <div className="greeting">
              <small>Olá,</small>
              <strong>{username.toLowerCase()}</strong>
            </div>
          </div>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="main-content" style={{ paddingTop: '6rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1rem' }}>
          <h1 className="page-title" style={{ fontSize: '2.5rem', textAlign: 'center' }}>
            Contatos
          </h1>

          {/* BARRA DE AÇÕES */}
          <div className="internal-action-bar">
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/" className="internal-btn">Voltar</Link>
              <Link to="/Ad_Contato" className="internal-btn">Adicionar Contato</Link>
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
          <div className="internal-table-container">
            <table className="internal-table">
              <thead>
                <tr>
                  {column_names.map((col, i) => (
                    <th key={i}>{col}</th>
                  ))}
                  <th style={{ textAlign: 'center' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={column_names.length + 1} style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
                      Nenhum contato encontrado
                    </td>
                  </tr>
                ) : (
                  filteredData.map((row, index) => (
                    <tr key={index}>
                      {row.map((cell, i) => (
                        <td key={i}>{cell || '-'}</td>
                      ))}
                      <td className="actions-cell">
                        <button onClick={() => handleDelete(row[0])} className="action-btn" title="Excluir">
                            <img src="/lixeira.png" alt="Excluir" />
                        </button>
                        <Link to={`/contatos/editar/${row[0]}`} className="action-btn" title="Editar">
                            <img src="/editar.png" alt="Editar" />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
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