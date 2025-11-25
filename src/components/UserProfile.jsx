import { useParams } from 'react-router-dom';

const UserProfile = () => {
  const { userId } = useParams();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Profile for User: {userId}</h1>
      <p>This component demonstrates dynamic routing with URL parameters.</p>
      
      <div style={{ backgroundColor: '#f5f5f5', padding: '10px', borderRadius: '4px' }}>
        <strong>URL Parameter:</strong> userId = {userId}
      </div>
      
      <p><strong>Demonstrates:</strong></p>
      <ul>
        <li>useParams hook to extract URL parameters</li>
        <li>Dynamic routes with :parameterName syntax</li>
        <li>Route parameter access in components</li>
      </ul>
    </div>
  );
};

export default UserProfile;