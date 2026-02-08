import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../components/Navbar';

function AIAssistantPage() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: '👋 Hello! I\'m your Pet Care AI Assistant. How can I help you today?' },
    { id: 2, sender: 'bot', text: 'I can help you with:\n• Pet health symptoms 🏥\n• Diet recommendations 🍖\n• Training tips 🎓\n• Behavior issues 🐾\n• General pet care advice 💚' }
  ]);
  
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickQuestions = [
    { q: 'My dog is vomiting', emoji: '🤢' },
    { q: 'Best food for puppies', emoji: '🍖' },
    { q: 'How to train my cat', emoji: '🎓' },
    { q: 'Pet vaccination schedule', emoji: '💉' },
  ];

 const sendMessage = async (text = input) => {
  if (!text.trim()) return;

  const userMessage = { id: Date.now(), sender: 'user', text };
  setMessages(prev => [...prev, userMessage]);
  setInput('');
  setIsTyping(true);

  try {
    const response = await fetch("http://localhost:5000/api/ai-chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: text })
    });

    const data = await response.json();

    const botMessage = {
      id: Date.now() + 1,
      sender: 'bot',
      text: data.reply
    };

    setMessages(prev => [...prev, botMessage]);
  } catch (error) {
    setMessages(prev => [...prev, {
      id: Date.now(),
      sender: 'bot',
      text: "❌ Server error. Please try again later."
    }]);
  }

  setIsTyping(false);
};


  return (
    <div className="page">
      <Navbar />
      <div className="content-container">
        <h1 className="page-title">🤖 AI Pet Care Assistant</h1>
        <p className="page-subtitle">Get instant expert advice for your pet's health and wellness</p>
        
        <div className="chat-container" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          maxWidth: '900px',
          margin: '0 auto',
          height: '650px',
          display: 'flex',
          flexDirection: 'column',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          overflow: 'hidden'
        }}>
          {/* Chat Header */}
          <div style={{
            padding: '1.5rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: '20px 20px 0 0'
          }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                🤖
              </div>
              <div>
                <div style={{fontSize: '1.2rem', fontWeight: 'bold'}}>Pet Care AI</div>
                <div style={{fontSize: '0.9rem', opacity: 0.9}}>
                  {isTyping ? 'Typing...' : 'Online • Ready to help'}
                </div>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="chat-messages" style={{
            flex: 1,
            padding: '2rem',
            overflowY: 'auto',
            background: '#f8f9fa'
          }}>
            {messages.map(msg => (
              <div key={msg.id} className={`message ${msg.sender}`} style={{
                marginBottom: '1.5rem',
                display: 'flex',
                justifyContent: msg.sender === 'bot' ? 'flex-start' : 'flex-end'
              }}>
                <div className="message-bubble" style={{
                  maxWidth: '75%',
                  padding: '1.2rem 1.5rem',
                  borderRadius: msg.sender === 'bot' ? '20px 20px 20px 5px' : '20px 20px 5px 20px',
                  background: msg.sender === 'bot' ? 'white' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: msg.sender === 'bot' ? '#333' : 'white',
                  whiteSpace: 'pre-line',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  lineHeight: '1.6'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="message bot" style={{
                marginBottom: '1.5rem',
                display: 'flex',
                justifyContent: 'flex-start'
              }}>
                <div style={{
                  padding: '1rem 1.5rem',
                  borderRadius: '20px',
                  background: 'white',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                }}>
                  <span style={{fontSize: '1.5rem'}}>💭</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div style={{
            padding: '1rem 2rem 0.5rem',
            borderTop: '1px solid #e0e0e0',
            background: 'white'
          }}>
            <div style={{fontSize: '0.85rem', color: '#666', marginBottom: '0.5rem', fontWeight: '600'}}>
              Quick Questions:
            </div>
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              flexWrap: 'wrap',
              marginBottom: '0.5rem'
            }}>
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(q.q)}
                  style={{
                    background: 'rgba(102, 126, 234, 0.1)',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: '#667eea',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(102, 126, 234, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(102, 126, 234, 0.1)';
                  }}
                >
                  {q.emoji} {q.q}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Input */}
          <form className="chat-input-form" onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }} style={{
            display: 'flex',
            padding: '1rem 2rem',
            borderTop: '1px solid #e0e0e0',
            background: 'white',
            gap: '1rem'
          }}>
            <input
              type="text"
              placeholder="Ask me anything about pet care..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                flex: 1,
                padding: '1rem 1.5rem',
                border: '2px solid #e0e0e0',
                borderRadius: '25px',
                fontSize: '1rem',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e0e0e0';
              }}
            />
            <button 
              type="submit" 
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '1rem 2.5rem',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '1rem',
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
              Send 🚀
            </button>
          </form>
        </div>

        {/* Disclaimer */}
        <div style={{
          marginTop: '2rem',
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '15px',
          padding: '1.5rem',
          maxWidth: '900px',
          margin: '2rem auto 0',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(239, 68, 68, 0.3)'
        }}>
          <p style={{color: '#ef4444', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            ⚠️ Important Disclaimer
          </p>
          <p style={{color: '#666', fontSize: '0.9rem', lineHeight: '1.6'}}>
            This AI assistant provides general pet care information only. It is NOT a substitute for professional veterinary advice, diagnosis, or treatment. For medical emergencies or specific health concerns, please consult a licensed veterinarian immediately.
          </p>
        </div>

        {/* Features */}
        <div style={{
          marginTop: '3rem',
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '2.5rem',
          maxWidth: '900px',
          margin: '3rem auto 0',
          backdropFilter: 'blur(20px)'
        }}>
          <h3 style={{fontSize: '1.8rem', marginBottom: '2rem', color: '#333', textAlign: 'center'}}>
            💡 What I Can Help You With
          </h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>🏥</div>
              <h4 style={{color: '#667eea', marginBottom: '0.3rem'}}>Health Symptoms</h4>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Identify common health issues</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>🍖</div>
              <h4 style={{color: '#667eea', marginBottom: '0.3rem'}}>Nutrition Advice</h4>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Best diet for your pet</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>🎓</div>
              <h4 style={{color: '#667eea', marginBottom: '0.3rem'}}>Training Tips</h4>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Behavioral guidance</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>💚</div>
              <h4 style={{color: '#667eea', marginBottom: '0.3rem'}}>General Care</h4>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Daily pet care tips</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AIAssistantPage;