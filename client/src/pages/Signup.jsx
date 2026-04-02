import React, { useState } from 'react';
import Header from '../components/Header';
import BackgroundImage from '../components/BackgroundImage';
import styled from 'styled-components';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: Check if email and password are provided
    if (!email || !password) {
      alert('Email and password are required fields.');
      return;
    }

    // Additional Validation: Check email length
    if (email.length === 0) {
      alert('Invalid Form, Email Address can not be empty');
      return;
    }

    // Additional Validation: Check password length
    if (password.length < 5) {
      alert('Invalid Form, Password must contain greater than or equal to 5 characters.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8888/register', { email, password });
      console.log(response.data);
      alert('Registered successfully!');
      navigate('/login');
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <Container>
      <BackgroundImage />
      <div className="contentsg">
        <Header login />
        <div className="bodysg">
          <div className="textsg">
            <h2>Unlimited movies, Tv shows and more.</h2>
            <h4>Watch anywhere, Cancel Anytime</h4>
            <h5>Ready to watch? Enter your email to login or restart membership</h5>
          </div>
          <div className="formsg">
            {!showPassword ? (
              <input
                type="email"
                placeholder="Email Address"
                name="email"
                required
                onChange={(e) => setEmail(e.target.value)}
              />
            ) : (
              <input
                type="password"
                placeholder="Password"
                name="password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            )}
            {!showPassword ? (
              <button onClick={() => setShowPassword(true)}>Get Started</button>
            ) : (
              <button onClick={handleSubmit}>Sign Up</button>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
};

const Container = styled.div`
  position: relative;
  .contentsg {
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(0, 0, 0, 0.79);
    height: 100vh;
    width: 100vw;
    grid-template-columns: 15vh 85vh;
    .bodysg {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin-top: 6rem;
    }
    .textsg {
      display: flex;
      flex-direction: column;
      text-align: center;
      font-size: 1.5rem;
      color: white;
      margin-bottom: 2rem; /* Adjust margin bottom here */
    }
    h2, h3, h4 {
      margin-bottom: 3rem; /* Adjust the margin-bottom for h2, h3, h4 */
      color: white;
    }
    .formsg {
      display: grid;
      width: 60%;
      grid-template-columns: ${({ showPassword }) => (showPassword ? "1fr 1fr" : "2fr 1fr")};
    
      input {
        color: black;
        padding: 0.8rem;
        font-size: 1rem;
        width: 45rem;
        height: 4rem; /* Set the same height as the button */
        &:focus {
          outline: none;
        }
      }
    
      button {
        padding: 0.8rem;
        background-color: red;
        border: none;
        cursor: pointer;
        color: white;
        font-size: 1rem;
        width: 10rem;
        height: 3rem; /* Set the same height as the input */
        font-weight: bolder;
      }
    }
    
  }
`;

export default Signup