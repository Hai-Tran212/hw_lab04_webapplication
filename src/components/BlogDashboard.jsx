import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';

const BlogDashboard = () => {
  const { logout } = useContext(AuthContext);
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  if (error) {
    return <div className="error">Error loading posts: {error.message}</div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h1>BlogDash - Posts Dashboard</h1>
        <button onClick={logout} style={{ padding: '0.5rem 1rem' }}>
          Logout
        </button>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2>All Posts ({posts?.length || 0})</h2>
        <p>Click on any post to view details</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1rem'
      }}>
        {posts?.slice(0, 20).map((post) => (
          <div key={post.id} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '1rem',
            backgroundColor: '#f9f9f9'
          }}>
            <h3 style={{ 
              fontSize: '1.1rem', 
              marginBottom: '0.5rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {post.title}
            </h3>
            
            <p style={{ 
              fontSize: '0.9rem', 
              color: '#666',
              marginBottom: '1rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical'
            }}>
              {post.body}
            </p>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center' 
            }}>
              <span style={{ fontSize: '0.8rem', color: '#888' }}>
                Post #{post.id} | User #{post.userId}
              </span>
              
              <Link 
                to={`/dashboard/post/${post.id}`}
                style={{
                  padding: '0.25rem 0.5rem',
                  backgroundColor: '#007bff',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  fontSize: '0.8rem'
                }}
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#e9ecef' }}>
        <h3>Capstone Features Demonstrated:</h3>
        <ul>
          <li>✅ useFetch custom hook for data fetching with loading/error states</li>
          <li>✅ AuthContext consumption for logout functionality</li>
          <li>✅ Link components for navigation to dynamic routes</li>
          <li>✅ Protected route (you can only see this when logged in)</li>
          <li>✅ Conditional rendering based on loading/error states</li>
          <li>✅ Grid layout for responsive design</li>
        </ul>
      </div>
    </div>
  );
};

export default BlogDashboard;