import { useParams, Link, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

const PostDetail = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { data: post, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

  if (loading) {
    return <div className="loading">Loading post details...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: '2rem' }}>
        <div className="error">Error loading post: {error.message}</div>
        <button onClick={() => navigate('/dashboard')} style={{ marginTop: '1rem' }}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <nav style={{ marginBottom: '2rem' }}>
        <Link to="/dashboard" style={{ 
          color: '#007bff', 
          textDecoration: 'none',
          fontSize: '0.9rem'
        }}>
          ← Back to Dashboard
        </Link>
      </nav>

      {post && (
        <article>
          <header style={{ marginBottom: '2rem' }}>
            <h1 style={{ 
              fontSize: '2rem', 
              marginBottom: '1rem',
              lineHeight: '1.3'
            }}>
              {post.title}
            </h1>
            
            <div style={{ 
              fontSize: '0.9rem', 
              color: '#666',
              marginBottom: '1rem'
            }}>
              <span>Post #{post.id}</span> | 
              <span> User #{post.userId}</span>
            </div>
          </header>

          <div style={{ 
            fontSize: '1.1rem', 
            lineHeight: '1.6',
            marginBottom: '2rem'
          }}>
            {post.body}
          </div>
        </article>
      )}

      <div style={{ 
        marginTop: '3rem', 
        padding: '1.5rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px'
      }}>
        <h3>Dynamic Route Features Demonstrated:</h3>
        <ul>
          <li>✅ useParams to extract postId from URL</li>
          <li>✅ Dynamic useFetch with template literal URL</li>
          <li>✅ Loading and error states for individual post</li>
          <li>✅ Navigation between routes</li>
          <li>✅ URL parameter: /dashboard/post/{postId}</li>
        </ul>
        
        <div style={{ 
          marginTop: '1rem', 
          padding: '0.5rem',
          backgroundColor: '#e9ecef',
          borderRadius: '4px',
          fontSize: '0.9rem'
        }}>
          <strong>Current URL Parameter:</strong> postId = {postId}
        </div>
      </div>
    </div>
  );
};

export default PostDetail;