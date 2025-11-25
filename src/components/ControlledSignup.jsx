import { useState } from 'react';

const ControlledSignup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // Single handleChange function for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value // Dynamically update the correct key
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted with data:', formData);
    alert(`Email: ${formData.email}\nPassword: ${formData.password}`);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>ControlledSignup Component</h3>
      <p>This demonstrates controlled components:</p>
      
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>
        
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            required
          />
        </div>
        
        <button type="submit">Sign Up</button>
      </form>
      
      <div style={{ marginTop: '10px' }}>
        <h4>Current Form State:</h4>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
      
      <p><strong>Key concepts:</strong></p>
      <ul>
        <li>React state is the single source of truth</li>
        <li>value prop binds input to state</li>
        <li>onChange updates state</li>
        <li>Dynamic property names with [name]: value</li>
      </ul>
    </div>
  );
};

export default ControlledSignup;