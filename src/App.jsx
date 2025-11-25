import { useState } from 'react';
import { ThemeContext } from './context/ThemeContext';
import MouseTracker from './components/MouseTracker';
import UncontrolledLogin from './components/UncontrolledLogin';
import PostFetcher from './components/PostFetcher';
import ControlledSignup from './components/ControlledSignup';
import Dashboard from './components/Dashboard';
import LocalStorageDemo from './components/LocalStorageDemo';
import './index.css';

function App() {
  const [theme, setTheme] = useState('light');
  const [showMouseTracker, setShowMouseTracker] = useState(false);

  const toggleTheme = () => {
    setTheme(current => current === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div className={`${theme}-theme`} style={{ 
        minHeight: '100vh',
        background: theme === 'light' 
          ? 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' 
          : 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
        padding: '0'
      }}>
        <button 
          onClick={toggleTheme}
          className="theme-toggle"
        >
          🌓 {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>

        <header style={{ 
          textAlign: 'center', 
          padding: '4rem 2rem 2rem',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)'
        }}>
          <h1 style={{ 
            fontSize: '3rem', 
            margin: '0',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            React Intermediate Exercises
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '1rem auto' }}>
            Complete implementation of all exercises from the React Intermediate guide
          </p>
        </header>

        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          
          {/* Section 1: useEffect Hook */}
          <section className="section-container section-useeffect fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>⚡</span>
              <h2 style={{ margin: '0', fontSize: '2rem' }}>Section 1: The useEffect Hook</h2>
            </div>
            
            <div className="component-card">
              <h3>1.2 & 1.3: Dependency Arrays & Cleanup Function</h3>
              <div style={{ 
                padding: '1rem', 
                background: 'rgba(255, 255, 255, 0.7)', 
                borderRadius: '8px', 
                marginBottom: '1rem',
                borderLeft: '4px solid #ff9a9e'
              }}>
                <h4>📚 Exercise Answers:</h4>
                <ul style={{ textAlign: 'left' }}>
                  <li><strong>Scenario A:</strong> Empty array <code>[]</code> - fetch once on mount</li>
                  <li><strong>Scenario B:</strong> No dependency array - runs on every render</li>
                  <li><strong>Scenario C:</strong> <code>[userId]</code> - runs when userId changes</li>
                </ul>
              </div>
              
              <button 
                onClick={() => setShowMouseTracker(!showMouseTracker)}
                style={{ 
                  background: showMouseTracker 
                    ? 'linear-gradient(135deg, #e53e3e 0%, #ff6b6b 100%)' 
                    : 'linear-gradient(135deg, #38a169 0%, #68d391 100%)',
                  margin: '1rem 0',
                  fontSize: '1rem'
                }}
              >
                {showMouseTracker ? '🔴 Hide' : '🟢 Show'} MouseTracker Demo
              </button>
              
              {showMouseTracker && <MouseTracker />}
            </div>
          </section>

          {/* Section 2: useRef Hook */}
          <section className="section-container section-useref fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>🎯</span>
              <h2 style={{ margin: '0', fontSize: '2rem' }}>Section 2: The useRef Hook</h2>
            </div>
            
            <div className="component-card">
              <h3>2.1: DOM Reference & 2.2: useRef vs useState</h3>
              <div style={{ 
                padding: '1rem', 
                background: 'rgba(255, 255, 255, 0.7)', 
                borderRadius: '8px', 
                marginBottom: '1rem',
                borderLeft: '4px solid #a8edea'
              }}>
                <h4>🔑 Key Differences:</h4>
                <ol style={{ textAlign: 'left' }}>
                  <li><strong>Re-renders:</strong> useState triggers re-renders, useRef doesn't</li>
                  <li><strong>Updates:</strong> useState is asynchronous, useRef is synchronous</li>
                  <li><strong>Cardinal Rule:</strong> Use useState for rendering data, useRef for non-rendering data</li>
                </ol>
              </div>
            </div>
            
            <UncontrolledLogin />
          </section>

          {/* Section 3: Data Fetching Strategies */}
          <section className="section-container section-datafetch fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>🌐</span>
              <h2 style={{ margin: '0', fontSize: '2rem' }}>Section 3: Data Fetching Strategies</h2>
            </div>
            
            <div className="component-card">
              <h3>3.1: fetch vs axios & 3.2: Loading and Error States</h3>
              <div style={{ 
                padding: '1rem', 
                background: 'rgba(255, 255, 255, 0.7)', 
                borderRadius: '8px', 
                marginBottom: '1rem',
                borderLeft: '4px solid #ffecd2'
              }}>
                <h4>⚖️ Key Differences:</h4>
                <ol style={{ textAlign: 'left' }}>
                  <li><strong>JSON Parsing:</strong> fetch requires manual .json(), axios auto-parses</li>
                  <li><strong>Error Handling:</strong> fetch doesn't reject on 404/500, axios does</li>
                  <li><strong>Manual Error Check:</strong> Check <code>response.ok</code> or <code>response.status</code></li>
                </ol>
              </div>
            </div>
            
            <PostFetcher />
          </section>

          {/* Section 4: Architecting Forms */}
          <section className="section-container section-forms fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>📝</span>
              <h2 style={{ margin: '0', fontSize: '2rem' }}>Section 4: Architecting Forms</h2>
            </div>
            
            <div className="component-card">
              <h3>4.1: Controlled Components & 4.2: Controlled vs Uncontrolled</h3>
              <div style={{ 
                padding: '1rem', 
                background: 'rgba(255, 255, 255, 0.7)', 
                borderRadius: '8px', 
                marginBottom: '1rem',
                borderLeft: '4px solid #a8e6cf'
              }}>
                <h4>🔄 Controlled vs Uncontrolled:</h4>
                <ol style={{ textAlign: 'left' }}>
                  <li><strong>Controlled source of truth:</strong> React state</li>
                  <li><strong>Uncontrolled source of truth:</strong> DOM</li>
                  <li><strong>Modern uncontrolled approach:</strong> FormData API (not useRef)</li>
                  <li><strong>Controlled Pro:</strong> Real-time validation. <strong>Con:</strong> More code</li>
                </ol>
              </div>
            </div>
            
            <ControlledSignup />
          </section>

          {/* Section 6: Context API */}
          <section className="section-container section-context fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>🌍</span>
              <h2 style={{ margin: '0', fontSize: '2rem' }}>Section 6: The Context API</h2>
            </div>
            
            <div className="component-card">
              <h3>6.1: Prop Drilling & 6.2: Implementing Context</h3>
              <div style={{ 
                padding: '1rem', 
                background: 'rgba(255, 255, 255, 0.7)', 
                borderRadius: '8px', 
                marginBottom: '1rem',
                borderLeft: '4px solid #ffd3a5'
              }}>
                <h4>🔗 Concepts:</h4>
                <ul style={{ textAlign: 'left' }}>
                  <li><strong>Prop Drilling:</strong> Passing props through intermediate components that don't need them</li>
                  <li><strong>Context Limitation:</strong> Poor choice for high-frequency state (performance)</li>
                  <li><strong>Current Theme:</strong> <span style={{ 
                    padding: '0.25rem 0.5rem',
                    background: theme === 'light' ? '#e2e8f0' : '#4a5568',
                    borderRadius: '4px',
                    fontFamily: 'monospace'
                  }}>{theme}</span></li>
                </ul>
              </div>
            </div>
            
            <Dashboard />
          </section>

          {/* Section 7: Custom Hooks */}
          <section className="section-container section-hooks fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>🪝</span>
              <h2 style={{ margin: '0', fontSize: '2rem' }}>Section 7: Custom Hooks</h2>
            </div>
            
            <div className="component-card">
              <h3>7.1: Custom Hook Rules & 7.2: useLocalStorage</h3>
              <div style={{ 
                padding: '1rem', 
                background: 'rgba(255, 255, 255, 0.7)', 
                borderRadius: '8px', 
                marginBottom: '1rem',
                borderLeft: '4px solid #c2e9fb'
              }}>
                <h4>📏 Custom Hook Rules:</h4>
                <ol style={{ textAlign: 'left' }}>
                  <li>Must start with <strong>'use'</strong> prefix</li>
                  <li>Can call other hooks</li>
                  <li><strong>Logic Sharing:</strong> Yes. <strong>State Sharing:</strong> No - each component gets its own state</li>
                </ol>
              </div>
            </div>
            
            <LocalStorageDemo />
          </section>

          {/* Navigation to BlogDash */}
          <section className="section-container section-capstone fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>🚀</span>
              <h2 style={{ margin: '0', fontSize: '2rem', color: 'white' }}>Section 8: Capstone Project - BlogDash</h2>
            </div>
            
            <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.9)', textAlign: 'center' }}>
              The complete blog dashboard integrating all concepts is available via React Router.
            </p>
            
            <div style={{ 
              padding: '2rem', 
              background: 'rgba(255, 255, 255, 0.1)', 
              borderRadius: '12px',
              marginTop: '2rem',
              backdropFilter: 'blur(10px)'
            }}>
              <h3 style={{ color: 'white', textAlign: 'center' }}>🎯 Next Steps:</h3>
              <ol style={{ 
                textAlign: 'left', 
                maxWidth: '500px', 
                margin: '0 auto',
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '1.1rem'
              }}>
                <li>Run <code style={{ background: 'rgba(0,0,0,0.3)', padding: '0.25rem', borderRadius: '4px' }}>npm install</code> to install dependencies</li>
                <li>Run <code style={{ background: 'rgba(0,0,0,0.3)', padding: '0.25rem', borderRadius: '4px' }}>npm run dev</code> to start the development server</li>
                <li>Visit the routes: <code style={{ background: 'rgba(0,0,0,0.3)', padding: '0.25rem', borderRadius: '4px' }}>/</code>, <code style={{ background: 'rgba(0,0,0,0.3)', padding: '0.25rem', borderRadius: '4px' }}>/about</code>, <code style={{ background: 'rgba(0,0,0,0.3)', padding: '0.25rem', borderRadius: '4px' }}>/users/:id</code></li>
                <li>Try the complete BlogDash app with authentication and routing</li>
              </ol>
            </div>
          </section>
        </main>

        <footer style={{ 
          textAlign: 'center', 
          marginTop: '4rem', 
          padding: '3rem 2rem',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)'
        }}>
          <h3 style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            All React Intermediate exercises completed! 🎉
          </h3>
          <p style={{ color: '#666', maxWidth: '600px', margin: '0 auto' }}>
            This covers useEffect, useRef, data fetching, forms, routing, context, and custom hooks with modern UI/UX design.
          </p>
        </footer>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;