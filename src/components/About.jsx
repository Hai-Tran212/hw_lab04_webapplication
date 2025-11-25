import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>About Page</h1>
      <p>This page demonstrates programmatic navigation using the useNavigate hook.</p>
      
      <button onClick={handleGoHome} style={{ margin: '10px 0' }}>
        Go back to Home (using useNavigate)
      </button>
      
      <p><strong>Key concepts:</strong></p>
      <ul>
        <li>useNavigate hook for programmatic navigation</li>
        <li>Imperative navigation vs declarative Link</li>
        <li>Navigation triggered by user actions</li>
      </ul>
    </div>
  );
};

export default About;