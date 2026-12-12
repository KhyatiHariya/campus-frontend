import React, { useState } from 'react';
import './ComplaintForm.css';

const CATEGORIES = [
  'Infrastructure',
  'Electricity',
  'Water Supply',
  'Sanitation',
  'Network / IT',
  'Security',
  'Other',
];

const ComplaintForm = ({ currentUserId = 1 }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    status: 'Pending',
    user_id: currentUserId,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Complaint title is required.';
    if (!formData.category) newErrors.category = 'Please select a category.';
    if (!formData.location.trim()) newErrors.location = 'Location is required.';
    if (!formData.description.trim()) {
      newErrors.description = 'Please provide a detailed description.';
    } else if (formData.description.trim().length < 15) {
      newErrors.description = 'Description must be at least 15 characters.';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitMessage({ type: '', text: '' });

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Payload matching: INSERT INTO complaint (title, description, category, location, status, user_id)
    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category,
      location: formData.location.trim(),
      status: 'Pending',
      user_id: currentUserId,
    };

    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:5000/api/complaints', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to submit complaint');
      }

      setSubmitMessage({
        type: 'success',
        text: 'Complaint submitted successfully with status: Pending.',
      });

      // Reset user-editable fields
      setFormData({
        title: '',
        description: '',
        category: '',
        location: '',
        status: 'Pending',
        user_id: currentUserId,
      });
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: error.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="complaint-container">
      <div className="complaint-card">
        <div className="complaint-header">
          <h2>Register a Complaint</h2>
          <span className="status-badge">Initial Status: {formData.status}</span>
        </div>

        {submitMessage.text && (
          <div className={`alert ${submitMessage.type}`}>
            {submitMessage.text}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title">Complaint Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Streetlight not working near Block B"
              maxLength={150}
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">-- Select Category --</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <span className="error-text">{errors.category}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="location">Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., 2nd Floor, Lab 3 / Main Gate"
              />
              {errors.location && (
                <span className="error-text">{errors.location}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the issue in detail..."
            />
            {errors.description && (
              <span className="error-text">{errors.description}</span>
            )}
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;