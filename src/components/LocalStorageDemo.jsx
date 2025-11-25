import { useLocalStorage } from '../hooks/useLocalStorage';

const LocalStorageDemo = () => {
  const [count, setCount] = useLocalStorage('myCounter', 0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>useLocalStorage Hook Demo</h3>
      <p>This counter persists its value in localStorage!</p>
      
      <div style={{ fontSize: '2rem', margin: '20px 0' }}>
        Count: {count}
      </div>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={increment}>+1</button>
        <button onClick={decrement}>-1</button>
        <button onClick={reset}>Reset</button>
      </div>
      
      <p style={{ marginTop: '20px' }}><strong>Features:</strong></p>
      <ul>
        <li>Value persists after page refresh</li>
        <li>useState-like API</li>
        <li>Automatic JSON serialization</li>
        <li>Error handling for localStorage issues</li>
      </ul>
      
      <p><em>Try refreshing the page - the count will persist!</em></p>
    </div>
  );
};

export default LocalStorageDemo;