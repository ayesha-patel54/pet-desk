import React, { useState, useMemo } from 'react';
import Navbar from '../components/Navbar';

function GroomingPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedServices, setSelectedServices] = useState([]);
  const [filters, setFilters] = useState({
    priceRange: 'all',
    duration: 'all',
    petType: 'all'
  });
  
  const [formData, setFormData] = useState({
    // Owner Information
    name: '',
    email: '',
    phone: '',
    address: '',
    alternatePhone: '',
    
    // Pet Details
    petName: '',
    petType: 'dog',
    petBreed: '',
    petAge: '',
    petSize: 'medium',
    petGender: 'male',
    petWeight: '',
    
    // Behavioral & Health Information
    temperament: [],
    healthConditions: '',
    allergies: '',
    currentMedications: '',
    specialConcerns: '',
    
    // Vaccination & Medical
    vaccinationStatus: '',
    vaccinationDate: '',
    vetName: '',
    vetContact: '',
    
    // Appointment Details
    date: '',
    time: '',
    instructions: '',
    homeService: true,
    
    // Consent & Acknowledgments
    consentEmergencyCare: false,
    consentPhotography: false,
    acknowledgePaymentTerms: false,
    acknowledgeTerms: false
  });

  const [formErrors, setFormErrors] = useState({});

  const services = [
    { 
      id: 1, 
      name: 'Basic Bath & Brush', 
      price: 500, 
      image: 'https://m.media-amazon.com/images/S/aplus-media-library-service-media/bbd4e35f-bf4a-4424-b3c2-74d790d87e37.__CR0,0,970,600_PT0_SX970_V1___.jpg',
      duration: '45 mins',
      durationMinutes: 45,
      suitableFor: ['dog', 'cat'],
      includes: ['Bath with premium shampoo', 'Brush & blow dry', 'Nail trimming', 'Ear cleaning']
    },
    { 
      id: 2, 
      name: 'Full Grooming Package', 
      price: 1200, 
      image: 'https://tse1.explicit.bing.net/th/id/OIP.vqhE6iUNp1m3Hn0qGcnEuwHaE6?w=1024&h=680&rs=1&pid=ImgDetMain',
      duration: '2 hours',
      durationMinutes: 120,
      suitableFor: ['dog', 'cat'],
      includes: ['Everything in Basic', 'Haircut & styling', 'Teeth brushing', 'Paw pad treatment', 'Cologne spray']
    },
    { 
      id: 3, 
      name: 'Nail Trimming', 
      price: 200, 
      image: 'https://images.squarespace-cdn.com/content/v1/5c6245b42727be14c54eceb9/1593748648681-ZPYGP14VS0H89GHQ80V4/How+to+trim+your+dogs+nails',
      duration: '15 mins',
      durationMinutes: 15,
      suitableFor: ['dog', 'cat'],
      includes: ['Nail cutting', 'Nail filing', 'Paw inspection']
    },
    { 
      id: 4, 
      name: 'Teeth Cleaning', 
      price: 300, 
      image: 'https://tse4.mm.bing.net/th/id/OIP.GQgbgz0i70l8b3xnNh5R-wHaEK?w=1280&h=720&rs=1&pid=ImgDetMain',
      duration: '30 mins',
      durationMinutes: 30,
      suitableFor: ['dog', 'cat'],
      includes: ['Professional teeth cleaning', 'Breath freshening', 'Dental health check']
    },
    { 
      id: 5, 
      name: 'Spa Treatment', 
      price: 2000, 
      image: 'https://tse2.mm.bing.net/th/id/OIP.RH-Md6ApR6wrPBJS26NyhAAAAA?rs=1&pid=ImgDetMain',
      duration: '3 hours',
      durationMinutes: 180,
      suitableFor: ['dog', 'cat'],
      includes: ['All grooming services', 'Massage therapy', 'Deep conditioning', 'Aromatherapy', 'Photoshoot']
    },
    { 
      id: 6, 
      name: 'De-shedding Treatment', 
      price: 800, 
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&h=300&fit=crop',
      duration: '1 hour',
      durationMinutes: 60,
      suitableFor: ['dog'],
      includes: ['Special shampoo', 'De-shedding tool treatment', 'Blow dry', 'Fur conditioning']
    },
    { 
      id: 7, 
      name: 'Flea & Tick Treatment', 
      price: 600, 
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
      duration: '1 hour',
      durationMinutes: 60,
      suitableFor: ['dog', 'cat'],
      includes: ['Medicated bath', 'Flea/tick removal', 'Preventive treatment', 'Coat inspection']
    },
    { 
      id: 8, 
      name: 'Ear Cleaning & Care', 
      price: 250, 
      image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&h=300&fit=crop',
      duration: '20 mins',
      durationMinutes: 20,
      suitableFor: ['dog', 'cat'],
      includes: ['Deep ear cleaning', 'Infection check', 'Ear hair trimming', 'Moisturizing treatment']
    },
    // DOG ONLY SERVICES
    { 
      id: 9, 
      name: 'Breed-Specific Haircut', 
      price: 1500, 
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop',
      duration: '2.5 hours',
      durationMinutes: 150,
      suitableFor: ['dog'],
      includes: ['Breed standard cut', 'Face & feet trimming', 'Sanitary clip', 'Show-quality finish']
    },
    { 
      id: 10, 
      name: 'Puppy First Groom', 
      price: 600, 
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      duration: '1 hour',
      durationMinutes: 60,
      suitableFor: ['dog'],
      includes: ['Gentle introduction', 'Light bath', 'Face & paw trim', 'Positive reinforcement treats']
    },
    { 
      id: 11, 
      name: 'Hand Stripping', 
      price: 1800, 
      image: 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&h=300&fit=crop',
      duration: '3 hours',
      durationMinutes: 180,
      suitableFor: ['dog'],
      includes: ['Wire coat maintenance', 'Dead hair removal', 'Texture preservation', 'Coat conditioning']
    },
    { 
      id: 12, 
      name: 'Paw Pad Therapy', 
      price: 350, 
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=300&fit=crop',
      duration: '25 mins',
      durationMinutes: 25,
      suitableFor: ['dog'],
      includes: ['Paw pad moisturizing', 'Crack treatment', 'Pad massage', 'Protection balm application']
    },
    { 
      id: 13, 
      name: 'Beard & Mustache Trim', 
      price: 400, 
      image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400&h=300&fit=crop',
      duration: '30 mins',
      durationMinutes: 30,
      suitableFor: ['dog'],
      includes: ['Facial hair styling', 'Beard shaping', 'Eye area cleanup', 'Sanitary face wash']
    },
    { 
      id: 14, 
      name: 'Anal Gland Expression', 
      price: 300, 
      image: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&h=300&fit=crop',
      duration: '15 mins',
      durationMinutes: 15,
      suitableFor: ['dog'],
      includes: ['Professional expression', 'Comfort check', 'Sanitary cleanup', 'Health assessment']
    },
    // CAT ONLY SERVICES
    { 
      id: 15, 
      name: 'Lion Cut', 
      price: 1100, 
      image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400&h=300&fit=crop',
      duration: '1.5 hours',
      durationMinutes: 90,
      suitableFor: ['cat'],
      includes: ['Body shave', 'Mane preservation', 'Tail puff styling', 'Gentle handling']
    },
    { 
      id: 16, 
      name: 'Mat Removal', 
      price: 700, 
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop',
      duration: '1 hour',
      durationMinutes: 60,
      suitableFor: ['cat'],
      includes: ['Gentle mat detangling', 'Targeted shaving', 'Skin soothing', 'Brush out']
    },
    { 
      id: 17, 
      name: 'Kitten Introduction Groom', 
      price: 450, 
      image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&h=300&fit=crop',
      duration: '40 mins',
      durationMinutes: 40,
      suitableFor: ['cat'],
      includes: ['Gentle handling session', 'Light brushing', 'Paw touch desensitization', 'Positive experience']
    },
    { 
      id: 18, 
      name: 'Long Hair Cat Special', 
      price: 900, 
      image: 'https://tse4.mm.bing.net/th/id/OIP.pKndzEkqYCKkIyrzJ6LSigHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
      duration: '1.5 hours',
      durationMinutes: 90,
      suitableFor: ['cat'],
      includes: ['Thorough brushing', 'Sanitary trim', 'Mat prevention', 'Silky coat treatment']
    },
    { 
      id: 19, 
      name: 'Hairball Prevention Groom', 
      price: 550, 
      image: 'https://images.unsplash.com/photo-1529257414772-1960b7bea4eb?w=400&h=300&fit=crop',
      duration: '45 mins',
      durationMinutes: 45,
      suitableFor: ['cat'],
      includes: ['De-shedding brush', 'Loose fur removal', 'Digestive-safe grooming', 'Coat conditioning']
    },
    { 
      id: 20, 
      name: 'Senior Cat Gentle Groom', 
      price: 650, 
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop',
      duration: '1 hour',
      durationMinutes: 60,
      suitableFor: ['cat'],
      includes: ['Extra gentle handling', 'Joint-friendly positioning', 'Minimal stress approach', 'Comfort breaks']
    },
    // MORE SERVICES FOR BOTH
    { 
      id: 23, 
      name: 'Sensitive Skin Care', 
      price: 850, 
      image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop',
      duration: '1.5 hours',
      durationMinutes: 90,
      suitableFor: ['dog', 'cat'],
      includes: ['Hypoallergenic products', 'Oatmeal bath', 'Aloe vera treatment', 'Fragrance-free finish']
    },
    { 
      id: 24, 
      name: 'Blueberry Facial', 
      price: 350, 
      image: 'https://img.freepik.com/premium-photo/four-domestic-pets-two-cats-two-dogs-looking-camera_960396-923872.jpg?semt=ais_hybrid',
      duration: '20 mins',
      durationMinutes: 20,
      suitableFor: ['dog', 'cat'],
      includes: ['Face wash', 'Tear stain removal', 'Brightening treatment', 'Eye area moisturizing']
    },
  ];

  const temperamentOptions = [
    { value: 'friendly', label: '😊 Friendly & Social' },
    { value: 'anxious', label: '😰 Anxious/Nervous' },
    { value: 'aggressive', label: '😠 Aggressive' },
    { value: 'calm', label: '😌 Calm & Relaxed' },
    { value: 'playful', label: '🎾 Playful & Energetic' },
    { value: 'fearful', label: '😨 Fearful of strangers' },
    { value: 'sensitive', label: '🎀 Sensitive to touch' },
  ];

  // Filter services based on selected filters
  const filteredServices = useMemo(() => {
    return services.filter(service => {
      // Price Range Filter
      if (filters.priceRange === 'budget' && service.price > 500) return false;
      if (filters.priceRange === 'standard' && (service.price <= 500 || service.price > 1200)) return false;
      if (filters.priceRange === 'premium' && service.price <= 1200) return false;
      
      // Duration Filter
      if (filters.duration === 'quick' && service.durationMinutes > 30) return false;
      if (filters.duration === 'medium' && (service.durationMinutes <= 30 || service.durationMinutes > 90)) return false;
      if (filters.duration === 'long' && service.durationMinutes <= 90) return false;
      
      // Pet Type Filter
      if (filters.petType === 'dog' && !service.suitableFor.includes('dog')) return false;
      if (filters.petType === 'cat' && !service.suitableFor.includes('cat')) return false;
      if (filters.petType === 'both' && !(service.suitableFor.includes('dog') && service.suitableFor.includes('cat'))) return false;
      
      return true;
    });
  }, [filters]);

  // Calculate total price and duration
  const totalPrice = useMemo(() => {
    return selectedServices.reduce((sum, serviceId) => {
      const service = services.find(s => s.id === serviceId);
      return sum + (service?.price || 0);
    }, 0);
  }, [selectedServices]);

  const totalDuration = useMemo(() => {
    return selectedServices.reduce((sum, serviceId) => {
      const service = services.find(s => s.id === serviceId);
      return sum + (service?.durationMinutes || 0);
    }, 0);
  }, [selectedServices]);

  const handleServiceToggle = (serviceId) => {
    setSelectedServices(prev => {
      if (prev.includes(serviceId)) {
        return prev.filter(id => id !== serviceId);
      } else {
        return [...prev, serviceId];
      }
    });
  };

  const handleTemperamentToggle = (value) => {
    setFormData(prev => ({
      ...prev,
      temperament: prev.temperament.includes(value)
        ? prev.temperament.filter(t => t !== value)
        : [...prev.temperament, value]
    }));
  };

  const validateForm = () => {
    const errors = {};
    
    // Service selection
    if (selectedServices.length === 0) {
      errors.services = 'Please select at least one grooming service';
    }
    
    // Owner information - strict validation
    if (!formData.name.trim() || formData.name.length < 3) {
      errors.name = 'Please enter a valid full name (minimum 3 characters)';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone)) {
      errors.phone = 'Please enter a valid 10-digit mobile number starting with 6-9';
    }
    
    if (formData.alternatePhone && !phoneRegex.test(formData.alternatePhone)) {
      errors.alternatePhone = 'Please enter a valid 10-digit alternate number';
    }
    
    if (!formData.address.trim() || formData.address.length < 10) {
      errors.address = 'Please enter a complete address (minimum 10 characters)';
    }
    
    // Pet details - strict validation
    if (!formData.petName.trim() || formData.petName.length < 2) {
      errors.petName = 'Please enter a valid pet name (minimum 2 characters)';
    }
    
    if (!formData.petBreed.trim()) {
      errors.petBreed = 'Please enter your pet\'s breed';
    }
    
    const age = parseFloat(formData.petAge);
    if (!formData.petAge || isNaN(age) || age < 0 || age > 30) {
      errors.petAge = 'Please enter a valid pet age (0-30 years)';
    }
    
    const weight = parseFloat(formData.petWeight);
    if (!formData.petWeight || isNaN(weight) || weight < 0.5 || weight > 100) {
      errors.petWeight = 'Please enter a valid weight (0.5-100 kg)';
    }
    
    // Behavioral - required
    if (formData.temperament.length === 0) {
      errors.temperament = 'Please select at least one temperament trait to help our groomers';
    }
    
    // Vaccination - required
    if (!formData.vaccinationStatus) {
      errors.vaccinationStatus = 'Please select your pet\'s vaccination status';
    }
    
    if (formData.vaccinationStatus === 'vaccinated' && !formData.vaccinationDate) {
      errors.vaccinationDate = 'Please enter the last vaccination date';
    }
    
    // Appointment - strict validation
    if (!formData.date) {
      errors.date = 'Please select an appointment date';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        errors.date = 'Please select a future date';
      }
    }
    
    if (!formData.time) {
      errors.time = 'Please select an appointment time';
    }
    
    // Consents - required
    if (!formData.acknowledgePaymentTerms) {
      errors.acknowledgePaymentTerms = 'Please acknowledge the payment terms';
    }
    
    if (!formData.acknowledgeTerms) {
      errors.acknowledgeTerms = 'Please accept the terms and conditions';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  const sendEmailConfirmation = async (bookingData) => {
  try {
    console.log("📧 Sending grooming confirmation email...");
    
    // Format duration for display
    const hours = Math.floor(totalDuration/60);
    const mins = totalDuration%60;
    const durationText = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    
    // Format services for email with numbering
    const servicesForEmail = selectedServices.map((id, index) => {
      const service = services.find(s => s.id === id);
      return `   ${index + 1}. ${service.name} - ₹${service.price}`;
    }).join('\n');
    
    const confirmationDetails = `
Your grooming appointment has been confirmed! ✂️🐾

Pet Details:
- Pet Name: ${bookingData.petName}
- Pet Type: ${bookingData.petType.charAt(0).toUpperCase() + bookingData.petType.slice(1)}
- Breed: ${bookingData.petBreed}
- Age: ${bookingData.petAge} years
- Weight: ${bookingData.petWeight} kg

Grooming Services:
${servicesForEmail}

   ─────────────────────────────────────
   💰 Total Amount: ₹${totalPrice}
   ⏱️  Estimated Duration: ${durationText}
   ─────────────────────────────────────

Appointment Details:
- Date: ${bookingData.date}
- Time: ${bookingData.time}
- Location: ${bookingData.homeService ? '🏠 Home Service (At your address)' : '🏢 Pet Desk Grooming Salon'}
- Address: ${bookingData.address}

Your Information:
- Name: ${bookingData.name}
- Email: ${bookingData.email}
- Phone: ${bookingData.phone}

⚠️ IMPORTANT REMINDERS:
- Please have your pet ready 10 minutes before scheduled time
- Payment of ₹${totalPrice} will be collected AFTER service completion
- No advance payment required!
- Free cancellation up to 2 hours before appointment

Next Steps:
1. Our groomer will arrive at your location on time
2. Service will be completed as per your selected packages
3. You can inspect the grooming before making payment
4. Payment accepted via Cash/UPI

Thank you for choosing Pet Desk Grooming Services! 💙
For any queries, contact us at: +91 9876543210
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
      console.log("✅ Grooming confirmation email sent!");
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

  if (!validateForm()) {
    alert(
      '⚠️ Please fill all required fields correctly. Check the form for error messages highlighted in red.'
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  try {
    const bookingData = {
      ...formData,
      services: selectedServices.map(id => services.find(s => s.id === id)),
      totalPrice,
      totalDuration,
      bookingId: `GR${Date.now()}`,
      bookingDate: new Date().toISOString().slice(0, 19).replace('T', ' ')
    };

    const response = await fetch("http://localhost:5000/api/grooming", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookingData)
    });

    const result = await response.json();

    if (!response.ok) {
      alert("❌ Booking Error: " + result.error);
      return;
    }

    console.log("✅ Booking saved to database");

    // Send email confirmation
    const emailSent = await sendEmailConfirmation(bookingData);

    // Format duration
    const hours = Math.floor(totalDuration / 60);
    const mins = totalDuration % 60;
    const durationText = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

    // Services list
    const servicesList = selectedServices
      .map(id => {
        const service = services.find(s => s.id === id);
        return `  • ${service.name} - ₹${service.price}`;
      })
      .join('\n');

    alert(
      emailSent
        ? `✅ GROOMING APPOINTMENT CONFIRMED!\n\nBooking ID: #${bookingData.bookingId}\nDate: ${formData.date}\nTime: ${formData.time}\nDuration: ${durationText}\n\n✂️ SERVICES\n${servicesList}\n\nTOTAL: ₹${totalPrice}\n\n📧 Confirmation email sent to ${formData.email}`
        : `✅ GROOMING APPOINTMENT CONFIRMED!\n\n⚠️ Email failed, but booking is saved.\n\nBooking ID: #${bookingData.bookingId}`
    );

    // Reset form
    setShowForm(false);
    setSelectedServices([]);
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      alternatePhone: '',
      petName: '',
      petType: 'dog',
      petBreed: '',
      petAge: '',
      petSize: 'medium',
      petGender: 'male',
      petWeight: '',
      temperament: [],
      healthConditions: '',
      allergies: '',
      currentMedications: '',
      specialConcerns: '',
      vaccinationStatus: '',
      vaccinationDate: '',
      vetName: '',
      vetContact: '',
      date: '',
      time: '',
      instructions: '',
      homeService: true,
      consentEmergencyCare: false,
      consentPhotography: false,
      acknowledgePaymentTerms: false,
      acknowledgeTerms: false
    });

    setFormErrors({});
  } catch (error) {
    console.error("❌ Booking failed:", error);
    alert("❌ Something went wrong. Please try again later.");
  }
};

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h`;
    return `${mins}m`;
  };

  return (
    <div className="page">
      <Navbar />
      <div className="content-container">
        <h1 className="page-title">✂️ Professional Pet Grooming Services</h1>
        <p className="page-subtitle">Certified groomers • Premium products • Happy pets guaranteed</p>
        
        {!showForm ? (
          <>
            {/* Benefits Section */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '2.5rem',
              marginBottom: '3rem',
              backdropFilter: 'blur(20px)',
              textAlign: 'center',
              boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
            }}>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem'}}>
                <div>
                  <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>🏠</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.3rem', fontSize: '1.1rem'}}>Free Home Service</h4>
                  <p style={{color: '#666', fontSize: '0.9rem'}}>We come to you</p>
                </div>
                <div>
                  <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>⭐</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.3rem', fontSize: '1.1rem'}}>Certified Groomers</h4>
                  <p style={{color: '#666', fontSize: '0.9rem'}}>Expert professionals</p>
                </div>
                <div>
                  <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>🧴</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.3rem', fontSize: '1.1rem'}}>Premium Products</h4>
                  <p style={{color: '#666', fontSize: '0.9rem'}}>Pet-safe & organic</p>
                </div>
                <div>
                  <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>💳</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.3rem', fontSize: '1.1rem'}}>Pay After Service</h4>
                  <p style={{color: '#666', fontSize: '0.9rem'}}>No advance payment</p>
                </div>
              </div>
            </div>

            {/* Filters Section */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '2rem',
              marginBottom: '3rem',
              boxShadow: '0 5px 25px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{marginBottom: '1.5rem', color: '#333', fontSize: '1.3rem'}}>
                🔍 Filter Services
              </h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem'
              }}>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', color: '#667eea', fontWeight: '600', fontSize: '0.9rem'}}>
                    💰 Price Range
                  </label>
                  <select
                    value={filters.priceRange}
                    onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '10px',
                      border: '2px solid #e0e7ff',
                      fontSize: '0.95rem',
                      cursor: 'pointer',
                      background: 'white'
                    }}
                  >
                    <option value="all">All Prices</option>
                    <option value="budget">Budget (≤ ₹500)</option>
                    <option value="standard">Standard (₹501-₹1200)</option>
                    <option value="premium">Premium (&gt; ₹1200)</option>
                  </select>
                </div>
                
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', color: '#667eea', fontWeight: '600', fontSize: '0.9rem'}}>
                    ⏱️ Duration
                  </label>
                  <select
                    value={filters.duration}
                    onChange={(e) => setFilters({...filters, duration: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '10px',
                      border: '2px solid #e0e7ff',
                      fontSize: '0.95rem',
                      cursor: 'pointer',
                      background: 'white'
                    }}
                  >
                    <option value="all">All Durations</option>
                    <option value="quick">Quick (≤ 30 mins)</option>
                    <option value="medium">Medium (31-90 mins)</option>
                    <option value="long">Long (&gt; 90 mins)</option>
                  </select>
                </div>
                
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', color: '#667eea', fontWeight: '600', fontSize: '0.9rem'}}>
                    🐾 Pet Type
                  </label>
                  <select
                    value={filters.petType}
                    onChange={(e) => setFilters({...filters, petType: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '10px',
                      border: '2px solid #e0e7ff',
                      fontSize: '0.95rem',
                      cursor: 'pointer',
                      background: 'white'
                    }}
                  >
                    <option value="all">All Pets</option>
                    <option value="dog">🐕 Dogs Only</option>
                    <option value="cat">🐈 Cats Only</option>
                    <option value="both">🐕🐈 Both (Dogs & Cats)</option>
                  </select>
                </div>
              </div>
              
              {(filters.priceRange !== 'all' || filters.duration !== 'all' || filters.petType !== 'all') && (
                <button
                  onClick={() => setFilters({ priceRange: 'all', duration: 'all', petType: 'all' })}
                  style={{
                    marginTop: '1rem',
                    padding: '0.5rem 1.5rem',
                    background: '#f1f5f9',
                    border: 'none',
                    borderRadius: '10px',
                    color: '#667eea',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  ✕ Clear Filters
                </button>
              )}
            </div>

            {/* Services Grid with Checkbox Selection */}
            <div style={{marginBottom: '2rem'}}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.5rem'
              }}>
                <h3 style={{color: '#333', fontSize: '1.5rem'}}>
                  ✓ Select Multiple Services ({selectedServices.length} selected)
                </h3>
                {selectedServices.length > 0 && (
                  <button
                    onClick={() => setSelectedServices([])}
                    style={{
                      padding: '0.6rem 1.2rem',
                      background: '#fee2e2',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#dc2626',
                      fontWeight: '600',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    Clear All
                  </button>
                )}
              </div>
              
              {filteredServices.length === 0 ? (
                <div style={{
                  background: 'white',
                  padding: '3rem',
                  borderRadius: '20px',
                  textAlign: 'center',
                  color: '#999',
                  boxShadow: '0 5px 25px rgba(0,0,0,0.08)'
                }}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🔍</div>
                  <p style={{fontSize: '1.1rem'}}>No services match your filters</p>
                  <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>Try adjusting your filter settings</p>
                </div>
              ) : (
                <div className="cards-grid">
                  {filteredServices.map(service => (
                    <div 
                      key={service.id} 
                      className="service-item-card" 
                      style={{
                        background: 'white',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        boxShadow: selectedServices.includes(service.id) 
                          ? '0 10px 40px rgba(102, 126, 234, 0.3)' 
                          : '0 10px 40px rgba(0,0,0,0.1)',
                        border: selectedServices.includes(service.id) 
                          ? '3px solid #667eea' 
                          : '3px solid transparent',
                        position: 'relative',
                        cursor: 'pointer',
                        transform: selectedServices.includes(service.id) ? 'scale(1.02)' : 'scale(1)',
                        transition: 'all 0.3s ease'
                      }}
                      onClick={() => handleServiceToggle(service.id)}
                    >
                      {selectedServices.includes(service.id) && (
                        <div style={{
                          position: 'absolute',
                          top: '15px',
                          right: '15px',
                          background: '#667eea',
                          color: 'white',
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.5rem',
                          zIndex: 10,
                          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                        }}>
                          ✓
                        </div>
                      )}
                      
                      <img 
                        src={service.image} 
                        alt={service.name}
                        style={{width: '100%', height: '200px', objectFit: 'cover'}}
                      />
                      <div style={{padding: '2rem'}}>
                        <h3 style={{fontSize: '1.5rem', marginBottom: '0.5rem', color: '#333'}}>{service.name}</h3>
                        
                        {/* Pet Type Indicator - CLEAR VISIBILITY */}
                        <div style={{marginBottom: '1rem'}}>
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: service.suitableFor.includes('dog') && service.suitableFor.includes('cat')
                              ? 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)'
                              : service.suitableFor.includes('dog')
                                ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                                : 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            fontWeight: '700',
                            color: 'white',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                          }}>
                            {service.suitableFor.includes('dog') && service.suitableFor.includes('cat') 
                              ? '🐕 Dogs & 🐈 Cats' 
                              : service.suitableFor.includes('dog') 
                                ? '🐕 Dogs Only' 
                                : '🐈 Cats Only'}
                          </span>
                        </div>

                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '1.5rem'
                        }}>
                          <p className="service-price" style={{margin: 0, fontSize: '1.8rem', color: '#667eea', fontWeight: 'bold'}}>
                            ₹{service.price}
                          </p>
                          <span style={{
                            background: 'rgba(102, 126, 234, 0.1)',
                            color: '#667eea',
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            fontWeight: '600'
                          }}>
                            ⏱️ {service.duration}
                          </span>
                        </div>

                        <div style={{marginBottom: '1.5rem'}}>
                          <h4 style={{color: '#667eea', fontSize: '0.95rem', marginBottom: '0.75rem', fontWeight: '700'}}>
                            Includes:
                          </h4>
                          <ul style={{margin: 0, paddingLeft: '1.2rem', color: '#666', lineHeight: '1.8'}}>
                            {service.includes.map((item, idx) => (
                              <li key={idx} style={{fontSize: '0.9rem'}}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div style={{
                          padding: '0.75rem',
                          background: selectedServices.includes(service.id) 
                            ? 'rgba(102, 126, 234, 0.1)' 
                            : 'rgba(0,0,0,0.03)',
                          borderRadius: '10px',
                          textAlign: 'center',
                          fontWeight: '600',
                          color: selectedServices.includes(service.id) ? '#667eea' : '#666',
                          fontSize: '0.95rem'
                        }}>
                          {selectedServices.includes(service.id) ? '✓ Selected' : 'Click to Select'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sticky Proceed Button */}
            {selectedServices.length > 0 && (
              <div style={{
                position: 'sticky',
                bottom: '20px',
                zIndex: 100,
                background: 'white',
                padding: '1.5rem',
                borderRadius: '20px',
                boxShadow: '0 -5px 30px rgba(0,0,0,0.15)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '3rem'
              }}>
                <div>
                  <p style={{margin: 0, fontSize: '0.9rem', color: '#666'}}>
                    {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''} selected
                  </p>
                  <p style={{margin: '0.3rem 0 0 0', fontSize: '1.8rem', fontWeight: 'bold', color: '#667eea'}}>
                    ₹{totalPrice}
                  </p>
                  <p style={{margin: '0.2rem 0 0 0', fontSize: '0.85rem', color: '#999'}}>
                    Total duration: {formatDuration(totalDuration)}
                  </p>
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  style={{
                    padding: '1rem 2.5rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '15px',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Proceed to Book 📅
                </button>
              </div>
            )}

            {/* Important Information */}
            <div style={{
              marginTop: '4rem',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '3rem',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{fontSize: '2rem', marginBottom: '2rem', color: '#333', textAlign: 'center'}}>
                📝 Important Information
              </h3>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem'}}>
                <div>
                  <h4 style={{color: '#667eea', marginBottom: '0.75rem', fontSize: '1.1rem'}}>
                    🏠 Free Home Service
                  </h4>
                  <p style={{color: '#666', lineHeight: '1.6'}}>
                    Within 10km radius. Our groomers come to your home with all equipment.
                  </p>
                </div>
                <div>
                  <h4 style={{color: '#667eea', marginBottom: '0.75rem', fontSize: '1.1rem'}}>
                    💳 Pay After Service
                  </h4>
                  <p style={{color: '#666', lineHeight: '1.6'}}>
                    No advance payment required! Pay cash or UPI after grooming is complete.
                  </p>
                </div>
                <div>
                  <h4 style={{color: '#667eea', marginBottom: '0.75rem', fontSize: '1.1rem'}}>
                    🔄 Easy Rescheduling
                  </h4>
                  <p style={{color: '#666', lineHeight: '1.6'}}>
                    Cancel or reschedule up to 2 hours before appointment time.
                  </p>
                </div>
                <div>
                  <h4 style={{color: '#667eea', marginBottom: '0.75rem', fontSize: '1.1rem'}}>
                    ⏰ Flexible Timings
                  </h4>
                  <p style={{color: '#666', lineHeight: '1.6'}}>
                    Available 7 days a week, 8 AM to 8 PM. Book your preferred slot!
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="form-container" style={{padding: '2rem 0'}}>
            <div className="form-card" style={{maxWidth: '900px', margin: '0 auto'}}>
              {/* Booking Summary Header */}
              <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '2rem',
                borderRadius: '15px',
                marginBottom: '2rem'
              }}>
                <h2 style={{margin: '0 0 1rem 0', fontSize: '1.8rem'}}>📋 Booking Summary</h2>
                <div style={{background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '10px', marginBottom: '1rem'}}>
                  {selectedServices.map(serviceId => {
                    const service = services.find(s => s.id === serviceId);
                    return (
                      <div key={serviceId} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '0.75rem 0',
                        borderBottom: selectedServices.indexOf(serviceId) !== selectedServices.length - 1 ? '1px solid rgba(255,255,255,0.2)' : 'none'
                      }}>
                        <span>{service.name}</span>
                        <span style={{fontWeight: 'bold'}}>₹{service.price}</span>
                      </div>
                    );
                  })}
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div>
                    <p style={{margin: '0.3rem 0', fontSize: '0.9rem', opacity: 0.9}}>
                      Total Duration: {formatDuration(totalDuration)}
                    </p>
                  </div>
                  <div style={{textAlign: 'right'}}>
                    <p style={{margin: 0, fontSize: '0.9rem', opacity: 0.9}}>Total Amount</p>
                    <p style={{margin: '0.3rem 0 0 0', fontSize: '2rem', fontWeight: 'bold'}}>₹{totalPrice}</p>
                  </div>
                </div>
              </div>

              {formErrors.services && (
                <div style={{
                  background: '#fee2e2',
                  color: '#dc2626',
                  padding: '1rem',
                  borderRadius: '10px',
                  marginBottom: '1.5rem',
                  fontWeight: '600'
                }}>
                  ⚠️ {formErrors.services}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* Owner Information */}
                <div className="form-section" style={{
                  background: '#f8fafc',
                  padding: '2rem',
                  borderRadius: '15px',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{color: '#667eea', marginBottom: '1.5rem', fontSize: '1.3rem'}}>👤 Your Information</h3>
                  
                  <div style={{marginBottom: '1.5rem'}}>
                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: formErrors.name ? '2px solid #dc2626' : '2px solid #e0e7ff',
                        fontSize: '1rem'
                      }}
                    />
                    {formErrors.name && <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>⚠️ {formErrors.name}</p>}
                  </div>

                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem'}}>
                    <div>
                      <input
                        type="email"
                        placeholder="Email Address *"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: formErrors.email ? '2px solid #dc2626' : '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                      {formErrors.email && <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>⚠️ {formErrors.email}</p>}
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Mobile Number * (10 digits)"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        maxLength="10"
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: formErrors.phone ? '2px solid #dc2626' : '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                      {formErrors.phone && <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>⚠️ {formErrors.phone}</p>}
                    </div>
                  </div>

                  <div style={{marginBottom: '1.5rem'}}>
                    <input
                      type="tel"
                      placeholder="Alternate Phone (Optional)"
                      value={formData.alternatePhone}
                      onChange={(e) => setFormData({...formData, alternatePhone: e.target.value})}
                      maxLength="10"
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: formErrors.alternatePhone ? '2px solid #dc2626' : '2px solid #e0e7ff',
                        fontSize: '1rem'
                      }}
                    />
                    {formErrors.alternatePhone && <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>⚠️ {formErrors.alternatePhone}</p>}
                  </div>

                  <div>
                    <textarea
                      placeholder="Complete Address with Landmark *"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      rows="3"
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: formErrors.address ? '2px solid #dc2626' : '2px solid #e0e7ff',
                        fontSize: '1rem',
                        resize: 'vertical',
                        fontFamily: 'inherit'
                      }}
                    />
                    {formErrors.address && <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>⚠️ {formErrors.address}</p>}
                  </div>
                </div>

                {/* Pet Details */}
                <div className="form-section" style={{
                  background: '#f8fafc',
                  padding: '2rem',
                  borderRadius: '15px',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{color: '#667eea', marginBottom: '1.5rem', fontSize: '1.3rem'}}>🐾 Pet Details</h3>
                  
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem'}}>
                    <div>
                      <input
                        type="text"
                        placeholder="Pet Name *"
                        value={formData.petName}
                        onChange={(e) => setFormData({...formData, petName: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: formErrors.petName ? '2px solid #dc2626' : '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                      {formErrors.petName && <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>⚠️ {formErrors.petName}</p>}
                    </div>
                    <div>
                      <select
                        value={formData.petType}
                        onChange={(e) => setFormData({...formData, petType: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: '2px solid #e0e7ff',
                          fontSize: '1rem',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="dog">🐕 Dog</option>
                        <option value="cat">🐈 Cat</option>
                      </select>
                    </div>
                  </div>

                  <div style={{marginBottom: '1.5rem'}}>
                    <input
                      type="text"
                      placeholder="Pet Breed *"
                      value={formData.petBreed}
                      onChange={(e) => setFormData({...formData, petBreed: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: formErrors.petBreed ? '2px solid #dc2626' : '2px solid #e0e7ff',
                        fontSize: '1rem'
                      }}
                    />
                    {formErrors.petBreed && <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>⚠️ {formErrors.petBreed}</p>}
                  </div>

                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.5rem'}}>
                    <div>
                      <select
                        value={formData.petGender}
                        onChange={(e) => setFormData({...formData, petGender: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: '2px solid #e0e7ff',
                          fontSize: '1rem',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="male">♂️ Male</option>
                        <option value="female">♀️ Female</option>
                      </select>
                    </div>
                    <div>
                      <input
                        type="number"
                        placeholder="Age (years) *"
                        value={formData.petAge}
                        onChange={(e) => setFormData({...formData, petAge: e.target.value})}
                        min="0"
                        max="30"
                        step="0.5"
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: formErrors.petAge ? '2px solid #dc2626' : '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                      {formErrors.petAge && <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0', position: 'absolute'}}>⚠️ {formErrors.petAge}</p>}
                    </div>
                    <div>
                      <input
                        type="number"
                        placeholder="Weight (kg) *"
                        value={formData.petWeight}
                        onChange={(e) => setFormData({...formData, petWeight: e.target.value})}
                        min="0.5"
                        max="100"
                        step="0.1"
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: formErrors.petWeight ? '2px solid #dc2626' : '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                      {formErrors.petWeight && <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0', position: 'absolute'}}>⚠️ {formErrors.petWeight}</p>}
                    </div>
                  </div>

                  <div style={{marginTop: formErrors.petAge || formErrors.petWeight ? '2rem' : '0'}}>
                    <select
                      value={formData.petSize}
                      onChange={(e) => setFormData({...formData, petSize: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: '2px solid #e0e7ff',
                        fontSize: '1rem',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="small">Small (&lt;10kg)</option>
                      <option value="medium">Medium (10-25kg)</option>
                      <option value="large">Large (&gt;25kg)</option>
                    </select>
                  </div>
                </div>

                {/* Behavioral & Temperament */}
                <div className="form-section" style={{
                  background: '#f8fafc',
                  padding: '2rem',
                  borderRadius: '15px',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.3rem'}}>🎭 Pet Behavior & Temperament *</h3>
                  <p style={{color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem'}}>
                    Select all that apply to help our groomers prepare
                  </p>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                    gap: '1rem',
                    marginBottom: '1rem'
                  }}>
                    {temperamentOptions.map(option => (
                      <label
                        key={option.value}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '1rem',
                          background: formData.temperament.includes(option.value) 
                            ? 'rgba(102, 126, 234, 0.1)' 
                            : 'white',
                          border: formData.temperament.includes(option.value)
                            ? '2px solid #667eea'
                            : '2px solid #e0e7ff',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onClick={() => handleTemperamentToggle(option.value)}
                      >
                        <input
                          type="checkbox"
                          checked={formData.temperament.includes(option.value)}
                          onChange={() => {}}
                          style={{width: 'auto', margin: 0, cursor: 'pointer'}}
                        />
                        <span style={{fontSize: '0.95rem', fontWeight: '500'}}>
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                  {formErrors.temperament && (
                    <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>
                      ⚠️ {formErrors.temperament}
                    </p>
                  )}
                </div>

                {/* Health & Medical Information */}
                <div className="form-section" style={{
                  background: '#f8fafc',
                  padding: '2rem',
                  borderRadius: '15px',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{color: '#667eea', marginBottom: '1.5rem', fontSize: '1.3rem'}}>🏥 Health & Medical Information</h3>
                  
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                      Vaccination Status *
                    </label>
                    <select
                      value={formData.vaccinationStatus}
                      onChange={(e) => setFormData({...formData, vaccinationStatus: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: formErrors.vaccinationStatus ? '2px solid #dc2626' : '2px solid #e0e7ff',
                        fontSize: '1rem',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="">Select vaccination status</option>
                      <option value="vaccinated">✅ Fully Vaccinated & Up-to-date</option>
                      <option value="partial">⚠️ Partially Vaccinated</option>
                      <option value="not_vaccinated">❌ Not Vaccinated</option>
                      <option value="unknown">❓ Unknown</option>
                    </select>
                    {formErrors.vaccinationStatus && (
                      <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>
                        ⚠️ {formErrors.vaccinationStatus}
                      </p>
                    )}
                  </div>

                  {(formData.vaccinationStatus === 'vaccinated' || formData.vaccinationStatus === 'partial') && (
                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                        Last Vaccination Date *
                      </label>
                      <input
                        type="date"
                        value={formData.vaccinationDate}
                        onChange={(e) => setFormData({...formData, vaccinationDate: e.target.value})}
                        max={new Date().toISOString().split('T')[0]}
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: formErrors.vaccinationDate ? '2px solid #dc2626' : '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                      {formErrors.vaccinationDate && (
                        <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>
                          ⚠️ {formErrors.vaccinationDate}
                        </p>
                      )}
                    </div>
                  )}

                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                      Known Allergies (Optional)
                    </label>
                    <textarea
                      placeholder="Any allergies to shampoos, products, or environmental factors"
                      value={formData.allergies}
                      onChange={(e) => setFormData({...formData, allergies: e.target.value})}
                      rows="2"
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: '2px solid #e0e7ff',
                        fontSize: '1rem',
                        resize: 'vertical',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>

                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                      Health Conditions (Optional)
                    </label>
                    <textarea
                      placeholder="Any chronic conditions, injuries, or sensitivities we should know about"
                      value={formData.healthConditions}
                      onChange={(e) => setFormData({...formData, healthConditions: e.target.value})}
                      rows="2"
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: '2px solid #e0e7ff',
                        fontSize: '1rem',
                        resize: 'vertical',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>

                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                      Current Medications (Optional)
                    </label>
                    <textarea
                      placeholder="List any medications your pet is currently taking"
                      value={formData.currentMedications}
                      onChange={(e) => setFormData({...formData, currentMedications: e.target.value})}
                      rows="2"
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: '2px solid #e0e7ff',
                        fontSize: '1rem',
                        resize: 'vertical',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>

                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                    <div>
                      <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                        Veterinarian Name (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="Dr. Name"
                        value={formData.vetName}
                        onChange={(e) => setFormData({...formData, vetName: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                        Vet Contact (Optional)
                      </label>
                      <input
                        type="tel"
                        placeholder="Vet phone number"
                        value={formData.vetContact}
                        onChange={(e) => setFormData({...formData, vetContact: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Special Concerns */}
                <div className="form-section" style={{
                  background: '#f8fafc',
                  padding: '2rem',
                  borderRadius: '15px',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{color: '#667eea', marginBottom: '1.5rem', fontSize: '1.3rem'}}>
                    ✂️ Special Grooming Requests
                  </h3>
                  
                  <div>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                      Special Concerns or Requests (Optional)
                    </label>
                    <textarea
                      placeholder="Any specific styling requests, areas to focus on, or concerns about grooming"
                      value={formData.specialConcerns}
                      onChange={(e) => setFormData({...formData, specialConcerns: e.target.value})}
                      rows="3"
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: '2px solid #e0e7ff',
                        fontSize: '1rem',
                        resize: 'vertical',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>
                </div>

                {/* Appointment Schedule */}
                <div className="form-section" style={{
                  background: '#f8fafc',
                  padding: '2rem',
                  borderRadius: '15px',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{color: '#667eea', marginBottom: '1.5rem', fontSize: '1.3rem'}}>
                    📅 Appointment Schedule
                  </h3>
                  
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem'}}>
                    <div>
                      <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        min={new Date().toISOString().split('T')[0]}
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: formErrors.date ? '2px solid #dc2626' : '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                      {formErrors.date && (
                        <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>
                          ⚠️ {formErrors.date}
                        </p>
                      )}
                    </div>
                    <div>
                      <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                        Preferred Time *
                      </label>
                      <input
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                        min="08:00"
                        max="20:00"
                        style={{
                          width: '100%',
                          padding: '0.9rem',
                          borderRadius: '10px',
                          border: formErrors.time ? '2px solid #dc2626' : '2px solid #e0e7ff',
                          fontSize: '1rem'
                        }}
                      />
                      {formErrors.time && (
                        <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>
                          ⚠️ {formErrors.time}
                        </p>
                      )}
                      <p style={{color: '#999', fontSize: '0.8rem', margin: '0.5rem 0 0 0'}}>
                        Available: 8:00 AM - 8:00 PM
                      </p>
                    </div>
                  </div>

                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1rem',
                    background: formData.homeService ? 'rgba(102, 126, 234, 0.1)' : 'white',
                    border: '2px solid #e0e7ff',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    marginBottom: '1.5rem'
                  }}>
                    <input
                      type="checkbox"
                      checked={formData.homeService}
                      onChange={(e) => setFormData({...formData, homeService: e.target.checked})}
                      style={{width: 'auto', margin: 0, cursor: 'pointer'}}
                    />
                    <div>
                      <span style={{fontWeight: '700', fontSize: '1rem', color: '#667eea'}}>
                        🏠 Home Service (Free within 10km)
                      </span>
                      <p style={{margin: '0.3rem 0 0 0', fontSize: '0.85rem', color: '#666'}}>
                        Our groomer will come to your location with all equipment
                      </p>
                    </div>
                  </label>

                  <div>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#666', fontWeight: '600'}}>
                      Additional Instructions (Optional)
                    </label>
                    <textarea
                      placeholder="Any special instructions for the groomer or directions to your location"
                      value={formData.instructions}
                      onChange={(e) => setFormData({...formData, instructions: e.target.value})}
                      rows="3"
                      style={{
                        width: '100%',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        border: '2px solid #e0e7ff',
                        fontSize: '1rem',
                        resize: 'vertical',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>
                </div>

                {/* Consent & Acknowledgments */}
                <div className="form-section" style={{
                  background: '#f8fafc',
                  padding: '2rem',
                  borderRadius: '15px',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{color: '#667eea', marginBottom: '1.5rem', fontSize: '1.3rem'}}>
                    ✅ Consent & Acknowledgments
                  </h3>
                  
                  <label style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    padding: '1rem',
                    background: 'white',
                    border: '2px solid #e0e7ff',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    marginBottom: '1rem'
                  }}>
                    <input
                      type="checkbox"
                      checked={formData.consentEmergencyCare}
                      onChange={(e) => setFormData({...formData, consentEmergencyCare: e.target.checked})}
                      style={{width: 'auto', margin: '0.2rem 0 0 0', cursor: 'pointer', flexShrink: 0}}
                    />
                    <div>
                      <span style={{fontWeight: '600', fontSize: '0.95rem', color: '#333'}}>
                        Emergency Care Authorization (Optional)
                      </span>
                      <p style={{margin: '0.3rem 0 0 0', fontSize: '0.85rem', color: '#666', lineHeight: '1.5'}}>
                        I authorize the groomer to seek emergency veterinary care if needed during the grooming session. 
                        I understand that I will be immediately contacted and responsible for any veterinary costs.
                      </p>
                    </div>
                  </label>

                  <label style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    padding: '1rem',
                    background: 'white',
                    border: '2px solid #e0e7ff',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    marginBottom: '1rem'
                  }}>
                    <input
                      type="checkbox"
                      checked={formData.consentPhotography}
                      onChange={(e) => setFormData({...formData, consentPhotography: e.target.checked})}
                      style={{width: 'auto', margin: '0.2rem 0 0 0', cursor: 'pointer', flexShrink: 0}}
                    />
                    <div>
                      <span style={{fontWeight: '600', fontSize: '0.95rem', color: '#333'}}>
                        📷 Photography Consent (Optional)
                      </span>
                      <p style={{margin: '0.3rem 0 0 0', fontSize: '0.85rem', color: '#666', lineHeight: '1.5'}}>
                        I consent to photos of my pet being taken and potentially used for marketing purposes. 
                        You'll receive professional photos of your pet after grooming!
                      </p>
                    </div>
                  </label>

                  <label style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    padding: '1rem',
                    background: formData.acknowledgePaymentTerms ? 'rgba(16, 185, 129, 0.05)' : 'white',
                    border: formErrors.acknowledgePaymentTerms ? '2px solid #dc2626' : '2px solid #e0e7ff',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    marginBottom: '1rem'
                  }}>
                    <input
                      type="checkbox"
                      checked={formData.acknowledgePaymentTerms}
                      onChange={(e) => setFormData({...formData, acknowledgePaymentTerms: e.target.checked})}
                      style={{width: 'auto', margin: '0.2rem 0 0 0', cursor: 'pointer', flexShrink: 0}}
                    />
                    <div>
                      <span style={{fontWeight: '700', fontSize: '0.95rem', color: '#333'}}>
                        💳 Payment Terms - Pay After Service *
                      </span>
                      <p style={{margin: '0.3rem 0 0 0', fontSize: '0.85rem', color: '#666', lineHeight: '1.5'}}>
                        I understand and acknowledge that <strong>no advance payment is required</strong>. Payment of <strong>₹{totalPrice}</strong> will be 
                        collected <strong>after the grooming service is completed</strong> to my satisfaction. I can pay via cash or UPI. 
                        I will have the opportunity to inspect the grooming before making payment.
                      </p>
                    </div>
                  </label>
                  {formErrors.acknowledgePaymentTerms && (
                    <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0 0 1rem 0'}}>
                      ⚠️ {formErrors.acknowledgePaymentTerms}
                    </p>
                  )}

                  <label style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    padding: '1rem',
                    background: formData.acknowledgeTerms ? 'rgba(102, 126, 234, 0.05)' : 'white',
                    border: formErrors.acknowledgeTerms ? '2px solid #dc2626' : '2px solid #e0e7ff',
                    borderRadius: '10px',
                    cursor: 'pointer'
                  }}>
                    <input
                      type="checkbox"
                      checked={formData.acknowledgeTerms}
                      onChange={(e) => setFormData({...formData, acknowledgeTerms: e.target.checked})}
                      style={{width: 'auto', margin: '0.2rem 0 0 0', cursor: 'pointer', flexShrink: 0}}
                    />
                    <div>
                      <span style={{fontWeight: '700', fontSize: '0.95rem', color: '#333'}}>
                        Terms & Conditions *
                      </span>
                      <p style={{margin: '0.3rem 0 0 0', fontSize: '0.85rem', color: '#666', lineHeight: '1.5'}}>
                        I agree to the grooming service terms and conditions. I certify that all information provided 
                        is accurate. I understand the cancellation policy (free cancellation up to 2 hours before appointment). 
                        For home services, I will be present during the grooming session.
                      </p>
                    </div>
                  </label>
                  {formErrors.acknowledgeTerms && (
                    <p style={{color: '#dc2626', fontSize: '0.85rem', margin: '0.5rem 0 0 0'}}>
                      ⚠️ {formErrors.acknowledgeTerms}
                    </p>
                  )}
                </div>

                {/* Payment Information Banner */}
                <div style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  padding: '1.5rem',
                  borderRadius: '15px',
                  marginBottom: '2rem',
                  textAlign: 'center'
                }}>
                  <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>💳</div>
                  <h4 style={{margin: '0 0 0.5rem 0', fontSize: '1.2rem'}}>
                    Zero Advance Payment • 100% Trust
                  </h4>
                  <p style={{margin: 0, fontSize: '0.95rem', opacity: 0.95, lineHeight: '1.5'}}>
                    Pay <strong>₹{totalPrice}</strong> only after your pet is groomed to your complete satisfaction. 
                    We accept cash and all UPI payment methods. Your trust is our priority!
                  </p>
                </div>

                {/* Final Price Summary */}
                <div style={{
                  background: 'white',
                  border: '3px solid #667eea',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  <h4 style={{margin: '0 0 1rem 0', color: '#667eea', fontSize: '1.2rem'}}>
                    💰 Final Price Summary
                  </h4>
                  <div style={{marginBottom: '1rem'}}>
                    {selectedServices.map(serviceId => {
                      const service = services.find(s => s.id === serviceId);
                      return (
                        <div key={serviceId} style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0',
                          borderBottom: selectedServices.indexOf(serviceId) !== selectedServices.length - 1 ? '1px solid #f0f0f0' : 'none'
                        }}>
                          <span style={{color: '#666'}}>{service.name}</span>
                          <span style={{fontWeight: '600', color: '#333'}}>₹{service.price}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: '1rem',
                    borderTop: '2px solid #667eea',
                    alignItems: 'center'
                  }}>
                    <div>
                      <span style={{fontSize: '1.1rem', fontWeight: '700', color: '#333'}}>
                        Total Amount
                      </span>
                      <p style={{margin: '0.2rem 0 0 0', fontSize: '0.8rem', color: '#666'}}>
                        Pay after service • {formatDuration(totalDuration)} total
                      </p>
                    </div>
                    <span style={{fontSize: '2rem', fontWeight: '900', color: '#667eea'}}>
                      ₹{totalPrice}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem'}}>
                  <button 
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{
                      padding: '1.2rem',
                      background: '#f1f5f9',
                      color: '#64748b',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '1.05rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#e2e8f0'}
                    onMouseLeave={(e) => e.target.style.background = '#f1f5f9'}
                  >
                    ← Back
                  </button>
                  <button 
                    type="submit"
                    style={{
                      padding: '1.2rem',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
                    }}
                  >
                    ✅ Confirm Booking - ₹{totalPrice}
                  </button>
                </div>

                <p style={{
                  textAlign: 'center',
                  color: '#999',
                  fontSize: '0.85rem',
                  marginTop: '1.5rem',
                  lineHeight: '1.6'
                }}>
                  🔒 Your information is secure and will only be used for this appointment.<br/>
                  By confirming, you agree to our terms and privacy policy.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default GroomingPage;