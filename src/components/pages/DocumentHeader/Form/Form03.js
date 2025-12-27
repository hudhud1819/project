import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import './Form03.css';

const Form03 = ({ user, onBack, backendUrl, editMode, existingData, duplicateData, requestId }) => {
    // --- Initial State for Form Fields ---
    const initialFormData = {
        issueHistory: [
            { issue: '', description: '', originator: '', effectiveDate: '' },
            { issue: '', description: '', originator: '', effectiveDate: '' },
            { issue: '', description: '', originator: '', effectiveDate: '' },
        ],
        referenceDocs: [
            { number: '', title: '' },
            { number: '', title: '' },
            { number: '', title: '' },
            { number: '', title: '' },
        ],
        contentsPages: Array(7).fill(''), // For the 7 content rows
        controlUse: '',
        title: '', // Add title field
        category: 'Admin', // Default category
        priority: 'medium', // Default priority
        formName: 'Form 3', // Form identifier
        formId: 'form-3' // Form ID
    };
    
    // Initialize form data based on props
    const [formData, setFormData] = useState(() => {
        if (editMode && existingData) {
            return { ...initialFormData, ...existingData };
        }
        if (duplicateData) {
            return { ...initialFormData, ...duplicateData };
        }
        return initialFormData;
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    // Static content list as per the template image
    const contentsData = [
        { number: '1.', title: 'PURPOSE' },
        { number: '2.', title: 'SCOPE' },
        { number: '3.', title: 'PROCESS OWNER' },
        { number: '4.', title: 'DEFINITIONS AND ABBREVIATIONS' },
        { number: '5.', title: 'PROCEDURE' },
        { number: '6.', title: 'RECORDS' },
        { number: '7.', title: 'RELATED DOCUMENTS' },
    ];

    // Handler for ISSUE HISTORY changes
    const handleIssueChange = (index, field, value) => {
        const newHistory = [...formData.issueHistory];
        newHistory[index][field] = value;
        setFormData({ ...formData, issueHistory: newHistory });
    };

    // Handler for REFERENCE DOCUMENTS changes
    const handleReferenceChange = (index, field, value) => {
        const newRefs = [...formData.referenceDocs];
        newRefs[index][field] = value;
        setFormData({ ...formData, referenceDocs: newRefs });
    };

    // Handler for CONTENTS PAGE changes
    const handleContentPageChange = (index, value) => {
        const newPages = [...formData.contentsPages];
        newPages[index] = value;
        setFormData({ ...formData, contentsPages: newPages });
    };

    // Handler for title change
    const handleTitleChange = (e) => {
        setFormData({ ...formData, title: e.target.value });
    };

    // Handler for priority change
    const handlePriorityChange = (e) => {
        setFormData({ ...formData, priority: e.target.value });
    };

    // Handler for control use textarea
    const handleControlUseChange = (e) => {
        setFormData({ ...formData, controlUse: e.target.value });
    };

    // Submit handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        // Validate form
        if (!formData.title.trim()) {
            setError('Please enter a title for the request');
            setIsSubmitting(false);
            return;
        }

        try {
            const requestData = {
                title: formData.title,
                formId: 'form-3',
                formName: 'Form 3 - Document Request',
                category: formData.category,
                priority: formData.priority,
                status: 'submitted',
                submittedBy: user?.employeeId || user?.id,
                submittedByName: user?.name || 'Unknown',
                submittedAt: new Date().toISOString(),
                formData: {
                    issueHistory: formData.issueHistory,
                    referenceDocs: formData.referenceDocs,
                    contentsPages: formData.contentsPages,
                    controlUse: formData.controlUse
                },
                // If editing an existing request
                ...(editMode && requestId && { _id: requestId })
            };

            const url = editMode && requestId 
                ? `${backendUrl}/requests/${requestId}`
                : `${backendUrl}/requests`;
            
            const method = editMode && requestId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData)
            });

            const result = await response.json();

            if (result.success) {
                setSuccess(true);
                // Show success message and then go back
                setTimeout(() => {
                    onBack();
                }, 2000);
            } else {
                setError(result.message || 'Failed to submit request');
            }
        } catch (err) {
            console.error('Submission error:', err);
            setError('Network error. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="form-full-page-container">
            

            <div className="form-full-content">
                {/* Error/Success Messages */}
                {error && (
                    <div className="alert alert-error">
                        ⚠️ {error}
                    </div>
                )}
                {success && (
                    <div className="alert alert-success">
                        ✅ Request submitted successfully! Returning to dashboard...
                    </div>
                )}

                <div className="document-template-form-body">
                    {/* Form Title and Basic Info */}
                    <div className="form-basic-info">
                        
                       
                    </div>

                    {/* Document Header Component */}
                    {user && <DocumentHeader user={user} />}

                    {/* ------------------- ISSUE HISTORY ------------------- */}
                    <h3 className="section-title-box">ISSUE HISTORY</h3>
                    <div className="table-wrapper issue-history-wrapper">
                        <table className="insa-document-table history-table">
                            <thead>
                                <tr>
                                    <th className="th-issue">Issue</th>
                                    <th className="th-description">Description of Change</th>
                                    <th className="th-originator">Originator</th>
                                    <th className="th-effective-date">Effective Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {formData.issueHistory.map((item, index) => (
                                    <tr key={`issue-${index}`}>
                                        {/* Issue */}
                                        <td>
                                            <input 
                                                type="text" 
                                                value={item.issue}
                                                onChange={(e) => handleIssueChange(index, 'issue', e.target.value)}
                                                className="form-input issue-input"
                                                placeholder="Ver."
                                            />
                                        </td>
                                        {/* Description of Change */}
                                        <td>
                                            <input 
                                                type="text" 
                                                value={item.description}
                                                onChange={(e) => handleIssueChange(index, 'description', e.target.value)}
                                                className="form-input"
                                            />
                                        </td>
                                        {/* Originator */}
                                        <td>
                                            <input 
                                                type="text" 
                                                value={item.originator}
                                                onChange={(e) => handleIssueChange(index, 'originator', e.target.value)}
                                                className="form-input"
                                            />
                                        </td>
                                        {/* Effective Date */}
                                        <td>
                                            <input 
                                                type="date" 
                                                value={item.effectiveDate}
                                                onChange={(e) => handleIssueChange(index, 'effectiveDate', e.target.value)}
                                                className="form-input date-input"
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* ------------------- REFERENCE DOCUMENTS ------------------- */}
                    <h3 className="section-title-box">REFERENCE DOCUMENTS</h3>
                    <div className="table-wrapper reference-wrapper">
                        <table className="insa-document-table reference-table">
                            <thead>
                                <tr>
                                    <th className="th-doc-number">Document Number</th>
                                    <th className="th-doc-title">Document Title</th>
                                </tr>
                            </thead>
                            <tbody>
                                {formData.referenceDocs.map((item, index) => (
                                    <tr key={`ref-${index}`}>
                                        {/* Document Number */}
                                        <td>
                                            <input 
                                                type="text" 
                                                value={item.number}
                                                onChange={(e) => handleReferenceChange(index, 'number', e.target.value)}
                                                className="form-input"
                                                placeholder="DOC-001"
                                            />
                                        </td>
                                        {/* Document Title */}
                                        <td>
                                            <input 
                                                type="text" 
                                                value={item.title}
                                                onChange={(e) => handleReferenceChange(index, 'title', e.target.value)}
                                                className="form-input"
                                                placeholder="Document Title"
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* ------------------- CONTENTS and CONTROL USE ------------------- */}
                    <div className="footer-layout">
                        {/* CONTENTS Table */}
                        <div className="contents-wrapper">
                            <table className="insa-document-table contents-table">
                                <thead>
                                    <tr>
                                        <th className="th-contents">CONTENTS</th>
                                        <th className="th-page">PAGE</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {contentsData.map((item, index) => (
                                        <tr key={`content-${index}`}>
                                            {/* Content Title (Static) */}
                                            <td className="td-content-title">
                                                {item.number} {item.title}
                                            </td>
                                            {/* Page Number (Input) */}
                                            <td>
                                                <input 
                                                    type="text"
                                                    value={formData.contentsPages[index]}
                                                    onChange={(e) => handleContentPageChange(index, e.target.value)}
                                                    placeholder="" 
                                                    className="form-input page-input"
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* FOR DOCUMENT CONTROL USE ONLY Box */}
                        <div className="control-use-wrapper">
                            <div className="control-use-title">
                                FOR DOCUMENT CONTROL USE ONLY
                            </div>
                            <div className="control-use-content">
                                <textarea
                                    placeholder="Official control notes, stamps, and signatures..."
                                    value={formData.controlUse}
                                    onChange={handleControlUseChange}
                                    className="form-textarea control-textarea"
                                    rows={4}
                                />
                            </div>
                        </div>
                    </div>

                  
                    </div>
                </div>
            </div>
      
    );
};

export default Form03;