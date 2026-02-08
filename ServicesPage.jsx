import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

function ServicesPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [advancedFilters, setAdvancedFilters] = useState({
    minRating: 0,
    emergencyOnly: false,
    priceRange: 'all',
    availability: 'all'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    petName: '',
    petType: 'dog',
    petAge: '',
    date: '',
    time: '',
    reason: '',
    urgency: 'routine'
  });

  const services = [
    { 
      id: 1, 
      name: 'Dr Makarand Chavan\'s Dogs & Cats Veterinary Clinic', 
      address: 'Matoshree Tower, Shop no1, Padmabai Thakkar Rd, Kasaravadi, Dadar, w, Maharashtra 400016', 
      contact: '02224380756', 
      type: 'vet',
      image: 'https://lh3.googleusercontent.com/p/AF1QipPV0NghF4shhPR9qqV6T_DOMHZf1EW6prTGc6u3=w408-h272-k-no',
      rating: 4.8,
      reviews: 245,
      specialties: ['General Surgery', 'Dental Care', 'Vaccination & Immunization'],
      hours: 'Open 24/7 - Emergency Services Available',
      price: '₹500-2000',
      consultationFee: '₹500',
      yearsExperience: 15,
      verified: true,
      certification: 'BVSc, MVSc (Surgery)',
      availability: 'Available Today',
      emergencySupport: true,
      mapLink: 'https://maps.app.goo.gl/4iUnPHq6gtPUxzoV7',
      coordinates: { lat: 19.1368, lng: 72.8266 },
      testimonials: [
        { name: 'Priya Mehta', rating: 5, text: 'Dr. Sharma saved my dog\'s life during an emergency at midnight. Highly professional and caring staff!', date: 'Jan 2026' },
        { name: 'Rahul Kapoor', rating: 5, text: 'Best veterinary clinic in Mumbai. My cat feels comfortable here and the facilities are top-notch.', date: 'Dec 2025' }
      ]
    },
    { 
      id: 2, 
      name: 'Pet Care Hospital & Diagnostic Center', 
      address: 'Shop 3/4, CHS Ltd, Off Veera Desai Rd, near Decathlon Store, Mhada Colony, Jeevan Nagar, Andheri West, Mumbai, Maharashtra 400053', 
      contact: '02246008501', 
      type: 'vet',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop',
      
      rating: 4.9,
      reviews: 380,
      specialties: ['Cardiology', 'Orthopedic Surgery', 'Advanced Neurology', 'Digital X-Ray'],
      hours: 'Monday-Saturday: 9:00 AM - 9:00 PM',
      price: '₹800-3500',
      consultationFee: '₹800',
      yearsExperience: 20,
      verified: true,
      certification: 'BVSc, PhD (Cardiology), ECVIM-CA',
      availability: 'Limited Slots',
      emergencySupport: false,
      mapLink: 'https://maps.app.goo.gl/QML7rd6TTVW4HTE4A',
      coordinates: { lat: 19.0653, lng: 72.8691 },
      testimonials: [
        { name: 'Sneha Reddy', rating: 5, text: 'Excellent cardiology care for my 12-year-old Labrador. State-of-the-art equipment and compassionate team!', date: 'Jan 2026' },
        { name: 'Amit Joshi', rating: 5, text: 'Professional staff, clean facility, and advanced diagnostic services. Highly recommend!', date: 'Dec 2025' }
      ]
    },
    { 
      id: 3, 
      name: 'Happy Tails Luxury Pet Resort', 
      address: 'Plot 45, Hiranandani Gardens, Powai, Mumbai, Maharashtra 400076', 
      contact: '+91 22 2570 8899', 
      type: 'hostel',
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 156,
      specialties: ['Luxury Suite Boarding', 'Professional Daycare', 'Behavioral Training', 'Pet Grooming'],
      hours: 'Daily: 7:00 AM - 10:00 PM',
      price: '₹700-1600/day',
      consultationFee: '₹700/day',
      yearsExperience: 8,
      verified: true,
      certification: 'Certified Pet Care Professional (CPCP)',
      availability: 'Available Today',
      emergencySupport: false,
      mapLink: 'https://www.google.com/maps/place/Hiranandani+Gardens,+Powai,+Mumbai,+Maharashtra+400076',
      coordinates: { lat: 19.1197, lng: 72.9078 },
      testimonials: [
        { name: 'Kavita Singh', rating: 5, text: 'My dog loves staying here! Daily photo updates, spacious rooms, and caring staff make it worth every rupee.', date: 'Jan 2026' },
        { name: 'Deepak Nair', rating: 5, text: 'Clean, spacious, and professionally managed. My pet always comes home happy!', date: 'Jan 2026' }
      ]
    },
    { 
      id: 4, 
      name: 'Pawsome Pet Wellness & Spa', 
      address: 'Shop 7-8, Oberoi Mall Complex, Goregaon East, Mumbai, Maharashtra 400063', 
      contact: '+91 22 4567 2233', 
      type: 'hostel',
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 198,
      specialties: ['Premium Pet Spa', 'Hydrotherapy Pool', 'Outdoor Play Arena', 'Customized Diet Plans'],
      hours: 'Daily: 6:00 AM - 11:00 PM',
      price: '₹900-2200/day',
      consultationFee: '₹900/day',
      yearsExperience: 10,
      verified: true,
      certification: 'International Pet Care Standards (IPCS)',
      availability: 'Available Today',
      emergencySupport: false,
      mapLink: 'https://www.google.com/maps/place/Oberoi+Mall,+Goregaon+East,+Mumbai,+Maharashtra+400063',
      coordinates: { lat: 19.1648, lng: 72.8505 },
      testimonials: [
        { name: 'Neha Gupta', rating: 5, text: 'The hydrotherapy pool and spa services are incredible! My Golden Retriever absolutely loves it here.', date: 'Dec 2025' },
        { name: 'Rohan Shah', rating: 4, text: 'Great facilities and professional care. Slightly premium pricing but worth it for the quality.', date: 'Dec 2025' }
      ]
    },
    {
      id: 5,
      name: 'Mumbai Animal Emergency Hospital',
      address: 'Block A, Juhu Tara Road, Juhu, Mumbai, Maharashtra 400049',
      contact: '+91 22 2611 0000',
      type: 'vet',
      image: 'https://images.unsplash.com/photo-1530041539828-114de669390e?w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 420,
      specialties: ['24/7 Emergency Care', 'Critical ICU', 'Advanced Surgery', 'Trauma Management'],
      hours: 'Open 24 Hours - Always Available',
      price: '₹1200-5500',
      consultationFee: '₹1200',
      yearsExperience: 18,
      verified: true,
      certification: 'BVSc, MVSc, Emergency & Critical Care Specialist',
      availability: 'Available Today',
      emergencySupport: true,
      mapLink: 'https://www.google.com/maps/place/Juhu+Tara+Road,+Juhu,+Mumbai,+Maharashtra+400049',
      coordinates: { lat: 19.1076, lng: 72.8263 },
      testimonials: [
        { name: 'Anjali Desai', rating: 5, text: 'They handled my pet\'s critical emergency with incredible speed, expertise, and care. Lifesavers!', date: 'Jan 2026' },
        { name: 'Vikram Patel', rating: 5, text: 'True professionals! Available 24/7 as promised with state-of-the-art ICU facilities.', date: 'Jan 2026' }
      ]
    },
    {
      id: 6,
      name: 'Cozy Paws Budget Boarding',
      address: 'Building 12, Akurli Road, Near Infinity Mall, Malad East, Mumbai, Maharashtra 400097',
      contact: '+91 22 2844 5566',
      type: 'hostel',
      image: 'https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=400&h=300&fit=crop',
      rating: 4.5,
      reviews: 132,
      specialties: ['Affordable Boarding', 'Home-like Environment', 'Daily Photo Updates', 'Basic Grooming'],
      hours: 'Daily: 8:00 AM - 8:00 PM',
      price: '₹450-950/day',
      consultationFee: '₹450/day',
      yearsExperience: 6,
      verified: true,
      certification: 'Licensed Pet Boarding Facility',
      availability: 'Limited Slots',
      emergencySupport: false,
      mapLink: 'https://www.google.com/maps/place/Infinity+Mall,+Malad,+Mumbai,+Maharashtra+400097',
      coordinates: { lat: 19.1868, lng: 72.8549 },
      testimonials: [
        { name: 'Pooja Sharma', rating: 5, text: 'Affordable and genuinely caring! My dog is treated like family. Great value for money.', date: 'Jan 2026' },
        { name: 'Arjun Malhotra', rating: 4, text: 'Clean, safe environment with daily updates. Perfect for budget-conscious pet parents.', date: 'Dec 2025' }
      ]
    },
    {
      id: 7,
      name: 'South Mumbai Veterinary Specialists',
      address: 'Dr. Annie Besant Road, Worli, Mumbai, Maharashtra 400018',
      contact: '+91 22 2497 3300',
      type: 'vet',
      image: 'https://images.unsplash.com/photo-1581888227599-779811939961?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 312,
      specialties: ['Oncology', 'Dermatology', 'Ophthalmology', 'Endoscopy'],
      hours: 'Monday-Sunday: 8:00 AM - 8:00 PM',
      price: '₹900-4000',
      consultationFee: '₹900',
      yearsExperience: 22,
      verified: true,
      certification: 'BVSc, MVSc, Diplomate ACVIM',
      availability: 'Available Today',
      emergencySupport: false,
      mapLink: 'https://www.google.com/maps/place/Dr+Annie+Besant+Road,+Worli,+Mumbai,+Maharashtra+400018',
      coordinates: { lat: 19.0176, lng: 72.8181 },
      testimonials: [
        { name: 'Sanjay Kulkarni', rating: 5, text: 'Exceptional oncology care for my cat. Dr. Iyer is incredibly knowledgeable and compassionate.', date: 'Jan 2026' },
        { name: 'Meera Deshmukh', rating: 5, text: 'Best dermatology specialist in Mumbai. Solved my dog\'s skin issues that others couldn\'t diagnose.', date: 'Dec 2025' }
      ]
    },
    {
      id: 8,
      name: 'Thane Pet Paradise Resort',
      address: 'Ghodbunder Road, Opposite Viviana Mall, Thane West, Maharashtra 400607',
      contact: '+91 22 2580 7788',
      type: 'hostel',
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 189,
      specialties: ['Spacious Outdoor Kennels', 'Pet Socialization', 'Webcam Monitoring', 'Pickup & Drop Service'],
      hours: 'Daily: 7:00 AM - 9:00 PM',
      price: '₹600-1400/day',
      consultationFee: '₹600/day',
      yearsExperience: 12,
      verified: true,
      certification: 'Certified Animal Care Facility',
      availability: 'Available Today',
      emergencySupport: false,
      mapLink: 'https://www.google.com/maps/place/Viviana+Mall,+Thane+West,+Maharashtra+400607',
      coordinates: { lat: 19.2183, lng: 72.9781 },
      testimonials: [
        { name: 'Riya Chopra', rating: 5, text: 'Large outdoor spaces perfect for active dogs. The webcam feature lets me check on my pet anytime!', date: 'Jan 2026' },
        { name: 'Karan Mehta', rating: 4, text: 'Professional setup with good socialization opportunities. My dog made friends here!', date: 'Dec 2025' }
      ]
    },
    {
      id: 9,
      name: 'Navi Mumbai 24x7 Pet Clinic',
      address: 'Sector 17, Plot C-23, Vashi, Navi Mumbai, Maharashtra 400703',
      contact: '+91 22 2789 4455',
      type: 'vet',
      image: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 267,
      specialties: ['General Medicine', 'Preventive Care', 'Lab Diagnostics', 'Radiology'],
      hours: 'Open 24/7 - Round the Clock Care',
      price: '₹600-2500',
      consultationFee: '₹600',
      yearsExperience: 14,
      verified: true,
      certification: 'BVSc, MVSc (Medicine)',
      availability: 'Available Today',
      emergencySupport: true,
      mapLink: 'https://www.google.com/maps/place/Sector+17,+Vashi,+Navi+Mumbai,+Maharashtra+400703',
      coordinates: { lat: 19.0748, lng: 73.0082 },
      testimonials: [
        { name: 'Tanvi Jain', rating: 5, text: 'Reliable 24/7 service with experienced doctors. They diagnosed my cat\'s issue quickly and accurately.', date: 'Jan 2026' },
        { name: 'Aditya Sharma', rating: 4, text: 'Good diagnostic facilities and reasonable pricing. Very helpful staff.', date: 'Dec 2025' }
      ]
    }
  ];

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('petdeskFavorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // Save favorites to localStorage
  const toggleFavorite = (serviceId) => {
    const newFavorites = favorites.includes(serviceId)
      ? favorites.filter(id => id !== serviceId)
      : [...favorites, serviceId];
    setFavorites(newFavorites);
    localStorage.setItem('petdeskFavorites', JSON.stringify(newFavorites));
  };

  // Filter services
  const filteredServices = services.filter(service => {
    // Type filter
    if (filter !== 'all' && service.type !== filter) return false;
    
    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesName = service.name.toLowerCase().includes(query);
      const matchesAddress = service.address.toLowerCase().includes(query);
      const matchesSpecialty = service.specialties.some(s => s.toLowerCase().includes(query));
      if (!matchesName && !matchesAddress && !matchesSpecialty) return false;
    }
    
    // Rating filter
    if (service.rating < advancedFilters.minRating) return false;
    
    // Emergency filter
    if (advancedFilters.emergencyOnly && !service.emergencySupport) return false;
    
    // Price filter
    if (advancedFilters.priceRange !== 'all') {
      const price = parseInt(service.consultationFee.replace('₹', '').replace('/day', ''));
      if (advancedFilters.priceRange === 'budget' && price > 600) return false;
      if (advancedFilters.priceRange === 'mid' && (price < 600 || price > 1000)) return false;
      if (advancedFilters.priceRange === 'premium' && price < 1000) return false;
    }
    
    // Availability filter
    if (advancedFilters.availability !== 'all') {
      if (advancedFilters.availability === 'available' && service.availability !== 'Available Today') return false;
      if (advancedFilters.availability === 'limited' && service.availability !== 'Limited Slots') return false;
    }
    
    return true;
  });

  const handleBookClick = (service) => {
    setSelectedService(service);
    setShowForm(true);
    setShowSuccess(false);
  };

  const sendEmailConfirmation = async (bookingData) => {
    try {
      console.log("📧 Sending service confirmation email...");
      
      const confirmationDetails = `Hello ${bookingData.name},
We're happy to confirm your service appointment with Pet Desk! 🐶🐱  
Please find the details below:

━━━━━━━━━━━━━━━━━━
📍 SERVICE PROVIDER
━━━━━━━━━━━━━━━━━━
Clinic / Facility: ${bookingData.serviceName}
Address: ${bookingData.serviceAddress}
Contact Number: ${bookingData.serviceContact}

━━━━━━━━━━━━━━━━━━
📅 APPOINTMENT DETAILS
━━━━━━━━━━━━━━━━━━
Booking ID: #${bookingData.bookingId}
Date: ${bookingData.date}
Time: ${bookingData.time}

━━━━━━━━━━━━━━━━━━
🐾 PET DETAILS
━━━━━━━━━━━━━━━━━━
Pet Name: ${bookingData.petName}
Pet Type: ${bookingData.petType.charAt(0).toUpperCase() + bookingData.petType.slice(1)}
Pet Age: ${bookingData.petAge} years

━━━━━━━━━━━━━━━━━━
ℹ IMPORTANT NOTES
━━━━━━━━━━━━━━━━━━
• Please arrive 10 minutes early
• Carry vaccination or medical records if available
• For emergencies, contact the clinic directly
• Payments are made directly at the service location

If you need to reschedule or cancel, please visit your Pet Desk dashboard.

Thank you for trusting Pet Desk with your pet's care 💙  
We wish your furry friend good health!

Warm regards,  
Pet Desk Support Team  
🐾 Complete Pet Care
`;

      const emailData = {
        service_id: 'service_ejtrq4c',
        template_id: 'template_gb7c3uy',
        user_id: 'AgNGNpi5Cx7zL1ujU',
        template_params: {
          to_email: bookingData.email,
          user_name: bookingData.name,
          user_email: bookingData.email,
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
        console.log("✅ Service confirmation email sent!");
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
    try {
      const bookingId = `SV${Date.now()}`;

      const payload = {
        ...formData,
        bookingId,
        bookingDate: new Date().toLocaleDateString("en-GB"),
        serviceName: selectedService.name,
        serviceType: selectedService.type,
        serviceAddress: selectedService.address,
        serviceContact: selectedService.contact
      };

      const response = await fetch("http://localhost:5000/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok) {
        alert("❌ Booking Error: " + result.error);
        return;
      }

      console.log("✅ Booking saved to database");

      // Send email confirmation
      const emailSent = await sendEmailConfirmation(payload);

      // Show success message with booking details
      const successMessage = emailSent
        ? `✅ APPOINTMENT CONFIRMED!\n\nBooking ID: #${bookingId}\nService: ${selectedService.name}\nDate: ${formData.date}\nTime: ${formData.time}\nPet: ${formData.petName}\n\n📧 Confirmation email sent to ${formData.email}\n\n${formData.urgency === 'emergency' ? '🚨 EMERGENCY: Please call the clinic directly at ' + selectedService.contact : 'For any changes, contact the service provider.'}`
        : `✅ APPOINTMENT CONFIRMED!\n\n⚠️ Email failed, but booking is saved.\n\nBooking ID: #${bookingId}\nService: ${selectedService.name}\nDate: ${formData.date}\nTime: ${formData.time}`;

      alert(successMessage);

      // Reset form
      setShowForm(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        petName: '',
        petType: 'dog',
        petAge: '',
        date: '',
        time: '',
        reason: '',
        urgency: 'routine'
      });

    } catch (err) {
      console.error("❌ Booking failed:", err);
      alert("❌ Something went wrong. Please try again later.");
    }
  };



  const resetBooking = () => {
    setShowSuccess(false);
    setBookingDetails(null);
    setFormData({ 
      name: '', 
      email: '', 
      phone: '', 
      petName: '', 
      petType: 'dog', 
      petAge: '', 
      date: '', 
      time: '', 
      reason: '', 
      urgency: 'routine' 
    });
  };

  return (
    <div className="page">
      <Navbar />
      <div className="content-container">
        <h1 className="page-title">🏥 Veterinary Services & Pet Boarding</h1>
        <p className="page-subtitle">Expert care for your pets, whenever they need it</p>
        
        {/* Success Screen */}
        {showSuccess && bookingDetails && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '3rem',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              position: 'relative',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  borderRadius: '50%',
                  margin: '0 auto 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem',
                  animation: 'successPulse 0.6s ease-out'
                }}>
                  ✓
                </div>
                <h2 style={{ fontSize: '2rem', color: '#10b981', marginBottom: '0.5rem' }}>
                  Booking Confirmed!
                </h2>
                <p style={{ color: '#666', fontSize: '1.1rem' }}>
                  Your appointment has been successfully scheduled
                </p>
              </div>

              <div style={{
                background: 'rgba(102, 126, 234, 0.05)',
                borderRadius: '16px',
                padding: '1.5rem',
                marginBottom: '1.5rem',
                border: '2px solid rgba(102, 126, 234, 0.2)'
              }}>
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ color: '#667eea', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                    BOOKING ID
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#333', letterSpacing: '1px' }}>
                    #{bookingDetails.bookingId}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#333', marginBottom: '1rem', fontWeight: '600' }}>
                  Booking Details
                </h3>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  <DetailRow icon="🏥" label="Service Provider" value={bookingDetails.serviceName} />
                  <DetailRow icon="📋" label="Service Type" value={bookingDetails.serviceType === 'vet' ? 'Veterinary' : 'Pet Boarding'} />
                  <DetailRow icon="🐾" label="Pet Name" value={bookingDetails.petName} />
                  <DetailRow icon="📅" label="Appointment Date" value={new Date(bookingDetails.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} />
                  <DetailRow icon="🕐" label="Appointment Time" value={bookingDetails.time} />
                  <DetailRow icon="📍" label="Location" value={bookingDetails.serviceAddress} />
                  <DetailRow icon="📞" label="Contact" value={bookingDetails.serviceContact} />
                </div>
              </div>

              <div style={{
                background: 'rgba(59, 130, 246, 0.1)',
                borderRadius: '12px',
                padding: '1rem',
                marginBottom: '1.5rem',
                border: '1px solid rgba(59, 130, 246, 0.2)'
              }}>
                <p style={{ color: '#3b82f6', fontSize: '0.9rem', margin: 0, lineHeight: '1.6' }}>
                  <strong>📧 Confirmation email sent to:</strong><br />
                  {bookingDetails.email}
                </p>
              </div>

              <button
                onClick={resetBooking}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              >
                Done
              </button>

              <style>{`
                @keyframes successPulse {
                  0% { transform: scale(0); opacity: 0; }
                  50% { transform: scale(1.1); }
                  100% { transform: scale(1); opacity: 1; }
                }
              `}</style>
            </div>
          </div>
        )}

        {!showForm ? (
          <>
            {/* Search Bar */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '2rem',
              marginBottom: '2rem',
              boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
            }}>
              <div style={{ position: 'relative', marginBottom: '1rem' }}>
                <span style={{
                  position: 'absolute',
                  left: '1.5rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '1.3rem'
                }}>🔍</span>
                <input
                  type="text"
                  placeholder="Search by name, specialty, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '1rem 1rem 1rem 4rem',
                    fontSize: '1.1rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '15px',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                style={{
                  background: showFilters ? '#667eea' : '#f3f4f6',
                  color: showFilters ? 'white' : '#333',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                {showFilters ? '✓ Hide' : '⚙️ Advanced'} Filters
              </button>

              {/* Advanced Filters */}
              {showFilters && (
                <div style={{
                  marginTop: '1.5rem',
                  padding: '1.5rem',
                  background: '#f9fafb',
                  borderRadius: '15px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem'
                }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#666' }}>
                      Minimum Rating
                    </label>
                    <select
                      value={advancedFilters.minRating}
                      onChange={(e) => setAdvancedFilters({...advancedFilters, minRating: parseFloat(e.target.value)})}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '10px',
                        border: '2px solid #e5e7eb',
                        fontSize: '0.95rem',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="0">All Ratings</option>
                      <option value="4.5">⭐ 4.5+</option>
                      <option value="4.7">⭐ 4.7+</option>
                      <option value="4.8">⭐ 4.8+</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#666' }}>
                      Price Range
                    </label>
                    <select
                      value={advancedFilters.priceRange}
                      onChange={(e) => setAdvancedFilters({...advancedFilters, priceRange: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '10px',
                        border: '2px solid #e5e7eb',
                        fontSize: '0.95rem',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="all">All Prices</option>
                      <option value="budget">💰 Budget (Under ₹600)</option>
                      <option value="mid">💰💰 Mid (₹600-1000)</option>
                      <option value="premium">💰💰💰 Premium (₹1000+)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#666' }}>
                      Availability
                    </label>
                    <select
                      value={advancedFilters.availability}
                      onChange={(e) => setAdvancedFilters({...advancedFilters, availability: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '10px',
                        border: '2px solid #e5e7eb',
                        fontSize: '0.95rem',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="all">All Availability</option>
                      <option value="available">✅ Available Today</option>
                      <option value="limited">⚠️ Limited Slots</option>
                    </select>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      cursor: 'pointer',
                      fontSize: '0.95rem',
                      fontWeight: '600'
                    }}>
                      <input
                        type="checkbox"
                        checked={advancedFilters.emergencyOnly}
                        onChange={(e) => setAdvancedFilters({...advancedFilters, emergencyOnly: e.target.checked})}
                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                      />
                      🚨 Emergency Support Only
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Service Types Filter */}
            <div className="category-filter">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                🎯 All Services
              </button>
              <button 
                className={`filter-btn ${filter === 'vet' ? 'active' : ''}`}
                onClick={() => setFilter('vet')}
              >
                🏥 Veterinary Clinics
              </button>
              <button 
                className={`filter-btn ${filter === 'hostel' ? 'active' : ''}`}
                onClick={() => setFilter('hostel')}
              >
                🏨 Pet Boarding
              </button>
            </div>

            {/* Results Count */}
            <div style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: '#666', fontWeight: '500' }}>
              Found <strong style={{ color: '#667eea' }}>{filteredServices.length}</strong> services
            </div>

            <div className="cards-grid">
              {filteredServices.map(service => (
                <div key={service.id} className="service-detail-card" style={{
                  background: 'white', 
                  borderRadius: '20px', 
                  overflow: 'hidden', 
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  position: 'relative'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 50px rgba(0,0,0,0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.1)';
                }}>
                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(service.id)}
                    style={{
                      position: 'absolute',
                      top: '15px',
                      right: '15px',
                      background: 'white',
                      border: 'none',
                      width: '45px',
                      height: '45px',
                      borderRadius: '50%',
                      fontSize: '1.5rem',
                      cursor: 'pointer',
                      zIndex: 10,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      transition: 'transform 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                  >
                    {favorites.includes(service.id) ? '❤️' : '🤍'}
                  </button>

                  <div style={{position: 'relative'}}>
                    <img 
                      src={service.image} 
                      alt={service.name}
                      style={{width: '100%', height: '200px', objectFit: 'cover'}}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      background: service.type === 'vet' ? '#10b981' : '#3b82f6',
                      color: 'white',
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      fontSize: '0.85rem',
                      fontWeight: 'bold'
                    }}>
                      {service.type === 'vet' ? '🏥 Vet Clinic' : '🏨 Boarding'}
                    </div>

                    {/* Availability Badge */}
                    <div style={{
                      position: 'absolute',
                      bottom: '10px',
                      left: '10px',
                      background: service.availability === 'Available Today' ? '#10b981' : '#f59e0b',
                      color: 'white',
                      padding: '0.4rem 0.9rem',
                      borderRadius: '15px',
                      fontSize: '0.8rem',
                      fontWeight: '700'
                    }}>
                      {service.availability === 'Available Today' ? '✅ Available' : '⚠️ Limited'}
                    </div>
                  </div>

                  <div style={{padding: '2rem'}}>
                    <div style={{display: 'flex', alignItems: 'start', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{fontSize: '1.3rem', color: '#333', margin: 0, marginBottom: '0.5rem'}}>
                          {service.name}
                          {service.verified && (
                            <span style={{
                              marginLeft: '0.5rem',
                              background: 'linear-gradient(135deg, #667eea, #764ba2)',
                              color: 'white',
                              padding: '0.2rem 0.6rem',
                              borderRadius: '12px',
                              fontSize: '0.7rem',
                              fontWeight: '700'
                            }}>
                              ✓ VERIFIED
                            </span>
                          )}
                        </h3>
                        <p style={{ color: '#999', fontSize: '0.85rem', margin: 0 }}>
                          {service.yearsExperience} years experience • {service.certification}
                        </p>
                      </div>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        background: 'rgba(245, 158, 11, 0.1)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '15px'
                      }}>
                        <span style={{color: '#f59e0b'}}>⭐</span>
                        <span style={{fontWeight: 'bold', fontSize: '0.9rem'}}>{service.rating}</span>
                        <span style={{color: '#999', fontSize: '0.8rem'}}>({service.reviews})</span>
                      </div>
                    </div>

                    <p className="service-address" style={{marginBottom: '0.5rem', fontSize: '0.9rem'}}>
                      📍 {service.address.split(',').slice(0, 2).join(',')}
                    </p>
                    <p className="service-contact" style={{marginBottom: '0.75rem', fontSize: '0.9rem'}}>
                      📞 {service.contact}
                    </p>
                    <p style={{color: '#667eea', fontWeight: '600', marginBottom: '0.75rem', fontSize: '0.9rem'}}>
                      🕐 {service.hours}
                      {service.emergencySupport && (
                        <span style={{
                          marginLeft: '0.5rem',
                          background: '#ef4444',
                          color: 'white',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '10px',
                          fontSize: '0.75rem'
                        }}>
                          🚨 24/7 Emergency
                        </span>
                      )}
                    </p>

                    {/* Pricing */}
                    <div style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      padding: '0.75rem',
                      borderRadius: '12px',
                      marginBottom: '1rem'
                    }}>
                      <div style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: '600', marginBottom: '0.25rem' }}>
                        💰 Transparent Pricing
                      </div>
                      <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#333' }}>
                        {service.consultationFee}
                        <span style={{ fontSize: '0.8rem', fontWeight: '500', color: '#666', marginLeft: '0.5rem' }}>
                          ({service.type === 'vet' ? 'consultation' : 'per day'})
                        </span>
                      </div>
                    </div>

                    <div style={{marginBottom: '1rem'}}>
                      <div style={{fontSize: '0.85rem', fontWeight: '700', color: '#667eea', marginBottom: '0.5rem'}}>
                        Specialties:
                      </div>
                      <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                        {service.specialties.map((spec, idx) => (
                          <span key={idx} style={{
                            background: 'rgba(102, 126, 234, 0.1)',
                            color: '#667eea',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '15px',
                            fontSize: '0.8rem',
                            fontWeight: '600'
                          }}>
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Reviews Preview */}
                    <div style={{
                      marginBottom: '1rem',
                      padding: '1rem',
                      background: '#f9fafb',
                      borderRadius: '12px'
                    }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#333', marginBottom: '0.75rem' }}>
                        💬 Recent Review:
                      </div>
                      {service.testimonials[0] && (
                        <div>
                          <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.25rem', lineHeight: '1.5' }}>
                            "{service.testimonials[0].text}"
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#999', fontWeight: '600' }}>
                            - {service.testimonials[0].name} {'⭐'.repeat(service.testimonials[0].rating)} ({service.testimonials[0].date})
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Map Link */}
                    <a
                      href={service.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'block',
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: '#3b82f6',
                        padding: '0.75rem',
                        borderRadius: '12px',
                        textAlign: 'center',
                        textDecoration: 'none',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        marginBottom: '1rem',
                        transition: 'background 0.3s'
                      }}
                      onMouseOver={(e) => e.target.style.background = 'rgba(59, 130, 246, 0.2)'}
                      onMouseOut={(e) => e.target.style.background = 'rgba(59, 130, 246, 0.1)'}
                    >
                      📍 View on Google Maps
                    </a>

                    <button className="card-btn" onClick={() => handleBookClick(service)}>
                      📅 Book Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredServices.length === 0 && (
              <div style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                background: 'white',
                borderRadius: '20px',
                marginTop: '2rem'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
                <h3 style={{ fontSize: '1.5rem', color: '#333', marginBottom: '0.5rem' }}>No services found</h3>
                <p style={{ color: '#666' }}>Try adjusting your filters or search criteria</p>
              </div>
            )}

            {/* Why Choose Us */}
            <div style={{
              marginTop: '4rem',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '3rem',
              backdropFilter: 'blur(20px)'
            }}>
              <h3 style={{fontSize: '2rem', marginBottom: '2rem', color: '#333', textAlign: 'center'}}>
                Why Choose Our Partner Facilities? 💫
              </h3>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem'}}>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>✓</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Verified & Licensed</h4>
                  <p style={{color: '#666'}}>All facilities are certified and government approved</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>👨‍⚕️</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Expert Veterinarians</h4>
                  <p style={{color: '#666'}}>Experienced doctors with 10+ years experience</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📱</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>24/7 Support</h4>
                  <p style={{color: '#666'}}>Emergency assistance available anytime</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💰</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Transparent Pricing</h4>
                  <p style={{color: '#666'}}>No hidden charges, clear cost breakdown</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="form-container" style={{padding: '2rem 0'}}>
            <div className="form-card">
              <div style={{textAlign: 'center', marginBottom: '2rem'}}>
                <img 
                  src={selectedService.image} 
                  alt={selectedService.name}
                  style={{width: '100%', height: '150px', borderRadius: '15px', objectFit: 'cover', marginBottom: '1rem'}}
                />
                <h2>{selectedService.name}</h2>
                <p style={{color: '#666'}}>📍 {selectedService.address}</p>
                <p style={{color: '#667eea', fontWeight: '600', marginTop: '0.5rem'}}>
                  🕐 {selectedService.hours}
                </p>
                <div style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  padding: '0.75rem',
                  borderRadius: '12px',
                  marginTop: '1rem',
                  display: 'inline-block'
                }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: '700', color: '#10b981' }}>
                    💰 {selectedService.consultationFee}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: '#666', marginLeft: '0.5rem' }}>
                    ({selectedService.type === 'vet' ? 'consultation fee' : 'per day'})
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-section">
                  <h3>Your Information</h3>
                  <input
                    type="text"
                    placeholder="Your Full Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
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

                <div className="form-section">
                  <h3>Pet Information</h3>
                  <input
                    type="text"
                    placeholder="Pet Name *"
                    value={formData.petName}
                    onChange={(e) => setFormData({...formData, petName: e.target.value})}
                    required
                  />
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                    <select
                      value={formData.petType}
                      onChange={(e) => setFormData({...formData, petType: e.target.value})}
                    >
                      <option value="dog">🐕 Dog</option>
                      <option value="cat">🐈 Cat</option>
                      <option value="bird">🐦 Bird</option>
                      <option value="other">🐾 Other</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Age (years) *"
                      value={formData.petAge}
                      onChange={(e) => setFormData({...formData, petAge: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Appointment Details</h3>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      required
                      min={new Date().toISOString().split('T')[0]}
                    />
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                      required
                    />
                  </div>

                  {selectedService.type === 'vet' && (
                    <>
                      <select
                        value={formData.urgency}
                        onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                      >
                        <option value="routine">Regular Checkup</option>
                        <option value="urgent">Urgent (Within 24 hours)</option>
                        <option value="emergency">Emergency (ASAP)</option>
                      </select>

                      <textarea
                        placeholder="Describe symptoms or reason for visit *"
                        value={formData.reason}
                        onChange={(e) => setFormData({...formData, reason: e.target.value})}
                        required
                      />
                    </>
                  )}

                  {selectedService.type === 'hostel' && (
                    <textarea
                      placeholder="Special requirements or preferences"
                      value={formData.reason}
                      onChange={(e) => setFormData({...formData, reason: e.target.value})}
                      required
                    />
                  )}
                </div>

                {formData.urgency === 'emergency' && (
                  <div style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    padding: '1rem',
                    borderRadius: '10px',
                    marginBottom: '1.5rem',
                    border: '2px solid #ef4444'
                  }}>
                    <p style={{color: '#ef4444', fontWeight: '700', marginBottom: '0.5rem'}}>
                      🚨 Emergency Alert
                    </p>
                    <p style={{color: '#666', fontSize: '0.9rem'}}>
                      For life-threatening emergencies, please call {selectedService.contact} directly for immediate assistance.
                    </p>
                  </div>
                )}

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                  <button 
                    type="button"
                    className="submit-btn" 
                    style={{background: '#6c757d'}}
                    onClick={() => setShowForm(false)}
                  >
                    ← Back
                  </button>
                  <button type="submit" className="submit-btn">
                    Confirm Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper component for booking details
function DetailRow({ icon, label, value }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'start',
      gap: '0.75rem',
      padding: '0.75rem',
      background: 'white',
      borderRadius: '10px'
    }}>
      <span style={{ fontSize: '1.2rem' }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '0.75rem', color: '#999', fontWeight: '600', marginBottom: '0.25rem' }}>
          {label}
        </div>
        <div style={{ fontSize: '0.95rem', color: '#333', fontWeight: '600' }}>
          {value}
        </div>
      </div>
    </div>
  );
}

export default ServicesPage; 