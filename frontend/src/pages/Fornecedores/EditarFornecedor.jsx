// src/pages/Fornecedores/EditarFornecedor.jsx
import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

export default function EditarFornecedor() {
  const { id } = useParams(); // Pega o ID da URL: /fornecedores/editar/3
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [showProdutos, setShowProdutos] = useState(false);

  const username = "Jonathan Lemos";

  const [formData, setFormData] = useState({
    empresa: '',
    telefone_geral: '',
    endereco: '',
    estado: '',
    pais: '',
    identificacao_fiscal: '',
    site: '',
    produtos: [],
    outros: '',
    observacoes: ''
  });

  const produtosDisponiveis = [
    "Aço Carbono", "Aço Inox", "Alumínio", "Parafusos", "Tintas", "Resinas",
    "Embalagens", "Eletrônicos", "Ferragens", "Químicos", "Corte e Dobra", "Importação"
  ];

  // Simula busca do fornecedor pelo ID (depois você conecta com backend)
  useEffect(() => {
    const fornecedoresMock = {
      '1': {
        empresa: 'Metalúrgica Kraft',
        telefone_geral: '(11) 4000-4000',
        endereco: 'Av. Industrial, 2500 - Guarulhos/SP',
        estado: 'SP',
        pais: 'Brasil',
        identificacao_fiscal: '12.345.678/0001-99',
        site: 'www.metalurgicakraft.com.br',
        produtos: ['Aço Carbono', 'Aço Inox', 'Corte e Dobra'],
        outros: 'Solda, pintura',
        observacoes: 'Fornecedor principal desde 2019 - Excelente prazo'
      },
      '2': {
        empresa: 'Importadora Ásia Ltda',
        telefone_geral: '(21) 3000-3000',
        endereco: 'Av. Brasil, 500 - Rio de Janeiro/RJ',
        estado: 'RJ',
        pais: 'Brasil',
        identificacao_fiscal: '98.765.432/0001-11',
        site: 'www.asiaimport.com.br',
        produtos: ['Eletrônicos', 'Ferragens', 'Importação'],
        outros: 'Frete incluso',
        observacoes: 'Prazo médio: 60 dias'
      }
    };

    const dados = fornecedoresMock[id] || fornecedoresMock['1'];
    setFormData(dados);
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleProduto = (produto) => {
    setFormData(prev => ({
      ...prev,
      produtos: prev.produtos.includes(produto)
        ? prev.produtos.filter(p => p !== produto)
        : [...prev.produtos, produto]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setToast({ show: true, message: 'Fornecedor atualizado com sucesso!', type: 'success' });

    setTimeout(() => {
      navigate('/fornecedores');
    }, 1800);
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
      <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>Menu</button>

      {sidebarOpen && <div className="overlay open" onClick={() => setSidebarOpen(false)} />}
      <nav className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button onClick={() => setSidebarOpen(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'white', fontSize: '2rem', cursor: 'pointer' }}>X</button>
        <ul style={{ listStyle: 'none', padding: 0, marginTop: '4rem' }}>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link to={item.path} className="menu-item" onClick={() => setSidebarOpen(false)}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </nav>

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
            <div className="greeting"><small>Olá,</small> <strong>{username.split(' ')[0]}</strong></div>
          </div>
        </div>
      </header>

      <main className="main-content" style={{ paddingTop: '6rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem' }}>
          <h1 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', color: 'white', textShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>
            Editar Fornecedor
          </h1>

          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(12px)',
            borderRadius: '16px',
            padding: '2rem',
            boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
            border: '1px solid rgba(255,255,255,0.15)'
          }}>
            <form onSubmit={handleSubmit}>

              {/* LINHA 1: Empresa + Telefone */}
              <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '1rem', marginBottom: '1.2rem' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                    Nome do Fornecedor *
                  </label>
                  <input type="text" name="empresa" value={formData.empresa} onChange={handleChange} required className="form-input" style={{ padding: '9px', fontSize: '0.95rem' }} />
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                    Telefone Geral
                  </label>
                  <input type="text" name="telefone_geral" value={formData.telefone_geral} onChange={handleChange} className="form-input" style={{ padding: '9px', fontSize: '0.95rem' }} />
                </div>
              </div>

              {/* LINHA 2: Endereço + Estado + País */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1rem', marginBottom: '1.2rem' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                    Endereço
                  </label>
                  <input type="text" name="endereco" value={formData.endereco} onChange={handleChange} className="form-input" style={{ padding: '9px', fontSize: '0.95rem' }} />
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                    Estado
                  </label>
                  <input type="text" name="estado" value={formData.estado} onChange={handleChange} className="form-input" style={{ padding: '9px', fontSize: '0.95rem' }} />
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                    País
                  </label>
                  <input type="text" name="pais" value={formData.pais} onChange={handleChange} className="form-input" style={{ padding: '9px', fontSize: '0.95rem' }} />
                </div>
              </div>

              {/* LINHA 3: CNPJ + Site */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.2rem' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                    Identificação Fiscal
                  </label>
                  <input type="text" name="identificacao_fiscal" value={formData.identificacao_fiscal} onChange={handleChange} className="form-input" style={{ padding: '9px', fontSize: '0.95rem' }} />
                </div>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                    Site
                  </label>
                  <input type="text" name="site" value={formData.site} onChange={handleChange} className="form-input" style={{ padding: '9px', fontSize: '0.95rem' }} />
                </div>
              </div>

              {/* LINHA 4: Produtos + Outros */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '1rem', marginBottom: '1.5rem', alignItems: 'end' }}>
                <div>
                  <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                    Produtos
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div
                      onClick={() => setShowProdutos(!showProdutos)}
                      className="form-input"
                      style={{
                        padding: '9px',
                        cursor: 'pointer',
                        background: '#ffffffff',
                        fontSize: '0.95rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        minHeight: '40px'
                      }}
                    >
                      <span style={{ color: formData.produtos.length ? 'black' : '#aaa' }}>
                        {formData.produtos.length ? `${formData.produtos.length} Produto(s)` : 'Clique para selecionar'}
                      </span>
                      <span style={{ color: '#c90f02' }}>▼</span>
                    </div>

                    {showProdutos && (
                      <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        background: '#ffffffff',
                        border: '1px solid #c90f02',
                        borderRadius: '8px',
                        maxHeight: '180px',
                        overflowY: 'auto',
                        zIndex: 100,
                        marginTop: '4px',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.6)'
                      }}>
                        {produtosDisponiveis.map(produto => {
                          const isSelected = formData.produtos.includes(produto);
                          return (
                            <div
                              key={produto}
                              onClick={() => toggleProduto(produto)}
                              style={{
                                padding: '10px 14px',
                                color: 'black',
                                cursor: 'pointer',
                                backgroundColor: isSelected ? '#ce281cff' : 'transparent',
                                transition: 'background 0.2s ease',
                                fontSize: '0.93rem',
                                display: 'flex',
                                alignItems: 'center'
                              }}
                              onMouseEnter={(e) => !isSelected && (e.currentTarget.style.backgroundColor = '#ce281cff')}
                              onMouseLeave={(e) => !isSelected && (e.currentTarget.style.backgroundColor = 'transparent')}
                            >
                              <input type="checkbox" checked={isSelected} readOnly style={{ marginRight: '10px', pointerEvents: 'none' }} />
                              {produto}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                    Outros
                  </label>
                  <input type="text" name="outros" value={formData.outros} onChange={handleChange} className="form-input" style={{ padding: '9px', fontSize: '0.95rem' }} />
                </div>
              </div>

              {/* Observações */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>
                  Observações
                </label>
                <textarea
                  name="observacoes"
                  value={formData.observacoes}
                  onChange={handleChange}
                  rows="3"
                  className="form-input"
                  style={{ padding: '9px', fontSize: '0.95rem', resize: 'vertical' }}
                />
              </div>

              {/* Botões */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link to="/fornecedores" className="internal-btn">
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

      {toast.show && <div className={`toast ${toast.type}`}>{toast.message}</div>}
    </>
  );
}