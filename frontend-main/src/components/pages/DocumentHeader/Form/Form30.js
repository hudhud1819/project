import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form30.css';

const Form30 = ({ onBack, submitting }) => {
    // Removed currentPage state since this is a single-page form
    const [formData, setFormData] = useState({
        disposalList: Array(7).fill({ title: '', id: '', volume: '', pages: '', method: '' }),
        justification: '',
        requester: { name: '', designation: '', signature: '', date: '' }
    });

    const handleInputChange = (index, field, value) => {
        const newList = [...formData.disposalList];
        newList[index] = { ...newList[index], [field]: value };
        setFormData({ ...formData, disposalList: newList });
    };

    const handleFinalSubmit = () => {
        console.log("Form Submitted", formData);
        // Add your submission logic here
    };

    return (
        <div className="f30-document-container">
            <div className="f30-master-layout">
                {/* Header Section remains at 1200px */}
                <DocumentHeader 
                    docTitle="DOCUMENT/RECORD DISPOSAL FORM" 
                    docNo="OF/DG/030" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f30-document-body">
                    <h3 className="f30-section-heading">Part 1: To be Completed by the Requester</h3>
                    
                    {/* Main Data Table */}
                    <table className="f30-main-table">
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}>S/N</th>
                                <th>Title of the Document/Record</th>
                                <th>Document/Records ID</th>
                                <th>File Volume No.</th>
                                <th>No. of Pages</th>
                                <th>Method of Disposal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formData.disposalList.map((row, i) => (
                                <tr key={i}>
                                    <td>{i + 1}</td>
                                    <td><input type="text" value={row.title} onChange={(e) => handleInputChange(i, 'title', e.target.value)} /></td>
                                    <td><input type="text" value={row.id} onChange={(e) => handleInputChange(i, 'id', e.target.value)} /></td>
                                    <td><input type="text" value={row.volume} onChange={(e) => handleInputChange(i, 'volume', e.target.value)} /></td>
                                    <td><input type="text" value={row.pages} onChange={(e) => handleInputChange(i, 'pages', e.target.value)} /></td>
                                    <td><input type="text" value={row.method} onChange={(e) => handleInputChange(i, 'method', e.target.value)} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Justification Area */}
                    <div className="f30-justification-box">
                        <label>Disposal Justification</label>
                        <textarea 
                            rows="6" 
                            value={formData.justification} 
                            onChange={(e) => setFormData({...formData, justification: e.target.value})}
                        ></textarea>
                    </div>

                    {/* Requester Signature Block */}
                    <div className="f30-signature-section">
                        <div className="f30-sig-label">Requested by</div>
                        <div className="f30-sig-details">
                            <div className="f30-sig-row">
                                <div className="f30-input-group">
                                    <span>Name:</span>
                                    <input type="text" />
                                </div>
                                <div className="f30-input-group border-left">
                                    <span>Signature:</span>
                                    <input type="text" disabled />
                                </div>
                                <div className="f30-input-group border-left">
                                    <span>Date:</span>
                                    <input type="date" />
                                </div>
                            </div>
                            <div className="f30-sig-row border-top">
                                <div className="f30-input-group" style={{ width: '100%' }}>
                                    <span>Designation:</span>
                                    <input type="text" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer logic simplified for single page */}
                <div className="f30-footer-wrapper">
                    <FormFooter 
                        onCancel={onBack} 
                        onSubmit={handleFinalSubmit} 
                        isSubmitting={submitting}
                        submitText="SUBMIT"
                        cancelText="CANCEL"
                    />
                </div>
            </div>
        </div>
    );
};

export default Form30;