import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function RegistrationPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    accountType: 'user',
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    address: '',
    agreeTerms: false,
    // Pet owner fields
    hasPet: false,
    petName: '',
    petType: 'dog',
    petBreed: '',
    // NGO/Shop fields
    orgName: '',
    orgType: 'ngo',
    registrationNumber: ''
  });
  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.fullName || formData.fullName.length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters';
    }
    
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }
    
    if (!formData.phone || formData.phone.length < 10) {
      newErrors.phone = 'Valid phone number required';
    }
    
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleNext = () => {
    const newErrors = validateStep1();
    if (Object.keys(newErrors).length === 0) {
      setStep(2);
    } else {
      setErrors(newErrors);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.agreeTerms) {
      alert('Please agree to terms and conditions');
      return;
    }
    
    alert(`Account created successfully for ${formData.fullName}!`);
    navigate('/login');
  };

  return (
    <div className="page">
      <Navbar />
      <div className="form-container">
        <div className="form-card">
          <div style={{textAlign: 'center', marginBottom: '2rem'}}>
            <div style={{fontSize: '4rem', marginBottom: '1rem'}}>🎉</div>
            <h2>Create Your Account</h2>
            <p style={{color: '#666', marginTop: '0.5rem'}}>Join the Pet Desk family today!</p>
          </div>

          {/* Progress Bar */}
          <div style={{marginBottom: '2rem'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
              <span style={{color: step >= 1 ? '#667eea' : '#999', fontWeight: 'bold'}}>
                Step 1: Account Info
              </span>
              <span style={{color: step >= 2 ? '#667eea' : '#999', fontWeight: 'bold'}}>
                Step 2: Additional Details
              </span>
            </div>
            <div style={{background: '#e0e0e0', height: '8px', borderRadius: '10px', overflow: 'hidden'}}>
              <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                height: '100%',
                width: step === 1 ? '50%' : '100%',
                transition: 'width 0.3s'
              }}></div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                    Account Type
                  </label>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem'}}>
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, accountType: 'user'})}
                      style={{
                        padding: '1rem',
                        border: formData.accountType === 'user' ? '3px solid #667eea' : '2px solid #e0e0e0',
                        borderRadius: '15px',
                        background: formData.accountType === 'user' ? 'rgba(102, 126, 234, 0.1)' : 'white',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}
                    >
                      👤 Pet Owner
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, accountType: 'organization'})}
                      style={{
                        padding: '1rem',
                        border: formData.accountType === 'organization' ? '3px solid #667eea' : '2px solid #e0e0e0',
                        borderRadius: '15px',
                        background: formData.accountType === 'organization' ? 'rgba(102, 126, 234, 0.1)' : 'white',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}
                    >
                      🏢 NGO/Shop
                    </button>
                  </div>
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({...formData, fullName: e.target.value});
                      setErrors({...errors, fullName: ''});
                    }}
                    style={{borderColor: errors.fullName ? '#ef4444' : '#e0e0e0'}}
                  />
                  {errors.fullName && <p style={{color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem'}}>{errors.fullName}</p>}
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({...formData, email: e.target.value});
                      setErrors({...errors, email: ''});
                    }}
                    style={{borderColor: errors.email ? '#ef4444' : '#e0e0e0'}}
                  />
                  {errors.email && <p style={{color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem'}}>{errors.email}</p>}
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({...formData, phone: e.target.value});
                      setErrors({...errors, phone: ''});
                    }}
                    style={{borderColor: errors.phone ? '#ef4444' : '#e0e0e0'}}
                  />
                  {errors.phone && <p style={{color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem'}}>{errors.phone}</p>}
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={(e) => {
                      setFormData({...formData, password: e.target.value});
                      setErrors({...errors, password: ''});
                    }}
                    style={{borderColor: errors.password ? '#ef4444' : '#e0e0e0'}}
                  />
                  {errors.password && <p style={{color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem'}}>{errors.password}</p>}
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={(e) => {
                      setFormData({...formData, confirmPassword: e.target.value});
                      setErrors({...errors, confirmPassword: ''});
                    }}
                    style={{borderColor: errors.confirmPassword ? '#ef4444' : '#e0e0e0'}}
                  />
                  {errors.confirmPassword && <p style={{color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem'}}>{errors.confirmPassword}</p>}
                </div>

                <button type="button" onClick={handleNext} className="submit-btn">
                  Continue to Next Step →
                </button>
              </div>
            )}

            {step === 2 && (
              <div>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                    Complete Address
                  </label>
                  <textarea
                    placeholder="Enter your complete address"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    required
                  />
                </div>

                {formData.accountType === 'user' && (
                  <>
                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'}}>
                        <input
                          type="checkbox"
                          checked={formData.hasPet}
                          onChange={(e) => setFormData({...formData, hasPet: e.target.checked})}
                          style={{width: 'auto', margin: 0}}
                        />
                        <span style={{fontWeight: '600', color: '#333'}}>I already have a pet</span>
                      </label>
                    </div>

                    {formData.hasPet && (
                      <>
                        <div>
                          <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                            Pet Name
                          </label>
                          <input
                            type="text"
                            placeholder="What's your pet's name?"
                            value={formData.petName}
                            onChange={(e) => setFormData({...formData, petName: e.target.value})}
                          />
                        </div>

                        <div>
                          <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                            Pet Type
                          </label>
                          <select
                            value={formData.petType}
                            onChange={(e) => setFormData({...formData, petType: e.target.value})}
                          >
                            <option value="dog">🐕 Dog</option>
                            <option value="cat">🐈 Cat</option>
                            <option value="bird">🐦 Bird</option>
                            <option value="other">🐾 Other</option>
                          </select>
                        </div>

                        <div>
                          <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                            Pet Breed
                          </label>
                          <input
                            type="text"
                            placeholder="e.g., Golden Retriever, Persian"
                            value={formData.petBreed}
                            onChange={(e) => setFormData({...formData, petBreed: e.target.value})}
                          />
                        </div>
                      </>
                    )}
                  </>
                )}

                {formData.accountType === 'organization' && (
                  <>
                    <div>
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                        Organization Name
                      </label>
                      <input
                        type="text"
                        placeholder="Name of your NGO/Pet Shop"
                        value={formData.orgName}
                        onChange={(e) => setFormData({...formData, orgName: e.target.value})}
                        required
                      />
                    </div>

                    <div>
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                        Organization Type
                      </label>
                      <select
                        value={formData.orgType}
                        onChange={(e) => setFormData({...formData, orgType: e.target.value})}
                      >
                        <option value="ngo">🏛️ NGO/Animal Shelter</option>
                        <option value="shop">🏪 Pet Shop</option>
                        <option value="vet">🏥 Veterinary Clinic</option>
                        <option value="grooming">✂️ Grooming Service</option>
                      </select>
                    </div>

                    <div>
                      <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                        Registration Number
                      </label>
                      <input
                        type="text"
                        placeholder="Official registration number"
                        value={formData.registrationNumber}
                        onChange={(e) => setFormData({...formData, registrationNumber: e.target.value})}
                        required
                      />
                    </div>
                  </>
                )}

                <div style={{marginBottom: '1.5rem'}}>
                  <label style={{display: 'flex', alignItems: 'flex-start', gap: '0.5rem', cursor: 'pointer'}}>
                    <input
                      type="checkbox"
                      checked={formData.agreeTerms}
                      onChange={(e) => setFormData({...formData, agreeTerms: e.target.checked})}
                      style={{width: 'auto', margin: '0.25rem 0 0 0'}}
                      required
                    />
                    <span style={{color: '#666', fontSize: '0.9rem'}}>
                      I agree to the <a href="#" style={{color: '#667eea', textDecoration: 'none'}}>Terms & Conditions</a> and <a href="#" style={{color: '#667eea', textDecoration: 'none'}}>Privacy Policy</a>
                    </span>
                  </label>
                </div>

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                  <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    style={{
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '15px',
                      background: 'white',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}
                  >
                    ← Back
                  </button>
                  <button type="submit" className="submit-btn">
                    Create Account 🎉
                  </button>
                </div>
              </div>
            )}

            <p className="form-link">
              Already have an account? <Link to="/login">Login Here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RegistrationPage;