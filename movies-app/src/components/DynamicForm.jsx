import React, { useState } from 'react';
import '../styles/DynamicForm.css';

/**
 * DynamicForm Component
 * 
 * @description A reusable, flexible form component that generates form fields from configuration
 * 
 * @param {Array} config - Array of field configurations
 * @param {Function} onSubmit - Callback function when form is submitted
 * @param {Object} initialValues - Initial form values (optional)
 * @param {String} submitButtonText - Text for submit button (optional, default: "Submit")
 * @param {String} title - Form title (optional)
 * 
 * @example
 * const formConfig = [
 *   {
 *     name: 'title',
 *     type: 'text',
 *     label: 'Movie Title',
 *     required: true,
 *     placeholder: 'Enter movie title'
 *   },
 *   {
 *     name: 'category',
 *     type: 'select',
 *     label: 'Category',
 *     options: ['Action', 'Comedy', 'Drama', 'Horror']
 *   },
 *   {
 *     name: 'description',
 *     type: 'textarea',
 *     label: 'Description',
 *     rows: 5
 *   }
 * ];
 * 
 * <DynamicForm
 *   config={formConfig}
 *   onSubmit={(data) => console.log(data)}
 *   title="Add New Movie"
 *   submitButtonText="Add Movie"
 * />
 */
const DynamicForm = ({
  config,
  onSubmit,
  initialValues = {},
  submitButtonText = 'Submit',
  title = null,
}) => {
  // Initialize form values from config and initialValues
  const getInitialValues = () => {
    const initial = {};
    config.forEach(field => {
      initial[field.name] = initialValues[field.name] || '';
    });
    return initial;
  };

  const [values, setValues] = useState(getInitialValues());
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    config.forEach(field => {
      if (field.required && !values[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(values);
      // Reset form after successful submit
      setValues(getInitialValues());
    }
  };

  // Render individual field based on type
  const renderField = (field) => {
    const commonProps = {
      name: field.name,
      value: values[field.name] || '',
      onChange: handleChange,
      className: errors[field.name] ? 'form-input error' : 'form-input',
      required: field.required || false,
    };

    switch (field.type) {
      case 'text':
      case 'email':
      case 'password':
      case 'number':
        return (
          <input
            {...commonProps}
            type={field.type}
            placeholder={field.placeholder || ''}
          />
        );

      case 'textarea':
        return (
          <textarea
            {...commonProps}
            rows={field.rows || 4}
            placeholder={field.placeholder || ''}
          />
        );

      case 'select':
        return (
          <select {...commonProps}>
            <option value="">
              {field.placeholder || `Select ${field.label}`}
            </option>
            {field.options && field.options.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <div className="checkbox-wrapper">
            <input
              {...commonProps}
              type="checkbox"
              checked={values[field.name] === true}
              onChange={(e) => {
                setValues(prev => ({
                  ...prev,
                  [field.name]: e.target.checked,
                }));
              }}
            />
            <span>{field.label}</span>
          </div>
        );

      case 'radio':
        return (
          <div className="radio-group">
            {field.options && field.options.map(option => (
              <div key={option} className="radio-wrapper">
                <input
                  type="radio"
                  id={`${field.name}-${option}`}
                  name={field.name}
                  value={option}
                  checked={values[field.name] === option}
                  onChange={handleChange}
                />
                <label htmlFor={`${field.name}-${option}`}>{option}</label>
              </div>
            ))}
          </div>
        );

      default:
        return <input {...commonProps} type="text" />;
    }
  };

  return (
    <div className="dynamic-form-container">
      {title && <h2 className="form-title">{title}</h2>}
      <form onSubmit={handleSubmit} className="dynamic-form">
        {config.map(field => (
          <div key={field.name} className="form-group">
            {field.type !== 'checkbox' && field.type !== 'radio' && (
              <label htmlFor={field.name} className="form-label">
                {field.label}
                {field.required && <span className="required">*</span>}
              </label>
            )}
            {renderField(field)}
            {errors[field.name] && (
              <span className="error-message">{errors[field.name]}</span>
            )}
          </div>
        ))}
        <button type="submit" className="submit-button">
          {submitButtonText}
        </button>
      </form>
    </div>
  );
};

export default DynamicForm;
