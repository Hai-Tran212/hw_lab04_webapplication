import { useContext, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const { login, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const usernameRef = useRef(null);

  // Focus the username input when the component mounts
  useEffect(() => {
    usernameRef.current?.focus();
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = () => {
    login();
    navigate('/dashboard');
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      gap: '2rem'
    }}>
      <h1>BlogDash Login</h1>
      
      <div style={{ 
        padding: '2rem', 
        border: '1px solid #ccc', 
        borderRadius: '8px',
        minWidth: '300px'
      }}>
        <h2>Login to BlogDash</h2>
        
        <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              ref={usernameRef}
              placeholder="Enter username"
              style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
            />
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
            />
          </div>
          
          <button type="submit" style={{ width: '100%', padding: '0.5rem' }}>
            Log In
          </button>
        </form>
        
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
          <strong>Demo:</strong> Click "Log In" to access the dashboard (no actual authentication required)
        </p>
      </div>
      
      <div style={{ maxWidth: '500px', textAlign: 'left' }}>
        <h3>Capstone Project Features:</h3>
        <ul>
          <li>✅ AuthContext for global authentication state</li>
          <li>✅ useRef for username input focus</li>
          <li>✅ useEffect for auto-focus and navigation</li>
          <li>✅ Protected routes with context consumption</li>
          <li>✅ Programmatic navigation after login</li>
        </ul>
      </div>
    </div>
  );
};

export default Login;