import { useEffect } from 'react';

const MouseTracker = () => {
  useEffect(() => {
    // Event handler function
    const handleMouseMove = (e) => {
      console.log(`Mouse coordinates: x=${e.clientX}, y=${e.clientY}`);
    };

    // Add event listener when component mounts
    window.addEventListener('mousemove', handleMouseMove);

    // Cleanup function to remove event listener when component unmounts
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      console.log('MouseTracker cleanup: event listener removed');
    };
  }, []); // Empty dependency array - run once on mount

  return (
    <div className="component-card" style={{ 
      background: 'linear-gradient(135deg, #ff6b6b 0%, #ffd93d 100%)',
      color: '#2d3748',
      border: '2px solid rgba(255, 107, 107, 0.3)',
      marginTop: '1rem'
    }}>
      <h3 style={{ color: '#2d3748', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        🖱️ MouseTracker Component Active
      </h3>
      
      <div style={{ 
        background: 'rgba(255, 255, 255, 0.9)', 
        padding: '1rem', 
        borderRadius: '8px',
        marginBottom: '1rem'
      }}>
        <p style={{ margin: '0 0 1rem 0', fontWeight: '500' }}>
          🎯 Move your mouse around and check the console for coordinates!
        </p>
        
        <div style={{ 
          background: '#2d3748',
          color: '#e2e8f0',
          padding: '0.75rem',
          borderRadius: '6px',
          fontFamily: 'monospace',
          fontSize: '0.9rem'
        }}>
          💻 Open Developer Console (F12) to see mouse coordinates
        </div>
      </div>
      
      <div style={{ 
        background: 'rgba(255, 255, 255, 0.8)', 
        padding: '1rem', 
        borderRadius: '8px' 
      }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#2d3748' }}>📚 This component demonstrates:</h4>
        <ul style={{ margin: '0', paddingLeft: '1.5rem' }}>
          <li>useEffect with empty dependency array <code>[]</code></li>
          <li>Adding and removing event listeners</li>
          <li>Cleanup function to prevent memory leaks</li>
          <li>Proper lifecycle management</li>
        </ul>
      </div>
    </div>
  );
};

export default MouseTracker;
