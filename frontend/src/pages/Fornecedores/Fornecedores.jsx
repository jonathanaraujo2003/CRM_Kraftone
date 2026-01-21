// src/pages/Fornecedores/Fornecedores.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Fornecedores() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  const username = "Jonathan Lemos";

  // Dados mock com TODAS as colunas corretas
  const fornecedores = [
    [
      1,
      "Metalúrgica Kraft",
      "(11) 4000-4000",
      "Av. Industrial, 2500 - Guarulhos/SP",
      "SP",
      "Brasil",
      "12.345.678/0001-99",
      "www.metalurgicakraft.com.br",
      "Aço carbono, Inox, Alumínio",
      "Corte, dobra, solda",
      "Fornecedor principal desde 2019 - Excelente prazo"
    ],
    [
      2,
      "Importadora Ásia Ltda",
      "(21) 3000-3000",
      "Av. Brasil, 500 - Rio de Janeiro/RJ",
      "RJ",
      "Brasil",
      "98.765.432/0001-11",
      "www.asiaimport.com.br",
      "Eletrônicos, Parafusos, Ferragens",
      "Importação direta da China",
      "Prazo médio: 60 dias - Frete incluso"
    ],
    [
      3,
      "Química Industrial S/A",
      "(31) 3500-3500",
      "Rua dos Químicos, 1000 - Contagem/MG",
      "MG",
      "Brasil",
      "11.222.333/0001-44",
      "www.quimicaindustrial.com.br",
      "Tintas, Solventes, Resinas",
      "Embalagens especiais",
      "Certificado ISO 14001 - Fornecedor verde"
    ]
  ];

  const filteredFornecedores = fornecedores.filter(row =>
    row.some(cell =>
      cell.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleDelete = (id, nomeEmpresa) => {
    if (window.confirm(`Tem certeza que deseja excluir o fornecedor "${nomeEmpresa}"?`)) {
      setToast({ show: true, message: 'Fornecedor excluído com sucesso!', type: 'success' });
      setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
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
      {/* Mobile Menu */}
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

      {/* HEADER */}
      <header className="internal-header">
        <div className="header-content">
          <div className="header-logo">
            <img src="/logo_branco.png" alt="Kraftone" className="header-logo-img" />
          </div>
          <nav className="top-nav">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path} className={`nav-link ${item.path === "/fornecedores" ? "active" : ""}`}>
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

      {/* MAIN */}
      <main className="main-content" style={{ paddingTop: '6rem' }}>
        <div style={{ maxWidth: '1900px', margin: '0 auto', padding: '0 1rem' }}>
          <h1 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', color: 'white', textShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>
            Fornecedores
          </h1>

          {/* BARRA DE AÇÕES */}
          <div className="internal-action-bar">
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/" className="internal-btn">Voltar</Link>
              <Link to="/fornecedores/adicionar" className="internal-btn">Adicionar Fornecedor</Link>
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

          {/* TABELA COM TODAS AS COLUNAS CORRETAS */}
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
                  <th>Produtos</th>
                  <th>Outros</th>
                  <th>Observações</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredFornecedores.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                    <td>{row[4]}</td>
                    <td>{row[5]}</td>
                    <td>{row[6]}</td>
                    <td>
                      <a href={`https://${row[7]}`} target="_blank" rel="noopener noreferrer" style={{ color: '#c90f02', textDecoration: 'underline' }}>
                        {row[7]}
                      </a>
                    </td>
                    <td>{row[8]}</td>
                    <td>{row[9]}</td>
                    <td>{row[10]}</td>
                    <td className="actions-cell">
                      <button onClick={() => handleDelete(row[0], row[1])} className="action-btn" title="Excluir">
                        <img src="/lixeira.png" alt="Excluir" />
                      </button>
                      <Link to={`/fornecedores/editar/${row[0]}`} className="action-btn" title="Editar">
                        <img src="/editar.png" alt="Editar" />
                      </Link>
                    </td>
                  </tr>
                ))}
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