import React, { useState } from 'react';
import Navbar from '../components/Navbar';

function EmergencyPage() {
  const [location, setLocation] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const handleEmergencyCall = () => {
    if (!location) {
      alert('Please enter your location first!');
      return;
    }
    setShowConfirm(true);
    setTimeout(() => {
      alert(`🚨 Emergency Ambulance Dispatched!\n\nLocation: ${location}\nETA: 15-20 minutes\nContact: +91 98765 00000\n\nEmergency ID: #EM${Date.now()}\n\nStay calm! Our team is on the way!`);
      setShowConfirm(false);
      setLocation('');
    }, 2000);
  };

  const emergencyContacts = [
    { 
      name: 'Pet Emergency Ambulance', 
      number: '+91 98765 00000',
      available: '24/7',
      type: 'ambulance',
      icon: '🚑'
    },
    { 
      name: 'Blue Cross Animal Welfare', 
      number: '+91 98765 00001',
      available: '24/7',
      type: 'rescue',
      icon: '🆘'
    },
    { 
      name: 'Animal Helpline Mumbai', 
      number: '+91 98765 00002',
      available: '9 AM - 9 PM',
      type: 'helpline',
      icon: '📞'
    },
    {
      name: 'Poison Control Center',
      number: '+91 98765 00003',
      available: '24/7',
      type: 'poison',
      icon: '☠️'
    },
    {
      name: 'Emergency Vet Clinic',
      number: '+91 98765 00004',
      available: '24/7',
      type: 'vet',
      icon: '🏥'
    }
  ];

  const commonEmergencies = [
    {
      title: 'Poisoning',
      icon: '☠️',
      symptoms: 'Vomiting, drooling, seizures, weakness',
      action: 'Call poison control immediately. Do NOT induce vomiting unless told to.',
      color: '#ef4444'
    },
    {
      title: 'Choking',
      icon: '😵',
      symptoms: 'Difficulty breathing, pawing at mouth, blue gums',
      action: 'Check airway, perform Heimlich if trained. Rush to vet immediately.',
      color: '#f59e0b'
    },
    {
      title: 'Trauma/Injury',
      icon: '🩹',
      symptoms: 'Bleeding, broken bones, unconsciousness',
      action: 'Apply pressure to wounds. Keep pet warm and still. Transport carefully.',
      color: '#dc2626'
    },
    {
      title: 'Heatstroke',
      icon: '🔥',
      symptoms: 'Heavy panting, drooling, rapid heartbeat',
      action: 'Move to shade, cool with wet towels. Offer water. Seek vet care.',
      color: '#fb923c'
    },
    {
      title: 'Seizure',
      icon: '⚡',
      symptoms: 'Uncontrolled shaking, loss of consciousness',
      action: 'Keep pet safe from harm. Time the seizure. Contact vet after it stops.',
      color: '#8b5cf6'
    },
    {
      title: 'Difficulty Breathing',
      icon: '💨',
      symptoms: 'Gasping, blue tongue, extreme distress',
      action: 'This is life-threatening. Rush to emergency vet immediately.',
      color: '#3b82f6'
    }
  ];

  return (
    <div className="page">
      <Navbar />
      <div className="content-container">
        {/* Emergency Header - Animated */}
        <div style={{
          background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
          borderRadius: '20px',
          padding: '3rem',
          textAlign: 'center',
          marginBottom: '3rem',
          boxShadow: '0 10px 40px rgba(220, 38, 38, 0.3)',
          animation: 'pulse 2s infinite'
        }}>
          <div style={{fontSize: '5rem', marginBottom: '1rem', animation: 'pulse 1.5s infinite'}}>
            🚨
          </div>
          <h1 style={{fontSize: '3rem', color: 'white', marginBottom: '0.5rem', fontWeight: '900'}}>
            Pet Emergency Services
          </h1>
          <p style={{fontSize: '1.3rem', color: 'rgba(255,255,255,0.95)', marginBottom: '2rem'}}>
            24/7 Emergency Support • Fast Response • Expert Care
          </p>

          {/* Emergency Call Section */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '15px',
            padding: '2rem',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <h3 style={{color: '#dc2626', marginBottom: '1rem', fontSize: '1.3rem'}}>
              🚑 Call Emergency Ambulance Now
            </h3>
            <input
              type="text"
              placeholder="Enter your current location *"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: '1rem',
                marginBottom: '1rem'
              }}
            />
            <button 
              onClick={handleEmergencyCall}
              disabled={showConfirm}
              style={{
                background: showConfirm ? '#9ca3af' : 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
                color: 'white',
                border: 'none',
                padding: '1.5rem 3rem',
                fontSize: '1.3rem',
                borderRadius: '50px',
                cursor: showConfirm ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
                width: '100%',
                transition: 'all 0.3s',
                boxShadow: '0 4px 15px rgba(220, 38, 38, 0.4)'
              }}
            >
              {showConfirm ? '📡 Dispatching Ambulance...' : '🚑 Request Emergency Ambulance'}
            </button>
            <p style={{color: '#666', fontSize: '0.85rem', marginTop: '1rem'}}>
              Average response time: 15-20 minutes
            </p>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '3rem',
          backdropFilter: 'blur(20px)',
          marginBottom: '3rem',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            color: '#333',
            marginBottom: '0.5rem',
            textAlign: 'center'
          }}>
            📞 Emergency Contact Numbers
          </h2>
          <p style={{textAlign: 'center', color: '#666', marginBottom: '2rem', fontSize: '1.1rem'}}>
            Save these numbers for quick access
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {emergencyContacts.map((contact, idx) => (
              <div key={idx} style={{
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                padding: '2rem',
                borderRadius: '15px',
                borderLeft: '5px solid #667eea',
                transition: 'all 0.3s'
              }}>
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>
                  {contact.icon}
                </div>
                <h3 style={{color: '#333', marginBottom: '0.5rem', fontSize: '1.3rem'}}>
                  {contact.name}
                </h3>
                <a 
                  href={`tel:${contact.number}`}
                  style={{
                    color: '#667eea',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    display: 'block',
                    marginBottom: '0.5rem'
                  }}
                >
                  {contact.number}
                </a>
                <div style={{
                  background: contact.available.includes('24/7') ? '#10b981' : '#f59e0b',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  display: 'inline-block',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}>
                  {contact.available}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Common Emergencies Guide */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '3rem',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            color: '#333',
            marginBottom: '0.5rem',
            textAlign: 'center'
          }}>
            ⚠️ Common Pet Emergencies
          </h2>
          <p style={{textAlign: 'center', color: '#666', marginBottom: '3rem', fontSize: '1.1rem'}}>
            Quick guide for immediate action
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem'
          }}>
            {commonEmergencies.map((emergency, idx) => (
              <div key={idx} style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '15px',
                borderTop: `5px solid ${emergency.color}`,
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{fontSize: '3rem'}}>{emergency.icon}</div>
                  <h3 style={{color: emergency.color, fontSize: '1.5rem', fontWeight: '800'}}>
                    {emergency.title}
                  </h3>
                </div>

                <div style={{marginBottom: '1rem'}}>
                  <div style={{
                    color: '#667eea',
                    fontWeight: '700',
                    fontSize: '0.9rem',
                    marginBottom: '0.5rem'
                  }}>
                    🔍 Symptoms:
                  </div>
                  <p style={{color: '#666', lineHeight: '1.6', fontSize: '0.95rem'}}>
                    {emergency.symptoms}
                  </p>
                </div>

                <div>
                  <div style={{
                    color: '#10b981',
                    fontWeight: '700',
                    fontSize: '0.9rem',
                    marginBottom: '0.5rem'
                  }}>
                    ✓ Immediate Action:
                  </div>
                  <p style={{
                    color: '#333',
                    lineHeight: '1.6',
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    background: 'rgba(16, 185, 129, 0.1)',
                    padding: '0.75rem',
                    borderRadius: '8px'
                  }}>
                    {emergency.action}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* First Aid Tips */}
        <div style={{
          marginTop: '3rem',
          background:'linear-gradient(135deg, #7d4effff, #785cf6ff)',
          borderRadius: '20px',
          padding: '2.5rem',
          border: '3px solid #1045b9ff'
        }}>
          <h3 style={{
            fontSize: '2rem',
            color: '#966105ff',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            🩹 Basic First Aid Tips
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            <div>
              <h4 style={{color: '#960505ff', marginBottom: '0.5rem'}}>✓ Stay Calm</h4>
              <p style={{color: '#182e17ff', fontSize: '0.95rem'}}>
                Your pet can sense your anxiety. Stay calm to help them feel safe.
              </p>
            </div>
            <div>
              <h4 style={{color: '#960505ff', marginBottom: '0.5rem'}}>✓ Keep First Aid Kit</h4>
              <p style={{color: '#182e17ff', fontSize: '0.95rem'}}>
                Have bandages, gauze, antiseptic, and emergency numbers ready.
              </p>
            </div>
            <div>
              <h4 style={{color: '#960505ff', marginBottom: '0.5rem'}}>✓ Call Ahead</h4>
              <p style={{color: '#182e17ff', fontSize: '0.95rem'}}>
                Alert the vet before arriving so they can prepare for treatment.
              </p>
            </div>
            <div>
              <h4 style={{color: '#960505ff', marginBottom: '0.5rem'}}>✓ Safe Transport</h4>
              <p style={{color: '#182e17ff', fontSize: '0.95rem'}}>
                Use a carrier or blanket. Minimize movement if injury suspected.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmergencyPage;