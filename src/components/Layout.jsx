import { Link, Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div>
      <nav style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '1rem', 
        borderBottom: '1px solid #dee2e6',
        marginBottom: '1rem'
      }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/users/456">User Profile</Link>
          <Link to="/exercises">All Exercises</Link>
          <Link to="/login">BlogDash Login</Link>
          <span style={{ color: '#666' }}>|</span>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>
            React Router Demo - Section 5 & 8 Exercises
          </span>
        </div>
      </nav>
      
      <main style={{ padding: '0 1rem' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;