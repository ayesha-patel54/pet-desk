import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  const newErrors = validate();

  if (Object.keys(newErrors).length === 0) {
    try {
      // Use localhost and correct port
      const res = await fetch("http://127.0.0.1:5000/api/login", {
       method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const result = await res.json();

      if (res.ok) {
  // Save logged-in user info
  const user = {
    email: formData.email,
    name: result.name || "Pet Desk User" // backend may send name
  };

  localStorage.setItem("petdesk_user", JSON.stringify(user));

  alert(result.message); // Login successful
  navigate("/"); // Redirect after login
}

      else {
        alert(result.error || "Login failed"); // Backend errors
      }
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Cannot connect to backend. Make sure Flask is running on port 5000 and CORS is correct.");
    }
  } else {
    setErrors(newErrors);
  }
};


  return (
    <div className="page">
      <Navbar />
      <div className="form-container">
        <div className="form-card">
          <div style={{textAlign: 'center', marginBottom: '2rem'}}>
            <div style={{fontSize: '4rem', marginBottom: '1rem'}}>🐾</div>
            <h2>Welcome Back!</h2>
            <p style={{color: '#666', marginTop: '0.5rem'}}>Login to access your Pet Desk account</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontWeight: '600',
                color: '#333'
              }}>
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({...formData, email: e.target.value});
                  setErrors({...errors, email: ''});
                }}
                style={{borderColor: errors.email ? '#ef4444' : '#e0e0e0'}}
              />
              {errors.email && (
                <p style={{color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem'}}>
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontWeight: '600',
                color: '#333'
              }}>
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => {
                  setFormData({...formData, password: e.target.value});
                  setErrors({...errors, password: ''});
                }}
                style={{borderColor: errors.password ? '#ef4444' : '#e0e0e0'}}
              />
              {errors.password && (
                <p style={{color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem'}}>
                  {errors.password}
                </p>
              )}
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'}}>
                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
                  style={{width: 'auto', margin: 0}}
                />
                <span style={{color: '#666'}}>Remember me</span>
              </label>
              <a href="#" style={{color: '#667eea', textDecoration: 'none', fontWeight: '600'}}>
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="submit-btn">
              Login to Your Account
            </button>

            <div style={{
              textAlign: 'center',
              margin: '1.5rem 0',
              color: '#999',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{flex: 1, height: '1px', background: '#e0e0e0'}}></div>
              <span>OR</span>
              <div style={{flex: 1, height: '1px', background: '#e0e0e0'}}></div>
            </div>

            <button 
              type="button"
              style={{
                width: '100%',
                padding: '1rem',
                border: '2px solid #e0e0e0',
                borderRadius: '15px',
                background: 'white',
                color: '#333',
                fontWeight: '600',
                cursor: 'pointer',
                marginBottom: '1rem',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = '#e0e0e0';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <span style={{marginRight: '0.5rem'}}>🔵</span>
              Continue with Google
            </button>

            <button 
              type="button"
              style={{
                width: '100%',
                padding: '1rem',
                border: '2px solid #e0e0e0',
                borderRadius: '15px',
                background: 'white',
                color: '#333',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = '#e0e0e0';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <span style={{marginRight: '0.5rem'}}>📘</span>
              Continue with Facebook
            </button>

            <p className="form-link">
              Don't have an account? <Link to="/register">Create Account</Link>
            </p>
          </form>

          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
            borderRadius: '15px',
            textAlign: 'center'
          }}>
            <p style={{color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem'}}>
              <strong>Demo Credentials:</strong>
            </p>
            <p style={{color: '#667eea', fontSize: '0.9rem'}}>
              Email: demo@petdesk.com | Password: demo123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;


