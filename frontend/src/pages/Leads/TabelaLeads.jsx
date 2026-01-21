// src/pages/Leads/TabelaLeads.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function TabelaLeads() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [showLegend, setShowLegend] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  


  const [filters, setFilters] = useState({
    tipo: { lead: false, proposta: false, encomenda: false },
    situacao: { emanalise: false, aprovado: false, reprovado: false },
    status: [],
    empresaGrupo: [],
    cliente: [],
    divisao: [],
    produtos: [],
    servicos: [],
    dataRegistroDe: '',
    dataRegistroAte: '',
    dataDecisaoDe: '', dataDecisaoAte: '',
    dataEncomendaDe: '', dataEncomendaAte: '',
    dataInicioDe: '', dataInicioAte: '',
    dataConclusaoDe: '', dataConclusaoAte: '',
    valorDe: '',
    valorAte: ''
  });

  // Estados dos dropdowns
  const [openStatus, setOpenStatus] = useState(false);
  const [openEmpresa, setOpenEmpresa] = useState(false);
  const [openCliente, setOpenCliente] = useState(false);
  const [openDivisao, setOpenDivisao] = useState(false);
  const [openProdutos, setOpenProdutos] = useState(false);
  const [openServicos, setOpenServicos] = useState(false);
  

  // Opções (troca depois pelas reais)
  const statusOptions = ['Novo', 'Contato inicial', 'Em negociação', 'Fechado', 'Perdido'];
  const empresaOptions = ['Kraftone Industrial', 'Kraftone Serviços', 'Kraftone Montagem'];
  const clienteOptions = ['Petrobras', 'Vale', 'CSN', 'Gerdau', 'Usiminas', 'ArcelorMittal'];
  const divisaoOptions = ['Usinagem', 'Caldeiraria', 'Estrutura Metálica', 'Pintura'];
  const produtosOptions = ['Tanques de Pressão', 'Skids', 'Tubulações', 'Caldeiras', 'Estruturas'];
  const servicosOptions = ['Projeto', 'Fabricação', 'Montagem', 'Inspeção', 'Manutenção'];

  const toggle = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(v => v !== value)
        : [...prev[field], value]
    }));
  };

  const resetFilters = () => {
    setFilters({
      tipo: { lead: false, proposta: false, encomenda: false },
      situacao: { emanalise: false, aprovado: false, reprovado: false },
      status: [], empresaGrupo: [], cliente: [], divisao: [], produtos: [], servicos: [],
      dataRegistroDe: '', dataRegistroAte: '',
      dataDecisaoDe: '', dataDecisaoAte: '',
      dataEncomendaDe: '', dataEncomendaAte: '',
      dataInicioDe: '', dataInicioAte: '',
      dataConclusaoDe: '', dataConclusaoAte: '',
      valorDe: '', valorAte: ''
    });
  };


  const showToast = (msg, type = 'success') => {
    setToast({ show: true, message: msg, type });
    setTimeout(() => setToast({ show: false, message: '', type }), 4000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir esses dados?')) {
      showToast('Dados excluído com sucesso!', 'success');
      
    }
  };

  const username = "Jonathan Lemos";

  // DADOS MOCK (depois você conecta com backend)
  const [leads] = useState([
    {
      id: 1,
      numero: "001/25",
      tipo: "Proposta",
      revisao: "00",
      empresaGrupo: "Kraftone Industrial",
      cliente: "Metalúrgica São Paulo",
      contato: "Carlos Silva",
      responsavel: "Jonathan Lemos",
      dataRegistro: "15/03/2025",
      status: "Proposta em análise",
      divisao: "Usinagem",
      produto: "Estrutura metálica",
      servico: "Corte e dobra",
      condPagto: "30/60/90",
      descricao: "Estrutura para galpão 30x50m",
      valor: 485000.00,
      moeda: "BRL",
      dataDecisao: "20/04/2025",
      dataEncomenda: "10/05/2025",
      dataInicio: "01/06/2025",
      dataConclusao: "30/11/2025",
      valorReal: 485000.00,
      valorDolar: 85840.71,
      valorEuro: 79248.37,
      observacoes: "Cliente solicitou prazo estendido",
      situacao: "Em análise"
    },
    {
      id: 2,
      numero: "002/25",
      tipo: "Lead",
      revisao: "00",
      empresaGrupo: "Kraftone Industrial",
      cliente: "Construtora Delta",
      contato: "Ana Costa",
      responsavel: "Jonathan Lemos",
      dataRegistro: "20/03/2025",
      status: "Prospecção",
      divisao: "Caldeiraria",
      produto: "Tanques de pressão",
      servico: "Solda especial",
      condPagto: "À vista",
      descricao: "3 tanques 10.000L",
      valor: 380000.00,
      moeda: "BRL",
      valorReal: 380000.00,
      valorDolar: 67256.64,
      valorEuro: 62091.50,
      observacoes: "Cliente em prospecção ativa",
      situacao: "Em análise"
    }
  ]);

  // Cores por status
  const getStatusColor = (status) => {
    if (!status) return '#fff';
    const s = status.toLowerCase();
    if (s.includes('prospecção') || s.includes('estudo previo')) return '#ffff00';
    if (s.includes('proposta entregue') || s.includes('proposta em análise')) return '#669eff';
    if (s.includes('revisão') || s.includes('execução')) return '#bdbebf';
    if (s.includes('ganha') || s.includes('encomenda') || s.includes('concluído')) return '#90ee90';
    if (s.includes('cancelado') || s.includes('suspenso')) return '#ffa500';
    if (s.includes('perdido')) return '#fa5043';
    return '#fff';
  };

  const getSituacaoColor = (situacao) => {
    if (situacao?.includes('Aprovado')) return 'green';
    if (situacao?.includes('Reprovado')) return 'red';
    return 'orange';
  };

  const formatCurrency = (valor, moeda = 'BRL') => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: moeda
    }).format(valor || 0);
  };

  const [filteredLeads, setFilteredLeads] = useState(leads);

  const displayedLeads = filteredLeads.filter(lead =>
    Object.values(lead).some(value =>
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totals = {
    totalLinhas: displayedLeads.length,
    emAnalise: displayedLeads.filter(l => l.situacao.includes('análise')).length,
    aprovados: displayedLeads.filter(l => l.situacao.includes('Aprovado')).length,
    reprovados: displayedLeads.filter(l => l.situacao.includes('Reprovado')).length,
    totalReal: displayedLeads.reduce((acc, l) => acc + (l.valorReal || 0), 0),
    totalDolar: displayedLeads.reduce((acc, l) => acc + (l.valorDolar || 0), 0),
    totalEuro: displayedLeads.reduce((acc, l) => acc + (l.valorEuro || 0), 0)
  };

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Contatos", path: "/contatos" },
    { name: "Clientes", path: "/clientes" },
    { name: "Fornecedores", path: "/fornecedores" },
    { name: "Lead/Proposta/Encomenda", path: "/leads" },
    { name: "Configuração", path: "/config" },
  ];



  const applyFilters = (filters) => {
    let result = [...leads]; // copia os dados originais

    // Filtro por Tipo
    if (filters.tipo.lead || filters.tipo.proposta || filters.tipo.encomenda) {
      result = result.filter(lead => {
        if (filters.tipo.lead && lead.tipo === 'Lead') return true;
        if (filters.tipo.proposta && lead.tipo === 'Proposta') return true;
        if (filters.tipo.encomenda && lead.tipo === 'Encomenda') return true;
        return false;
      });
    }

    // Filtro por Situação
    if (filters.situacao.emanalise || filters.situacao.aprovado || filters.situacao.reprovado) {
      result = result.filter(lead => {
        const situ = lead.situacao?.toLowerCase() || '';
        if (filters.situacao.emanalise && situ.includes('análise')) return true;
        if (filters.situacao.aprovado && situ.includes('aprovado')) return true;
        if (filters.situacao.reprovado && situ.includes('reprovado')) return true;
        return false;
      });
    }

    // Filtro por Status (múltiplo)
    if (filters.status.length > 0) {
      result = result.filter(lead => filters.status.includes(lead.status));
    }

    // Filtro por Empresas do Grupo (múltiplo)
    if (filters.empresaGrupo.length > 0) {
      result = result.filter(lead => filters.empresaGrupo.includes(lead.empresaGrupo));
    }

    // Filtro por Cliente (múltiplo)
    if (filters.cliente.length > 0) {
      result = result.filter(lead => filters.cliente.includes(lead.cliente));
    }

    // Filtro por Divisão (múltiplo)
    if (filters.divisao.length > 0) {
      result = result.filter(lead => filters.divisao.includes(lead.divisao));
    }

    // Filtro por Produtos/Sistemas (múltiplo)
    if (filters.produtos.length > 0) {
      result = result.filter(lead => filters.produtos.some(p => lead.produto?.includes(p)));
    }

    // Filtro por Serviços (múltiplo)
    if (filters.servicos.length > 0) {
      result = result.filter(lead => filters.servicos.some(s => lead.servico?.includes(s)));
    }

    // Filtro por Data de Registro
    if (filters.dataRegistroDe) {
      result = result.filter(lead => new Date(lead.dataRegistro) >= new Date(filters.dataRegistroDe));
    }
    if (filters.dataRegistroAte) {
      result = result.filter(lead => new Date(lead.dataRegistro) <= new Date(filters.dataRegistroAte));
    }

    // Filtro por Datas Previstas (Decisão, Encomenda, Início, Conclusão)
    if (filters.dataDecisaoDe) {
      result = result.filter(lead => lead.dataDecisao && new Date(lead.dataDecisao) >= new Date(filters.dataDecisaoDe));
    }
    if (filters.dataDecisaoAte) {
      result = result.filter(lead => lead.dataDecisao && new Date(lead.dataDecisao) <= new Date(filters.dataDecisaoAte));
    }
    // Faça o mesmo para Encomenda, Início e Conclusão (copie o padrão)

    // Filtro por Valor
    if (filters.valorDe) {
      result = result.filter(lead => lead.valor >= parseFloat(filters.valorDe));
    }
    if (filters.valorAte) {
      result = result.filter(lead => lead.valor <= parseFloat(filters.valorAte));
    }

    setFilteredLeads(result);
  };







  return (
    <>
      {/* MENU MOBILE */}
      <button className="mobile-menu-btn header-menu-btn" onClick={() => setSidebarOpen(true)}>
        Menu
      </button>

      {sidebarOpen && <div className="overlay open" onClick={() => setSidebarOpen(false)} />}
      <nav className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button 
          className="close-sidebar" 
          onClick={() => setSidebarOpen(false)}
          style={{ position: 'absolute', top: '4rem', right: '1rem', background: 'transparent', border: 'none', color: 'white', fontSize: '2rem', cursor: 'pointer' }}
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

      {/* HEADER */}
      <header className="internal-header">
        <div className="header-content">
          <div className="header-logo">
            <img src="/logo_branco.png" alt="Logo" className="header-logo-img" />
          </div>
          <nav className="top-nav">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path} className={`nav-link ${item.path === "/leads" ? "active" : ""}`}>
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

      {/* MAIN */}
      <main className="main-content" style={{ paddingTop: '6rem' }}>
        <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '0 1rem' }}>
          <h1 className="page-title" style={{ fontSize: '2.5rem', textAlign: 'center' }}>
            Lead / Proposta / Encomenda
          </h1>

          {/* BARRA DE AÇÕES */}
          <div className="internal-action-bar">
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/" className="internal-btn">Voltar</Link>
              <Link to="/leads/adicionar" className="internal-btn">Adicionar Dados</Link>
              <button className="internal-btn" style={{ border: '0px' }} onClick={() => setShowLegend(true)}>Legenda</button>
              <button className="internal-btn" style={{ border: '0px' }}>Exportar</button>
              <button className="internal-btn" style={{ border: '0px', padding: '0.8rem 1.5rem'}} onClick={() => setShowFilter(true)}>Filtro<img style={{marginLeft:'0.5rem'}} src="/filtro.png" height={17} width={20}/></button>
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

          {/* TOTAIS COMPACTOS */}
          <div style={{
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(12px)',
            borderRadius: '14px',
            padding: '1.1rem 1.5rem',
            marginBottom: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            color: '#e6e6e6ff',
            fontSize: '1rem',
            fontWeight: '600',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
          }}>
            {/* ESQUERDA: Contadores bem juntos */}
            <div style={{ display: 'flex', 'gap': '2rem', 'alignItems': 'center' }}>
              <div>Total: <strong style={{ color: '#ffffffff' }}>{totals.totalLinhas}</strong></div>
              <div>Em análise: <strong style={{ color: '#ffa500' }}>{totals.emAnalise}</strong></div>
              <div>Aprovados: <strong style={{ color: '#00ff00' }}>{totals.aprovados}</strong></div>
              <div>Reprovados: <strong style={{ color: '#ff4444' }}>{totals.reprovados}</strong></div>
            </div>

            {/* DIREITA: Valores monetários alinhados */}
            <div style={{ 'display': 'flex', 'gap': '2.5rem', 'alignItems': 'center', 'fontWeight': '700' }}>
              <div>Total: <strong style={{ color: '#ffffffff' }}>{formatCurrency(totals.totalReal)}</strong></div>
              <div>Total: <strong style={{ color: '#ffffffff' }}>{formatCurrency(totals.totalDolar).replace('R$', '$')}</strong></div>
              <div>Total: <strong style={{ color: '#ffffffff' }}>{formatCurrency(totals.totalEuro).replace('R$', '€')}</strong></div>
            </div>
          </div>

          {/* TABELA PADRÃO KRAFTONE */}
          <div className="internal-table-container">
            <table className="internal-table" style={{ minWidth: '3200px' }}>
              <thead>
                <tr>
                  <th></th>
                  <th>Nº</th>
                  <th>Tipo</th>
                  <th>Rev</th>
                  <th>Empresa</th>
                  <th>Cliente</th>
                  <th>Contato</th>
                  <th>Resp.</th>
                  <th>Data Reg.</th>
                  <th>Status</th>
                  <th>Divisão</th>
                  <th>Produto</th>
                  <th>Serviço</th>
                  <th>Cond.</th>
                  <th>Descrição</th>
                  <th>Valor</th>
                  <th>Moeda</th>
                  <th>Decisão</th>
                  <th>Encomenda</th>
                  <th>Início</th>
                  <th>Conclusão</th>
                  <th>Real</th>
                  <th>USD</th>
                  <th>EUR</th>
                  <th>Obs</th>
                  <th>Situação</th>
                  <th style={{ textAlign: 'center' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {displayedLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td style={{ textAlign: 'center' }}>
                      <div style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        backgroundColor: getSituacaoColor(lead.situacao),
                        margin: '0 auto'
                      }}></div>
                    </td>
                    {[
                      lead.numero, lead.tipo, lead.revisao, lead.empresaGrupo, lead.cliente,
                      lead.contato, lead.responsavel, lead.dataRegistro, lead.status,
                      lead.divisao, lead.produto, lead.servico, lead.condPagto,
                      lead.descricao, formatCurrency(lead.valor), lead.moeda,
                      lead.dataDecisao || '-', lead.dataEncomenda || '-',
                      lead.dataInicio || '-', lead.dataConclusao || '-',
                      formatCurrency(lead.valorReal),
                      formatCurrency(lead.valorDolar).replace('R$', '$'),
                      formatCurrency(lead.valorEuro).replace('R$', '€'),
                      lead.observacoes, lead.situacao
                    ].map((cell, i) => (
                      <td key={i} style={{ backgroundColor: getStatusColor(lead.status) }}>
                        {cell}
                      </td>
                    ))}
                    <td className="actions-cell">
                      <Link to={`/leads/editar/${lead.id}`} className="action-btn" title="Editar">
                        <img src="/editar.png" alt="Editar" />
                      </Link>
                      <button onClick={() => handleDelete(lead.id)} className="action-btn" title="Excluir">
                        <img src="/lixeira.png" alt="Excluir" />
                      </button>
                      <button className="action-btn aprovar" title="Aprovar"><img src="/aprovado.png" alt="Aprovar" /></button>
                      <button className="action-btn reprovar" title="Reprovar"><img src="/recusado.png" alt="Recusar" /></button>
                      <button className="action-btn analise" title="Em análise"><img src="/analise.png" alt="Em análise" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* MODAL DA LEGENDA — DESIGN BONITO, PEQUENO, FUNDO BRANCO */}
      {showLegend && (
        <div 
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            padding: '1rem'
          }} 
          onClick={() => setShowLegend(false)}
        >
          <div 
            style={{
              background: 'white',
              width: '380px',
              maxHeight: '90vh',
              borderRadius: '20px',
              border: '3px solid #c90f02',
              boxShadow: '0 15px 40px rgba(201,15,2,0.4)',
              position: 'relative',
              overflow: 'hidden',                    // ← impede vazamento da barra
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* ÁREA COM ROLAGEM INTERNA — SÓ AQUI TEM SCROLL */}
            <div style={{
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '2rem 1.8rem 2rem 2rem',       // padding normal
              paddingRight: '1rem',                  // espaço pra barra não encostar na borda
              marginRight: '-4px',                   // truque pra barra ficar 100% dentro
            }}>
              {/* X */}
              <button
                onClick={() => setShowLegend(false)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '18px',
                  background: 'transparent',
                  border: 'none',
                  fontSize: '2.2rem',
                  fontWeight: 'bold',
                  color: '#333',
                  cursor: 'pointer',
                  zIndex: 10
                }}
              >
                ×
              </button>

              <h2 style={{
                textAlign: 'center',
                color: '#c90f02',
                fontSize: '2rem',
                margin: '0 0 1.8rem 0',
                fontWeight: 'bold'
              }}>
                Legenda
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#ffff00', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000', fontSize: '1.05rem' }}>Prospecção</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#ffff00', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Estudo Prévio</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#669eff', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Proposta entregue</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#669eff', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Proposta em análise</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#bdbebf', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Revisão de proposta</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#bdbebf', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Proposta em execução</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#90ee90', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Proposta ganha</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#90ee90', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Encomenda</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#90ee90', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Projeto concluído</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#ffa500', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Projeto cancelado</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#ffa500', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Projeto suspenso</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '60px', height: '28px', background: '#fa5043', borderRadius: '8px' }}></div>
                  <span style={{ color: '#000' }}>Perdido</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}




      {/* Modal Filtro */}
      {showFilter && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.75)', display: 'flex',
          justifyContent: 'center', alignItems: 'center', zIndex: 9999
        }} onClick={() => setShowFilter(false)}>

          <div style={{
            background: 'white', width: '1000px', maxHeight: '90vh',
            borderRadius: '20px', border: '4px solid #c90f02',
            boxShadow: '0 20px 60px rgba(201,15,2,0.5)',
            position: 'relative', overflow: 'hidden'
          }} onClick={e => e.stopPropagation()}>

            <div style={{ padding: '2rem 2.5rem', maxHeight: '90vh', overflowY: 'auto', color: 'black' }}>
              <button onClick={() => setShowFilter(false)} style={{
                position: 'absolute', top: '12px', right: '20px',
                background: 'none', border: 'none', fontSize: '2.6rem',
                fontWeight: 'bold', color: '#333', cursor: 'pointer'
              }}>×</button>

              <h2 style={{ textAlign: 'center', color: '#c90f02', fontSize: '2.1rem', fontWeight: 'bold' }}>
                Filtro
              </h2>

              <hr style={{ backgroundColor: 'black', border: 'none', height: '1px', marginBottom: '10px' }}></hr>

              {/* LINHA 1 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.4rem', marginBottom: '1.2rem' }}>
                <div>
                  <label style={{ color: '#000', fontWeight: 'bold', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>Tipo</label>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {['Lead', 'Proposta', 'Encomenda'].map(t => (
                      <label key={t} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', cursor: 'pointer' }}>
                        <input type="checkbox"
                          checked={filters.tipo[t.toLowerCase()] || false}
                          onChange={e => setFilters(p => ({ ...p, tipo: { ...p.tipo, [t.toLowerCase()]: e.target.checked } }))}
                        />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ color: '#000', fontWeight: 'bold', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>Situação</label>
                  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'nowrap', overflowX: 'auto' }}> {/* ← SEM QUEBRA */}
                    {['Em análise', 'Aprovado', 'Reprovado'].map(s => (
                      <label key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                        <input type="checkbox"
                          checked={filters.situacao[s.toLowerCase().replace(/ /g, '')] || false}
                          onChange={e => setFilters(p => ({ ...p, situacao: { ...p.situacao, [s.toLowerCase().replace(/ /g, '')]: e.target.checked } }))}
                        />
                        <span>{s}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* STATUS */}
                <div>
                  <label style={{ color: '#000', fontWeight: 'bold', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>Status</label>
                  <div style={{ position: 'relative' }}>
                    <div onClick={() => setOpenStatus(!openStatus)} className="form-input" style={{
                      padding: '8px', cursor: 'pointer', background: 'white', fontSize: '0.88rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: '36px',
                    }}>
                      <span style={{ color: filters.status.length ? 'black' : '#aaa' }}>
                        {filters.status.length ? `${filters.status.length} selecionado(s)` : 'Clique para selecionar'}
                      </span>
                      <span style={{ color: '#c90f02' }}>▼</span>
                    </div>

                    {openStatus && (
                      <div style={{
                        position: 'absolute', top: '100%', left: 0, right: 0, background: 'white',
                        border: '1px solid #c90f02', borderRadius: '8px', maxHeight: '160px', overflowY: 'auto',
                        zIndex: 100, marginTop: '4px', boxShadow: '0 8px 20px rgba(0,0,0,0.6)'
                      }}>
                        {statusOptions.map(item => {
                          const selected = filters.status.includes(item);
                          return (
                            <div key={item} onClick={() => toggle('status', item)} style={{
                              padding: '8px 12px', color: 'black', cursor: 'pointer',
                              backgroundColor: selected ? '#ce281cff' : 'transparent',
                              transition: 'background 0.2s', fontSize: '0.88rem'
                            }}
                            onMouseEnter={e => !selected && (e.currentTarget.style.backgroundColor = '#ce281cff')}
                            onMouseLeave={e => !selected && (e.currentTarget.style.backgroundColor = 'transparent')}>
                              <input type="checkbox" checked={selected} readOnly style={{ marginRight: '8px', pointerEvents: 'none' }} />
                              {item}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <hr style={{ backgroundColor: 'black', border: 'none', height: '1px', marginBottom: '10px' }}></hr>

              {/* LINHA 2 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.4rem', marginBottom: '1.2rem' }}>
                {/* EMPRESA DO GRUPO */}
                <div>
                  <label style={{ color: '#000', fontWeight: 'bold', fontSize: '1.05rem', display: 'block', marginBottom: '0.4rem' }}>Empresas do Grupo</label>
                  <div style={{ position: 'relative' }}>
                    <div onClick={() => setOpenEmpresa(!openEmpresa)} className="form-input" style={{
                      padding: '8px', cursor: 'pointer', background: 'white', fontSize: '0.88rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: '36px',
                    }}>
                      <span style={{ color: filters.empresaGrupo.length ? 'black' : '#aaa' }}>
                        {filters.empresaGrupo.length ? `${filters.empresaGrupo.length} selecionada(s)` : 'Clique para selecionar'}
                      </span>
                      <span style={{ color: '#c90f02' }}>▼</span>
                    </div>
                    {openEmpresa && (
                      <div style={{
                        position: 'absolute', top: '100%', left: 0, right: 0, background: 'white',
                        border: '1px solid #c90f02', borderRadius: '8px', maxHeight: '160px', overflowY: 'auto',
                        zIndex: 100, marginTop: '4px', boxShadow: '0 8px 20px rgba(0,0,0,0.6)'
                      }}>
                        {empresaOptions.map(item => {
                          const selected = filters.empresaGrupo.includes(item);
                          return (
                            <div key={item} onClick={() => toggle('empresaGrupo', item)} style={{
                              padding: '8px 12px', color: 'black', cursor: 'pointer',
                              backgroundColor: selected ? '#ce281cff' : 'transparent',
                              transition: 'background 0.2s', fontSize: '0.88rem'
                            }}
                            onMouseEnter={e => !selected && (e.currentTarget.style.backgroundColor = '#ce281cff')}
                            onMouseLeave={e => !selected && (e.currentTarget.style.backgroundColor = 'transparent')}>
                              <input type="checkbox" checked={selected} readOnly style={{ marginRight: '8px', pointerEvents: 'none' }} />
                              {item}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* CLIENTE */}
                <div>
                  <label style={{ color: '#000', fontWeight: 'bold', fontSize: '1.05rem', display: 'block', marginBottom: '0.4rem' }}>Cliente</label>
                  <div style={{ position: 'relative' }}>
                    <div onClick={() => setOpenCliente(!openCliente)} className="form-input" style={{
                      padding: '8px', cursor: 'pointer', background: 'white', fontSize: '0.88rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: '36px',
                    }}>
                      <span style={{ color: filters.cliente.length ? 'black' : '#aaa' }}>
                        {filters.cliente.length ? `${filters.cliente.length} selecionado(s)` : 'Clique para selecionar'}
                      </span>
                      <span style={{ color: '#c90f02' }}>▼</span>
                    </div>
                    {openCliente && (
                      <div style={{
                        position: 'absolute', top: '100%', left: 0, right: 0, background: 'white',
                        border: '1px solid #c90f02', borderRadius: '8px', maxHeight: '160px', overflowY: 'auto',
                        zIndex: 100, marginTop: '4px', boxShadow: '0 8px 20px rgba(0,0,0,0.6)'
                      }}>
                        {clienteOptions.map(item => {
                          const selected = filters.cliente.includes(item);
                          return (
                            <div key={item} onClick={() => toggle('cliente', item)} style={{
                              padding: '8px 12px', color: 'black', cursor: 'pointer',
                              backgroundColor: selected ? '#ce281cff' : 'transparent',
                              transition: 'background 0.2s', fontSize: '0.88rem'
                            }}
                            onMouseEnter={e => !selected && (e.currentTarget.style.backgroundColor = '#ce281cff')}
                            onMouseLeave={e => !selected && (e.currentTarget.style.backgroundColor = 'transparent')}>
                              <input type="checkbox" checked={selected} readOnly style={{ marginRight: '8px', pointerEvents: 'none' }} />
                              {item}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <hr style={{ backgroundColor: 'black', border: 'none', height: '1px', marginBottom: '10px' }}></hr>

              {/* LINHA 3 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.4rem', marginBottom: '1.4rem' }}>
                {[
                  { label: 'Divisão', field: 'divisao', options: divisaoOptions, open: openDivisao, setOpen: setOpenDivisao },
                  { label: 'Produtos/Sistemas', field: 'produtos', options: produtosOptions, open: openProdutos, setOpen: setOpenProdutos },
                  { label: 'Serviços', field: 'servicos', options: servicosOptions, open: openServicos, setOpen: setOpenServicos }
                ].map(({ label, field, options, open, setOpen }) => (
                  <div key={field}>
                    <label style={{ color: '#000', fontWeight: 'bold', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                    <div style={{ position: 'relative' }}>
                      <div onClick={() => setOpen(!open)} className="form-input" style={{
                        padding: '8px', cursor: 'pointer', background: 'white', fontSize: '0.88rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: '36px',
                      }}>
                        <span style={{ color: filters[field].length ? 'black' : '#aaa' }}>
                          {filters[field].length ? `${filters[field].length} selecionado(s)` : 'Clique para selecionar'}
                        </span>
                        <span style={{ color: '#c90f02' }}>▼</span>
                      </div>
                      {open && (
                        <div style={{
                          position: 'absolute', top: '100%', left: 0, right: 0, background: 'white',
                          border: '1px solid #c90f02', borderRadius: '8px', maxHeight: '160px', overflowY: 'auto',
                          zIndex: 100, marginTop: '4px', boxShadow: '0 8px 20px rgba(0,0,0,0.6)'
                        }}>
                          {options.map(item => {
                            const selected = filters[field].includes(item);
                            return (
                              <div key={item} onClick={() => toggle(field, item)} style={{
                                padding: '8px 12px', color: 'black', cursor: 'pointer',
                                backgroundColor: selected ? '#ce281cff' : 'transparent',
                                transition: 'background 0.2s', fontSize: '0.88rem'
                              }}
                              onMouseEnter={e => !selected && (e.currentTarget.style.backgroundColor = '#ce281cff')}
                              onMouseLeave={e => !selected && (e.currentTarget.style.backgroundColor = 'transparent')}>
                                <input type="checkbox" checked={selected} readOnly style={{ marginRight: '8px', pointerEvents: 'none' }} />
                                {item}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <hr style={{ backgroundColor: 'black', border: 'none', height: '1px', marginBottom: '10px' }}></hr>

              {/* DATA DE REGISTRO */}
              <div style={{ marginBottom: '1.2rem' }}>
                <label style={{ color: '#000', fontWeight: 'bold', fontSize: '0.95rem', display: 'block', marginBottom: '0.4rem' }}>Data de registro</label>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  De:
                  <input className="form-input" type="date" value={filters.dataRegistroDe} onChange={e => setFilters(p => ({ ...p, dataRegistroDe: e.target.value }))} style={{ flex: 0.2, padding: '8px', fontSize: '0.88rem' }} />
                  Até:
                  <input className="form-input" type="date" value={filters.dataRegistroAte} onChange={e => setFilters(p => ({ ...p, dataRegistroAte: e.target.value }))} style={{ flex: 0.2, padding: '8px', fontSize: '0.88rem' }} />
                </div>
              </div>

              <hr style={{ backgroundColor: 'black', border: 'none', height: '1px', marginBottom: '10px' }}></hr>

              {/* DATAS PREVISTAS */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ color: '#000', fontWeight: 'bold', fontSize: '0.95rem', display: 'block', marginBottom: '0.6rem' }}>Data prevista de:</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.4rem' }}>
                  {[
                    { label: 'Decisão', de: 'dataDecisaoDe', ate: 'dataDecisaoAte' },
                    { label: 'Encomenda', de: 'dataEncomendaDe', ate: 'dataEncomendaAte' },
                    { label: 'Início', de: 'dataInicioDe', ate: 'dataInicioAte' },
                    { label: 'Conclusão', de: 'dataConclusaoDe', ate: 'dataConclusaoAte' }
                  ].map(({ label, de, ate }) => (
                    <div key={label}>
                      <div style={{ color: '#000', fontWeight: 'bold', fontSize: '0.98rem', marginBottom: '0.4rem' }}>{label}</div>
                      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                        De:
                        <input className="form-input" type="date" value={filters[de]} onChange={e => setFilters(p => ({ ...p, [de]: e.target.value }))} style={{ flex: 1, padding: '8px', fontSize: '0.88rem' }} />
                        Até:
                        <input className="form-input" type="date" value={filters[ate]} onChange={e => setFilters(p => ({ ...p, [ate]: e.target.value }))} style={{ flex: 1, padding: '8px', fontSize: '0.88rem' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <hr style={{ backgroundColor: 'black', border: 'none', height: '1px', marginBottom: '10px' }}></hr>

              {/* VALOR */}
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ color: '#000', fontWeight: 'bold', fontSize: '1.05rem', display: 'block', marginBottom: '0.4rem' }}>Valor</label>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <input className="form-input" type="text" placeholder="De: 0,00" value={filters.valorDe ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(filters.valorDe) : ''} onChange={e => {
                    const raw = e.target.value.replace(/\D/g, '');
                    setFilters(p => ({ ...p, valorDe: raw ? parseFloat(raw) / 100 : '' }));
                  }} style={{ flex: 0.3, padding: '9px', fontSize: '0.88rem' }} />
                  <input className="form-input" type="text" placeholder="Até: 0,00" value={filters.valorAte ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(filters.valorAte) : ''} onChange={e => {
                    const raw = e.target.value.replace(/\D/g, '');
                    setFilters(p => ({ ...p, valorAte: raw ? parseFloat(raw) / 100 : '' }));
                  }} style={{ flex: 0.3, padding: '9px', fontSize: '0.88rem' }} />
                </div>
              </div>

              {/* BOTÕES */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button className="internal-btn" onClick={() => {
                  console.log("FILTROS APLICADOS:", filters);
                  applyFilters(filters);
                  setShowFilter(false);
                }} style={{ border: '0px' }}>Filtrar</button>

                <button className="internal-btn" onClick={() => {
                  resetFilters();
                  setFilteredLeads(leads); // mostra tudo de novo
                }} style={{ border: '0px' }}>Resetar</button>
              </div>
            </div>
          </div>
        </div>
      )}
      

      {/* TOAST */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
      
    </>
  );
}