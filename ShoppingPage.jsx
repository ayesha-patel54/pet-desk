import React, { useState } from 'react';
import Navbar from '../components/Navbar';

function ShoppingPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  const products = [
    {
      id: 1,
      name: 'Premium Dog Collar',
      category: 'Accessories',
      price: 299,
      image: 'https://tse3.mm.bing.net/th/id/OIP.c7B6RLIJ17D18RT8euQA7QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      rating: 4.5,
      reviews: 120
    },
    {
      id: 2,
      name: 'Stainless Steel Cat Bowl',
      category: 'Accessories',
      price: 199,
      image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 85
    },
    {
      id: 3,
      name: 'Premium Dog Food 5kg',
      category: 'Food',
      price: 1200,
      image: 'https://tse3.mm.bing.net/th/id/OIP.GzP55DM-InBe7LLqWuf5lQHaHD?rs=1&pid=ImgDetMain&o=7&rm=3',
      rating: 4.7,
      reviews: 250
    },
    {
      id: 4,
      name: 'Cat Food Variety Pack',
      category: 'Food',
      price: 899,
      image: 'https://tse1.mm.bing.net/th/id/OIP.i_RVkgXxWLH8fvPOCFam8AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      rating: 4.6,
      reviews: 180
    },
    {
      id: 5,
      name: 'Pet Multivitamins',
      category: 'Medical',
      price: 450,
      image: 'https://tse1.explicit.bing.net/th/id/OIP.FnOELAvN-X3tcVNfqYPcsQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      rating: 4.9,
      reviews: 95
    },
    {
      id: 6,
      name: 'Pet First Aid Kit',
      category: 'Medical',
      price: 599,
      image: 'https://tse1.mm.bing.net/th/id/OIP.J9BiT44SyPcrI__nrRFnAgHaFS?rs=1&pid=ImgDetMain&o=7&rm=3',
      rating: 4.7,
      reviews: 65
    },
    {
      id: 7,
      name: 'Interactive Toy Set',
      category: 'Accessories',
      price: 349,
      image: 'https://shop.petlife.com/cdn/shop/articles/DALL_E_2024-06-05_22.34.51_-_A_bright_spacious_room_filled_with_various_interactive_toys_for_active_dogs._The_toys_include_puzzle_feeders_chew_toys_fetch_toys_and_treat-dispen.webp?v=1717641309',
      rating: 4.5,
      reviews: 140
    },
    {
      id: 9,
      name: 'Luxury Pet Bed',
      category: 'Accessories',
      price: 1599,
      image: 'https://tse3.mm.bing.net/th/id/OIP.0SOSS10rqPFI4G-gQtxCWwHaHa?w=1600&h=1600&rs=1&pid=ImgDetMain&o=7&rm=3',
      rating: 4.9,
      reviews: 78
    },
    {
      id: 10,
      name: 'Automatic Water Fountain',
      category: 'Accessories',
      price: 899,
      image: 'https://alexnld.com/wp-content/uploads/2022/02/38baecd4-31da-4d71-b2a0-13790c6838ab.jpg',
      rating: 4.6,
      reviews: 92
    }
  ];

  const categories = ['All', 'Accessories', 'Food', 'Medical'];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // ✅ NEW: Send Email Directly from Frontend using EmailJS
  const sendEmailConfirmation = async (orderData) => {
    try {
      console.log("📧 Sending email from frontend...");
      
      // Build order details
      const orderDetails = orderData.cart.map(item => 
        `• ${item.product} x ${item.quantity} = ₹${item.price * item.quantity}`
      ).join('\n');

      const fullOrderDetails = `
Your order has been successfully placed! 🐾

Order Summary:
${orderDetails}

Total Amount: ₹${orderData.total}
Payment Method: ${orderData.paymentMethod.toUpperCase()}
Delivery Address: ${orderData.address}, ${orderData.city} - ${orderData.pincode}
`;

      // ✅ EmailJS Configuration
      const emailData = {
        service_id: 'service_ejtrq4c',
        template_id: 'template_gb7c3uy',
        user_id: 'AgNGNpi5Cx7zL1ujU',
        template_params: {
          to_email: orderData.email,
          user_name: orderData.name,
          user_email: orderData.email,
          order_details: fullOrderDetails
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
        console.log("✅ Email sent successfully!");
        return true;
      } else {
        const errorText = await response.text();
        console.error("❌ Email failed:", errorText);
        return false;
      }
    } catch (error) {
      console.error("❌ Email error:", error);
      return false;
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.pincode) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const payload = {
        ...formData,
        cart: cart.map(item => ({
          product: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        total: getTotalPrice()
      };

      // ✅ Step 1: Save to Database
      const res = await fetch("http://localhost:5000/api/shop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await res.json();

      if (res.ok) {
        console.log("✅ Order saved to database");
        
        // ✅ Step 2: Send Email from Frontend
        const emailSent = await sendEmailConfirmation(payload);
        
        if (emailSent) {
          alert(`Order placed successfully! 🎉\n\n✅ Confirmation email sent to ${formData.email}\n\nOrder ID: #SH${Date.now()}\nTotal: ₹${getTotalPrice()}`);
        } else {
          alert(`Order placed successfully! 🎉\n\n⚠️ Email notification failed, but your order is confirmed.\n\nOrder ID: #SH${Date.now()}\nTotal: ₹${getTotalPrice()}`);
        }
        
        // Reset form
        setCart([]);
        setFormData({
          name: '',
          email: '',
          phone: '',
          address: '',
          city: '',
          pincode: '',
          paymentMethod: 'cod'
        });
        setShowCheckout(false);
      } else {
        alert("Error: " + (result.error || "Something went wrong"));
      }
    } catch (err) {
      console.error("Server error:", err);
      alert("Server error: " + err.message);
    }
  };

  if (showCheckout) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Navbar />
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ color: 'white', fontSize: '2rem', marginBottom: '2rem' }}>
            🛒 Checkout
          </h2>

          <div style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '15px',
            marginBottom: '2rem',
            boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
          }}>
            {cart.map(item => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem',
                  fontSize: '1rem'
                }}
              >
                <span>{item.name} x {item.quantity}</span>
                <span style={{ fontWeight: 'bold' }}>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <hr style={{ margin: '1rem 0', border: 'none', borderTop: '2px solid #e0e0e0' }} />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: '700',
              fontSize: '1.2rem',
              marginTop: '0.5rem'
            }}>
              <span>Total:</span>
              <span style={{ color: '#5865F2' }}>₹{getTotalPrice()}</span>
            </div>
          </div>

          <div style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '15px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ marginBottom: '1rem' }}>Shipping Details</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <input
                type="text"
                placeholder="Name *"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                style={{
                  padding: '0.8rem',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
              <input
                type="email"
                placeholder="Email *"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                style={{
                  padding: '0.8rem',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
              <input
                type="tel"
                placeholder="Phone *"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                style={{
                  padding: '0.8rem',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
              <input
                type="text"
                placeholder="Address *"
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                style={{
                  padding: '0.8rem',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
              <input
                type="text"
                placeholder="City *"
                value={formData.city}
                onChange={e => setFormData({ ...formData, city: e.target.value })}
                style={{
                  padding: '0.8rem',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
              <input
                type="text"
                placeholder="Pincode *"
                value={formData.pincode}
                onChange={e => setFormData({ ...formData, pincode: e.target.value })}
                style={{
                  padding: '0.8rem',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
              <select
                value={formData.paymentMethod}
                onChange={e => setFormData({ ...formData, paymentMethod: e.target.value })}
                style={{
                  padding: '0.8rem',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="cod">Cash on Delivery</option>
                <option value="online">Online Payment</option>
              </select>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
              <button
                onClick={() => setShowCheckout(false)}
                style={{
                  flex: 1,
                  padding: '0.8rem',
                  background: 'white',
                  border: '2px solid #5865F2',
                  color: '#5865F2',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                ← Back to Shopping
              </button>
              <button
                onClick={handleSubmit}
                style={{
                  flex: 1,
                  padding: '0.8rem',
                  background: '#5865F2',
                  border: 'none',
                  color: 'white',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Navbar />
      <div style={{ padding: '2rem' }}>
        <h1 style={{
          color: 'white',
          fontSize: '2.5rem',
          marginBottom: '2rem',
          textAlign: 'center',
          fontWeight: 'bold'
        }}>
          🛍️ Pet Shopping
        </h1>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '3rem',
          flexWrap: 'wrap',
          padding: '0 2rem'
        }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.7rem 2rem',
                background: selectedCategory === cat ? 'white' : 'rgba(255,255,255,0.2)',
                color: selectedCategory === cat ? '#333' : 'white',
                border: selectedCategory === cat ? 'none' : '2px solid white',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {filteredProducts.map(product => (
            <div
              key={product.id}
              style={{
                background: 'white',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
              }}
            >
              <div style={{
                width: '100%',
                height: '280px',
                overflow: 'hidden',
                background: '#f5f5f5'
              }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{
                  fontSize: '1.3rem',
                  marginBottom: '0.5rem',
                  color: '#333',
                  fontWeight: 'bold'
                }}>
                  {product.name}
                </h3>
                <p style={{
                  color: '#888',
                  fontSize: '0.9rem',
                  marginBottom: '1rem'
                }}>
                  {product.category}
                </p>
                <p style={{
                  fontSize: '1.8rem',
                  color: '#5865F2',
                  fontWeight: 'bold',
                  marginBottom: '1rem'
                }}>
                  ₹{product.price}
                </p>
                <button
                  onClick={() => addToCart(product)}
                  style={{
                    width: '100%',
                    padding: '0.9rem',
                    background: '#5865F2',
                    color: 'white',
                    border: 'none',
                    borderRadius: '30px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'background 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#4752C4';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#5865F2';
                  }}
                >
                  🛒 ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 1000
          }}>
            <button
              onClick={() => setShowCheckout(true)}
              style={{
                padding: '1rem 2rem',
                background: 'white',
                color: '#5865F2',
                border: 'none',
                borderRadius: '30px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              🛒 Cart ({cart.length}) | ₹{getTotalPrice()}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShoppingPage;