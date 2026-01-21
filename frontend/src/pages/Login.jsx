import { useState } from 'react';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null); // limpa erro anterior

    try {
      await signInWithEmailAndPassword(auth, email, password);
      localStorage.setItem('justLoggedIn', 'true');
      navigate('/'); // vai pra Home
    } catch (err) {
      // Mensagem amigável
      setError('Email ou senha incorretos. Tente novamente.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem'
    }}>
      {/* Logo no topo */}
      <img 
        src="/logo_branco.png" 
        alt="Kraftone" 
        style={{ 
          maxWidth: '300px', 
          marginBottom: '3rem' 
        }} 
      />

      {/* Card de login */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(12px)',
        borderRadius: '16px',
        padding: '3rem 2.5rem',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
        border: '1px solid rgba(255,255,255,0.15)'
      }}>
        <h2 style={{
          textAlign: 'center',
          color: 'white',
          marginBottom: '2rem',
          fontSize: '2rem'
        }}>
          Login
        </h2>

        {error && (
          <p style={{
            color: '#ff6b6b',
            textAlign: 'center',
            marginBottom: '1.5rem',
            fontWeight: 'bold'
          }}>
            {error}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              color: 'white',
              fontWeight: '600',
              display: 'block',
              marginBottom: '0.5rem',
              fontSize: '0.95rem'
            }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="form-input"
              style={{ padding: '9px', fontSize: '0.95rem' }}
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{
              color: 'white',
              fontWeight: '600',
              display: 'block',
              marginBottom: '0.5rem',
              fontSize: '0.95rem'
            }}>
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="form-input"
              style={{ padding: '9px', fontSize: '0.95rem' }}
            />
          </div>

          <button 
            type="submit" 
            className="internal-btn" 
            style={{ border: '0px', width: '100%', padding: '12px' }}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}