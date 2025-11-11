import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateTour() {
  const [tourData, setTourData] = useState({
    tourName: '',    // Changed to tourName
    description: '',
    location: '',
    date: '',
    price: ''
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTourData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch('http://localhost:8080/tours', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tourData)
    });

    if (response.ok) {
      setMessage('✅ Tour created successfully!');
      setTimeout(() => navigate('/tourlist'), 1500);
    } else {
      setMessage('❌ Failed to create tour.');
    }
  };

  return (
    <div style={{
      maxWidth: '500px',
      margin: '50px auto',
      padding: '30px',
      border: '1px solid #ccc',
      borderRadius: '10px',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      fontFamily: 'sans-serif'
    }}>
      <h2>Create New Tour</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="tourName"    // Updated name field
          value={tourData.tourName}
          onChange={handleChange}
          placeholder="Tour Name"
          required
          style={inputStyle}
        />
        <textarea
          name="description"
          value={tourData.description}
          onChange={handleChange}
          placeholder="Description"
          required
          style={{ ...inputStyle, height: '80px' }}
        />
        <input
          type="text"
          name="location"
          value={tourData.location}
          onChange={handleChange}
          placeholder="Location"
          required
          style={inputStyle}
        />
        <input
          type="date"
          name="date"
          value={tourData.date}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          type="number"
          name="price"
          value={tourData.price}
          onChange={handleChange}
          placeholder="Price (INR)"
          required
          style={inputStyle}
        />
        <button type="submit" style={buttonStyle}>Create Tour</button>
      </form>
      {message && <p style={{ marginTop: '10px' }}>{message}</p>}
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px',
  marginBottom: '12px',
  fontSize: '16px',
  border: '1px solid #ccc',
  borderRadius: '5px'
};

const buttonStyle = {
  width: '100%',
  padding: '12px',
  backgroundColor: '#007bff',
  color: 'white',
  fontSize: '16px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

export default CreateTour;
