import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ 
      padding: '20px', 
      maxWidth: '1200px', 
      margin: '0 auto',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      minHeight: '100vh'
    }}>
      {/* Hero Section */}
      <div style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        background: 'rgba(255, 255, 255, 0.9)',
        borderRadius: '20px',
        marginBottom: '3rem',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        <h1 style={{ 
          fontSize: '3.5rem', 
          margin: '0 0 1rem 0',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontWeight: '700'
        }}>
          🚀 React Intermediate Exercises
        </h1>
        <p style={{ 
          fontSize: '1.3rem', 
          color: '#666', 
          maxWidth: '600px', 
          margin: '0 auto 2rem',
          lineHeight: '1.6'
        }}>
          Complete implementation of advanced React concepts with modern UI/UX design
        </p>
      </div>
      
      {/* Main Content Cards */}
      <div className="grid-2" style={{ marginBottom: '3rem' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '2.5rem', 
          borderRadius: '20px', 
          color: 'white',
          boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)',
          transform: 'translateY(0)',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-10px)';
          e.target.style.boxShadow = '0 25px 50px rgba(102, 126, 234, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.3)';
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '3rem' }}>📚</span>
            <h2 style={{ margin: '0', fontSize: '1.8rem' }}>All Exercises Combined</h2>
          </div>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem', opacity: '0.9' }}>
            View all sections (1-7) in a single page demonstrating:
          </p>
          <ul style={{ marginBottom: '2rem', fontSize: '1rem' }}>
            <li>⚡ useEffect Hook with cleanup</li>
            <li>🎯 useRef for DOM manipulation</li>
            <li>🌐 Data fetching with loading states</li>
            <li>📝 Controlled forms</li>
            <li>🌍 Context API with theme switching</li>
            <li>🪝 Custom hooks (useLocalStorage)</li>
          </ul>
          <Link to="/exercises" style={{ 
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '1rem 2rem', 
            backgroundColor: 'rgba(255, 255, 255, 0.2)', 
            color: 'white', 
            textDecoration: 'none', 
            borderRadius: '12px',
            fontWeight: '600',
            fontSize: '1.1rem',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)'
          }}>
            <span>🚀</span> View All Exercises
          </Link>
        </div>
        
        <div style={{ 
          background: 'linear-gradient(135deg, #38a169 0%, #68d391 100%)',
          padding: '2.5rem', 
          borderRadius: '20px', 
          color: 'white',
          boxShadow: '0 15px 35px rgba(56, 161, 105, 0.3)',
          transform: 'translateY(0)',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-10px)';
          e.target.style.boxShadow = '0 25px 50px rgba(56, 161, 105, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 15px 35px rgba(56, 161, 105, 0.3)';
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '3rem' }}>💼</span>
            <h2 style={{ margin: '0', fontSize: '1.8rem' }}>BlogDash - Capstone Project</h2>
          </div>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem', opacity: '0.9' }}>
            Section 8 complete application featuring:
          </p>
          <ul style={{ marginBottom: '2rem', fontSize: '1rem' }}>
            <li>🗺️ React Router with nested routes</li>
            <li>🔐 Authentication context</li>
            <li>🛡️ Protected routes</li>
            <li>🎛️ Dynamic routing with useParams</li>
            <li>🪝 Custom useFetch hook</li>
            <li>📡 Real API data fetching</li>
          </ul>
          <Link to="/login" style={{ 
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '1rem 2rem', 
            backgroundColor: 'rgba(255, 255, 255, 0.2)', 
            color: 'white', 
            textDecoration: 'none', 
            borderRadius: '12px',
            fontWeight: '600',
            fontSize: '1.1rem',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)'
          }}>
            <span>💼</span> Try BlogDash App
          </Link>
        </div>
      </div>
      
      {/* Router Demos Section */}
      <div style={{ 
        background: 'rgba(255, 255, 255, 0.9)', 
        padding: '2rem', 
        borderRadius: '16px',
        marginBottom: '3rem',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '2.5rem' }}>🧪</span>
          <h2 style={{ margin: '0', color: '#2d3748' }}>Individual Router Demos</h2>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
          <Link to="/about" style={{ 
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#667eea', 
            textDecoration: 'none',
            padding: '0.75rem 1.5rem',
            background: 'rgba(102, 126, 234, 0.1)',
            borderRadius: '10px',
            fontWeight: '500',
            transition: 'all 0.3s ease'
          }}>
            <span>📄</span> About Page (useNavigate demo)
          </Link>
          <Link to="/users/123" style={{ 
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#667eea', 
            textDecoration: 'none',
            padding: '0.75rem 1.5rem',
            background: 'rgba(102, 126, 234, 0.1)',
            borderRadius: '10px',
            fontWeight: '500',
            transition: 'all 0.3s ease'
          }}>
            <span>👤</span> Dynamic User Profile (:userId)
          </Link>
        </div>
      </div>
      
      {/* Exercise Coverage Grid */}
      <div style={{ 
        background: 'linear-gradient(135deg, #e0f2fe 0%, #b3e5fc 100%)', 
        padding: '2rem', 
        borderRadius: '16px',
        marginBottom: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <span style={{ fontSize: '2.5rem' }}>📖</span>
          <h2 style={{ margin: '0', color: '#2d3748' }}>Exercise Coverage</h2>
        </div>
        <div className="grid-3">
          {[
            { title: 'Section 1: useEffect', icon: '⚡', color: '#ff9a9e', items: ['✅ Dependency arrays', '✅ Cleanup functions', '✅ Event listeners', '✅ Memory leak prevention'] },
            { title: 'Section 2: useRef', icon: '🎯', color: '#a8edea', items: ['✅ DOM references', '✅ Uncontrolled components', '✅ Focus management', '✅ useRef vs useState'] },
            { title: 'Section 3: Data Fetching', icon: '🌐', color: '#ffecd2', items: ['✅ Loading states', '✅ Error handling', '✅ fetch API usage', '✅ Async/await patterns'] },
            { title: 'Section 4: Forms', icon: '📝', color: '#a8e6cf', items: ['✅ Controlled components', '✅ Form validation', '✅ Dynamic form handling', '✅ Single change handler'] },
            { title: 'Section 5: React Router', icon: '🗺️', color: '#ffd3a5', items: ['✅ createBrowserRouter', '✅ Nested routes', '✅ Dynamic parameters', '✅ Link & useNavigate'] },
            { title: 'Section 6: Context API', icon: '🌍', color: '#c2e9fb', items: ['✅ createContext', '✅ Provider pattern', '✅ useContext hook', '✅ Theme switching'] },
            { title: 'Section 7: Custom Hooks', icon: '🪝', color: '#ffd1dc', items: ['✅ Hook rules', '✅ Logic reuse', '✅ useLocalStorage', '✅ useFetch'] },
            { title: 'Section 8: Capstone', icon: '🚀', color: '#d4a5ff', items: ['✅ Full app integration', '✅ Authentication flow', '✅ Protected routes', '✅ Real API integration'] }
          ].map((section, index) => (
            <div key={index} style={{
              background: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
              border: `2px solid ${section.color}`,
              transition: 'transform 0.3s ease'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{section.icon}</span>
                <h4 style={{ margin: '0', color: '#2d3748', fontSize: '1rem' }}>{section.title}</h4>
              </div>
              <ul style={{ fontSize: '0.85rem', margin: '0', paddingLeft: '1rem', color: '#4a5568' }}>
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex} style={{ marginBottom: '0.25rem' }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;