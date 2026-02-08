import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function HomePage() {
  const navigate = useNavigate();

  // Add scroll function
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    { title: 'Pet Adoption', icon: '🏠', desc: 'Find your perfect companion from our verified shelters and give a loving home to pets in need', path: '/adoption' },
    { title: 'Pet Donation', icon: '💝', desc: 'Support animal welfare organizations and help provide care for abandoned and rescued animals', path: '/donation' },
    { title: 'Pet Grooming', icon: '✂️', desc: 'Professional grooming services including bathing, haircuts, nail trimming and styling for all breeds', path: '/grooming' },
    { title: 'Vet Services', icon: '🏥', desc: '24/7 veterinary consultation with certified professionals for health checkups and medical advice', path: '/services' },
    { title: 'Pet Shopping', icon: '🛒', desc: 'Premium pet supplies, food, toys, accessories and healthcare products delivered to your doorstep', path: '/shopping' },
    { title: 'Emergency Care', icon: '🚨', desc: 'Immediate emergency pet ambulance service and urgent medical care available round the clock', path: '/emergency' },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      text: 'Adopted my lovely Golden Retriever through Pawfect Care. The entire process was smooth and the staff was incredibly supportive!',
      pet: 'Max - Golden Retriever'
    },
    {
      name: 'Rahul Mehta',
      location: 'Delhi',
      rating: 5,
      text: 'The grooming service is exceptional! My Persian cat looks amazing after every visit. Highly professional and caring team.',
      pet: 'Bella - Persian Cat'
    },
    {
      name: 'Anjali Patel',
      location: 'Bangalore',
      rating: 5,
      text: 'Emergency vet service saved my dog\'s life. Quick response and excellent care. Forever grateful to the Pawfect Care team!',
      pet: 'Rocky - Labrador'
    }
  ];

  return (
    <div className="page">
      <Navbar />

      {/* HERO SECTION - NEW DESIGN */}
      <section style={{
        background: 'linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)',
        padding: '5rem 2rem',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
          width: '100%',
        }}>
          <div>
            <h1 style={{
              fontSize: '3.5rem',
              fontWeight: '800',
              color: '#1a237e',
              marginBottom: '1.5rem',
              lineHeight: '1.2',
            }}>
              Professional Pet Care Services You Can Trust
            </h1>
            <p style={{
              fontSize: '1.2rem',
              color: '#5c6bc0',
              marginBottom: '2.5rem',
              lineHeight: '1.8',
            }}>
              Providing loving care for your furry family members when you can't be there. Our passionate team ensures your pets receive the attention they deserve.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
  onClick={scrollToServices}
  style={{
    padding: '1rem 2.5rem',
    background: 'linear-gradient(135deg, #574ff7ff, #2128f3ff)',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.3s',
    boxShadow: '0 6px 20px rgba(33, 33, 243, 0.3)',
  }}
  onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
>
  Our Services
</button>
<button
  onClick={() => navigate('/shopping')}
  style={{
    padding: '1rem 2.5rem',
    background: 'white',
    color: '#2133f3ff',  // ✅ Fixed - same blue as login button
    border: '2px solid #213af3ff',  // ✅ Fixed - same blue as login button
    borderRadius: '50px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.3s',
  }}
  onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
>
  Shop Now →
</button>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '150px',
              height: '150px',
              background: 'linear-gradient(135deg,blue,blue)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '1rem',
              fontWeight: '700',
              textAlign: 'center',
              boxShadow: '0 8px 25px rgba(67,160,71,0.4)',
              zIndex: 10,
            }}>
              <div>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>100%</div>
                <div style={{ fontSize: '0.9rem' }}>Satisfaction<br/>Guaranteed</div>
              </div>
            </div>

            <div style={{
              position: 'absolute',
              bottom: '30px',
              left: '-30px',
              width: '120px',
              height: '120px',
              background: 'linear-gradient(135deg, #ffa726, #ff6f00)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2.5rem',
              fontWeight: '700',
              boxShadow: '0 8px 25px rgba(255,111,0,0.4)',
              zIndex: 10,
            }}>
              24/7
            </div>

            <img
              src="https://tse3.mm.bing.net/th/id/OIP.mzfBT4AlqPUwwZ007nbAAgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Cute cat"
              style={{
                width: '100%',
                height: '500px',
                objectFit: 'cover',
                borderRadius: '30px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              }}
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background:'linear-gradient(135deg,light blue)', padding: '3rem 2rem' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            textAlign: 'center',
          }}
        >
          <div style={{
            background: 'rgba(255,255,255,0.15)',
            padding: '1.5rem 1rem',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(255,255,255,0.2)',
            transition: 'transform 0.3s ease',
            cursor: 'pointer',
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <h2 style={{ fontSize: '2.5rem', color: 'white', fontWeight: '800', marginBottom: '0.25rem', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>50,000+</h2>
            <p style={{ fontSize: '0.95rem', color: 'white', fontWeight: '500', opacity: 0.9 }}>Happy Pet Parents</p>
          </div>
          
          <div style={{
            background: 'rgba(255,255,255,0.15)',
            padding: '1.5rem 1rem',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(255,255,255,0.2)',
            transition: 'transform 0.3s ease',
            cursor: 'pointer',
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <h2 style={{ fontSize: '2.5rem', color: 'white', fontWeight: '800', marginBottom: '0.25rem', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>10,000+</h2>
            <p style={{ fontSize: '0.95rem', color: 'white', fontWeight: '500', opacity: 0.9 }}>Pets Adopted</p>
          </div>
          
          <div style={{
            background: 'rgba(255,255,255,0.15)',
            padding: '1.5rem 1rem',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(255,255,255,0.2)',
            transition: 'transform 0.3s ease',
            cursor: 'pointer',
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <h2 style={{ fontSize: '2.5rem', color: 'white', fontWeight: '800', marginBottom: '0.25rem', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>500+</h2>
            <p style={{ fontSize: '0.95rem', color: 'white', fontWeight: '500', opacity: 0.9 }}>Verified Vets</p>
          </div>
          
          <div style={{
            background: 'rgba(255,255,255,0.15)',
            padding: '1.5rem 1rem',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(255,255,255,0.2)',
            transition: 'transform 0.3s ease',
            cursor: 'pointer',
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <h2 style={{ fontSize: '2.5rem', color: 'white', fontWeight: '800', marginBottom: '0.25rem', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>24/7</h2>
            <p style={{ fontSize: '0.95rem', color: 'white', fontWeight: '500', opacity: 0.9 }}>Customer Support</p>
          </div>
        </div>
      </section>

      {/* SERVICES - WITH DETAILED DESCRIPTIONS */}
      <section id="services" style={{ padding: '5rem 2rem', background: '#fafbff' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem', textAlign: 'center', color: '#2d3748' }}>Our Services</h2>
        <p style={{ fontSize: '1.1rem', color: '#718096', marginBottom: '4rem', textAlign: 'center' }}>Comprehensive pet care solutions tailored to meet all your furry friend's needs</p>

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
        }}>
          {services.map((service, index) => (
            <div
              key={index}
              onClick={() => navigate(service.path)}
              style={{
                background: 'white',
                padding: '2.5rem 2rem',
                borderRadius: '20px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                border: '2px solid transparent',
                display: 'flex',
                flexDirection: 'column',
                minHeight: '280px',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(102,126,234,0.2)';
                e.currentTarget.style.borderColor = '#667eea';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>{service.icon}</div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '0.75rem', color: '#2d3748' }}>{service.title}</h3>
              <p style={{ fontSize: '0.95rem', color: '#718096', lineHeight: '1.7', flex: '1' }}>{service.desc}</p>
              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                <span style={{ color: '#667eea', fontWeight: '600', fontSize: '0.9rem' }}>Learn More →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" style={{ background: 'lavender', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1.5rem', color: '#362ca9ff' }}>About Pawfect Care</h2>
              <p style={{ fontSize: '1.1rem', color: '#0a2b87ff', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                Pawfect Care is India's most comprehensive pet care platform, dedicated to providing exceptional services for your beloved companions. With years of experience and a team of certified professionals, we ensure your pets receive the highest quality care they deserve.
              </p>
              <p style={{ fontSize: '1.1rem', color: '#0a2b87ff', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                From routine check-ups to emergency care, grooming to adoption, we offer a complete range of services under one roof. Our state-of-the-art facilities and compassionate staff make us the trusted choice for pet parents across the country.
              </p>
              <button
                onClick={() => navigate('/services')}
                style={{
                  padding: '1rem 2rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  background: 'linear-gradient(135deg, #6699eaff 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease',
                  marginTop: '1rem',
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                Explore All Services
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ background: '#f0f4ff', padding: '2rem 1.5rem', borderRadius: '15px', textAlign: 'center' }}>
                <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#667eea', marginBottom: '0.5rem' }}>10+</h3>
                <p style={{ fontSize: '1rem', color: '#718096', fontWeight: '600' }}>Years Experience</p>
              </div>
              <div style={{ background: '#f0fff4', padding: '2rem 1.5rem', borderRadius: '15px', textAlign: 'center' }}>
                <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#48bb78', marginBottom: '0.5rem' }}>5000+</h3>
                <p style={{ fontSize: '1rem', color: '#718096', fontWeight: '600' }}>Happy Pets</p>
              </div>
              <div style={{ background: '#fef5f7', padding: '2rem 1.5rem', borderRadius: '15px', textAlign: 'center' }}>
                <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#f56565', marginBottom: '0.5rem' }}>50+</h3>
                <p style={{ fontSize: '1rem', color: '#718096', fontWeight: '600' }}>Expert Staff</p>
              </div>
              <div style={{ background: '#fff5f5', padding: '2rem 1.5rem', borderRadius: '15px', textAlign: 'center' }}>
                <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ed8936', marginBottom: '0.5rem' }}>100%</h3>
                <p style={{ fontSize: '1rem', color: '#718096', fontWeight: '600' }}>Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" style={{ background: '#f7f4faff', padding: '5rem 2rem' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem', textAlign: 'center', color: '#2d3748' }}>What Pet Parents Say</h2>
        <p style={{ fontSize: '1.1rem', color: '#718096', marginBottom: '4rem', textAlign: 'center' }}>Real stories from our happy customers</p>

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
        }}>
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              style={{
                background: 'white',
                padding: '2.5rem',
                borderRadius: '20px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.12)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
              }}
            >
              <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} style={{ color: '#d9d37eff', fontSize: '1.2rem' }}>★</span>
                ))}
              </div>
              <p style={{ fontSize: '1rem', color: '#d97e92ff', marginBottom: '1.5rem', lineHeight: '1.7', fontStyle: 'italic' }}>
                "{testimonial.text}"
              </p>
              <div style={{ borderTop: '2px solid #f0e2eeff', paddingTop: '1rem' }}>
                <p style={{ fontSize: '1.1rem', fontWeight: '700', color: '#2d3748', marginBottom: '0.25rem' }}>{testimonial.name}</p>
                <p style={{ fontSize: '0.9rem', color: '#967188ff' }}>{testimonial.pet}</p>
                <p style={{ fontSize: '0.85rem', color: '#a3c0a0ff', marginTop: '0.25rem' }}>📍 {testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PETS GALLERY */}
      <section style={{ background: 'white', padding: '4rem 2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem', textAlign: 'center' }}>Happy Tails 📸</h2>
        <p style={{ fontSize: '1rem', color: '#666', marginBottom: '3rem', textAlign: 'center' }}>Meet some of our successfully adopted pets</p>
        
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          <div style={{
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease',
            cursor: 'pointer',
          }}>
            <img
              src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e"
              alt="Happy Dog"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <div style={{ padding: '1rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>Max</h4>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Adopted in Mumbai</p>
            </div>
          </div>

          <div style={{
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease',
            cursor: 'pointer',
          }}>
            <img
              src="https://images.unsplash.com/photo-1574158622682-e40e69881006"
              alt="Happy Cat"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <div style={{ padding: '1rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>Bella</h4>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Adopted in Delhi</p>
            </div>
          </div>

          <div style={{
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease',
            cursor: 'pointer',
          }}>
            <img
              src="https://images.unsplash.com/photo-1587300003388-59208cc962cb"
              alt="Happy Puppy"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <div style={{ padding: '1rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>Rocky</h4>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Adopted in Bangalore</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{ background: 'white', padding: '5rem 2rem' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '4rem', textAlign: 'center', color: '#2d3748' }}>Why Choose Pawfect Care?</h2>

        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
          }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '2.5rem 2rem',
            borderRadius: '20px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(102,126,234,0.3)',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>Verified Partners</h3>
            <p style={{ fontSize: '1rem', opacity: 0.95, lineHeight: '1.6' }}>Trusted shelters, vets & groomers</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            padding: '2.5rem 2rem',
            borderRadius: '20px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(240,147,251,0.3)',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚚</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>Fast Service</h3>
            <p style={{ fontSize: '1rem', opacity: 0.95, lineHeight: '1.6' }}>Quick delivery & instant bookings</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            padding: '2.5rem 2rem',
            borderRadius: '20px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(79,172,254,0.3)',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💖</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>Pet First</h3>
            <p style={{ fontSize: '1rem', opacity: 0.95, lineHeight: '1.6' }}>Animal welfare always comes first</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero" style={{ padding: '4rem 2rem' }}>
        <div className="hero-content">
          <h2 className="hero-title">Ready to Begin?</h2>
          <p className="hero-description">
            Join thousands of happy pet parents today
          </p>
          <button className="hero-btn" onClick={() => navigate('/register')}>
            Create Account
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Pawfect Care</h3>
            <p>Your trusted pet care platform</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <p onClick={() => navigate('/adoption')}>Adoption</p>
            <p onClick={() => navigate('/shopping')}>Shopping</p>
            <p onClick={() => navigate('/grooming')}>Grooming</p>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: patelayesha2005@gmail.com</p>
            <p>Phone: +91 7039952594</p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2024 Pawfect Care. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default HomePage;