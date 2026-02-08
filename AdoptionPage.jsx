import React, { useState } from 'react';
import Navbar from '../components/Navbar';

function AdoptionPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);
  const [filter, setFilter] = useState('all');
  const [breedFilter, setBreedFilter] = useState('all');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    occupation: '',
    experience: '',
    reason: '',
    homeType: 'apartment',
    hasYard: false,
    emergencyContact: '',
    emergencyPhone: ''
  });

  const pets = [
    { 
      id: 1, 
      name: 'Max', 
      breed: 'Golden Retriever', 
      age: '2 years', 
      gender: 'Male',
      desc: 'Friendly and playful dog, great with children',
      type: 'dog',
      image: 'https://th.bing.com/th/id/R.bc1ee0c5840702787f479f4f2442c011?rik=4PcizQ71FTyKHQ&riu=http%3a%2f%2f1.bp.blogspot.com%2f-z28h0RytFkI%2fTzbAe1iYTaI%2fAAAAAAAAAEk%2fwIwS8jwia9A%2fs1600%2fgolden_retriever_wallpaper.jpg&ehk=BzPJAmZ6KHzs4BkdP2fbGyD9ytzTJ5EEuAK0P5FPVsE%3d&risl=&pid=ImgRaw&r=0',
      vaccinated: true,
      trained: true
    },
    { 
      id: 2, 
      name: 'Bella', 
      breed: 'Persian Cat', 
      age: '1 year', 
      gender: 'Female',
      desc: 'Calm and loving cat, perfect for apartments',
      type: 'cat',
      image: 'https://tse4.mm.bing.net/th/id/OIP.LoeYq9YnlIsDdEWbBL6kUQHaFk?rs=1&pid=ImgDetMain&o=7&rm=3',
      vaccinated: true,
      trained: false
    },
    { 
      id: 3, 
      name: 'Rocky', 
      breed: 'German Shepherd', 
      age: '3 years', 
      gender: 'Male',
      desc: 'Loyal and protective, excellent guard dog',
      type: 'dog',
      image: 'https://tse4.mm.bing.net/th/id/OIP.8XijXIofMWByflLAeEiUAQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
      vaccinated: true,
      trained: true
    },
    { 
      id: 4, 
      name: 'Whiskers', 
      breed: 'Siamese Cat', 
      age: '6 months', 
      gender: 'Male',
      desc: 'Playful kitten, loves to explore',
      type: 'cat',
      image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400&h=300&fit=crop',
      vaccinated: true,
      trained: false
    },
    { 
      id: 5, 
      name: 'Bruno', 
      breed: 'Labrador', 
      age: '1.5 years', 
      gender: 'Male',
      desc: 'Energetic and smart, loves outdoor activities',
      type: 'dog',
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      vaccinated: true,
      trained: true
    },
    { 
      id: 6, 
      name: 'Luna', 
      breed: 'Husky', 
      age: '2 years', 
      gender: 'Female',
      desc: 'Beautiful blue eyes, very friendly',
      type: 'dog',
      image: 'https://images.unsplash.com/photo-1568393691622-c7ba131d63b4?w=400&h=300&fit=crop',
      vaccinated: true,
      trained: true
    },
    {
      id: 7,
      name: 'Mittens',
      breed: 'British Shorthair',
      age: '3 years',
      gender: 'Female',
      desc: 'Gentle and affectionate, loves cuddles',
      type: 'cat',
      image: 'https://tse1.mm.bing.net/th/id/OIP.IVH14nlmryhHM5z_l-8kiwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
      vaccinated: true,
      trained: false
    },
    {
      id: 8,
      name: 'Charlie',
      breed: 'Beagle',
      age: '4 years',
      gender: 'Male',
      desc: 'Happy and curious, great family dog',
      type: 'dog',
      image: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400&h=300&fit=crop',
      vaccinated: true,
      trained: true
    }
  ];

  // Get unique breeds based on selected pet type
  const getAvailableBreeds = () => {
    if (filter === 'all') return [];
    const breedsSet = new Set(
      pets.filter(p => p.type === filter).map(p => p.breed)
    );
    return Array.from(breedsSet).sort();
  };

  // Filter pets by type and breed
  const filteredPets = pets.filter(pet => {
    const typeMatch = filter === 'all' || pet.type === filter;
    const breedMatch = breedFilter === 'all' || pet.breed === breedFilter;
    return typeMatch && breedMatch;
  });

  // Reset breed filter when pet type changes
  const handleTypeFilterChange = (newFilter) => {
    setFilter(newFilter);
    setBreedFilter('all');
  };

  const handleAdoptClick = (pet) => {
    setSelectedPet(pet);
    setShowForm(true);
  };

  const sendEmailConfirmation = async (adoptionData) => {
    try {
      console.log("📧 Sending adoption confirmation email...");
      
      const confirmationDetails = `
Your adoption application has been received! 🐾

Pet Details:
• Name: ${selectedPet.name}
• Breed: ${selectedPet.breed}
• Age: ${selectedPet.age}
• Gender: ${selectedPet.gender}

Your Information:
• Name: ${adoptionData.name}
• Email: ${adoptionData.email}
• Phone: ${adoptionData.phone}
• Address: ${adoptionData.address}
• City: ${adoptionData.city}
• State: ${adoptionData.state}
• ZIP Code: ${adoptionData.zipCode}
• Occupation: ${adoptionData.occupation}
• Home Type: ${adoptionData.homeType}
• Has Yard: ${adoptionData.hasYard ? 'Yes' : 'No'}
• Emergency Contact: ${adoptionData.emergencyContact}
• Emergency Phone: ${adoptionData.emergencyPhone}

Next Steps:
1. Our team will review your application within 24-48 hours
2. We'll schedule a home visit if approved
3. You'll meet ${selectedPet.name} before final adoption
4. We provide 3 months free vet consultation

Thank you for choosing to adopt! 💙
`;

      const emailData = {
        service_id: 'service_ejtrq4c',
        template_id: 'template_gb7c3uy',
        user_id: 'AgNGNpi5Cx7zL1ujU',
        template_params: {
          to_email: adoptionData.email,
          user_name: adoptionData.name,
          user_email: adoptionData.email,
          order_details: confirmationDetails
        }
      };

      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData)
      });

      if (response.ok) {
        console.log("✅ Adoption confirmation email sent!");
        return true;
      } else {
        console.error("❌ Email failed:", await response.text());
        return false;
      }
    } catch (error) {
      console.error("❌ Email error:", error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      pet_name: selectedPet.name,
      pet_breed: selectedPet.breed,
      pet_type: selectedPet.type,
      ...formData
    };

    try {
      const response = await fetch('http://localhost:5000/api/adopt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (response.ok) {
        console.log("✅ Adoption application saved to database");
        
        const emailSent = await sendEmailConfirmation(data);
        
        if (emailSent) {
          alert(`🎉 Adoption Application Submitted Successfully!\n\n✅ Confirmation email sent to ${formData.email}\n\nWe'll contact you within 24-48 hours to discuss the next steps for adopting ${selectedPet.name}!`);
        } else {
          alert(`🎉 Adoption Application Submitted!\n\n⚠️ Email notification failed, but your application is saved.\n\nWe'll contact you within 24-48 hours about ${selectedPet.name}!`);
        }
        
        setShowForm(false);
        setFormData({ 
          name: '', 
          email: '', 
          phone: '', 
          address: '',
          city: '',
          state: '',
          zipCode: '',
          occupation: '',
          experience: '', 
          reason: '', 
          homeType: 'apartment', 
          hasYard: false,
          emergencyContact: '',
          emergencyPhone: ''
        });
      } else {
        alert("Error: " + (result.error || "Something went wrong"));
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="page">
      <Navbar />
      <div className="content-container">
        <h1 className="page-title">🏠 Pet Adoption</h1>
        <p className="page-subtitle">Find your perfect companion and give them a loving home</p>
        
        {!showForm ? (
          <>
            {/* Filter Buttons */}
            <div className="category-filter">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => handleTypeFilterChange('all')}
              >
                All Pets
              </button>
              <button 
                className={`filter-btn ${filter === 'dog' ? 'active' : ''}`}
                onClick={() => handleTypeFilterChange('dog')}
              >
                🐕 Dogs
              </button>
              <button 
                className={`filter-btn ${filter === 'cat' ? 'active' : ''}`}
                onClick={() => handleTypeFilterChange('cat')}
              >
                🐈 Cats
              </button>
            </div>

            {/* Breed Filter Dropdown - VISIBLE */}
            {filter !== 'all' && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '2rem',
                padding: '1.5rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '15px',
                boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)'
              }}>
                <label style={{
                  color: 'white',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                  🔍 Filter by Breed:
                </label>
                <select
                  value={breedFilter}
                  onChange={(e) => setBreedFilter(e.target.value)}
                  style={{
                    padding: '0.85rem 2rem',
                    fontSize: '1.05rem',
                    borderRadius: '30px',
                    border: '3px solid white',
                    background: 'white',
                    color: '#333',
                    cursor: 'pointer',
                    minWidth: '280px',
                    fontWeight: '600',
                    outline: 'none',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                  <option value="all">✨ All Breeds</option>
                  {getAvailableBreeds().map(breed => (
                    <option key={breed} value={breed}>🐾 {breed}</option>
                  ))}
                </select>
                <span style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: '600'
                }}>
                  {filteredPets.length} {filteredPets.length === 1 ? 'pet' : 'pets'} found
                </span>
              </div>
            )}

            <div className="cards-grid">
              {filteredPets.map(pet => (
                <div key={pet.id} className="pet-card" style={{overflow: 'hidden'}}>
                  <img 
                    src={pet.image} 
                    alt={pet.name}
                    style={{
                      width: '100%',
                      height: '250px',
                      objectFit: 'cover'
                    }}
                  />
                  <div className="pet-card-content">
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem'}}>
                      <h3 style={{margin: 0}}>{pet.name}</h3>
                      <span style={{
                        background: pet.gender === 'Male' ? '#3b82f6' : '#ec4899',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold'
                      }}>
                        {pet.gender}
                      </span>
                    </div>
                    <p className="pet-breed">{pet.breed}</p>
                    <p className="pet-age">📅 Age: {pet.age}</p>
                    <p className="pet-desc">{pet.desc}</p>
                    
                    <div style={{
                      display: 'flex',
                      gap: '0.5rem',
                      marginBottom: '1rem',
                      flexWrap: 'wrap'
                    }}>
                      {pet.vaccinated && (
                        <span style={{
                          background: '#10b981',
                          color: 'white',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '15px',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}>
                          ✓ Vaccinated
                        </span>
                      )}
                      {pet.trained && (
                        <span style={{
                          background: '#8b5cf6',
                          color: 'white',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '15px',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}>
                          ✓ Trained
                        </span>
                      )}
                    </div>

                    <button className="card-btn" onClick={() => handleAdoptClick(pet)}>
                      ❤️ Adopt {pet.name}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Adoption Info Section */}
            <div style={{
              marginTop: '4rem',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '3rem',
              backdropFilter: 'blur(20px)'
            }}>
              <h3 style={{fontSize: '2rem', marginBottom: '2rem', color: '#333', textAlign: 'center'}}>
                🌟 Why Adopt from Pet Desk?
              </h3>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem'}}>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>✓</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Health Certified</h4>
                  <p style={{color: '#666'}}>All pets are vaccinated and health-checked</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💝</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Post-Adoption Support</h4>
                  <p style={{color: '#666'}}>Free vet consultation for 3 months</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🏠</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Home Visit</h4>
                  <p style={{color: '#666'}}>Meet the pet before final decision</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📱</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Lifetime Support</h4>
                  <p style={{color: '#666'}}>24/7 guidance for pet care</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="form-container" style={{padding: '2rem 0'}}>
            <div className="form-card">
              
              {/* Selected Pet Summary Section - Display Only */}
              <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '2rem',
                margin: '-2rem -2rem 2rem -2rem',
                borderRadius: '20px 20px 0 0'
              }}>
                <h3 style={{
                  textAlign: 'center',
                  fontSize: '1.5rem',
                  marginBottom: '1.5rem',
                  fontWeight: '700'
                }}>
                  🐾 You are applying to adopt
                </h3>
                
                <div style={{
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    marginBottom: '1rem'
                  }}>
                    <img 
                      src={selectedPet.image} 
                      alt={selectedPet.name}
                      style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '4px solid white',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                      }}
                    />
                    <div style={{flex: 1}}>
                      <h2 style={{
                        fontSize: '2rem',
                        margin: '0 0 0.5rem 0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        {selectedPet.name}
                        <span style={{
                          background: selectedPet.gender === 'Male' ? '#3b82f6' : '#ec4899',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '20px',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}>
                          {selectedPet.gender}
                        </span>
                      </h2>
                      <p style={{margin: '0.25rem 0', fontSize: '1.1rem'}}>
                        <strong>🐾 Breed:</strong> {selectedPet.breed}
                      </p>
                      <p style={{margin: '0.25rem 0', fontSize: '1.1rem'}}>
                        <strong>📅 Age:</strong> {selectedPet.age}
                      </p>
                    </div>
                  </div>
                  
                  <div style={{
                    background: 'rgba(255,255,255,0.2)',
                    padding: '0.75rem',
                    borderRadius: '10px',
                    textAlign: 'center',
                    fontSize: '1rem',
                    fontWeight: '600'
                  }}>
                    ❤️ Yes, I'm applying to adopt {selectedPet.name}!
                  </div>
                </div>
              </div>

              <div onSubmit={handleSubmit}>
                
                {/* Applicant Information Section */}
                <div className="form-section">
                  <h3 style={{
                    fontSize: '1.3rem',
                    color: '#333',
                    marginBottom: '1rem',
                    paddingBottom: '0.5rem',
                    borderBottom: '2px solid #667eea'
                  }}>
                    👤 Applicant Information
                  </h3>
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                    <input
                      type="email"
                      placeholder="Email Address *"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Occupation *"
                    value={formData.occupation}
                    onChange={(e) => setFormData({...formData, occupation: e.target.value})}
                    required
                  />
                </div>

                {/* Residential Address Section */}
                <div className="form-section">
                  <h3 style={{
                    fontSize: '1.3rem',
                    color: '#333',
                    marginBottom: '1rem',
                    paddingBottom: '0.5rem',
                    borderBottom: '2px solid #667eea'
                  }}>
                    🏠 Residential Address
                  </h3>
                  <textarea
                    placeholder="Street Address *"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    required
                    rows={2}
                  />
                  <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1rem'}}>
                    <input
                      type="text"
                      placeholder="City *"
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="State *"
                      value={formData.state}
                      onChange={(e) => setFormData({...formData, state: e.target.value})}
                      required
                    />
                    <input
                      type="text"
                      placeholder="ZIP Code *"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Living Situation</h3>
                  <select
                    value={formData.homeType}
                    onChange={(e) => setFormData({...formData, homeType: e.target.value})}
                    required
                  >
                    <option value="apartment">🏢 Apartment</option>
                    <option value="house">🏠 Independent House</option>
                    <option value="villa">🏡 Villa</option>
                  </select>

                  <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem'}}>
                    <input
                      type="checkbox"
                      checked={formData.hasYard}
                      onChange={(e) => setFormData({...formData, hasYard: e.target.checked})}
                      style={{width: 'auto', margin: 0}}
                    />
                    <span>I have a yard/garden</span>
                  </label>
                </div>

                {/* Emergency Contact Section */}
                <div className="form-section">
                  <h3 style={{
                    fontSize: '1.3rem',
                    color: '#333',
                    marginBottom: '1rem',
                    paddingBottom: '0.5rem',
                    borderBottom: '2px solid #667eea'
                  }}>
                    🆘 Emergency Contact
                  </h3>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                    <input
                      type="text"
                      placeholder="Emergency Contact Name *"
                      value={formData.emergencyContact}
                      onChange={(e) => setFormData({...formData, emergencyContact: e.target.value})}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Emergency Contact Phone *"
                      value={formData.emergencyPhone}
                      onChange={(e) => setFormData({...formData, emergencyPhone: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Pet Experience</h3>
                  <textarea
                    placeholder="Tell us about your experience with pets (if any) *"
                    value={formData.experience}
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    required
                  />
                  <textarea
                    placeholder="Why do you want to adopt this pet? *"
                    value={formData.reason}
                    onChange={(e) => setFormData({...formData, reason: e.target.value})}
                    required
                  />
                </div>

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                  <button 
                    type="button" 
                    className="submit-btn" 
                    style={{background: '#6c757d'}}
                    onClick={() => setShowForm(false)}
                  >
                    ← Back
                  </button>
                  <button type="submit" className="submit-btn" onClick={handleSubmit}>
                    Submit Application 🎉
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdoptionPage;