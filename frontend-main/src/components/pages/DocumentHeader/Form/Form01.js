import React, { useState, useEffect } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form1.css';

const Form01_Creation = ({ onBack, user, initialData, readOnly = false }) => {
    const [formState, setFormState] = useState({
        requestType: 'new',
        docTitle: '',
        docNo: '',
        issueNo: '',
        affectedProcesses: '',
        processOwner: '',
        justification: '',
        enclosure: '',
        requesterName: user?.name || '',
        requesterSignature: '',
        requesterDate: new Date().toISOString().split('T')[0]
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState({ success: null, message: '' });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    // Load initial data or draft on component mount
    useEffect(() => {
        if (initialData) {
            // Use provided initial data (for view/edit mode)
            setFormState(prevState => ({
                ...prevState,
                ...initialData
            }));
        } else {
            // Otherwise, try to load draft from localStorage
            const savedDraft = localStorage.getItem('form01_draft');
            if (savedDraft) {
                try {
                    const draft = JSON.parse(savedDraft);
                    setFormState(draft);
                } catch (e) {
                    console.error('Error loading draft:', e);
                }
            }
        }
    }, [initialData]);

    const handleTypeChange = (type) => {
        if (readOnly) return; // Don't allow changes in read-only mode
        setFormState(prev => ({ ...prev, requestType: type }));
        
        // Clear errors for document fields when switching types
        setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors.docTitle;
            delete newErrors.docNo;
            delete newErrors.issueNo;
            return newErrors;
        });
    };

    const handleChange = (e) => {
        if (readOnly) return; // Don't allow changes in read-only mode
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));

        // Validate on change
        validateField(name, value);

        // Mark field as touched
        setTouched(prev => ({ ...prev, [name]: true }));
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        validateField(name, formState[name]);
    };

    const validateField = (fieldName, value) => {
        let fieldErrors = [];

        switch (fieldName) {
            case 'affectedProcesses':
                if (!value.trim()) {
                    fieldErrors.push('Affected Process(es) is required');
                } else if (value.length < 3) {
                    fieldErrors.push('Process name must be at least 3 characters');
                }
                break;

            case 'processOwner':
                if (!value.trim()) {
                    fieldErrors.push('Process owner is required');
                } else if (value.length < 2) {
                    fieldErrors.push('Process owner name must be at least 2 characters');
                }
                break;

            case 'justification':
                if (!value.trim()) {
                    fieldErrors.push('Justification for the request is required');
                } else if (value.length < 10) {
                    fieldErrors.push('Justification must be at least 10 characters');
                } else if (value.length > 1000) {
                    fieldErrors.push('Justification must not exceed 1000 characters');
                }
                break;

            case 'requesterName':
                if (!value.trim()) {
                    fieldErrors.push('Requester name is required');
                } else if (value.length < 2) {
                    fieldErrors.push('Name must be at least 2 characters');
                }
                break;

            case 'requesterDate':
                if (!value) {
                    fieldErrors.push('Date is required');
                } else {
                    const selectedDate = new Date(value);
                    const today = new Date();
                    if (selectedDate > today) {
                        fieldErrors.push('Date cannot be in the future');
                    }
                }
                break;

            // Document fields validation for ALL cases
            case 'docTitle':
                if (!value.trim()) {
                    fieldErrors.push('Document title is required');
                } else if (value.length < 3) {
                    fieldErrors.push('Document title must be at least 3 characters');
                }
                break;

            case 'docNo':
                if (!value.trim()) {
                    fieldErrors.push('Document number is required');
                } else if (value.length < 2) {
                    fieldErrors.push('Document number must be at least 2 characters');
                }
                break;

            case 'issueNo':
                if (!value.trim()) {
                    fieldErrors.push('Issue number is required');
                }
                break;
        }

        // Update errors state
        if (fieldErrors.length > 0) {
            setErrors(prev => ({ ...prev, [fieldName]: fieldErrors }));
        } else {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[fieldName];
                return newErrors;
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};

        // Required fields validation
        if (!formState.affectedProcesses.trim()) {
            newErrors.affectedProcesses = ['Affected Process(es) is required'];
        } else if (formState.affectedProcesses.length < 3) {
            newErrors.affectedProcesses = ['Process name must be at least 3 characters'];
        }

        if (!formState.processOwner.trim()) {
            newErrors.processOwner = ['Process owner is required'];
        } else if (formState.processOwner.length < 2) {
            newErrors.processOwner = ['Process owner name must be at least 2 characters'];
        }

        if (!formState.justification.trim()) {
            newErrors.justification = ['Justification for the request is required'];
        } else if (formState.justification.length < 10) {
            newErrors.justification = ['Justification must be at least 10 characters'];
        }

        if (!formState.requesterName.trim()) {
            newErrors.requesterName = ['Requester name is required'];
        } else if (formState.requesterName.length < 2) {
            newErrors.requesterName = ['Name must be at least 2 characters'];
        }

        if (!formState.requesterDate) {
            newErrors.requesterDate = ['Date is required'];
        }

        // Document fields validation - REQUIRED FOR ALL CASES
        if (!formState.docTitle.trim()) {
            newErrors.docTitle = ['Document title is required'];
        } else if (formState.docTitle.length < 3) {
            newErrors.docTitle = ['Document title must be at least 3 characters'];
        }

        if (!formState.docNo.trim()) {
            newErrors.docNo = ['Document number is required'];
        } else if (formState.docNo.length < 2) {
            newErrors.docNo = ['Document number must be at least 2 characters'];
        }

        if (!formState.issueNo.trim()) {
            newErrors.issueNo = ['Issue number is required'];
        }

        setErrors(newErrors);
        setTouched(prev => {
            // Mark all fields as touched to show all errors
            const allFields = {
                affectedProcesses: true,
                processOwner: true,
                justification: true,
                requesterName: true,
                requesterDate: true,
                docTitle: true, // Always required
                docNo: true, // Always required
                issueNo: true // Always required
            };
            return { ...prev, ...allFields };
        });

        return Object.keys(newErrors).length === 0;
    };

    const hasError = (fieldName) => {
        return touched[fieldName] && errors[fieldName];
    };

    const getErrorMessage = (fieldName) => {
        return errors[fieldName] ? errors[fieldName][0] : '';
    };

    // Add a function to test backend connection
    const testBackendConnection = async () => {
        try {
            const response = await fetch('http://localhost:5001/api/health');
            const result = await response.json();
            console.log('Backend health check:', result);
            alert(`Backend Status: ${result.status}\nMongoDB Connected: ${result.mongodb?.connected ? '✅ Yes' : '❌ No'}`);
            return result.mongodb?.connected;
        } catch (error) {
            console.error('Backend connection test failed:', error);
            alert(`Cannot connect to backend!\nError: ${error.message}`);
            return false;
        }
    };

    const handleSubmit = async () => {
        console.log('Submit button clicked');

        // First, test backend connection
        const isBackendConnected = await testBackendConnection();
        if (!isBackendConnected) {
            const continueAnyway = window.confirm(
                'Backend or MongoDB is not connected. Data will be saved to in-memory storage only.\n' +
                'Data will be lost when server restarts.\n\n' +
                'Continue with submission?'
            );
            if (!continueAnyway) {
                return;
            }
        }

        if (!validateForm()) {
            console.log('Form validation failed:', errors);
            // Scroll to first error
            const firstErrorField = Object.keys(errors)[0];
            if (firstErrorField) {
                const element = document.querySelector(`[name="${firstErrorField}"]`);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    element.focus();
                }
            }
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus({ success: null, message: '' });

        try {
            // Prepare form data for backend
            const formData = {
                requestType: formState.requestType,
                documentDetails: {
                    title: formState.docTitle,
                    documentNumber: formState.docNo,
                    issueNumber: formState.issueNo
                },
                processDetails: {
                    affectedProcesses: formState.affectedProcesses,
                    processOwner: formState.processOwner
                },
                justification: formState.justification,
                enclosure: formState.enclosure,
                requesterDetails: {
                    name: formState.requesterName,
                    signature: formState.requesterSignature,
                    date: formState.requesterDate
                },
                validation: {
                    validated: true,
                    timestamp: new Date().toISOString()
                }
            };

            // Prepare request for backend - FIXED: Use string for submittedBy
            const requestPayload = {
                formId: 'form-01',
                formData: formData,
                submittedBy: user?.employeeId?.toString() || user?.id?.toString() || 'anonymous', // Must be string
                submitterName: formState.requesterName,
                submitterEmail: user?.email || '',
                department: user?.department || 'General',
                status: 'pending',
                priority: 'medium',
                formType: 'creation',
                formName: 'Document Creation Form',
                formNumber: 'OF/DG/001'
            };

            console.log('Submitting form data to backend:', requestPayload);

            // Send to backend with timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

            const response = await fetch('http://localhost:5001/api/requests', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestPayload),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            // Check if response is ok
            if (!response.ok) {
                const errorText = await response.text();
                console.error('Server responded with error:', response.status, errorText);
                throw new Error(`HTTP ${response.status}: ${errorText.substring(0, 100)}`);
            }

            const result = await response.json();
            console.log('Backend response:', result);

            if (result.success) {
                setSubmitStatus({
                    success: true,
                    message: `✅ ${result.message}`
                });

                // Clear draft on successful submission
                localStorage.removeItem('form01_draft');

                // Show success message
                alert(`✅ Form submitted successfully!\n\n` +
                    `Submission ID: ${result.data?._id || 'N/A'}\n` +
                    `Saved to: ${result.storage}\n` +
                    `MongoDB: ${result.mongodb?.connected ? 'Connected ✅' : 'Not Connected ⚠️'}\n` +
                    `Form: ${result.data?.formName || 'Document Creation Form'}`);

                // Reset form or navigate back
                setTimeout(() => {
                    onBack();
                }, 2000);
            } else {
                setSubmitStatus({
                    success: false,
                    message: `❌ ${result.message || 'Submission failed'}`
                });
                alert(`❌ Submission failed: ${result.message || 'Unknown error'}\n\n` +
                    `Storage: ${result.storage || 'unknown'}`);
            }
        } catch (error) {
            console.error('Submission error:', error);
            setSubmitStatus({
                success: false,
                message: `❌ ${error.name === 'AbortError' ? 'Request timeout' : error.message}`
            });

            // More detailed error message
            let errorMsg = `❌ Error submitting form:\n\n${error.message}\n\n`;

            if (error.name === 'AbortError') {
                errorMsg += 'The request timed out. Possible issues:\n';
                errorMsg += '1. Backend server is not responding\n';
                errorMsg += '2. Network connectivity issue\n';
            } else if (error.message.includes('Failed to fetch')) {
                errorMsg += 'Cannot connect to backend server. Please check:\n';
                errorMsg += '1. Is the backend server running? (node server.js)\n';
                errorMsg += '2. Is it running on port 5001?\n';
                errorMsg += '3. Check firewall/network settings\n';
            }

            errorMsg += '\nCurrent backend URL: http://localhost:5001';
            alert(errorMsg);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Function to save as draft (local storage)
    const saveAsDraft = () => {
        const draftData = {
            ...formState,
            lastSaved: new Date().toISOString(),
            formType: 'draft'
        };

        localStorage.setItem('form01_draft', JSON.stringify(draftData));
        setSubmitStatus({
            success: true,
            message: '✅ Draft saved successfully!'
        });
    };

    // Function to load draft
    const loadDraft = () => {
        const savedDraft = localStorage.getItem('form01_draft');
        if (savedDraft) {
            try {
                const draft = JSON.parse(savedDraft);
                setFormState(draft);
                // Clear errors when loading draft
                setErrors({});
                setSubmitStatus({
                    success: true,
                    message: '✅ Draft loaded successfully!'
                });
            } catch (e) {
                setSubmitStatus({
                    success: false,
                    message: '❌ Error loading draft'
                });
            }
        } else {
            setSubmitStatus({
                success: false,
                message: '❌ No draft found'
            });
        }
    };

    // Clear all form data
    const clearForm = () => {
        if (window.confirm('Are you sure you want to clear all form data?')) {
            setFormState({
                requestType: 'new',
                docTitle: '',
                docNo: '',
                issueNo: '',
                affectedProcesses: '',
                processOwner: '',
                justification: '',
                enclosure: '',
                requesterName: user?.name || '',
                requesterSignature: '',
                requesterDate: new Date().toISOString().split('T')[0]
            });
            setErrors({});
            setTouched({});
            setSubmitStatus({ success: null, message: '' });
        }
    };

    // Get placeholder based on request type
    const getDocumentPlaceholder = (fieldName) => {
        switch(fieldName) {
            case 'docTitle':
                return formState.requestType === 'new' 
                    ? "Enter title for new document" 
                    : formState.requestType === 'change' 
                        ? "Enter title of document to change" 
                        : "Enter title of external document";
            case 'docNo':
                return formState.requestType === 'new' 
                    ? "Enter document number for new document" 
                    : formState.requestType === 'change' 
                        ? "Enter document number to change" 
                        : "Enter external document number";
            case 'issueNo':
                return formState.requestType === 'new' 
                    ? "Enter issue number for new document" 
                    : formState.requestType === 'change' 
                        ? "Enter current issue number" 
                        : "Enter external document issue number";
            default:
                return "";
        }
    };

    return (
        <div className="f01-wrapper">
            <DocumentHeader
                docTitle="DOCUMENT CREATION FORM"
                docNo="OF/DG/001"
                issueNo="1"
                pageInfo="Page 1 of 1"
            />

            {/* Status message */}
            {submitStatus.message && (
                <div className={`f01-status-message ${submitStatus.success ? 'success' : 'error'}`}>
                    {submitStatus.message}
                </div>
            )}

            {/* Validation summary */}
            {Object.keys(errors).length > 0 && (
                <div className="f01-validation-summary">
                    <strong>Please fix the following errors:</strong>
                    <ul>
                        {Object.entries(errors).map(([field, errorList]) => (
                            errorList.map((error, index) => (
                                <li key={`${field}-${index}`}>{error}</li>
                            ))
                        ))}
                    </ul>
                </div>
            )}

            <div className="f01-ghost-body">

                <div className="f01-section-header">
                    PART 1: TO BE COMPLETED BY THE REQUESTER
                </div>

                <div className="f01-row-padding">
                    <p>Please identify the type of request by <strong>☑ Mark</strong></p>
                    <div className="f01-checkbox-group">
                        <div className="f01-checkbox-item">
                            <span>New document:</span>
                            <input
                                type="checkbox"
                                className="f01-real-checkbox"
                                checked={formState.requestType === 'new'}
                                onChange={() => handleTypeChange('new')}
                                disabled={isSubmitting || readOnly}
                            />
                        </div>
                        <div className="f01-checkbox-item">
                            <span>Document Change:</span>
                            <input
                                type="checkbox"
                                className="f01-real-checkbox"
                                checked={formState.requestType === 'change'}
                                onChange={() => handleTypeChange('change')}
                                disabled={isSubmitting || readOnly}
                            />
                        </div>
                        <div className="f01-checkbox-item">
                            <span>External document:</span>
                            <input
                                type="checkbox"
                                className="f01-real-checkbox"
                                checked={formState.requestType === 'external'}
                                onChange={() => handleTypeChange('external')}
                                disabled={isSubmitting || readOnly}
                            />
                        </div>
                    </div>
                </div>

                <table className="f01-change-table">
                    <tbody>
                        <tr>
                            <td className="f01-side-label">
                                {formState.requestType === 'new' 
                                    ? 'For new document:' 
                                    : formState.requestType === 'change' 
                                        ? 'For document change:' 
                                        : 'For external document:'}
                            </td>
                            <td className="f01-input-cell">
                                <label>Doc. Title:</label>
                                <div className="f01-input-wrapper">
                                    <input
                                        name="docTitle"
                                        className={`f01-invisible-input ${hasError('docTitle') ? 'error' : ''}`}
                                        value={formState.docTitle}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={isSubmitting || readOnly}
                                        placeholder={getDocumentPlaceholder('docTitle')}
                                    />
                                    {hasError('docTitle') && (
                                        <div className="f01-error-message">{getErrorMessage('docTitle')}</div>
                                    )}
                                </div>
                            </td>
                            <td className="f01-input-cell">
                                <label>Doc. No.:</label>
                                <div className="f01-input-wrapper">
                                    <input
                                        name="docNo"
                                        className={`f01-invisible-input ${hasError('docNo') ? 'error' : ''}`}
                                        value={formState.docNo}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={isSubmitting || readOnly}
                                        placeholder={getDocumentPlaceholder('docNo')}
                                    />
                                    {hasError('docNo') && (
                                        <div className="f01-error-message">{getErrorMessage('docNo')}</div>
                                    )}
                                </div>
                            </td>
                            <td className="f01-input-cell">
                                <label>Issue No.:</label>
                                <div className="f01-input-wrapper">
                                    <input
                                        name="issueNo"
                                        className={`f01-invisible-input ${hasError('issueNo') ? 'error' : ''}`}
                                        value={formState.issueNo}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={isSubmitting || readOnly}
                                        placeholder={getDocumentPlaceholder('issueNo')}
                                    />
                                    {hasError('issueNo') && (
                                        <div className="f01-error-message">{getErrorMessage('issueNo')}</div>
                                    )}
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <table className="f01-main-table">
                    <tbody>
                        <tr>
                            <td className="f01-num-label">1. Affected Process(es):</td>
                            <td>
                                <div className="f01-input-wrapper">
                                    <input
                                        name="affectedProcesses"
                                        className={`f01-invisible-input ${hasError('affectedProcesses') ? 'error' : ''}`}
                                        value={formState.affectedProcesses}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={isSubmitting || readOnly}
                                        placeholder="e.g., Quality Control, Manufacturing"
                                    />
                                    {hasError('affectedProcesses') && (
                                        <div className="f01-error-message">{getErrorMessage('affectedProcesses')}</div>
                                    )}
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="f01-num-label">2. Process owner:</td>
                            <td>
                                <div className="f01-input-wrapper">
                                    <input
                                        name="processOwner"
                                        className={`f01-invisible-input ${hasError('processOwner') ? 'error' : ''}`}
                                        value={formState.processOwner}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={isSubmitting || readOnly}
                                        placeholder="Enter process owner name"
                                    />
                                    {hasError('processOwner') && (
                                        <div className="f01-error-message">{getErrorMessage('processOwner')}</div>
                                    )}
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="f01-num-label" style={{ verticalAlign: 'top' }}>3. Justification for the request:</td>
                            <td>
                                <div className="f01-input-wrapper">
                                    <textarea
                                        name="justification"
                                        className={`f01-invisible-textarea ${hasError('justification') ? 'error' : ''}`}
                                        value={formState.justification}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled={isSubmitting || readOnly}
                                        placeholder="Explain why this document is needed..."
                                        rows="3"
                                    />
                                    {hasError('justification') && (
                                        <div className="f01-error-message">{getErrorMessage('justification')}</div>
                                    )}
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="f01-num-label">4. Enclosure (Title and No. of pages):</td>
                            <td>
                                <input
                                    name="enclosure"
                                    className="f01-invisible-input"
                                    value={formState.enclosure}
                                    onChange={handleChange}
                                    disabled={isSubmitting || readOnly}
                                    placeholder="e.g., Appendix A (5 pages)"
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div className="f01-signature-grid">
                    <div className="f01-sig-box">
                        <label>Name:</label>
                        <div className="f01-input-wrapper">
                            <input
                                name="requesterName"
                                className={`f01-invisible-input ${hasError('requesterName') ? 'error' : ''}`}
                                value={formState.requesterName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                disabled={isSubmitting || readOnly}
                            />
                            {hasError('requesterName') && (
                                <div className="f01-error-message">{getErrorMessage('requesterName')}</div>
                            )}
                        </div>
                    </div>
                    <div className="f01-sig-box">
                        <label>Signature:</label>
                        <input
                            name="requesterSignature"
                            className="f01-invisible-input"
                            value={formState.requesterSignature}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            placeholder="Your signature/initials"
                        />
                    </div>
                    <div className="f01-sig-box">
                        <label>Date:</label>
                        <div className="f01-input-wrapper">
                            <input
                                type="date"
                                name="requesterDate"
                                className={`f01-invisible-input ${hasError('requesterDate') ? 'error' : ''}`}
                                value={formState.requesterDate}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                disabled={isSubmitting || readOnly}
                            />
                            {hasError('requesterDate') && (
                                <div className="f01-error-message">{getErrorMessage('requesterDate')}</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Action buttons bar */}
            <div className="f01-action-buttons-bar">
                <button 
                    type="button" 
                    onClick={saveAsDraft} 
                    className="f01-action-btn draft" 
                    disabled={isSubmitting}
                    title="Save as draft"
                >
                    💾 Save Draft
                </button>
                <button 
                    type="button" 
                    onClick={loadDraft} 
                    className="f01-action-btn load" 
                    disabled={isSubmitting}
                    title="Load saved draft"
                >
                    📂 Load Draft
                </button>
                <button 
                    type="button" 
                    onClick={clearForm} 
                    className="f01-action-btn clear" 
                    disabled={isSubmitting}
                    title="Clear all form data"
                >
                    🗑️ Clear Form
                </button>
                <button 
                    type="button" 
                    onClick={testBackendConnection} 
                    className="f01-action-btn test" 
                    disabled={isSubmitting}
                    title="Test backend connection"
                >
                    🔍 Test Connection
                </button>
            </div>

            <div className="f01-footer-outside">
                {/* Updated FormFooter with submit function */}
                <FormFooter
                    onCancel={onBack}
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                    submitLabel={isSubmitting ? "Submitting..." : "Submit Form"}
                    submitDisabled={Object.keys(errors).length > 0}
                />
            </div>
        </div>
    );
};

export default Form01_Creation;