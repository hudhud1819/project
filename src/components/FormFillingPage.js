import React, { useState } from 'react';
import './FormFillingPage.css';// Import your logo

const FormFillingPage = ({ formConfig, user, onBack, backendUrl }) => {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [requestId, setRequestId] = useState(null);

  // Initialize form data with table structures and default priority
  React.useEffect(() => {
    const initialData = {};
    formConfig.fields.forEach(field => {
      if (field.type === 'table') {
        initialData[field.id] = [{}]; // Start with one empty row
      } else {
        // Set default priority to "Medium" for priority field
        if (field.id === 'priority') {
          initialData[field.id] = 'Medium';
        } else {
          initialData[field.id] = field.default || '';
        }
      }
    });
    setFormData(initialData);
  }, [formConfig]);


  const handleFieldChange = (fieldId, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleTableChange = (fieldId, rowIndex, column, value) => {
    setFormData(prev => {
      const updatedTable = [...(prev[fieldId] || [])];
      if (!updatedTable[rowIndex]) {
        updatedTable[rowIndex] = {};
      }
      updatedTable[rowIndex][column] = value;
      return {
        ...prev,
        [fieldId]: updatedTable
      };
    });
  };

  const addTableRow = (fieldId) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: [...(prev[fieldId] || []), {}]
    }));
  };

  const removeTableRow = (fieldId, rowIndex) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: prev[fieldId].filter((_, index) => index !== rowIndex)
    }));
  };

  // Render table field
  const renderTableField = (field) => {
    const tableData = formData[field.id] || [{}];
    
    return (
      <div className="table-field-container">
        <div className="table-header">
          <h4>{field.label}</h4>
          <button 
            type="button" 
            className="btn-add-row"
            onClick={() => addTableRow(field.id)}
          >
            + Add Row
          </button>
        </div>
        
        <div className="table-responsive">
          <table className="form-table">
            <thead>
              <tr>
                {field.columns.map((column, colIndex) => (
                  <th key={colIndex}>{column}</th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {field.columns.map((column, colIndex) => (
                    <td key={colIndex}>
                      <input
                        type="text"
                        value={row[column] || ''}
                        onChange={(e) => handleTableChange(field.id, rowIndex, column, e.target.value)}
                        placeholder={`Enter ${column}`}
                        className="table-input"
                      />
                    </td>
                  ))}
                  <td>
                    {tableData.length > 1 && (
                      <button 
                        type="button"
                        className="btn-remove-row"
                        onClick={() => removeTableRow(field.id, rowIndex)}
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Get priority badge for display
  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      urgent: { class: 'priority-urgent', label: 'Urgent', emoji: '🔴' },
      high: { class: 'priority-high', label: 'High', emoji: '🟠' },
      medium: { class: 'priority-medium', label: 'Medium', emoji: '🟡' },
      low: { class: 'priority-low', label: 'Low', emoji: '🟢' }
    };

    const config = priorityConfig[priority?.toLowerCase()] || priorityConfig['medium'];
    
    return (
      <span className={`priority-badge ${config.class}`}>
        {config.emoji} {config.label}
      </span>
    );
  };

  const renderFormField = (field) => {
    const commonProps = {
      key: field.id,
      value: formData[field.id] || '',
      onChange: (e) => handleFieldChange(field.id, e.target.value),
      required: field.required,
      placeholder: field.placeholder,
      className: 'form-field'
    };

    switch (field.type) {
      case 'text':
        return <input type="text" {...commonProps} />;
      case 'number':
        return <input type="number" {...commonProps} />;
      case 'email':
        return <input type="email" {...commonProps} />;
      case 'date':
        return <input type="date" {...commonProps} />;
      case 'textarea':
        return <textarea {...commonProps} rows={4} />;
      case 'select':
        return (
          <div className="select-field-group">
            <select {...commonProps}>
              <option value="">Select {field.label}</option>
              {field.options.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {field.id === 'priority' && formData[field.id] && (
              <div className="priority-preview">
                Selected Priority: {getPriorityBadge(formData[field.id])}
              </div>
            )}
          </div>
        );

      case 'radio':
        return (
          <div className="radio-group">
            {field.options.map(option => (
              <label key={option} className="radio-option">
                <input
                  type="radio"
                  name={field.id}
                  value={option}
                  checked={formData[field.id] === option}
                  onChange={(e) => handleFieldChange(field.id, e.target.value)}
                  required={field.required}
                />
                {option}
              </label>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <label className="checkbox-option">
            <input
              type="checkbox"
              checked={formData[field.id] || false}
              onChange={(e) => handleFieldChange(field.id, e.target.checked)}
            />
            {field.label}
          </label>
        );
      case 'table':
        return renderTableField(field);
      default:
        return <input type="text" {...commonProps} />;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate required fields
    const missingFields = formConfig.fields
      .filter(field => field.required && !formData[field.id])
      .map(field => field.label);

    if (missingFields.length > 0) {
      alert(`Please fill in the following required fields: ${missingFields.join(', ')}`);
      setLoading(false);
      return;
    }

    try {
      // Prepare data for backend
      const requestData = {
        formId: formConfig.id,
        formName: formConfig.name,
        employeeId: user.employeeId,
        employeeName: user.name,
        department: user.department,
        title: formData.title || `${formConfig.name} - ${new Date().toLocaleDateString()}`,
        description: formData.description || `Request for ${formConfig.name}`,
        category: formConfig.category,
        priority: formData.priority || 'Medium', // Use user-selected priority
        formData: formData,
        budget: parseFloat(formData.budget) || 0,
        status: 'submitted',
        submittedAt: new Date().toISOString()
      };

      const response = await fetch(`${backendUrl}/requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setRequestId(result.data.requestId);
        setSubmitted(true);
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert(`Error submitting form: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="form-page">
        {/* NEW HEADER - Back button on left, logo on right */}
        <header className="new-form-header">
          <button onClick={onBack} className="new-back-btn">
            ← Back to Dashboard
          </button>
        </header>
        
        <div className="submission-success">
          <div className="success-icon">✅</div>
          <h2>Submitted Successfully! 🎉</h2>
          <p className="request-id">Request ID: <strong>#{requestId}</strong></p>
          <div className="priority-summary">
            <strong>Priority Level:</strong> {getPriorityBadge(formData.priority)}
          </div>
          <p>Your request has been sent to the approver and saved to the system.</p>
          
          <div className="success-actions">
            <button onClick={onBack} className="new-btn-primary">
              ← Back to Dashboard
            </button>
            <button 
              onClick={() => {
                setSubmitted(false);
                setFormData({});
                // Re-initialize form data
                const initialData = {};
                formConfig.fields.forEach(field => {
                  if (field.type === 'table') {
                    initialData[field.id] = [{}];
                  } else if (field.id === 'priority') {
                    initialData[field.id] = 'Medium'; // Reset to Medium default
                  } else {
                    initialData[field.id] = field.default || '';
                  }
                });
                setFormData(initialData);
              }} 
              className="new-btn-secondary"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Get required fields for the header table
  const getRequiredFieldsForHeader = () => {
    return formConfig.fields
      .filter(field => field.required && ['text', 'number', 'email', 'date', 'select'].includes(field.type))
      .slice(0, 4); // Show only first 4 required fields in header
  };

  const requiredFieldsInHeader = getRequiredFieldsForHeader();

  return (
    <div className="form-page">
      {/* NEW HEADER - Back button on left, logo on right */}
      <header className="new-form-header">
        <button onClick={onBack} className="new-back-btn">
          ← Back to Dashboard
        </button>
      </header>

      <main className="form-main-content">
        {/* Form Title Section */}
        <div className="form-title-container">
          <div className="form-title-wrapper">
            <div className="form-icon">{formConfig.icon || '📋'}</div>
            <div className="form-title-content">
              <h1>{formConfig.name}</h1>
              <p className="form-description">{formConfig.description}</p>
              <div className="form-meta">
                <span className="category-badge">{formConfig.category}</span>
                <span className="user-info">Submitted by: {user.name} ({user.employeeId})</span>
              </div>
            </div>
          </div>
        </div>

        {/* REQUIRED FIELDS HEADER TABLE */}
        {requiredFieldsInHeader.length > 0 && (
          <div className="required-fields-header">
            <div className="required-fields-table-container">
              <div className="table-header">
                <h3>Required Information</h3>
                <div className="required-note">
                  <span className="required-asterisk">*</span> Required Field
                </div>
              </div>
              
              <div className="table-responsive">
                <table className="required-fields-table">
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requiredFieldsInHeader.map(field => (
                      <tr key={field.id} className="required-field-row">
                        <td className="field-label-cell">
                          <label htmlFor={field.id}>
                            {field.label}
                            <span className="required-asterisk">*</span>
                          </label>
                        </td>
                        <td className="field-input-cell">
                          {renderFormField(field)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Form Content - Regular Fields */}
        <form onSubmit={handleSubmit} className="form-filling-container">
          <div className="form-requirements-note">
            <span className="required-asterisk">*</span> indicates required field
          </div>

          <div className="form-fields-section">
            {formConfig.fields
              .filter(field => !requiredFieldsInHeader.some(rf => rf.id === field.id))
              .map(field => (
                <div key={field.id} className={`form-field-group ${field.type}-field`}>
                  <label htmlFor={field.id}>
                    {field.label}
                    {field.required && <span className="required-asterisk">*</span>}
                  </label>
                  {renderFormField(field)}
                  {field.description && (
                    <div className="field-description">{field.description}</div>
                  )}
                </div>
              ))}
          </div>

          <div className="form-footer-section">
            <div className="form-summary">
              <div className="form-summary-item">
                <span className="summary-label">Priority:</span>
                <span className="summary-value">
                  {formData.priority ? getPriorityBadge(formData.priority) : 'Medium'}
                </span>
              </div>
              {formData.budget && (
                <div className="form-summary-item">
                  <span className="summary-label">Estimated Budget:</span>
                  <span className="summary-value">
                    ${parseFloat(formData.budget).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <div className="new-form-actions">
              <button 
                type="button"
                onClick={onBack}
                className="new-btn-secondary"
                disabled={loading}
              >
                ← Cancel
              </button>
              <button 
                type="submit" 
                disabled={loading}
                className="new-btn-primary submit-btn"
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Submitting...
                  </>
                ) : (
                  `Submit ${formConfig.name}`
                )}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default FormFillingPage;