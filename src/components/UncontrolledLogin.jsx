import { useRef } from 'react';

const UncontrolledLogin = () => {
  const usernameRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Access the input value using ref
    const username = usernameRef.current.value;
    alert(`Username entered: ${username}`);
  };

  return (
    <div className="component-card" style={{ 
      background: 'rgba(255, 255, 255, 0.95)',
      border: '2px solid rgba(168, 237, 234, 0.5)'
    }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        🎯 UncontrolledLogin Component
      </h3>
      
      <div style={{ 
        background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', 
        padding: '1rem', 
        borderRadius: '8px',
        marginBottom: '1.5rem'
      }}>
        <p style={{ margin: '0', fontWeight: '500', color: '#2d3748' }}>
          This demonstrates useRef for DOM manipulation without triggering re-renders
        </p>
      </div>
      
      <form onSubmit={handleSubmit} style={{ 
        background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
        padding: '2rem',
        borderRadius: '12px',
        border: '1px solid rgba(168, 237, 234, 0.3)'
      }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="username" style={{ 
            display: 'block', 
            marginBottom: '0.5rem',
            fontWeight: '600',
            color: '#2d3748'
          }}>
            👤 Username:
          </label>
          <input 
            type="text" 
            id="username"
            ref={usernameRef}
            placeholder="Enter your username"
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #a8edea',
              borderRadius: '8px',
              fontSize: '1rem',
              transition: 'border-color 0.3s ease, box-shadow 0.3s ease'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#667eea';
              e.target.style.boxShadow = '0 0 0 3px rgba(168, 237, 234, 0.3)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#a8edea';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
        
        <button type="submit" style={{
          width: '100%',
          padding: '0.75rem',
          background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
          color: '#2d3748',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(168, 237, 234, 0.3)'
        }}>
          🚀 Submit
        </button>
      </form>
      
      <div style={{ 
        background: 'rgba(168, 237, 234, 0.1)', 
        padding: '1rem', 
        borderRadius: '8px',
        marginTop: '1.5rem'
      }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#2d3748' }}>🔑 Key concepts:</h4>
        <ul style={{ margin: '0', paddingLeft: '1.5rem', color: '#4a5568' }}>
          <li><code>useRef</code> creates a mutable reference object</li>
          <li><code>ref.current.value</code> accesses DOM element value directly</li>
          <li>No re-renders when ref value changes (unlike useState)</li>
          <li>Perfect for accessing DOM elements and storing mutable values</li>
        </ul>
      </div>
    </div>
  );
};

export default UncontrolledLogin;