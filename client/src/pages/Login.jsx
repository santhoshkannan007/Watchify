import React, { useState } from 'react';
import Header from '../components/Header';
import BackgroundImage from '../components/BackgroundImage';
import styled from 'styled-components';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  axios.defaults.withCredentials = true;

  const handleLogin = async (e) => {
    e.preventDefault();

    // Validation: Check if email and password are provided
    if (!email || !password) {
      alert('Email and password are required fields.');
      return;
    }

    try {
      const res = await axios.post('http://localhost:8888/login', { email, password });
      if (res.data.Status === 'Success') {
        localStorage.setItem('email', email);
        if (res.data.role === 'admin') {
          navigate('/dashboard');
        } else {
          navigate('/home'); // Corrected navigation for non-admin users
        }
        alert('Login successfully !');
      }else {
        // Display an alert when login fails
        alert('Login failed. Please check your email and password.');
      }
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please try again later.');
    }
  };

  return (
    <Wrapper>
      <BackgroundImage />
      <div className="loginContent">
        <Header />
        <div className="form-wrapper-login">
          <div className="formlog">
            <div className="title">
              <h2>Login</h2>
            </div>
            <form onSubmit={handleLogin}>
              <div className="containerlog">
                <input
                  type="email"
                  placeholder="Email"
                  required
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Password"
                  required
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button>Log in</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  position: relative;
  .loginContent {
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(0, 0, 0, 0.6);
    height: 100vh;
    width: 100vw;
    grid-template-columns: 15vh 85vh;
    .form-wrapper-login {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2rem;
      height: 70vh;
    }
    .formlog {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2rem;
      background-color: rgba(0, 0, 0, 0.83);
      height: 70vh;
      padding: 2rem;
      color: white;
      border-radius: 0.4rem;

      .containerlog {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        input {
          border-radius: 0.4rem;
          padding: 0.1rem 0.5rem;
          width: 25rem;
          height: 2.4rem;
          outline: none;
        }
        button {
          padding: 0.5rem;
          background-color: red;
          border: none;
          cursor: pointer;
          border-radius: 0.4rem;
          height: 2.6rem;
          color: white;
          font-weight: bolder;
          font-size: 1.05rem;
        }
      }
    }
  }
`;

export default Login