import axios from "axios";
import { useEffect } from "react";
import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const API_URL = "http://localhost:5000/reminders";
const PETS_API_URL = "http://localhost:5000/pets";

// ==================== EMAIL CONFIGURATION ====================
// EmailJS Configuration (for Email Notifications)
const EMAILJS_SERVICE_ID = "service_ejtrq4c";
const EMAILJS_TEMPLATE_ID = "template_gb7c3uy";
const EMAILJS_PUBLIC_KEY = "AgNGNpi5Cx7zL1ujU";

function ReminderPage() {
  const [reminders, setReminders] = useState([]);
  const [pets, setPets] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Fetch reminders on component mount
  useEffect(() => {
    axios.get(API_URL)
      .then((res) => {
        setReminders(res.data);
      })
      .catch((err) => {
        console.error("Error fetching reminders:", err);
      });
  }, []);

  // Fetch available pets for dropdown selection
  useEffect(() => {
    axios.get(PETS_API_URL)
      .then((res) => {
        setPets(res.data);
      })
      .catch((err) => {
        console.error("Error fetching pets:", err);
      });
  }, []);

  const [newReminder, setNewReminder] = useState({
    type: 'Vaccination',
    pet_name: '',
    reminder_date: '',
    reminder_time: '',
    note: '',
    priority: 'medium',
    repeat: 'None',
    notification_preferences: {
      email: true
    },
    owner_name: '',  // Owner's name for personalized messages
    user_email: ''
  });

  // Function to check if a reminder is overdue
  const isOverdue = (reminder) => {
    if (reminder.completed) return false;
    
    const reminderDateTime = new Date(`${reminder.reminder_date}T${reminder.reminder_time}`);
    const now = new Date();
    
    return reminderDateTime < now;
  };

  // Function to handle editing a reminder
  const editReminder = (reminder) => {
    setNewReminder({
      type: reminder.type,
      pet_name: reminder.pet_name,
      reminder_date: reminder.reminder_date,
      reminder_time: reminder.reminder_time,
      note: reminder.note || '',
      priority: reminder.priority,
      repeat: reminder.repeat || 'None',
      notification_preferences: reminder.notification_preferences || {
        email: true
      },
      owner_name: reminder.owner_name || '',
      user_email: reminder.user_email || ''
    });
    setEditingId(reminder.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Function to cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setNewReminder({
      type: 'Vaccination',
      pet_name: '',
      reminder_date: '',
      reminder_time: '',
      note: '',
      priority: 'medium',
      repeat: 'None',
      notification_preferences: {
        email: true
      },
      owner_name: '',
      user_email: ''
    });
  };

  // ==================== DIRECT EMAIL NOTIFICATION (Frontend Only) ====================
  const sendEmailNotification = async (reminderData) => {
    if (!reminderData.notification_preferences.email || !reminderData.user_email) {
      console.log("⏭️ Email notification skipped (not enabled or no email provided)");
      return { success: false, reason: "not_enabled" };
    }

    // Use provided owner name, or derive from email, or use default
    let ownerName = reminderData.owner_name;
    if (!ownerName) {
      // Extract from email (before @) and capitalize
      ownerName = reminderData.user_email.split('@')[0].charAt(0).toUpperCase() + 
                  reminderData.user_email.split('@')[0].slice(1).replace(/[._-]/g, ' ');
    }

    const emailMessage = `
Hello ${ownerName},

This is a friendly reminder from Pet Desk 🐾 to help you take the best care of your pet.

🐶🐱 Reminder Details

Pet Name: ${reminderData.pet_name}
Care Type: ${reminderData.type}
Date: ${reminderData.reminder_date}
Time: ${reminderData.reminder_time}
Priority: ${reminderData.priority.toUpperCase()}

${reminderData.note ? `Notes: ${reminderData.note}` : ''}

Please make sure this task is completed on time to keep your pet happy and healthy ❤️

You can manage or mark this reminder as completed by logging into your Pet Desk account.

Warm regards,
Pet Desk Team
Caring for pets, made simple 🐾
    `.trim();

    const emailParams = {
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: {
        to_name: "Pet Parent",
        to_email: reminderData.user_email,
        from_name: "Pet Desk Reminders",
        message: emailMessage
      }
    };

    try {
      console.log("📧 Sending email notification via EmailJS...");
      console.log("To:", reminderData.user_email);
      
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailParams)
      });

      if (response.ok) {
        console.log("✅ Email sent successfully!");
        return { success: true };
      } else {
        const errorText = await response.text();
        console.error("❌ Email failed:", errorText);
        return { success: false, error: errorText };
      }
    } catch (error) {
      console.error("❌ Email sending error:", error);
      return { success: false, error: error.message };
    }
  };

  // ==================== ADD/UPDATE REMINDER ====================
  const addReminder = async (e) => {
    e.preventDefault();

    // If editing existing reminder, use PUT request
    if (editingId) {
      console.log("📝 Updating reminder:", newReminder);
      
      try {
        const response = await axios.put(`${API_URL}/${editingId}`, newReminder, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        
        console.log("✅ Update Response:", response.data);
        
        // Send email notification AFTER successful database update
        const emailResult = await sendEmailNotification(newReminder);
        
        // Show notification status
        let notificationMessage = "Reminder updated successfully!";
        if (emailResult.success) {
          notificationMessage += " 📧 Email sent!";
        }
        
        const res = await axios.get(API_URL);
        setReminders(res.data);
        cancelEdit();
        alert(notificationMessage);
      } catch (err) {
        console.error("❌ Update Reminder Error:", err);
        alert("❌ Error updating reminder: " + (err.response?.data?.error || err.message));
      }
    } else {
      // Adding new reminder
      console.log("📤 Sending reminder:", newReminder);

      try {
        const response = await axios.post(API_URL, newReminder, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        
        console.log("✅ Response:", response.data);
        
        // Send email notification AFTER successful database save
        const emailResult = await sendEmailNotification(newReminder);
        
        // Show notification status
        let notificationMessage = "Reminder saved!";
        if (emailResult.success) {
          notificationMessage += " 📧 Email sent!";
        } else {
          notificationMessage += " ⚠️ Email not sent.";
        }
        
        const res = await axios.get(API_URL);
        setReminders(res.data);
        
        setNewReminder({
          type: 'Vaccination',
          pet_name: '',
          reminder_date: '',
          reminder_time: '',
          note: '',
          priority: 'medium',
          repeat: 'None',
          notification_preferences: {
            email: true
          },
          owner_name: '',
          user_email: ''
        });
        
        alert(notificationMessage);
      } catch (err) {
        console.error("❌ Add Reminder Error:", err);
        alert("❌ Error saving reminder: " + (err.response?.data?.error || err.message));
      }
    }
  };

  const toggleComplete = (id) => {
    axios.put(`${API_URL}/${id}`)
      .then(() => {
        setReminders(reminders.map(r => r.id === id ? {...r, completed: !r.completed} : r));
      })
      .catch(err => {
        console.error("Error toggling reminder:", err);
        alert("❌ Could not update reminder");
      });
  };

  const deleteReminder = (id) => {
    if (window.confirm('Are you sure you want to delete this reminder?')) {
      axios.delete(`${API_URL}/${id}`)
        .then(() => {
          setReminders(reminders.filter(r => r.id !== id));
          if (editingId === id) {
            cancelEdit();
          }
        })
        .catch(err => {
          console.error("Error deleting reminder:", err);
          alert("❌ Could not delete reminder");
        });
    }
  };

  // Categorize reminders
  const overdueReminders = reminders
    .filter(r => !r.completed && isOverdue(r))
    .sort((a, b) => new Date(a.reminder_date) - new Date(b.reminder_date));

  const upcomingReminders = reminders
    .filter(r => !r.completed && !isOverdue(r))
    .sort((a, b) => new Date(a.reminder_date) - new Date(b.reminder_date));

  const completedReminders = reminders.filter(r => r.completed);

  const getReminderIcon = (type) => {
    const icons = {
      'Vaccination': '💉',
      'Grooming': '✂️',
      'Medical Dosage': '💊',
      'Feeding': '🍖',
      'Vet Appointment': '🏥',
      'Training': '🎓',
      'Other': '📝'
    };
    return icons[type] || '📝';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'high': '#ef4444',
      'medium': '#f59e0b',
      'low': '#10b981'
    };
    return colors[priority] || '#667eea';
  };

  const getRepeatIcon = (repeat) => {
    const icons = {
      'None': '',
      'Daily': '🔁',
      'Weekly': '📅',
      'Monthly': '🗓️',
      'Yearly': '📆'
    };
    return icons[repeat] || '';
  };

  return (
    <div className="page">
      <Navbar />
      <div className="content-container">
        <h1 className="page-title">⏰ Pet Care Reminders</h1>
        <p className="page-subtitle">Never miss important pet care tasks and appointments</p>
        
        {/* Notification Info Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <strong>📧 Instant Email Notifications:</strong> Get email alerts when you create reminders!
        </div>
        
        <div className="reminder-container" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem'}}>
          {/* Add/Edit Reminder Form */}
          <div className="reminder-form-card" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '20px',
            padding: '2.5rem',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
            height: 'fit-content'
          }}>
            <h3 style={{fontSize: '1.8rem', marginBottom: '1.5rem', color: '#333'}}>
              {editingId ? '✏️ Edit Reminder' : '➕ Add New Reminder'}
            </h3>
            <form onSubmit={addReminder}>
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                  Reminder Type
                </label>
                <select 
                  value={newReminder.type}
                  onChange={(e) => setNewReminder({...newReminder, type: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    background: 'white'
                  }}
                >
                  <option>Vaccination</option>
                  <option>Grooming</option>
                  <option>Medical Dosage</option>
                  <option>Feeding</option>
                  <option>Vet Appointment</option>
                  <option>Training</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Pet Selection */}
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                  Pet Name
                </label>
                {pets.length > 0 ? (
                  <select
                    value={newReminder.pet_name}
                    onChange={(e) => setNewReminder({...newReminder, pet_name: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      fontSize: '1rem',
                      background: 'white'
                    }}
                  >
                    <option value="">Select a pet</option>
                    {pets.map(pet => (
                      <option key={pet.id} value={pet.name}>
                        {pet.name} ({pet.species || 'Pet'})
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    placeholder="Enter pet name"
                    value={newReminder.pet_name}
                    onChange={(e) => setNewReminder({...newReminder, pet_name: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      fontSize: '1rem'
                    }}
                  />
                )}
              </div>

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem'}}>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                    Date
                  </label>
                  <input
                    type="date"
                    value={newReminder.reminder_date}
                    onChange={(e) => setNewReminder({...newReminder, reminder_date: e.target.value})}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      fontSize: '1rem'
                    }}
                  />
                </div>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                    Time
                  </label>
                  <input
                    type="time"
                    value={newReminder.reminder_time}
                    onChange={(e) => setNewReminder({...newReminder, reminder_time: e.target.value})}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      fontSize: '1rem'
                    }}
                  />
                </div>
              </div>

              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                  Priority Level
                </label>
                <select 
                  value={newReminder.priority}
                  onChange={(e) => setNewReminder({...newReminder, priority: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    background: 'white'
                  }}
                >
                  <option value="low">🟢 Low</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="high">🔴 High</option>
                </select>
              </div>

              {/* Repeat Frequency */}
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                  Repeat Frequency
                </label>
                <select 
                  value={newReminder.repeat}
                  onChange={(e) => setNewReminder({...newReminder, repeat: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    background: 'white'
                  }}
                >
                  <option value="None">None</option>
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Yearly">Yearly</option>
                </select>
              </div>

              {/* Owner Name */}
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                  👤 Your Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., John Doe"
                  value={newReminder.owner_name}
                  onChange={(e) => setNewReminder({...newReminder, owner_name: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem'
                  }}
                />
                <small style={{color: '#666', fontSize: '0.85rem'}}>
                  Optional - For personalized email greetings
                </small>
              </div>

              {/* User Email */}
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                  📧 Your Email (for notifications)
                </label>
                <input
                  type="email"
                  placeholder="your-email@example.com"
                  value={newReminder.user_email}
                  onChange={(e) => setNewReminder({...newReminder, user_email: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              {/* Notification Preferences */}
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.75rem', fontWeight: '600', color: '#333'}}>
                  Email Notification
                </label>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: '#f8f9fa',
                  borderRadius: '12px'
                }}>
                  <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'}}>
                    <input
                      type="checkbox"
                      checked={newReminder.notification_preferences.email}
                      onChange={(e) => setNewReminder({
                        ...newReminder,
                        notification_preferences: {
                          email: e.target.checked
                        }
                      })}
                      style={{width: '18px', height: '18px', cursor: 'pointer'}}
                    />
                    <span style={{fontSize: '1rem'}}>📧 Send Email Notification</span>
                  </label>
                  
                  {/* Email Preview */}
                  {newReminder.notification_preferences.email && newReminder.user_email && (
                    <div style={{
                      marginTop: '0.5rem',
                      padding: '1rem',
                      background: '#e3f2fd',
                      borderLeft: '4px solid #2196f3',
                      borderRadius: '8px',
                      fontSize: '0.85rem',
                      color: '#0d47a1'
                    }}>
                      <strong>📧 Email Preview:</strong>
                      <p style={{margin: '0.5rem 0 0 0', lineHeight: '1.6', whiteSpace: 'pre-line'}}>
                        <strong>To:</strong> {newReminder.user_email}<br/><br/>
                        Hello {newReminder.owner_name || newReminder.user_email.split('@')[0]},<br/><br/>
                        This is a friendly reminder from Pet Desk 🐾<br/><br/>
                        🐶🐱 <strong>Reminder Details</strong><br/>
                        Pet Name: {newReminder.pet_name || '[Pet Name]'}<br/>
                        Care Type: {newReminder.type}<br/>
                        Date: {newReminder.reminder_date || '[Date]'}<br/>
                        Time: {newReminder.reminder_time || '[Time]'}<br/>
                        Priority: {newReminder.priority.toUpperCase()}<br/>
                        {newReminder.note && `Notes: ${newReminder.note}`}<br/><br/>
                        Warm regards,<br/>
                        Pet Desk Team 🐾
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333'}}>
                  Notes
                </label>
                <textarea
                  placeholder="Add any additional notes..."
                  value={newReminder.note}
                  onChange={(e) => setNewReminder({...newReminder, note: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    minHeight: '100px',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{display: 'flex', gap: '1rem'}}>
                <button type="submit" className="submit-btn" style={{
                  flex: 1,
                  padding: '1rem',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}>
                  {editingId ? '💾 Update Reminder' : '➕ Add Reminder'}
                </button>
                {editingId && (
                  <button 
                    type="button" 
                    onClick={cancelEdit}
                    style={{
                      padding: '1rem 1.5rem',
                      background: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Reminders List */}
          <div>
            {/* Overdue Reminders */}
            {overdueReminders.length > 0 && (
              <div className="reminders-list" style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '2.5rem',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                marginBottom: '2rem',
                border: '2px solid #ef4444'
              }}>
                <h3 style={{fontSize: '1.8rem', marginBottom: '1.5rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  ⚠️ Overdue Reminders
                  <span style={{
                    background: '#ef4444',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '700'
                  }}>
                    {overdueReminders.length}
                  </span>
                </h3>

                <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                  {overdueReminders.map(reminder => (
                    <div key={reminder.id} className="reminder-item" style={{
                      background: '#fee',
                      borderLeft: '5px solid #ef4444',
                      padding: '1.5rem',
                      borderRadius: '12px'
                    }}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                          <span style={{fontSize: '2rem'}}>{getReminderIcon(reminder.type)}</span>
                          <div>
                            <div style={{fontWeight: 'bold', color: '#333', fontSize: '1.1rem'}}>
                              {reminder.type} - {reminder.pet_name}
                              {reminder.repeat && reminder.repeat !== 'None' && (
                                <span style={{marginLeft: '0.5rem', fontSize: '0.9rem', color: '#666'}}>
                                  {getRepeatIcon(reminder.repeat)} {reminder.repeat}
                                </span>
                              )}
                            </div>
                            <p style={{ color: '#ef4444', fontSize: '0.9rem', margin: '0.25rem 0', fontWeight: '600' }}>
                              📅 {new Date(reminder.reminder_date).toLocaleDateString()} at {reminder.reminder_time} - OVERDUE
                            </p>
                          </div>
                        </div>
                        <div style={{display: 'flex', gap: '0.5rem'}}>
                          <button
                            onClick={() => editReminder(reminder)}
                            style={{
                              background: '#667eea',
                              color: 'white',
                              border: 'none',
                              padding: '0.5rem',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontSize: '1.2rem'
                            }}
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => toggleComplete(reminder.id)}
                            style={{
                              background: '#10b981',
                              color: 'white',
                              border: 'none',
                              padding: '0.5rem',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontSize: '1.2rem'
                            }}
                            title="Mark as complete"
                          >
                            ✓
                          </button>
                          <button
                            onClick={() => deleteReminder(reminder.id)}
                            style={{
                              background: '#ef4444',
                              color: 'white',
                              border: 'none',
                              padding: '0.5rem',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontSize: '1.2rem'
                            }}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                      {reminder.note && (
                        <p style={{color: '#555', marginLeft: '3rem'}}>
                          {reminder.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Upcoming Reminders */}
            <div className="reminders-list" style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '2.5rem',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
              marginBottom: '2rem'
            }}>
              <h3 style={{fontSize: '1.8rem', marginBottom: '1.5rem', color: '#333', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                📅 Upcoming Reminders
                <span style={{
                  background: '#667eea',
                  color: 'white',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: '700'
                }}>
                  {upcomingReminders.length}
                </span>
              </h3>

              {upcomingReminders.length === 0 ? (
                <div style={{textAlign: 'center', padding: '3rem 0', color: '#999'}}>
                  <div style={{fontSize: '4rem', marginBottom: '1rem'}}>📭</div>
                  <p>No upcoming reminders</p>
                </div>
              ) : (
                <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                  {upcomingReminders.map(reminder => (
                    <div key={reminder.id} style={{
                      background: '#f8f9fa',
                      borderLeft: `5px solid ${getPriorityColor(reminder.priority)}`,
                      padding: '1.5rem',
                      borderRadius: '12px'
                    }}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                          <span style={{fontSize: '2rem'}}>{getReminderIcon(reminder.type)}</span>
                          <div>
                            <div style={{fontWeight: 'bold', color: '#333', fontSize: '1.1rem'}}>
                              {reminder.type} - {reminder.pet_name}
                              {reminder.repeat && reminder.repeat !== 'None' && (
                                <span style={{marginLeft: '0.5rem', fontSize: '0.9rem', color: '#666'}}>
                                  {getRepeatIcon(reminder.repeat)} {reminder.repeat}
                                </span>
                              )}
                            </div>
                            <p style={{ color: '#666', fontSize: '0.9rem', margin: '0.25rem 0' }}>
                              📅 {new Date(reminder.reminder_date).toLocaleDateString()} at {reminder.reminder_time}
                            </p>
                          </div>
                        </div>
                        <div style={{display: 'flex', gap: '0.5rem'}}>
                          <button
                            onClick={() => editReminder(reminder)}
                            style={{
                              background: '#667eea',
                              color: 'white',
                              border: 'none',
                              padding: '0.5rem',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontSize: '1.2rem'
                            }}
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => toggleComplete(reminder.id)}
                            style={{
                              background: '#10b981',
                              color: 'white',
                              border: 'none',
                              padding: '0.5rem',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontSize: '1.2rem'
                            }}
                            title="Mark as complete"
                          >
                            ✓
                          </button>
                          <button
                            onClick={() => deleteReminder(reminder.id)}
                            style={{
                              background: '#ef4444',
                              color: 'white',
                              border: 'none',
                              padding: '0.5rem',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontSize: '1.2rem'
                            }}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                      {reminder.note && (
                        <p style={{color: '#555', marginLeft: '3rem'}}>
                          {reminder.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Completed Reminders */}
            {completedReminders.length > 0 && (
              <div className="reminders-list" style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '2.5rem',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{fontSize: '1.8rem', marginBottom: '1.5rem', color: '#333', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  ✅ Completed
                  <span style={{
                    background: '#10b981',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '700'
                  }}>
                    {completedReminders.length}
                  </span>
                </h3>

                <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                  {completedReminders.map(reminder => (
                    <div key={reminder.id} style={{
                      background: '#f8f9fa',
                      borderLeft: '5px solid #10b981',
                      padding: '1.5rem',
                      borderRadius: '12px',
                      opacity: 0.7
                    }}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                          <span style={{fontSize: '2rem'}}>{getReminderIcon(reminder.type)}</span>
                          <div>
                            <div style={{
                              fontWeight: 'bold',
                              color: '#333',
                              textDecoration: 'line-through'
                            }}>
                              {reminder.type} - {reminder.pet_name}
                            </div>
                            <p style={{color: '#666', fontSize: '0.9rem', margin: '0.25rem 0'}}>
                              📅 {new Date(reminder.reminder_date).toLocaleDateString()} at {reminder.reminder_time}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => deleteReminder(reminder.id)}
                          style={{
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            padding: '0.5rem',
                            borderRadius: '8px',
                            cursor: 'pointer'
                          }}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tips Section */}
        <div style={{
          marginTop: '3rem',
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '2.5rem',
          backdropFilter: 'blur(20px)'
        }}>
          <h3 style={{fontSize: '1.8rem', marginBottom: '1.5rem', color: '#333', textAlign: 'center'}}>
            💡 Pet Care Reminder Tips
          </h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>💉</div>
              <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Vaccination Schedule</h4>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Set reminders 1 week before due dates</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>💊</div>
              <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Medicine Doses</h4>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Daily reminders for regular medication</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>✂️</div>
              <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Grooming</h4>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Monthly grooming appointments</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>🏥</div>
              <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Check-ups</h4>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Bi-annual vet visits for health</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .reminder-container {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

export default ReminderPage;