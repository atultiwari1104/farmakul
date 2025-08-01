import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const API_URL="http://localhost:3001/kisaans"
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
       ...prev,
        [name]: value
       }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Check if user already exists
      const res = await axios.get(API_URL);
      const existing = res.data.find(
        kisaan =>
          kisaan.email === formData.email || kisaan.phone === formData.phone
      );

      if (existing) {
        alert('User already exists!');
        return;
      }

      // Save new user to JSON server
      await axios.post(API_URL, formData);
     
      navigate('/dashboard');
    } catch (error) {
      console.error('Registration error:', error);
      alert('Something went wrong!');
    }
  };

  return (
    <div className='page-wrapper'>
    <div className="container">
      <h2>Kisaan Registration</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Kisaan Naam" required onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" required onChange={handleChange} />
        <textarea name="address" placeholder="Address" required rows="2" onChange={handleChange} />
        <input type="tel" name="phone" placeholder="Phone" required onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" required onChange={handleChange} />
        <button type="submit">Register</button>
      </form>
    </div>
    </div>
  );
};

export default Register;
