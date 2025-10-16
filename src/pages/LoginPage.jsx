import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/AuthForm.css';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';
import { AiOutlineEye } from 'react-icons/ai';

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); 
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(''); // Clear any previous errors
    
    // Call onLogin with email and password
    const loginSuccess = onLogin(email, password); 

    if (loginSuccess) {
      // Success! Navigate to the dashboard
      navigate('/'); 
    } else {
      // Failed! Show an error message
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Log in</h2>

        <div className="social-login">
          <button className="social-btn google-btn">
            <FaGoogle /> Google
          </button>
          <button className="social-btn facebook-btn">
            <FaFacebookF /> Facebook
          </button>
        </div>

        <div className="separator">
          <span className="line"></span>
          Or
          <span className="line"></span>
        </div>

        <form onSubmit={handleSubmit}>
        
          {/* This will show the error message if login fails */}
          {error && <div className="error-message">{error}</div>}

          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email" 
            />
          </div>
          
          <div className="input-group">
            <label>
              Password
              <Link to="/forgot-password" className="forgot-link">Forgot ?</Link>
            </label>
            <div className="password-wrapper">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password" 
              />
              <AiOutlineEye className="password-icon" />
            </div>
          </div>
          
          <button type="submit" className="auth-button">Log in</button>
        </form>

        {/* THIS IS THE MISSING PART!
          This div adds the "Don't Have An Account? Create account" link.
        */}
        <div className="bottom-link">
          Don't Have An Account ? <Link to="/signup">Create account</Link>
        </div>

      </div>
    </div>
  );
}

export default LoginPage;