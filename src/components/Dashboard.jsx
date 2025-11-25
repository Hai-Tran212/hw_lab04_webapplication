import Toolbar from './Toolbar';

const Dashboard = () => {
  return (
    <div style={{ padding: '10px', border: '1px solid #999', margin: '5px' }}>
      <h3>Dashboard Component</h3>
      <p>This is a nested component demonstrating Context consumption at deep levels.</p>
      <Toolbar />
    </div>
  );
};

export default Dashboard;