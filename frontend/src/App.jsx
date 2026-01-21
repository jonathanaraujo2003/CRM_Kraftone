import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Contatos from './pages/contatos/Contatos';
import Ad_Contato from './pages/contatos/Ad_Contato';
import Edit_Contato from './pages/contatos/Edit_Contato';
import Clientes from './pages/clientes/Clientes';
import AdicionarCliente from './pages/clientes/AdicionarCliente';
import EditarCliente from './pages/clientes/EditarCliente.jsx';
import Fornecedores from './pages/Fornecedores/Fornecedores.jsx';
import AdicionarFornecedor from './pages/Fornecedores/AdicionarFornecedor.jsx';
import EditarFornecedor from './pages/Fornecedores/EditarFornecedor.jsx';
import TabelaLeads from './pages/Leads/TabelaLeads.jsx';
import Login from './pages/Login';  
import ProtectedRoute from './ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />

        <Route path="/contatos" element={<ProtectedRoute><Contatos /></ProtectedRoute>} />
        <Route path="/Ad_Contato" element={<ProtectedRoute><Ad_Contato /></ProtectedRoute>} />
        <Route path="/contatos/editar/:id" element={<ProtectedRoute><Edit_Contato /></ProtectedRoute>} />

        <Route path="/clientes" element={<ProtectedRoute><Clientes /></ProtectedRoute>} />
        <Route path="/clientes/adicionar" element={<ProtectedRoute><AdicionarCliente /></ProtectedRoute>} />
        <Route path="/clientes/editar/:id" element={<ProtectedRoute><EditarCliente /></ProtectedRoute>} />

        <Route path="/fornecedores" element={<ProtectedRoute><Fornecedores /></ProtectedRoute>} />
        <Route path="/fornecedores/adicionar" element={<ProtectedRoute><AdicionarFornecedor /></ProtectedRoute>} />
        <Route path="/fornecedores/editar/:id" element={<ProtectedRoute><EditarFornecedor /></ProtectedRoute>} />

        <Route path="/Leads" element={<ProtectedRoute><TabelaLeads /></ProtectedRoute>} />
        
      </Routes>
    </Router>
  );
}

export default App;