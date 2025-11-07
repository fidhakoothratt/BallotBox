import React, { useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './StudentRegistration.css';

const StudentRegistration = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    course: '',
    year:''
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const courses = [
    'MSc Computer Science',
    'MCA Regular',
    'MCA Evening',
    'BSc AI',
  ];

  const year = [
    '1st SEM',
    '2nd SEM',
    '3rd SEM',
    '4th SEM',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    const phoneRegex = /^\d{10}$/;
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    // Date of Birth validation
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const dob = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - dob.getFullYear();
      
      if (dob > today) {
        newErrors.dateOfBirth = 'Date of birth cannot be in the future';
      } else if (age < 16) {
        newErrors.dateOfBirth = 'Student must be at least 16 years old';
      }
    }

    // Address validation
    if (!formData.address.street.trim()) {
      newErrors['address.street'] = 'Street address is required';
    }
    if (!formData.address.city.trim()) {
      newErrors['address.city'] = 'City is required';
    }
    if (!formData.address.state.trim()) {
      newErrors['address.state'] = 'State is required';
    }
    if (!formData.address.zipCode.trim()) {
      newErrors['address.zipCode'] = 'Zip code is required';
    }
    if (!formData.address.country.trim()) {
      newErrors['address.country'] = 'Country is required';
    }

    // Course validation
    if (!formData.course) {
      newErrors.course = 'Please select a course';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/students/register', formData);
      
      toast.success('Student registered successfully!');
      console.log('Registration successful:', response.data);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        address: {
          street: '',
          city: '',
          state: '',
          zipCode: '',
          country: ''
        },
        course: ''
      });
      
    } catch (error) {
      console.error('Registration error:', error);
      
      if (error.response?.data?.errors) {
        error.response.data.errors.forEach(err => {
          toast.error(err);
        });
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Failed to register student. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setFormData(prev => ({
      ...prev,
      phone: value
    }));
  };

  return (
    <div className="registration-container">
      {/* Animated Background */}
      <div className="registration-bg">
        <div className="floating-grid"></div>
        <div className="energy-orb orb-1"></div>
        <div className="energy-orb orb-2"></div>
        <div className="energy-orb orb-3"></div>
        <div className="scan-lines"></div>
      </div>

      <ToastContainer position="top-right" autoClose={5000} />
      
      <div className="registration-card">
        {/* Status Indicators */}
        <div className="status-indicators">
          <div className="indicator secure"></div>
          <div className="indicator active"></div>
          <div className="indicator ready"></div>
        </div>

        <h2>Voter Registration</h2>
        <p className="subtitle">Fill in the details to register a new student</p>

        <form onSubmit={handleSubmit} className="registration-form">
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <div className="input-container">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`cyber-input ${errors.name ? 'error' : ''}`}
                placeholder="Enter full name"
              />
              <div className="input-glow"></div>
            </div>
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <div className="input-container">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`cyber-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter email address"
              />
              <div className="input-glow"></div>
            </div>
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {/* Phone Field */}
          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <div className="input-container">
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handlePhoneChange}
                className={`cyber-input ${errors.phone ? 'error' : ''}`}
                placeholder="Enter 10-digit phone number"
                maxLength="10"
              />
              <div className="input-glow"></div>
            </div>
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>

          {/* Date of Birth */}
          <div className="form-group">
            <label htmlFor="dateOfBirth">Date of Birth *</label>
            <div className="input-container">
              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className={`cyber-input ${errors.dateOfBirth ? 'error' : ''}`}
              />
              <div className="input-glow"></div>
            </div>
            {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
          </div>

          {/* Course Selection */}
          <div className="form-group">
            <label htmlFor="course">Select Course *</label>
            <div className="input-container">
              <select
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                className={`cyber-input ${errors.course ? 'error' : ''}`}
              >
                <option value="">Choose a course</option>
                {courses.map(course => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
              <div className="input-glow"></div>
            </div>
            {errors.course && <span className="error-message">{errors.course}</span>}
          </div>


              {/* Course Selection */}
          <div className="form-group">
            <label htmlFor="year">Select Year *</label>
            <div className="input-container">
              <select
                id="year"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className={`cyber-input ${errors.year? 'error' : ''}`}
              >
                <option value="">Choose a Year</option>
                {year.map(year => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <div className="input-glow"></div>
            </div>
            {errors.year && <span className="error-message">{errors.year}</span>}
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="submit-btn"
            disabled={loading}
          >
            <span className="btn-text">
              {loading ? 'Registering...' : 'Register'}
            </span>
            <div className="btn-glow"></div>
            <div className="btn-progress"></div>
          </button>
        </form>

        {/* System Status */}
       
      </div>
    </div>
  );
};

export default StudentRegistration;