import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from './UserContext';

export default function UserForm({ onSubmit }) {
  const [inputName, setInputName] = useState('');
  const { setName } = useContext(UserContext); 
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (inputName.trim()) {
      setName(inputName);      
      onSubmit();             
      navigate('/quiz');      
    }
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>🏛️ Who is Your Godly Parent? 🏛️</h1>
      <p>Discover if you're a child of Zeus, Poseidon, or Hades!</p>
      
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">
          <strong>Enter your name to begin:</strong>
        </label>
        <br />
        <input
          id="name"
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          placeholder="Your name..."
          required
        />
        <br />
        <button type="submit">Start Quest</button>
      </form>
    </div>
  );
}