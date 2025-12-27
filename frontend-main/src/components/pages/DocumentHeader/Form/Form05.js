import React, { useState, useEffect } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form05.css';

const Form05 = ({ user, onBack, backendUrl = 'http://localhost:5001', editMode = false, requestId }) => {
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const [touchedRows, setTouchedRows] = useState({});
    const [submitStatus, setSubmitStatus] = useState({ success: null, message: '' });
    const [saveStatus, setSaveStatus] = useState({ success: null, message: '' });
    const [isLoading, setIsLoading] = useState(editMode);

    // Initialize with 10 empty rows
    const [rows, setRows] = useState(Array(10).fill({
        fileNo: '', deliveredTo: '', dateDelivered: '', recipientSignature: '', issuedBy: '', dateReturned: '', remarks: ''
    }));

    // Load existing request in edit mode
    useEffect(() => {
        if (editMode && requestId) {
            loadRequestData();
        } else {
            // Load draft data if available (only for new form)
            const savedDraft = localStorage.getItem('form05_draft');
            if (savedDraft) {
                try {
                    const draftRows = JSON.parse(savedDraft);
                    if (Array.isArray(draftRows) && draftRows.length > 0) {
                        setRows(draftRows);
                        setSaveStatus({ 
                            success: true, 
                            message: '✅ Draft loaded successfully!' 
                        });
                        setTimeout(() => setSaveStatus({ success: null, message: '' }), 3000);
                    }
                } catch (e) {
                    console.error('Error loading draft:', e);
                }
            }
        }
    }, [editMode, requestId]);

    const loadRequestData = async () => {
        if (!requestId) return;
        
        setIsLoading(true);
        try {
            console.log(`📋 Loading request data for ID: ${requestId}`);
            const response = await fetch(`${backendUrl}/api/requests/${requestId}`);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: Failed to load request`);
            }
            
            const result = await response.json();
            
            if (result.success && result.data) {
                const requestData = result.data;
                
                // Check if this is actually a form-05
                if (requestData.formId !== 'form-05') {
                    alert(`❌ This is not a File Movement Register. Form ID: ${requestData.formId}`);
                    onBack();
                    return;
                }
                
                // Extract movement records from formData
                const movementRecords = requestData.formData?.movementRecords || [];
                
                if (movementRecords.length > 0) {
                    // Fill rows with loaded data
                    const loadedRows = [...movementRecords];
                    // Ensure we have at least 10 rows
                    while (loadedRows.length < 10) {
                        loadedRows.push({
                            fileNo: '', deliveredTo: '', dateDelivered: '', recipientSignature: '', issuedBy: '', dateReturned: '', remarks: ''
                        });
                    }
                    setRows(loadedRows.slice(0, Math.max(10, loadedRows.length)));
                    
                    console.log(`✅ Loaded ${movementRecords.length} movement records`);
                } else {
                    console.log('⚠️ No movement records found in request');
                }
            } else {
                throw new Error(result.message || 'Failed to load request data');
            }
        } catch (error) {
            console.error('❌ Error loading request:', error);
            alert(`Error loading request: ${error.message}\n\nRedirecting back to dashboard.`);
            onBack();
        } finally {
            setIsLoading(false);
        }
    };

    // Clear form function
    const clearForm = () => {
        if (window.confirm('Are you sure you want to clear all form data?')) {
            setRows(Array(10).fill({
                fileNo: '', deliveredTo: '', dateDelivered: '', recipientSignature: '', issuedBy: '', dateReturned: '', remarks: ''
            }));
            setErrors({});
            setTouchedRows({});
            setSubmitStatus({ success: null, message: '' });
            setSaveStatus({ success: null, message: '' });
            if (!editMode) {
                localStorage.removeItem('form05_draft');
            }
        }
    };

    const handleInputChange = (rowIndex, field, value) => {
        const updatedRows = [...rows];
        updatedRows[rowIndex] = { ...updatedRows[rowIndex], [field]: value };
        setRows(updatedRows);

        // Mark row as touched
        setTouchedRows(prev => ({ ...prev, [rowIndex]: true }));

        // Clear error for this field
        setErrors(prev => {
            const newErrors = { ...prev };
            const errorKey = `${rowIndex}_${field}`;
            if (newErrors[errorKey]) {
                delete newErrors[errorKey];
            }
            // Also clear general error if we have specific field input
            if (newErrors.general) {
                delete newErrors.general;
            }
            return newErrors;
        });
    };

    const addRow = () => {
        setRows([...rows, { 
            fileNo: '', deliveredTo: '', dateDelivered: '', 
            recipientSignature: '', issuedBy: '', dateReturned: '', remarks: '' 
        }]);
        
        setSaveStatus({ 
            success: true, 
            message: '➕ Row added' 
        });
        setTimeout(() => setSaveStatus({ success: null, message: '' }), 2000);
    };

    const removeRow = () => {
        if (rows.length > 1) {
            const newRows = rows.slice(0, -1);
            setRows(newRows);

            // Remove errors for deleted row
            const lastIndex = rows.length - 1;
            setErrors(prev => {
                const newErrors = { ...prev };
                Object.keys(newErrors).forEach(key => {
                    if (key.startsWith(`${lastIndex}_`)) {
                        delete newErrors[key];
                    }
                });
                return newErrors;
            });
            
            setSaveStatus({ 
                success: true, 
                message: '➖ Last row removed' 
            });
            setTimeout(() => setSaveStatus({ success: null, message: '' }), 2000);
        }
    };

    // Save as draft
    const saveAsDraft = () => {
        if (!editMode) {
            localStorage.setItem('form05_draft', JSON.stringify(rows));
            setSaveStatus({ 
                success: true, 
                message: '✅ Draft saved successfully!' 
            });
            setTimeout(() => setSaveStatus({ success: null, message: '' }), 3000);
        }
    };

    // Validate a single row
    const validateRow = (row, index) => {
        const rowErrors = {};

        // Only validate rows that have at least one field filled
        const hasData = Object.values(row).some(value => value && value.toString().trim() !== '');

        if (hasData) {
            // File Number validation
            if (!row.fileNo || row.fileNo.trim() === '') {
                rowErrors[`${index}_fileNo`] = 'File number is required';
            } else if (row.fileNo.trim().length < 2) {
                rowErrors[`${index}_fileNo`] = 'File number must be at least 2 characters';
            } else if (row.fileNo.trim().length > 50) {
                rowErrors[`${index}_fileNo`] = 'File number must not exceed 50 characters';
            }

            // Delivered To validation
            if (!row.deliveredTo || row.deliveredTo.trim() === '') {
                rowErrors[`${index}_deliveredTo`] = 'Recipient name is required';
            } else if (row.deliveredTo.trim().length < 2) {
                rowErrors[`${index}_deliveredTo`] = 'Recipient name must be at least 2 characters';
            } else if (row.deliveredTo.trim().length > 100) {
                rowErrors[`${index}_deliveredTo`] = 'Recipient name must not exceed 100 characters';
            }

            // Date Delivered validation - FIXED: Handle date string properly
            if (!row.dateDelivered) {
                rowErrors[`${index}_dateDelivered`] = 'Delivery date is required';
            } else {
                const deliveryDate = new Date(row.dateDelivered);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (isNaN(deliveryDate.getTime())) {
                    rowErrors[`${index}_dateDelivered`] = 'Invalid date format (YYYY-MM-DD)';
                } else if (deliveryDate > today) {
                    rowErrors[`${index}_dateDelivered`] = 'Delivery date cannot be in the future';
                }
            }

            // Recipient Signature validation
            if (!row.recipientSignature || row.recipientSignature.trim() === '') {
                rowErrors[`${index}_recipientSignature`] = 'Signature is required';
            } else if (row.recipientSignature.trim().length < 2) {
                rowErrors[`${index}_recipientSignature`] = 'Signature must be at least 2 characters';
            } else if (row.recipientSignature.trim().length > 50) {
                rowErrors[`${index}_recipientSignature`] = 'Signature must not exceed 50 characters';
            }

            // Issued By validation
            if (!row.issuedBy || row.issuedBy.trim() === '') {
                rowErrors[`${index}_issuedBy`] = 'Issued by is required';
            } else if (row.issuedBy.trim().length < 2) {
                rowErrors[`${index}_issuedBy`] = 'Issuer name must be at least 2 characters';
            } else if (row.issuedBy.trim().length > 100) {
                rowErrors[`${index}_issuedBy`] = 'Issuer name must not exceed 100 characters';
            }

            // Return date validation (optional)
            if (row.dateReturned && row.dateReturned.trim() !== '') {
                const returnDate = new Date(row.dateReturned);
                const deliveryDate = new Date(row.dateDelivered);
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                if (isNaN(returnDate.getTime())) {
                    rowErrors[`${index}_dateReturned`] = 'Invalid return date format (YYYY-MM-DD)';
                } else {
                    if (row.dateDelivered) {
                        const validDeliveryDate = new Date(row.dateDelivered);
                        if (!isNaN(validDeliveryDate.getTime()) && returnDate < validDeliveryDate) {
                            rowErrors[`${index}_dateReturned`] = 'Return date cannot be before delivery date';
                        }
                    }
                    
                    if (returnDate > today) {
                        rowErrors[`${index}_dateReturned`] = 'Return date cannot be in the future';
                    }
                }
            }

            // Remarks validation (optional)
            if (row.remarks && row.remarks.trim().length > 500) {
                rowErrors[`${index}_remarks`] = 'Remarks must not exceed 500 characters';
            }
        }

        return rowErrors;
    };

    // Validate all rows
    const validateForm = () => {
        const newErrors = {};
        let hasAnyData = false;
        let hasRequiredData = false;

        rows.forEach((row, index) => {
            const rowHasData = Object.values(row).some(value => value && value.toString().trim() !== '');
            
            if (rowHasData) {
                hasAnyData = true;
                
                const hasAllRequired = row.fileNo && row.fileNo.trim() !== '' &&
                                      row.deliveredTo && row.deliveredTo.trim() !== '' &&
                                      row.dateDelivered && row.dateDelivered.trim() !== '' &&
                                      row.recipientSignature && row.recipientSignature.trim() !== '' &&
                                      row.issuedBy && row.issuedBy.trim() !== '';
                
                if (hasAllRequired) {
                    hasRequiredData = true;
                }

                const rowErrors = validateRow(row, index);
                Object.assign(newErrors, rowErrors);
            }
        });

        if (!hasAnyData) {
            newErrors.general = 'At least one file movement record is required';
        } else if (!hasRequiredData) {
            // Find which rows are missing required fields
            const incompleteRows = rows
                .map((row, index) => {
                    const hasSomeData = Object.values(row).some(value => value && value.toString().trim() !== '');
                    const hasAllRequired = row.fileNo && row.fileNo.trim() !== '' &&
                                          row.deliveredTo && row.deliveredTo.trim() !== '' &&
                                          row.dateDelivered && row.dateDelivered.trim() !== '' &&
                                          row.recipientSignature && row.recipientSignature.trim() !== '' &&
                                          row.issuedBy && row.issuedBy.trim() !== '';
                    
                    return hasSomeData && !hasAllRequired ? index + 1 : null;
                })
                .filter(index => index !== null);
            
            if (incompleteRows.length > 0) {
                newErrors.general = `Rows ${incompleteRows.join(', ')} have incomplete required fields`;
            }
        }

        setErrors(newErrors);
        
        // Mark all rows as touched on validation
        const allTouched = {};
        rows.forEach((_, index) => {
            allTouched[index] = true;
        });
        setTouchedRows(allTouched);

        return Object.keys(newErrors).length === 0;
    };

    // Get error message for a specific field
    const getFieldError = (rowIndex, field) => {
        return errors[`${rowIndex}_${field}`];
    };

    // Helper to check if row should show validation
    const shouldValidateRow = (rowIndex) => {
        return touchedRows[rowIndex] || submitting;
    };

    // Backend connection test
    const testBackendConnection = async () => {
        try {
            console.log(`Testing backend connection to: ${backendUrl}`);
            const response = await fetch(`${backendUrl}/api/health`);
            const result = await response.json();
            
            let message = `✅ Backend Status: ${result.status || 'Unknown'}\n`;
            message += `📊 Database: ${result.database || 'N/A'}\n`;
            message += `🔗 MongoDB Connected: ${result.mongodb?.connected ? '✅ Yes' : '❌ No'}\n`;
            message += `📈 Total Requests: ${result.requestCount || 0}`;
            
            alert(message);
            return result.mongodb?.connected;
        } catch (error) {
            console.error('Backend connection test failed:', error);
            alert(`❌ Cannot connect to backend!\n\nURL: ${backendUrl}\nError: ${error.message}`);
            return false;
        }
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();

        setSubmitStatus({ success: null, message: '' });

        // Validate form before submission
        if (!validateForm()) {
            setSubmitStatus({ 
                success: false, 
                message: '❌ Please fix validation errors' 
            });
            
            // Scroll to first error
            const firstErrorKey = Object.keys(errors)[0];
            if (firstErrorKey && firstErrorKey !== 'general') {
                const [rowIndex, field] = firstErrorKey.split('_');
                const element = document.querySelector(`[data-row="${rowIndex}"][data-field="${field}"]`);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    setTimeout(() => element.focus(), 300);
                }
            }
            return;
        }

        setSubmitting(true);
        console.log('🚀 Starting form submission...');

        // Filter out empty rows and clean data
        const nonEmptyRows = rows
            .filter(row => Object.values(row).some(value => value && value.toString().trim() !== ''))
            .map(row => ({
                fileNo: row.fileNo.trim(),
                deliveredTo: row.deliveredTo.trim(),
                // FIX: Ensure date format is YYYY-MM-DD
                dateDelivered: row.dateDelivered ? row.dateDelivered.split('T')[0] : '',
                recipientSignature: row.recipientSignature.trim(),
                issuedBy: row.issuedBy.trim(),
                dateReturned: row.dateReturned ? row.dateReturned.split('T')[0] : '',
                remarks: row.remarks ? row.remarks.trim() : ''
            }));

        console.log('📊 Non-empty rows:', nonEmptyRows.length);

        // Prepare submission data according to backend schema
        const submissionData = {
            // REQUIRED fields by backend
            formId: 'form-05',
            formData: {
                movementRecords: nonEmptyRows,
                totalRecords: nonEmptyRows.length,
                submittedAt: new Date().toISOString()
            },
            submittedBy: user?.employeeId?.toString() || user?.id?.toString() || 'anonymous',
            submitterName: user?.name || 'Unknown User',
            submitterEmail: user?.email || '',
            department: user?.department || 'General',
            status: 'pending',
            priority: 'medium'
            // Note: formName, formNumber, formType will be auto-set by backend
        };

        if (editMode && requestId) {
            // For edit mode, include the request ID in the update data
            submissionData._id = requestId;
        }

        console.log('📤 Submission data:', submissionData);

        try {
            // Test backend connection first
            const isBackendConnected = await testBackendConnection();
            if (!isBackendConnected) {
                const continueAnyway = window.confirm(
                    '⚠️ Backend or MongoDB is not connected.\n\n' +
                    'Data will be saved to local storage only.\n' +
                    'Continue with submission?\n\n' +
                    'Click OK to save locally, Cancel to stop.'
                );
                
                if (!continueAnyway) {
                    setSubmitting(false);
                    return;
                }
            }

            // Prepare URL and method
            const url = editMode && requestId
                ? `${backendUrl}/api/requests/${requestId}`
                : `${backendUrl}/api/requests`;

            const method = editMode ? 'PUT' : 'POST';

            console.log(`🌐 Sending ${method} request to: ${url}`);

            // Submit with timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 seconds timeout

            const response = await fetch(url, {
                method: method,
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(submissionData),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            // Handle response
            if (!response.ok) {
                let errorText = 'No error details';
                try {
                    errorText = await response.text();
                    console.error('❌ Server error response:', errorText);
                } catch (e) {
                    console.error('❌ Failed to read error response');
                }
                throw new Error(`HTTP ${response.status}: ${errorText.substring(0, 200)}`);
            }

            const result = await response.json();
            console.log('✅ Backend response:', result);

            if (result.success) {
                // Clear draft on successful submission
                if (!editMode) {
                    localStorage.removeItem('form05_draft');
                }
                
                setSubmitStatus({ 
                    success: true, 
                    message: '✅ Request submitted successfully!' 
                });

                // Show success details
                let successMessage = `✅ File Movement Register ${editMode ? 'updated' : 'submitted'} successfully!\n\n`;
                successMessage += `📋 Submission ID: ${result.data?._id || 'N/A'}\n`;
                successMessage += `📊 Total Records: ${nonEmptyRows.length}\n`;
                successMessage += `💾 Saved to: ${result.storage || 'database'}\n`;
                successMessage += `📈 Status: ${result.data?.status || 'pending'}\n`;
                
                if (result.data?.formName && result.data?.formNumber) {
                    successMessage += `📝 Form: ${result.data.formName} (${result.data.formNumber})\n`;
                }
                
                if (result.mongodb) {
                    successMessage += `🔗 MongoDB: ${result.mongodb.connected ? 'Connected' : 'Disconnected'}`;
                }

                alert(successMessage);

                // Return to dashboard after success
                setTimeout(() => {
                    onBack();
                }, 2000);
            } else {
                throw new Error(result.message || 'Submission failed');
            }
        } catch (error) {
            console.error('❌ Submission error:', error);
            
            let errorMessage = '❌ Error submitting request:\n\n';
            
            if (error.name === 'AbortError') {
                errorMessage += '⏰ Request timed out (30 seconds).\n';
                errorMessage += 'Please check:\n';
                errorMessage += '• Backend server is running\n';
                errorMessage += '• Network connection is stable\n';
            } else if (error.message.includes('Failed to fetch')) {
                errorMessage += '🔌 Cannot connect to backend server.\n';
                errorMessage += 'Make sure:\n';
                errorMessage += '1. Backend is running on port 5001\n';
                errorMessage += '2. No firewall blocking the connection\n';
                errorMessage += '3. Check browser console for CORS errors\n';
                errorMessage += '\nTry: npm start in backend folder';
            } else if (error.message.includes('ValidationError')) {
                errorMessage += '📝 Data validation failed:\n';
                errorMessage += error.message;
            } else {
                errorMessage += error.message;
            }
            
            errorMessage += `\n\nBackend URL: ${backendUrl}`;
            
            setSubmitStatus({ 
                success: false, 
                message: '❌ Submission failed' 
            });
            
            alert(errorMessage);
        } finally {
            setSubmitting(false);
        }
    };

    // Calculate totals
    const getTotalRecords = () => {
        return rows.filter(row => 
            Object.values(row).some(value => value && value.toString().trim() !== '')
        ).length;
    };

    const getTotalErrors = () => {
        return Object.keys(errors).length;
    };

    if (isLoading) {
        return (
            <div className="f05-loading-container">
                <div className="f05-loading-spinner"></div>
                <p>Loading form data...</p>
                <small>Request ID: {requestId}</small>
            </div>
        );
    }

    return (
        <div className="f05-full-page-container">
            <div className="f05-training-form-container">
                <DocumentHeader
                    docTitle="FILE MOVEMENT REGISTER"
                    docNo="OF/DG/005"
                    issueNo="1"
                    pageInfo="Page 1 of 1"
                />

                {/* Edit Mode Indicator */}
                {editMode && (
                    <div className="f05-edit-mode-banner">
                        ✏️ EDIT MODE - Editing Request ID: {requestId || 'N/A'}
                    </div>
                )}

                {/* Status Messages */}
                {submitStatus.message && (
                    <div className={`f05-status-message ${submitStatus.success ? 'success' : 'error'}`}>
                        {submitStatus.message}
                    </div>
                )}

                {saveStatus.message && (
                    <div className={`f05-save-message ${saveStatus.success ? 'success' : 'info'}`}>
                        {saveStatus.message}
                    </div>
                )}

                {/* Validation Summary */}
                {getTotalErrors() > 0 && (
                    <div className="f05-error-summary">
                        <div className="f05-error-header">
                            <span>⚠️ Validation Errors ({getTotalErrors()})</span>
                            <button 
                                onClick={() => setErrors({})}
                                className="f05-clear-errors-btn"
                                disabled={submitting}
                            >
                                Clear All
                            </button>
                        </div>
                        <div className="f05-error-list">
                            {errors.general && (
                                <div className="f05-error-item general">{errors.general}</div>
                            )}
                            {Object.entries(errors)
                                .filter(([key]) => key !== 'general')
                                .map(([key, error]) => (
                                    <div key={key} className="f05-error-item">
                                        Row {parseInt(key.split('_')[0]) + 1}: {error}
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                )}

                {/* User Info */}
                <div className="f05-user-info">
                    <small>
                        👤 User: {user?.name || 'Not logged in'} | 
                        🆔 ID: {user?.employeeId || user?.id || 'N/A'} | 
                        🏢 Dept: {user?.department || 'N/A'} |
                        📝 Mode: {editMode ? 'Edit' : 'New Request'}
                    </small>
                    {backendUrl && (
                        <small style={{ display: 'block', marginTop: '5px' }}>
                            🌐 Backend: {backendUrl}
                        </small>
                    )}
                </div>

                <div className="f05-document-body">
                    <table className="f05-movement-table">
                        <thead>
                            <tr>
                                <th style={{ width: '40px' }}>ተ.ቁ<br />S.N.</th>
                                <th>የፋይል ቁጥር<br />File No.</th>
                                <th style={{ width: '25%' }}>የፋይሉን ተረካቢ<br />File Delivered to</th>
                                <th>ቀን<br />Date</th>
                                <th>ፊርማ<br />Signature</th>
                                <th style={{ width: '20%' }}>የፋይሉን አስረካቢ<br />Issued By</th>
                                <th>የተመለሰበት ቀን<br />Returned</th>
                                <th>ምልከታ<br />Remarks</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => {
                                const hasRowError = shouldValidateRow(index) && (
                                    getFieldError(index, 'fileNo') ||
                                    getFieldError(index, 'deliveredTo') ||
                                    getFieldError(index, 'dateDelivered') ||
                                    getFieldError(index, 'recipientSignature') ||
                                    getFieldError(index, 'issuedBy') ||
                                    getFieldError(index, 'dateReturned')
                                );

                                return (
                                    <tr key={index} className={hasRowError ? 'f05-row-error' : ''}>
                                        <td style={{ textAlign: 'center' }}>{index + 1}</td>
                                        <td>
                                            <input
                                                type="text"
                                                className={`f05-form-input ${getFieldError(index, 'fileNo') ? 'error' : ''}`}
                                                value={row.fileNo}
                                                onChange={(e) => handleInputChange(index, 'fileNo', e.target.value)}
                                                disabled={submitting}
                                                placeholder="File number"
                                                data-row={index}
                                                data-field="fileNo"
                                            />
                                            {getFieldError(index, 'fileNo') && (
                                                <div className="f05-field-error">{getFieldError(index, 'fileNo')}</div>
                                            )}
                                        </td>
                                        <td>
                                            <input
                                                type="text"
                                                className={`f05-form-input ${getFieldError(index, 'deliveredTo') ? 'error' : ''}`}
                                                value={row.deliveredTo}
                                                onChange={(e) => handleInputChange(index, 'deliveredTo', e.target.value)}
                                                disabled={submitting}
                                                placeholder="Recipient name"
                                                data-row={index}
                                                data-field="deliveredTo"
                                            />
                                            {getFieldError(index, 'deliveredTo') && (
                                                <div className="f05-field-error">{getFieldError(index, 'deliveredTo')}</div>
                                            )}
                                        </td>
                                        <td>
                                            <input
                                                type="date"
                                                className={`f05-form-input ${getFieldError(index, 'dateDelivered') ? 'error' : ''}`}
                                                value={row.dateDelivered ? row.dateDelivered.split('T')[0] : ''}
                                                onChange={(e) => handleInputChange(index, 'dateDelivered', e.target.value)}
                                                disabled={submitting}
                                                data-row={index}
                                                data-field="dateDelivered"
                                                title="YYYY-MM-DD format"
                                            />
                                            {getFieldError(index, 'dateDelivered') && (
                                                <div className="f05-field-error">{getFieldError(index, 'dateDelivered')}</div>
                                            )}
                                        </td>
                                        <td>
                                            <input
                                                type="text"
                                                className={`f05-form-input ${getFieldError(index, 'recipientSignature') ? 'error' : ''}`}
                                                value={row.recipientSignature}
                                                onChange={(e) => handleInputChange(index, 'recipientSignature', e.target.value)}
                                                disabled={submitting}
                                                placeholder="Signature"
                                                data-row={index}
                                                data-field="recipientSignature"
                                            />
                                            {getFieldError(index, 'recipientSignature') && (
                                                <div className="f05-field-error">{getFieldError(index, 'recipientSignature')}</div>
                                            )}
                                        </td>
                                        <td>
                                            <input
                                                type="text"
                                                className={`f05-form-input ${getFieldError(index, 'issuedBy') ? 'error' : ''}`}
                                                value={row.issuedBy}
                                                onChange={(e) => handleInputChange(index, 'issuedBy', e.target.value)}
                                                disabled={submitting}
                                                placeholder="Issued by"
                                                data-row={index}
                                                data-field="issuedBy"
                                            />
                                            {getFieldError(index, 'issuedBy') && (
                                                <div className="f05-field-error">{getFieldError(index, 'issuedBy')}</div>
                                            )}
                                        </td>
                                        <td>
                                            <input
                                                type="date"
                                                className={`f05-form-input ${getFieldError(index, 'dateReturned') ? 'error' : ''}`}
                                                value={row.dateReturned ? row.dateReturned.split('T')[0] : ''}
                                                onChange={(e) => handleInputChange(index, 'dateReturned', e.target.value)}
                                                disabled={submitting}
                                                data-row={index}
                                                data-field="dateReturned"
                                                title="YYYY-MM-DD format"
                                            />
                                            {getFieldError(index, 'dateReturned') && (
                                                <div className="f05-field-error">{getFieldError(index, 'dateReturned')}</div>
                                            )}
                                        </td>
                                        <td>
                                            <input
                                                type="text"
                                                className="f05-form-input"
                                                value={row.remarks}
                                                onChange={(e) => handleInputChange(index, 'remarks', e.target.value)}
                                                disabled={submitting}
                                                placeholder="Optional remarks"
                                                data-row={index}
                                                data-field="remarks"
                                            />
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    {/* Stats Summary */}
                    <div className="f05-stats-summary no-print">
                        <div className="f05-stat-item">
                            <span className="f05-stat-label">Total Rows:</span>
                            <span className="f05-stat-value">{rows.length}</span>
                        </div>
                        <div className="f05-stat-item">
                            <span className="f05-stat-label">Filled Records:</span>
                            <span className="f05-stat-value">{getTotalRecords()}</span>
                        </div>
                        <div className="f05-stat-item">
                            <span className="f05-stat-label">Validation Errors:</span>
                            <span className="f05-stat-value error">{getTotalErrors()}</span>
                        </div>
                        <div className="f05-stat-item">
                            <span className="f05-stat-label">Mode:</span>
                            <span className="f05-stat-value">{editMode ? 'Edit' : 'New'}</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="f05-action-buttons no-print">
                        <div className="f05-row-controls">
                            <button 
                                type="button" 
                                onClick={addRow} 
                                className="f05-control-btn add" 
                                disabled={submitting}
                                title="Add new row"
                            >
                                <span>+ Add Row</span>
                            </button>
                            <button 
                                type="button" 
                                onClick={removeRow} 
                                className="f05-control-btn remove" 
                                disabled={submitting || rows.length <= 1}
                                title="Remove last row"
                            >
                                <span>- Remove Last</span>
                            </button>
                            {!editMode && (
                                <button 
                                    type="button" 
                                    onClick={saveAsDraft} 
                                    className="f05-control-btn draft" 
                                    disabled={submitting}
                                    title="Save draft to browser storage"
                                >
                                    <span>💾 Save Draft</span>
                                </button>
                            )}
                            <button 
                                type="button" 
                                onClick={clearForm} 
                                className="f05-control-btn clear" 
                                disabled={submitting}
                                title="Clear all form data"
                            >
                                <span>🗑️ Clear All</span>
                            </button>
                            <button 
                                type="button" 
                                onClick={testBackendConnection} 
                                className="f05-control-btn test" 
                                disabled={submitting}
                                title="Test backend connection"
                            >
                                <span>🔍 Test Connection</span>
                            </button>
                        </div>
                    </div>

                    <FormFooter
                        onCancel={onBack}
                        onSubmit={handleSubmit}
                        isSubmitting={submitting}
                        submitDisabled={submitting || getTotalErrors() > 0}
                        submitLabel={submitting ? "Submitting..." : (editMode ? "Update Request" : "Submit Request")}
                        cancelLabel={editMode ? "Cancel Edit" : "Cancel"}
                    />
                </div>
            </div>
        </div>
    );
};

export default Form05;