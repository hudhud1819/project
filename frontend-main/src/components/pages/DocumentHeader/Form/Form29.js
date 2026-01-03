import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form29.css';

const Form29 = ({ onBack, submitting }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [formData, setFormData] = useState({
        to: '',
        receiptDocuments: Array(3).fill({ title: '', number: '', issue: '', copies: '' }),
        obsoleteDocuments: Array(4).fill({ title: '', number: '', issue: '', copies: '', holder: '' }),
        recipientNotes: '',
        logEntries: Array(10).fill({ title: '', docNo: '', issueNo: '', copyNo: '', date: '', recipient: '' })
    });

    const totalPages = 2;
    const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
    const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

    const renderPageContent = () => {
        switch (currentPage) {
            case 1:
                return (
                    <div className="f29-page-body">
                        <h3 className="f29-section-title">PART 1: TO BE COMPLETED BY THE QUALITY REPRESENTATIVE</h3>
                        <div className="f29-to-section">
                            <label>To:</label>
                            <input type="text" className="f29-full-underline" />
                            <p className="f29-instruction">Please acknowledge the receipt of the following document(s) and return these Forms together with the obsolete documents listed below to the Quality Manager.</p>
                        </div>

                        <table className="f29-table">
                            <thead>
                                <tr>
                                    <th>Document Title</th>
                                    <th>Document Number</th>
                                    <th>Issue Number</th>
                                    <th>Number of copies</th>
                                </tr>
                            </thead>
                            <tbody>
                                {formData.receiptDocuments.map((_, i) => (
                                    <tr key={i}>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <h3 className="f29-section-title">OBSOLETE DOCUMENTS TO BE RETURNED TO THE QUALITY MANAGER</h3>
                        <table className="f29-table">
                            <thead>
                                <tr>
                                    <th>Document Title</th>
                                    <th>Document Number</th>
                                    <th>Issue Number</th>
                                    <th>Number of copies</th>
                                    <th>Document Holder</th>
                                </tr>
                            </thead>
                            <tbody>
                                {formData.obsoleteDocuments.map((_, i) => (
                                    <tr key={i}>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="f29-signature-grid">
                            <div className="f29-sig-box"><span>Name:</span><input type="text" /></div>
                            <div className="f29-sig-box"><span>Signature:</span><input type="text" /></div>
                            <div className="f29-sig-box"><span>Date:</span><input type="text" /></div>
                        </div>

                        <h3 className="f29-section-title">TO BE COMPLETED BY THE DOCUMENT RECIPIENT</h3>
                        <div className="f29-notes-area">
                            <label>Acknowledgment Notes:</label>
                            <textarea rows="3"></textarea>
                        </div>

                        <div className="f29-signature-grid">
                            <div className="f29-sig-box"><span>Name:</span><input type="text" /></div>
                            <div className="f29-sig-box"><span>Signature:</span><input type="text" /></div>
                            <div className="f29-sig-box"><span>Date:</span><input type="text" /></div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="f29-page-body">
                        <table className="f29-log-table">
                            <thead>
                                <tr>
                                    <th>S/N</th>
                                    <th>Document Title</th>
                                    <th>Document Number</th>
                                    <th>Issue Number</th>
                                    <th>Copy Number</th>
                                    <th>Date Issued</th>
                                    <th>Name of the Recipient</th>
                                    <th>Sign</th>
                                </tr>
                            </thead>
                            <tbody>
                                {formData.logEntries.map((_, i) => (
                                    <tr key={i}>
                                        <td>{i + 1}</td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" /></td>
                                        <td><input type="text" disabled /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="f29-document-container">
            <div className="f29-master-layout">
                {/* Header */}
                <DocumentHeader 
                    docTitle="DOCUMENT RELEASE FORM" 
                    docNo="OF/DG/029" 
                    issueNo="1" 
                    pageInfo={`Page ${currentPage} of ${totalPages}`} 
                />
                
                {/* Body Content */}
                <div className="f29-document-body">
                    {renderPageContent()}
                    
                   
                </div>

                {/* Footer aligned to 1200px */}
                <div className="f29-footer-wrapper">
                    <FormFooter 
                        onCancel={currentPage === 1 ? onBack : prevPage} 
                        onSubmit={currentPage === totalPages ? () => console.log(formData) : nextPage} 
                        isSubmitting={submitting}
                        submitText={currentPage === totalPages ? "SUBMIT" : "NEXT PAGE"}
                        cancelText={currentPage === 2 ? "CANCEL" : "BACK"}
                    />
                </div>
            </div>
        </div>
    );
};

export default Form29;