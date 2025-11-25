import { useState, useEffect } from 'react';

const PostFetcher = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true); // Set loading before request
      
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        
        // Check if request was successful
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const postData = await response.json();
        setData(postData);
        setError(null); // Clear any previous errors
        
      } catch (err) {
        setError(err);
        setData(null); // Clear any previous data
        
      } finally {
        setLoading(false); // Always set loading to false
      }
    };

    fetchPost();
  }, []); // Empty dependency - fetch once on mount

  // Conditional rendering based on state
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        padding: '3rem',
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        borderRadius: '12px',
        color: '#2d3748'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '4px solid rgba(45, 55, 72, 0.1)',
          borderTop: '4px solid #fcb69f',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p style={{ fontSize: '1.2rem', fontWeight: '500', margin: '0' }}>
          🌐 Loading post data...
        </p>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div className="component-card" style={{
        background: 'linear-gradient(135deg, #fed7d7 0%, #feb2b2 100%)',
        border: '2px solid rgba(229, 62, 62, 0.3)',
        color: '#2d3748'
      }}>
        <h3 style={{ color: '#e53e3e', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          ❌ Error Loading Data
        </h3>
        <div style={{
          background: 'rgba(255, 255, 255, 0.9)',
          padding: '1rem',
          borderRadius: '8px',
          color: '#e53e3e',
          fontWeight: '500'
        }}>
          Error: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="component-card" style={{ 
      background: 'rgba(255, 255, 255, 0.95)',
      border: '2px solid rgba(255, 236, 210, 0.5)'
    }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        🌐 PostFetcher Component
      </h3>
      
      {data && (
        <div style={{
          background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
          padding: '2rem',
          borderRadius: '12px',
          marginBottom: '1.5rem',
          color: '#2d3748'
        }}>
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.9)', 
            padding: '1.5rem', 
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            <h1 style={{ 
              color: '#2d3748', 
              margin: '0 0 1rem 0',
              fontSize: '1.5rem',
              borderBottom: '2px solid #fcb69f',
              paddingBottom: '0.5rem'
            }}>
              📝 {data.title}
            </h1>
            <p style={{ 
              color: '#4a5568', 
              lineHeight: '1.6',
              margin: '0 0 1rem 0'
            }}>
              {data.body}
            </p>
            
            <div style={{
              display: 'flex',
              gap: '2rem',
              fontSize: '0.9rem',
              color: '#718096'
            }}>
              <span style={{
                background: '#fcb69f',
                color: 'white',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontWeight: '500'
              }}>
                🆔 Post ID: {data.id}
              </span>
              <span style={{
                background: '#ffecd2',
                color: '#2d3748',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontWeight: '500'
              }}>
                👤 User ID: {data.userId}
              </span>
            </div>
          </div>
        </div>
      )}
      
      <div style={{ 
        background: 'rgba(255, 236, 210, 0.3)', 
        padding: '1rem', 
        borderRadius: '8px' 
      }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#2d3748' }}>🚀 Demonstrates:</h4>
        <ul style={{ margin: '0', paddingLeft: '1.5rem', color: '#4a5568' }}>
          <li><code>useState</code> for data, loading, and error states</li>
          <li><code>useEffect</code> for data fetching on component mount</li>
          <li><code>try/catch/finally</code> pattern for error handling</li>
          <li>Conditional rendering based on application state</li>
          <li>Real API integration with JSONPlaceholder</li>
        </ul>
      </div>
    </div>
  );
};

export default PostFetcher;