import React, { useState } from 'react';
import Navbar from '../components/Navbar';

function DonationPage() {
  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedNGO, setSelectedNGO] = useState(null);
  const [transactionId, setTransactionId] = useState('');
  
  // State with prefixed keys to prevent browser recognition
  const [formData, setFormData] = useState({
    donation_name: '',
    donation_email: '',
    donation_phone: '',
    donation_address: '',
    donation_city: '',
    donation_state: '',
    donation_pincode: '',
    donation_pan: '',
    donation_amount: '',
    donation_customAmount: '',
    donation_paymentMethod: 'upi',
    donation_message: '',
    donation_anonymous: false,
    donation_taxReceipt: false
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const ngos = [
    { 
      id: 1, 
      name: 'Happy Paws Foundation', 
      cause: 'Rescue and rehabilitation of stray animals',
      image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop',
      verified: true,
      raised: '₹12,50,000',
      goal: '₹20,00,000',
      supporters: 850,
      location: 'Mumbai, Maharashtra',
      type: 'Rescue & Rehabilitation',
      regNumber: 'NGO/2018/0012345',
      registeredSince: '2018',
      mission: 'Dedicated to rescuing injured and abandoned animals, providing medical care, and finding them loving homes.',
      contactEmail: 'contact@happypaws.org',
      contactPhone: '+91-98765-43210',
      donationBreakdown: {
        500: 'Vaccination for 1 pet',
        1000: 'Emergency medical care for injured animal',
        2000: 'Shelter & food for 1 week',
        5000: 'Complete surgery & recovery package'
      }
    },
    { 
      id: 2, 
      name: 'Pet Welfare Society', 
      cause: 'Free medical treatment for street animals',
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop',
      verified: true,
      raised: '₹8,75,000',
      goal: '₹15,00,000',
      supporters: 620,
      location: 'Delhi NCR',
      type: 'Medical Treatment',
      regNumber: 'NGO/2016/0067890',
      registeredSince: '2016',
      mission: 'Providing free medical care and emergency treatment to street animals across Delhi NCR.',
      contactEmail: 'info@petwelfare.org',
      contactPhone: '+91-98765-12345',
      donationBreakdown: {
        500: 'Basic health checkup for 2 animals',
        1000: 'Emergency medical treatment',
        2000: 'Minor surgery with post-op care',
        5000: 'Major surgery & 2-week recovery'
      }
    },
    { 
      id: 3, 
      name: 'Animal Care Trust', 
      cause: 'Building shelter homes for abandoned pets',
      image: 'https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=400&h=300&fit=crop',
      verified: true,
      raised: '₹15,20,000',
      goal: '₹25,00,000',
      supporters: 1200,
      location: 'Bangalore, Karnataka',
      type: 'Shelter & Adoption',
      regNumber: 'NGO/2015/0098765',
      registeredSince: '2015',
      mission: 'Creating safe shelter spaces for abandoned animals and facilitating adoptions to loving families.',
      contactEmail: 'support@animalcare.org',
      contactPhone: '+91-98765-67890',
      donationBreakdown: {
        500: 'Food supplies for 5 animals for 1 day',
        1000: 'Weekly shelter maintenance',
        2000: 'Monthly care for 1 animal',
        5000: 'Complete adoption preparation package'
      }
    },
    { 
      id: 4, 
      name: 'Save Street Dogs', 
      cause: 'Vaccination and sterilization programs',
      image: 'https://images.unsplash.com/photo-1514984879728-be0aff75a6e8?w=400&h=300&fit=crop',
      verified: true,
      raised: '₹6,30,000',
      goal: '₹10,00,000',
      supporters: 480,
      location: 'Pune, Maharashtra',
      type: 'Vaccination & Sterilization',
      regNumber: 'NGO/2019/0054321',
      registeredSince: '2019',
      mission: 'Conducting mass vaccination drives and ABC (Animal Birth Control) programs to control street dog population humanely.',
      contactEmail: 'help@savestreetdogs.org',
      contactPhone: '+91-98765-11111',
      donationBreakdown: {
        500: 'Vaccination for 1 street dog',
        1000: 'Sterilization operation for 1 animal',
        2000: 'Complete ABC program for 2 dogs',
        5000: 'Community vaccination drive (10+ animals)'
      }
    },
    { 
      id: 5, 
      name: 'Paws & Claws Rescue', 
      cause: 'Emergency rescue operations for animals in distress',
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      verified: true,
      raised: '₹9,80,000',
      goal: '₹18,00,000',
      supporters: 720,
      location: 'Hyderabad, Telangana',
      type: 'Emergency Rescue',
      regNumber: 'NGO/2017/0023456',
      registeredSince: '2017',
      mission: '24/7 emergency response team for rescuing animals from accidents, natural disasters, and abuse situations.',
      contactEmail: 'rescue@pawsclaws.org',
      contactPhone: '+91-98765-22222',
      donationBreakdown: {
        500: 'Emergency rescue kit supplies',
        1000: 'Ambulance fuel for 5 rescues',
        2000: 'Emergency medical supplies',
        5000: 'Complete rescue operation equipment'
      }
    },
    { 
      id: 6, 
      name: 'Forever Home Foundation', 
      cause: 'Adoption and foster care programs',
      image: 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?w=400&h=300&fit=crop',
      verified: true,
      raised: '₹11,40,000',
      goal: '₹20,00,000',
      supporters: 950,
      location: 'Chennai, Tamil Nadu',
      type: 'Adoption Programs',
      regNumber: 'NGO/2014/0087654',
      registeredSince: '2014',
      mission: 'Matching rescued animals with loving families and providing support to foster parents.',
      contactEmail: 'adopt@foreverhome.org',
      contactPhone: '+91-98765-33333',
      donationBreakdown: {
        500: 'Adoption preparation for 1 pet',
        1000: 'Foster care supplies for 1 week',
        2000: 'Pre-adoption health checkup & grooming',
        5000: 'Complete adoption package (vet care + supplies)'
      }
    },
  ];

  const donationAmounts = [500, 1000, 2000, 5000];

  // Validation Functions (unchanged)
  const validateName = (name) => {
    if (!name.trim()) return 'Name is required';
    if (name.trim().length < 3) return 'Name must be at least 3 characters';
    if (name.trim().length > 50) return 'Name must not exceed 50 characters';
    if (!/^[a-zA-Z\s.]+$/.test(name)) return 'Name can only contain letters, spaces, and dots';
    return '';
  };

  const validateEmail = (email) => {
    if (!email.trim()) return 'Email is required';
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return '';
  };

  const validatePhone = (phone) => {
    if (!phone.trim()) return 'Phone number is required';
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) return 'Please enter a valid 10-digit Indian mobile number';
    return '';
  };

  const validateAddress = (address) => {
    if (!address.trim()) return 'Address is required';
    if (address.trim().length < 10) return 'Address must be at least 10 characters';
    if (address.trim().length > 200) return 'Address must not exceed 200 characters';
    return '';
  };

  const validateCity = (city) => {
    if (!city.trim()) return 'City is required';
    if (city.trim().length < 2) return 'City name must be at least 2 characters';
    if (!/^[a-zA-Z\s]+$/.test(city)) return 'City name can only contain letters and spaces';
    return '';
  };

  const validateState = (state) => {
    if (!state.trim()) return 'State is required';
    if (state.trim().length < 2) return 'State name must be at least 2 characters';
    if (!/^[a-zA-Z\s]+$/.test(state)) return 'State name can only contain letters and spaces';
    return '';
  };

  const validatePincode = (pincode) => {
    if (!pincode.trim()) return 'PIN code is required';
    if (!/^\d{6}$/.test(pincode)) return 'PIN code must be exactly 6 digits';
    return '';
  };

  const validatePAN = (pan) => {
    if (!pan.trim()) return 'PAN is required for 80G tax receipt';
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(pan)) return 'Invalid PAN format (e.g., ABCDE1234F)';
    return '';
  };

  const validateAmount = () => {
    if (!formData.donation_amount) return 'Please select a donation amount';
    if (formData.donation_amount === 'custom') {
      const amount = parseInt(formData.donation_customAmount);
      if (!formData.donation_customAmount) return 'Please enter a custom amount';
      if (isNaN(amount)) return 'Amount must be a number';
      if (amount < 100) return 'Minimum donation amount is ₹100';
      if (amount > 10000000) return 'Maximum donation amount is ₹1,00,00,000';
    }
    return '';
  };

  const validateMessage = (message) => {
    if (message && message.length > 500) return 'Message must not exceed 500 characters';
    return '';
  };

  // Validate field with prefixed names
  const validateField = (name, value) => {
    const fieldMap = {
      'donation_name': () => validateName(value),
      'donation_email': () => validateEmail(value),
      'donation_phone': () => validatePhone(value),
      'donation_address': () => validateAddress(value),
      'donation_city': () => validateCity(value),
      'donation_state': () => validateState(value),
      'donation_pincode': () => validatePincode(value),
      'donation_pan': () => formData.donation_taxReceipt ? validatePAN(value) : '',
      'donation_message': () => validateMessage(value),
      'donation_amount': () => validateAmount(),
      'donation_customAmount': () => validateAmount()
    };
    
    return fieldMap[name] ? fieldMap[name]() : '';
  };

  // FIXED: Handle field change - works with prefixed names
  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: fieldValue
    }));
  };

  // FIXED: Handle field blur - works with prefixed names
  const handleFieldBlur = (name, value) => {
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  // Validate entire form
  const validateForm = () => {
    const newErrors = {};
    
    newErrors.donation_name = validateName(formData.donation_name);
    newErrors.donation_email = validateEmail(formData.donation_email);
    newErrors.donation_phone = validatePhone(formData.donation_phone);
    newErrors.donation_address = validateAddress(formData.donation_address);
    newErrors.donation_city = validateCity(formData.donation_city);
    newErrors.donation_state = validateState(formData.donation_state);
    newErrors.donation_pincode = validatePincode(formData.donation_pincode);
    newErrors.donation_amount = validateAmount();
    newErrors.donation_message = validateMessage(formData.donation_message);
    
    if (formData.donation_taxReceipt) {
      newErrors.donation_pan = validatePAN(formData.donation_pan);
    }

    Object.keys(newErrors).forEach(key => {
      if (!newErrors[key]) delete newErrors[key];
    });

    setErrors(newErrors);
    
    const allTouched = {};
    Object.keys(formData).forEach(key => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    return Object.keys(newErrors).length === 0;
  };

  const handleDonateClick = (ngo) => {
    setSelectedNGO(ngo);
    setShowForm(true);
    setErrors({});
    setTouched({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const generateTransactionId = () => {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 7);
    return `PAY${timestamp}${random}`.toUpperCase();
  };

  // Email Confirmation Function
  const sendEmailConfirmation = async (donationData, txnId) => {
    try {
      console.log("📧 Sending donation confirmation email...");
      
      const finalAmount = formData.donation_amount === 'custom' ? formData.donation_customAmount : formData.donation_amount;
      const donationDate = new Date().toLocaleDateString('en-IN', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      });

      const confirmationDetails = `
Dear ${donationData.name},

Thank you for your generous donation of ₹${finalAmount} to ${selectedNGO.name}. Your support truly helps us continue our mission and make a meaningful difference.

Donation Details:
• Donor Name: ${donationData.name}
• Amount: ₹${finalAmount}
• Transaction ID: ${txnId}
• Date: ${donationDate}
• Payment Method: ${donationData.paymentMethod === 'upi' ? 'UPI (GPay, PhonePe, Paytm)' : donationData.paymentMethod === 'card' ? 'Credit/Debit Card' : 'Net Banking'}
• Organization: ${selectedNGO.name}
• Location: ${selectedNGO.location}

${formData.donation_taxReceipt ? `
Tax Receipt Information:
✅ Your 80G tax certificate will be emailed to you within 7 working days.
PAN Number: ${donationData.pan}
` : ''}

Your Impact:
${selectedNGO.donationBreakdown[formData.donation_amount] || 'Your donation will make a significant difference in animal welfare'}

${donationData.message ? `
Your Message:
"${donationData.message}"
` : ''}

We are deeply grateful for your kindness and support. Your contribution will directly help us in ${selectedNGO.cause.toLowerCase()}.

Next Steps:
• You will receive a payment confirmation shortly
• Tax receipt (if applicable) will be sent within 7 days
• You can track the impact of your donation on our website

Warm regards,
${selectedNGO.name}
${selectedNGO.contactEmail}
${selectedNGO.contactPhone}

Registration Number: ${selectedNGO.regNumber}
`;

      const emailData = {
        service_id: 'service_ejtrq4c',
        template_id: 'template_gb7c3uy',
        user_id: 'AgNGNpi5Cx7zL1ujU',
        template_params: {
          to_email: donationData.email,
          user_name: donationData.name,
          user_email: donationData.email,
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
        console.log("✅ Donation confirmation email sent!");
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
      const firstErrorField = document.querySelector('.error-input');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const finalAmount = formData.donation_amount === 'custom' ? formData.donation_customAmount : formData.donation_amount;
    const txnId = generateTransactionId();

    const donationData = {
      name: formData.donation_name,
      email: formData.donation_email,
      phone: formData.donation_phone,
      address: `${formData.donation_address}, ${formData.donation_city}, ${formData.donation_state} - ${formData.donation_pincode}`,
      ngoName: selectedNGO.name,
      amount: finalAmount,
      message: formData.donation_message,
      pan: formData.donation_pan,
      taxReceipt: formData.donation_taxReceipt,
      anonymous: formData.donation_anonymous,
      paymentMethod: formData.donation_paymentMethod
    };

    try {
      const res = await fetch("http://127.0.0.1:5000/api/donate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(donationData),
      });

      const result = await res.json();

      if (res.ok) {
        console.log("✅ Donation saved to database");
        
        // Send email confirmation
        const emailSent = await sendEmailConfirmation(donationData, txnId);
        
        setTransactionId(txnId);
        setShowForm(false);
        setShowSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (!emailSent) {
          console.warn("⚠️ Email notification failed, but donation was successful");
        }
      } else {
        alert(result.error || "Donation failed");
      }
    } catch (err) {
      console.error(err);
      alert("Cannot connect to backend. Make sure Flask is running and CORS is enabled.");
    }
  };

  const handleBackToHome = () => {
    setShowSuccess(false);
    setSelectedNGO(null);
    setFormData({
      donation_name: '',
      donation_email: '',
      donation_phone: '',
      donation_address: '',
      donation_city: '',
      donation_state: '',
      donation_pincode: '',
      donation_pan: '',
      donation_amount: '',
      donation_customAmount: '',
      donation_paymentMethod: 'upi',
      donation_message: '',
      donation_anonymous: false,
      donation_taxReceipt: false
    });
    setErrors({});
    setTouched({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // FIXED: Input component with proper autocomplete blocking
  const InputField = ({ name, type = 'text', placeholder, required = true, icon, maxLength }) => (
    <div style={{ marginBottom: '1rem' }}>
      <div style={{ position: 'relative' }}>
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={formData[name]}
          onChange={handleFieldChange}
          onBlur={(e) => handleFieldBlur(name, e.target.value)}
          maxLength={maxLength}
          required={required}
          autoComplete="new-password"
          data-form-type="other"
          data-lpignore="true"
          className={errors[name] && touched[name] ? 'error-input' : ''}
          style={{
            width: '100%',
            padding: icon ? '1rem 1rem 1rem 3rem' : '1rem',
            border: errors[name] && touched[name] ? '2px solid #ef4444' : '2px solid #e0e0e0',
            borderRadius: '12px',
            fontSize: '1rem',
            transition: 'all 0.3s',
            backgroundColor: errors[name] && touched[name] ? '#fef2f2' : 'white',
            boxSizing: 'border-box'
          }}
        />
        {icon && (
          <span style={{
            position: 'absolute',
            left: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '1.2rem',
            pointerEvents: 'none'
          }}>
            {icon}
          </span>
        )}
      </div>
      {errors[name] && touched[name] && (
        <div style={{
          color: '#ef4444',
          fontSize: '0.85rem',
          marginTop: '0.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
          animation: 'shake 0.3s'
        }}>
          <span>⚠️</span>
          <span>{errors[name]}</span>
        </div>
      )}
    </div>
  );

  // Success Page
  if (showSuccess) {
    return (
      <div className="page">
        <Navbar />
        <div className="content-container">
          <div style={{
            maxWidth: '700px',
            margin: '3rem auto',
            background: 'white',
            borderRadius: '25px',
            padding: '3rem',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            textAlign: 'center'
          }}>
            <div style={{
              width: '100px',
              height: '100px',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 2rem',
              fontSize: '3rem',
              animation: 'successPulse 0.6s ease-out'
            }}>
              🎉
            </div>

            <h1 style={{
              fontSize: '2.5rem',
              color: '#10b981',
              marginBottom: '1rem',
              fontWeight: '800'
            }}>
              Donation Successful!
            </h1>

            <p style={{
              fontSize: '1.2rem',
              color: '#666',
              marginBottom: '3rem',
              lineHeight: '1.8'
            }}>
              Thank you for your generous contribution! Your kindness will help save precious animal lives and give them a chance at a better future. 🐾
            </p>

            <div style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.05) 100%)',
              borderRadius: '20px',
              padding: '2rem',
              marginBottom: '2rem',
              border: '2px solid rgba(16, 185, 129, 0.2)'
            }}>
              <div style={{
                display: 'grid',
                gap: '1.5rem',
                textAlign: 'left'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid rgba(0,0,0,0.1)',
                  paddingBottom: '1rem'
                }}>
                  <span style={{ color: '#666', fontWeight: '600' }}>Transaction ID:</span>
                  <span style={{ 
                    color: '#10b981', 
                    fontWeight: '800',
                    fontFamily: 'monospace',
                    fontSize: '1.1rem'
                  }}>{transactionId}</span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid rgba(0,0,0,0.1)',
                  paddingBottom: '1rem'
                }}>
                  <span style={{ color: '#666', fontWeight: '600' }}>Donated Amount:</span>
                  <span style={{ 
                    color: '#333', 
                    fontWeight: '800',
                    fontSize: '1.8rem'
                  }}>₹{formData.donation_amount === 'custom' ? formData.donation_customAmount : formData.donation_amount}</span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid rgba(0,0,0,0.1)',
                  paddingBottom: '1rem'
                }}>
                  <span style={{ color: '#666', fontWeight: '600' }}>Organization:</span>
                  <span style={{ color: '#333', fontWeight: '700' }}>{selectedNGO.name}</span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid rgba(0,0,0,0.1)',
                  paddingBottom: '1rem'
                }}>
                  <span style={{ color: '#666', fontWeight: '600' }}>Location:</span>
                  <span style={{ color: '#333', fontWeight: '600' }}>{selectedNGO.location}</span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{ color: '#666', fontWeight: '600' }}>Date:</span>
                  <span style={{ color: '#333', fontWeight: '600' }}>
                    {new Date().toLocaleDateString('en-IN', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
              </div>
            </div>

            <div style={{
              background: 'rgba(99, 102, 241, 0.1)',
              padding: '1.5rem',
              borderRadius: '15px',
              marginBottom: '2rem',
              border: '2px solid rgba(99, 102, 241, 0.2)'
            }}>
              <p style={{
                color: '#4f46e5',
                fontWeight: '700',
                marginBottom: '0.5rem',
                fontSize: '1.1rem'
              }}>
                📧 Receipt Sent
              </p>
              <p style={{ color: '#666', fontSize: '0.95rem' }}>
                A detailed donation receipt has been sent to <strong>{formData.donation_email}</strong>
              </p>
              {formData.donation_taxReceipt && (
                <p style={{ 
                  color: '#10b981', 
                  fontSize: '0.9rem', 
                  marginTop: '0.5rem',
                  fontWeight: '600'
                }}>
                  ✅ Your 80G tax certificate will be emailed within 7 working days
                </p>
              )}
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
              padding: '1.5rem',
              borderRadius: '15px',
              marginBottom: '2rem'
            }}>
              <p style={{ color: '#92400e', fontSize: '1rem', lineHeight: '1.6' }}>
                <strong>🌟 Your Impact:</strong> Your donation of ₹{formData.donation_amount === 'custom' ? formData.donation_customAmount : formData.donation_amount} will {selectedNGO.donationBreakdown[formData.donation_amount] || 'make a significant difference in animal welfare'}
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem'
            }}>
              <button
                onClick={() => {
                  setShowSuccess(false);
                  setShowForm(false);
                  setSelectedNGO(null);
                }}
                style={{
                  padding: '1rem 2rem',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '15px',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                }}
              >
                View More NGOs
              </button>
              <button
                onClick={handleBackToHome}
                style={{
                  padding: '1rem 2rem',
                  background: 'white',
                  color: '#333',
                  border: '2px solid #e0e0e0',
                  borderRadius: '15px',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#f9fafb';
                  e.target.style.borderColor = '#d1d5db';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'white';
                  e.target.style.borderColor = '#e0e0e0';
                }}
              >
                Back to Home
              </button>
            </div>
          </div>

          <style>{`
            @keyframes successPulse {
              0% { transform: scale(0.5); opacity: 0; }
              50% { transform: scale(1.1); }
              100% { transform: scale(1); opacity: 1; }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar />
      <div className="content-container">
        <h1 className="page-title">💝 Support Animal Welfare</h1>
        <p className="page-subtitle">Your donation can save lives and bring hope to abandoned animals</p>
        
        {!showForm ? (
          <>
            {/* Impact Stats */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '3rem',
              marginBottom: '3rem',
              backdropFilter: 'blur(20px)'
            }}>
              <h3 style={{textAlign: 'center', fontSize: '2rem', marginBottom: '2rem', color: '#333'}}>
                Our Impact Together 🌟
              </h3>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center'}}>
                <div>
                  <div style={{fontSize: '3rem', fontWeight: 'bold', color: '#667eea'}}>15,000+</div>
                  <div style={{color: '#666', fontWeight: '600'}}>Animals Rescued</div>
                </div>
                <div>
                  <div style={{fontSize: '3rem', fontWeight: 'bold', color: '#10b981'}}>₹42L+</div>
                  <div style={{color: '#666', fontWeight: '600'}}>Funds Raised</div>
                </div>
                <div>
                  <div style={{fontSize: '3rem', fontWeight: 'bold', color: '#f59e0b'}}>3,150+</div>
                  <div style={{color: '#666', fontWeight: '600'}}>Donors</div>
                </div>
                <div>
                  <div style={{fontSize: '3rem', fontWeight: 'bold', color: '#ec4899'}}>25+</div>
                  <div style={{color: '#666', fontWeight: '600'}}>Partner NGOs</div>
                </div>
              </div>
            </div>

            <div className="cards-grid">
              {ngos.map(ngo => (
                <div key={ngo.id} className="donation-card" style={{
                  background: 'white', 
                  borderRadius: '20px', 
                  overflow: 'hidden', 
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)', 
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 50px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.1)';
                }}
                >
                  <div style={{position: 'relative'}}>
                    <img 
                      src={ngo.image} 
                      alt={ngo.name}
                      style={{width: '100%', height: '200px', objectFit: 'cover'}}
                    />
                    {ngo.verified && (
                      <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: '#10b981',
                        color: 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)'
                      }}>
                        ✓ Verified
                      </div>
                    )}
                    <div style={{
                      position: 'absolute',
                      bottom: '10px',
                      left: '10px',
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#333',
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      backdropFilter: 'blur(10px)'
                    }}>
                      {ngo.type}
                    </div>
                  </div>
                  <div style={{padding: '2rem'}}>
                    <h3 style={{fontSize: '1.5rem', marginBottom: '0.5rem', color: '#333'}}>{ngo.name}</h3>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '1rem',
                      color: '#666',
                      fontSize: '0.9rem'
                    }}>
                      <span>📍</span>
                      <span>{ngo.location}</span>
                    </div>
                    <p className="donation-cause" style={{color: '#666', marginBottom: '1rem', lineHeight: '1.6'}}>{ngo.cause}</p>
                    
                    <div style={{
                      display: 'flex',
                      gap: '1rem',
                      marginBottom: '1.5rem',
                      fontSize: '0.85rem'
                    }}>
                      <div style={{
                        background: 'rgba(99, 102, 241, 0.1)',
                        padding: '0.5rem 1rem',
                        borderRadius: '10px',
                        flex: 1,
                        textAlign: 'center'
                      }}>
                        <div style={{color: '#667eea', fontWeight: '700'}}>Reg. Since</div>
                        <div style={{color: '#333', fontWeight: '600'}}>{ngo.registeredSince}</div>
                      </div>
                      <div style={{
                        background: 'rgba(16, 185, 129, 0.1)',
                        padding: '0.5rem 1rem',
                        borderRadius: '10px',
                        flex: 1,
                        textAlign: 'center'
                      }}>
                        <div style={{color: '#10b981', fontWeight: '700'}}>NGO ID</div>
                        <div style={{color: '#333', fontWeight: '600', fontSize: '0.75rem'}}>{ngo.regNumber}</div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div style={{marginBottom: '1rem'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem'}}>
                        <span style={{fontWeight: '600', color: '#667eea'}}>Raised: {ngo.raised}</span>
                        <span style={{color: '#999'}}>Goal: {ngo.goal}</span>
                      </div>
                      <div style={{background: '#e0e0e0', height: '10px', borderRadius: '10px', overflow: 'hidden'}}>
                        <div style={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          height: '100%',
                          width: `${(parseInt(ngo.raised.replace(/[₹,]/g, '')) / parseInt(ngo.goal.replace(/[₹,]/g, ''))) * 100}%`,
                          borderRadius: '10px',
                          transition: 'width 0.5s ease'
                        }}></div>
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '1.5rem',
                      color: '#666',
                      fontSize: '0.9rem'
                    }}>
                      <span>👥</span>
                      <span><strong>{ngo.supporters}</strong> supporters</span>
                    </div>

                    <button 
                      className="card-btn donate-btn" 
                      onClick={() => handleDonateClick(ngo)}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '15px',
                        fontSize: '1.1rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
                      }}
                    >
                      💝 Donate Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Why Donate Section */}
            <div style={{
              marginTop: '4rem',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '3rem',
              backdropFilter: 'blur(20px)'
            }}>
              <h3 style={{fontSize: '2rem', marginBottom: '2rem', color: '#333', textAlign: 'center'}}>
                Why Your Donation Matters 💚
              </h3>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem'}}>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🏥</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Medical Care</h4>
                  <p style={{color: '#666'}}>Emergency treatment and surgeries for injured animals</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🏠</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Shelter & Food</h4>
                  <p style={{color: '#666'}}>Safe homes and nutritious meals for strays</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💉</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Vaccination</h4>
                  <p style={{color: '#666'}}>Protect animals from deadly diseases</p>
                </div>
                <div style={{textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>❤️</div>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Adoption Programs</h4>
                  <p style={{color: '#666'}}>Find loving families for rescued pets</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="form-container" style={{padding: '2rem 0'}}>
            <div className="form-card" style={{
              background: 'white',
              borderRadius: '25px',
              padding: '3rem',
              maxWidth: '800px',
              margin: '0 auto',
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
            }}>
              {/* Organization Detail Header */}
              <div style={{marginBottom: '3rem'}}>
                <div style={{position: 'relative', marginBottom: '2rem'}}>
                  <img 
                    src={selectedNGO.image} 
                    alt={selectedNGO.name}
                    style={{
                      width: '100%',
                      height: '200px',
                      borderRadius: '20px',
                      objectFit: 'cover'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    background: '#10b981',
                    color: 'white',
                    padding: '0.7rem 1.2rem',
                    borderRadius: '25px',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 4px 15px rgba(16, 185, 129, 0.5)'
                  }}>
                    ✓ Verified NGO
                  </div>
                </div>

                <h2 style={{fontSize: '2rem', marginBottom: '1rem', color: '#333'}}>
                  {selectedNGO.name}
                </h2>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    background: 'rgba(99, 102, 241, 0.1)',
                    padding: '1rem',
                    borderRadius: '12px'
                  }}>
                    <div style={{fontSize: '0.85rem', color: '#666', marginBottom: '0.3rem'}}>📍 Location</div>
                    <div style={{fontWeight: '700', color: '#333'}}>{selectedNGO.location}</div>
                  </div>
                  <div style={{
                    background: 'rgba(16, 185, 129, 0.1)',
                    padding: '1rem',
                    borderRadius: '12px'
                  }}>
                    <div style={{fontSize: '0.85rem', color: '#666', marginBottom: '0.3rem'}}>🏢 Type</div>
                    <div style={{fontWeight: '700', color: '#333'}}>{selectedNGO.type}</div>
                  </div>
                  <div style={{
                    background: 'rgba(245, 158, 11, 0.1)',
                    padding: '1rem',
                    borderRadius: '12px'
                  }}>
                    <div style={{fontSize: '0.85rem', color: '#666', marginBottom: '0.3rem'}}>📅 Registered Since</div>
                    <div style={{fontWeight: '700', color: '#333'}}>{selectedNGO.registeredSince}</div>
                  </div>
                </div>

                <div style={{
                  background: 'rgba(236, 72, 153, 0.1)',
                  padding: '1rem',
                  borderRadius: '12px',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{fontSize: '0.85rem', color: '#666', marginBottom: '0.3rem'}}>🆔 Registration Number</div>
                  <div style={{fontWeight: '700', color: '#333', fontFamily: 'monospace'}}>{selectedNGO.regNumber}</div>
                </div>

                <p style={{
                  color: '#666',
                  lineHeight: '1.8',
                  fontSize: '1.05rem',
                  marginBottom: '1.5rem'
                }}>
                  {selectedNGO.mission}
                </p>

                {/* Where Your Donation Goes */}
                <div style={{
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                  padding: '2rem',
                  borderRadius: '20px',
                  border: '2px solid rgba(99, 102, 241, 0.2)'
                }}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    marginBottom: '1.5rem',
                    color: '#333',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span>💰</span> Where Your Donation Goes
                  </h3>
                  <div style={{display: 'grid', gap: '1rem'}}>
                    {Object.entries(selectedNGO.donationBreakdown).map(([amount, impact]) => (
                      <div key={amount} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1rem',
                        background: 'white',
                        borderRadius: '12px',
                        border: '2px solid rgba(99, 102, 241, 0.1)'
                      }}>
                        <div style={{
                          minWidth: '80px',
                          padding: '0.7rem 1rem',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          borderRadius: '10px',
                          fontWeight: '800',
                          textAlign: 'center',
                          fontSize: '1.1rem'
                        }}>
                          ₹{amount}
                        </div>
                        <div style={{
                          flex: 1,
                          color: '#333',
                          fontSize: '0.95rem',
                          fontWeight: '600'
                        }}>
                          {impact}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} autoComplete="off">
                {/* Amount Selection */}
                <div className="form-section" style={{marginBottom: '2.5rem'}}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    marginBottom: '1.5rem',
                    color: '#333',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span>💸</span> Select Donation Amount
                  </h3>
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1rem'}}>
                    {donationAmounts.map(amount => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => {
                          setFormData({...formData, donation_amount: amount.toString(), donation_customAmount: ''});
                          setErrors(prev => ({...prev, donation_amount: '', donation_customAmount: ''}));
                        }}
                        style={{
                          padding: '1.5rem',
                          border: formData.donation_amount === amount.toString() ? '3px solid #10b981' : '2px solid #e0e0e0',
                          borderRadius: '15px',
                          background: formData.donation_amount === amount.toString() ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.1) 100%)' : 'white',
                          cursor: 'pointer',
                          fontWeight: '800',
                          fontSize: '1.4rem',
                          transition: 'all 0.3s',
                          color: formData.donation_amount === amount.toString() ? '#059669' : '#333'
                        }}
                        onMouseEnter={(e) => {
                          if (formData.donation_amount !== amount.toString()) {
                            e.target.style.borderColor = '#10b981';
                            e.target.style.background = 'rgba(16, 185, 129, 0.05)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (formData.donation_amount !== amount.toString()) {
                            e.target.style.borderColor = '#e0e0e0';
                            e.target.style.background = 'white';
                          }
                        }}
                      >
                        ₹{amount}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({...formData, donation_amount: 'custom'});
                      setErrors(prev => ({...prev, donation_amount: ''}));
                    }}
                    style={{
                      width: '100%',
                      padding: '1.2rem',
                      border: formData.donation_amount === 'custom' ? '3px solid #10b981' : '2px solid #e0e0e0',
                      borderRadius: '15px',
                      background: formData.donation_amount === 'custom' ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.1) 100%)' : 'white',
                      cursor: 'pointer',
                      fontWeight: '700',
                      fontSize: '1.1rem',
                      marginBottom: '1rem',
                      transition: 'all 0.3s',
                      color: formData.donation_amount === 'custom' ? '#059669' : '#333'
                    }}
                  >
                    💰 Custom Amount
                  </button>

                  {formData.donation_amount === 'custom' && (
                    <InputField
                      name="donation_customAmount"
                      type="number"
                      placeholder="Enter custom amount (Min: ₹100)"
                      icon="₹"
                      required={true}
                    />
                  )}
                  
                  {errors.donation_amount && touched.donation_amount && (
                    <div style={{
                      color: '#ef4444',
                      fontSize: '0.85rem',
                      marginTop: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      animation: 'shake 0.3s'
                    }}>
                      <span>⚠️</span>
                      <span>{errors.donation_amount}</span>
                    </div>
                  )}
                </div>

                {/* Your Information */}
                <div className="form-section" style={{marginBottom: '2.5rem'}}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    marginBottom: '1.5rem',
                    color: '#333',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span>👤</span> Your Information
                  </h3>
                  
                  <InputField
                    name="donation_name"
                    type="text"
                    placeholder="Full Name *"
                    icon="👤"
                    maxLength={50}
                    required={true}
                  />
                  
                  <InputField
                    name="donation_email"
                    type="text"
                    placeholder="Email Address *"
                    icon="📧"
                    required={true}
                  />
                  
                  <InputField
                    name="donation_phone"
                    type="text"
                    placeholder="Phone Number (10 digits) *"
                    icon="📱"
                    maxLength={10}
                    required={true}
                  />
                  
                  <InputField
                    name="donation_address"
                    type="text"
                    placeholder="Complete Address *"
                    icon="🏠"
                    maxLength={200}
                    required={true}
                  />
                  
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                    <InputField
                      name="donation_city"
                      type="text"
                      placeholder="City *"
                      icon="🏙️"
                      required={true}
                    />
                    <InputField
                      name="donation_state"
                      type="text"
                      placeholder="State *"
                      icon="📍"
                      required={true}
                    />
                  </div>
                  
                  <InputField
                    name="donation_pincode"
                    type="text"
                    placeholder="PIN Code (6 digits) *"
                    icon="📮"
                    maxLength={6}
                    required={true}
                  />
                  
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '1rem',
                    cursor: 'pointer',
                    padding: '1rem',
                    background: 'rgba(99, 102, 241, 0.05)',
                    borderRadius: '12px',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(99, 102, 241, 0.05)'}
                  >
                    <input
                      type="checkbox"
                      name="donation_taxReceipt"
                      checked={formData.donation_taxReceipt}
                      onChange={handleFieldChange}
                      style={{width: 'auto', margin: 0, cursor: 'pointer'}}
                    />
                    <span style={{fontWeight: '600'}}>I want 80G tax receipt (PAN required)</span>
                  </label>

                  {formData.donation_taxReceipt && (
                    <InputField
                      name="donation_pan"
                      type="text"
                      placeholder="PAN Number (e.g., ABCDE1234F) *"
                      icon="🆔"
                      maxLength={10}
                      required={true}
                    />
                  )}

                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer',
                    padding: '1rem',
                    background: 'rgba(236, 72, 153, 0.05)',
                    borderRadius: '12px',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(236, 72, 153, 0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(236, 72, 153, 0.05)'}
                  >
                    <input
                      type="checkbox"
                      name="donation_anonymous"
                      checked={formData.donation_anonymous}
                      onChange={handleFieldChange}
                      style={{width: 'auto', margin: 0, cursor: 'pointer'}}
                    />
                    <span style={{fontWeight: '600'}}>Make this donation anonymous</span>
                  </label>
                </div>

                {/* Payment Method */}
                <div className="form-section" style={{marginBottom: '2.5rem'}}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    marginBottom: '1.5rem',
                    color: '#333',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span>💳</span> Payment Method
                  </h3>
                  <select
                    name="donation_paymentMethod"
                    value={formData.donation_paymentMethod}
                    onChange={handleFieldChange}
                    autoComplete="new-password"
                    data-form-type="other"
                    style={{
                      width: '100%',
                      padding: '1.2rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      fontSize: '1.05rem',
                      fontWeight: '600',
                      background: 'white',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      boxSizing: 'border-box'
                    }}
                  >
                    <option value="upi">📱 UPI (GPay, PhonePe, Paytm)</option>
                    <option value="card">💳 Credit/Debit Card</option>
                    <option value="netbanking">🏦 Net Banking</option>
                  </select>
                </div>

                {/* Message */}
                <div className="form-section" style={{marginBottom: '2.5rem'}}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    marginBottom: '1.5rem',
                    color: '#333',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span>💌</span> Message (Optional)
                  </h3>
                  <div style={{position: 'relative'}}>
                    <textarea
                      name="donation_message"
                      placeholder="Leave a message of support..."
                      value={formData.donation_message}
                      onChange={handleFieldChange}
                      onBlur={(e) => handleFieldBlur('donation_message', e.target.value)}
                      maxLength={500}
                      rows="4"
                      autoComplete="new-password"
                      data-form-type="other"
                      data-lpignore="true"
                      className={errors.donation_message && touched.donation_message ? 'error-input' : ''}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        border: errors.donation_message && touched.donation_message ? '2px solid #ef4444' : '2px solid #e0e0e0',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        fontFamily: 'inherit',
                        resize: 'vertical',
                        transition: 'all 0.3s',
                        backgroundColor: errors.donation_message && touched.donation_message ? '#fef2f2' : 'white',
                        boxSizing: 'border-box'
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: '10px',
                      right: '10px',
                      fontSize: '0.8rem',
                      color: '#999',
                      pointerEvents: 'none'
                    }}>
                      {formData.donation_message.length}/500
                    </div>
                  </div>
                  {errors.donation_message && touched.donation_message && (
                    <div style={{
                      color: '#ef4444',
                      fontSize: '0.85rem',
                      marginTop: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      animation: 'shake 0.3s'
                    }}>
                      <span>⚠️</span>
                      <span>{errors.donation_message}</span>
                    </div>
                  )}
                </div>

                {/* Confirmation Card */}
                <div style={{
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%)',
                  padding: '2rem',
                  borderRadius: '20px',
                  marginBottom: '2rem',
                  border: '2px solid rgba(99, 102, 241, 0.2)'
                }}>
                  <h4 style={{
                    fontSize: '1.2rem',
                    marginBottom: '1rem',
                    color: '#333',
                    fontWeight: '700'
                  }}>
                    ✅ Donation Confirmation
                  </h4>
                  <p style={{color: '#666', marginBottom: '0.5rem', fontSize: '1rem'}}>
                    You are donating to:
                  </p>
                  <p style={{color: '#333', fontWeight: '700', fontSize: '1.1rem', marginBottom: '0.5rem'}}>
                    ✔ {selectedNGO.name}
                  </p>
                  <p style={{color: '#666', fontSize: '0.95rem'}}>
                    📍 {selectedNGO.location}
                  </p>
                </div>

                {/* Tax Benefit */}
                <div style={{
                  background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.1) 100%)',
                  padding: '1.5rem',
                  borderRadius: '15px',
                  marginBottom: '2rem',
                  border: '2px solid rgba(16, 185, 129, 0.2)'
                }}>
                  <p style={{color: '#059669', fontWeight: '700', marginBottom: '0.5rem', fontSize: '1.1rem'}}>
                    🎁 Tax Benefit: 80G Certified
                  </p>
                  <p style={{color: '#666', fontSize: '0.95rem'}}>
                    You can claim up to 50% tax deduction on your donation under Section 80G
                  </p>
                </div>

                {/* Action Buttons */}
                <div style={{display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem'}}>
                  <button 
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setErrors({});
                      setTouched({});
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{
                      padding: '1.2rem',
                      background: 'white',
                      color: '#333',
                      border: '2px solid #e0e0e0',
                      borderRadius: '15px',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#f3f4f6';
                      e.target.style.borderColor = '#d1d5db';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'white';
                      e.target.style.borderColor = '#e0e0e0';
                    }}
                  >
                    ← Back
                  </button>
                  <button 
                    type="submit"
                    style={{
                      padding: '1.2rem',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '15px',
                      fontSize: '1.2rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.4)';
                    }}
                  >
                    💝 Donate ₹{formData.donation_amount === 'custom' ? (formData.donation_customAmount || '0') : (formData.donation_amount || '0')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes successPulse {
          0% { transform: scale(0.5); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        .error-input:focus {
          outline: none;
          border-color: #ef4444 !important;
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
        }

        * {
          box-sizing: border-box;
        }
        
        /* ENHANCED AUTOFILL PREVENTION - FIXED */
        input[name^="donation_"]:-webkit-autofill,
        input[name^="donation_"]:-webkit-autofill:hover,
        input[name^="donation_"]:-webkit-autofill:focus,
        input[name^="donation_"]:-webkit-autofill:active,
        textarea[name^="donation_"]:-webkit-autofill,
        textarea[name^="donation_"]:-webkit-autofill:hover,
        textarea[name^="donation_"]:-webkit-autofill:focus,
        textarea[name^="donation_"]:-webkit-autofill:active,
        select[name^="donation_"]:-webkit-autofill,
        select[name^="donation_"]:-webkit-autofill:hover,
        select[name^="donation_"]:-webkit-autofill:focus,
        select[name^="donation_"]:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 1000px white inset !important;
          -webkit-text-fill-color: #333 !important;
          transition: background-color 5000s ease-in-out 0s !important;
          caret-color: #333 !important;
        }

        /* Additional protection for all donation inputs */
        input[name^="donation_"],
        textarea[name^="donation_"],
        select[name^="donation_"] {
          background-color: white !important;
        }
        
        /* Prevent browser autofill dropdown */
        input[name^="donation_"]::-webkit-contacts-auto-fill-button,
        input[name^="donation_"]::-webkit-credentials-auto-fill-button {
          visibility: hidden;
          display: none !important;
          pointer-events: none;
          height: 0;
          width: 0;
          margin: 0;
        }
      `}</style>
    </div>
  );
}

export default DonationPage;