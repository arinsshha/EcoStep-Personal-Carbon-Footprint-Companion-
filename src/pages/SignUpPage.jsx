import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/AuthForm.css'; // We reuse the same styles!
import { FaGoogle, FaFacebookF } from 'react-icons/fa';
import { AiOutlineEye } from 'react-icons/ai';

function SignUpPage({ onSignUp }) {
  const [email, setEmail] = useState('');
  // FIX 1: This is now a correct useState hook
  const [password, setPassword] = useState(''); 
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    // Call the onSignUp function from App.js
    const signupSuccess = onSignUp(email, password);

    if (signupSuccess) {
      navigate('/'); // Success! Go straight to the dashboard
    } else {
      // Failed! (Email was probably already taken)
      setError('An account with this email already exists.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Create an account</h2>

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
          {/* Show error message if it exists */}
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
            <label>Password</label>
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
          
          {/* FIX 2: This is now a correct type="submit" */}
          <button type="submit" className="auth-button">Create account</button>
        </form>

        <div className="bottom-link">
          Already Have An Account ? <Link to="/login">Log in</Link>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;