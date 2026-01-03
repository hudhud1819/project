import React, { useState } from 'react';
import './Form50.css';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';

const Form50 = ({ onBack, submitting }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [formData, setFormData] = useState({
        date: '', reference: '', to: '', from: '',
        docTitle: '', docNo: '', issueNo: '', reasons: '',
        applicantName: '', applicantSig: '',
        reviewerNote: '', reviewerName: '', reviewerSig: '', reviewerDate: '',
        approvalNote: '', approverName: '', approverSig: '', approverDate: ''
    });

    const totalPages = 3;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
    const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

    const renderPageContent = () => {
        switch (currentPage) {
            case 1:
                return (
                    <div className="f50-page-container">
                        <div className="f50-part-banner">PART A: TO BE COMPLETED BY THE APPLICANT</div>
                        
                        <div className="f50-meta-header">
                            <div className="f50-meta-right">
                                <div className="f50-input-row">
                                    <label>Date</label>
                                    <div className="f50-line-wrapper">
                                        <input type="text" name="date" onChange={handleChange} />
                                        <span className="f50-sub-label">YY / MM / DD</span>
                                    </div>
                                </div>
                                <div className="f50-input-row">
                                    <label>Reference</label>
                                    <input type="text" name="reference" className="f50-bottom-line" onChange={handleChange} />
                                </div>
                            </div>
                        </div>

                        <div className="f50-main-fields">
                            <div className="f50-input-row">
                                <label>To:</label>
                                <div className="f50-line-wrapper">
                                    <input type="text" name="to" onChange={handleChange} />
                                    <span className="f50-sub-label">(Approval)</span>
                                </div>
                            </div>
                            <div className="f50-input-row">
                                <label>From:</label>
                                <div className="f50-line-wrapper">
                                    <input type="text" name="from" onChange={handleChange} />
                                    <span className="f50-sub-label">(Disposal Requester)</span>
                                </div>
                            </div>
                            <div className="f50-input-row">
                                <label>1. Document Title</label>
                                <input type="text" name="docTitle" className="f50-bottom-line" onChange={handleChange} />
                            </div>
                            <div className="f50-input-row">
                                <label>2. Document No.</label>
                                <input type="text" name="docNo" className="f50-bottom-line" onChange={handleChange} />
                            </div>
                            <div className="f50-input-row">
                                <label>3. Issue No.</label>
                                <input type="text" name="issueNo" className="f50-bottom-line" onChange={handleChange} />
                            </div>
                            <div className="f50-text-block">
                                <label>4. Reasons for Disposal:</label>
                                <textarea name="reasons" rows="6" className="f50-lined-area" onChange={handleChange}></textarea>
                            </div>
                        </div>

                        <div className="f50-sig-block">
                            <div className="f50-sig-field">
                                <label>Name</label>
                                <input type="text" name="applicantName" className="f50-bottom-line" />
                            </div>
                            <div className="f50-sig-field">
                                <label>Signature</label>
                                <input type="text" name="applicantSig" className="f50-bottom-line" />
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="f50-page-container">
                        <div className="f50-part-banner">PART B: TO BE COMPLETED THE REVIEWER</div>
                        <div className="f50-text-block">
                            <label>Document Disposal Review Note:</label>
                            <textarea name="reviewerNote" rows="12" className="f50-lined-area" onChange={handleChange}></textarea>
                        </div>
                        <div className="f50-triple-sig">
                            <div className="f50-sig-field">
                                <label>Name</label>
                                <input type="text" name="reviewerName" className="f50-bottom-line" />
                            </div>
                            <div className="f50-sig-field">
                                <label>Signature</label>
                                <input type="text" name="reviewerSig" className="f50-bottom-line" />
                            </div>
                            <div className="f50-sig-field">
                                <label>Date</label>
                                <div className="f50-line-wrapper">
                                    <input type="text" name="reviewerDate" onChange={handleChange} />
                                    <span className="f50-sub-label">YY / MM / DD</span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="f50-page-container">
                        <div className="f50-part-banner">PART C: TO BE COMPLETED DG</div>
                        <div className="f50-text-block">
                            <label>Approval Note:</label>
                            <textarea name="approvalNote" rows="12" className="f50-lined-area" onChange={handleChange}></textarea>
                        </div>
                        <div className="f50-triple-sig">
                            <div className="f50-sig-field">
                                <label>Name</label>
                                <input type="text" name="approverName" className="f50-bottom-line" />
                            </div>
                            <div className="f50-sig-field">
                                <label>Signature</label>
                                <input type="text" name="approverSig" className="f50-bottom-line" />
                            </div>
                            <div className="f50-sig-field">
                                <label>Date</label>
                                <div className="f50-line-wrapper">
                                    <input type="text" name="approverDate" onChange={handleChange} />
                                    <span className="f50-sub-label">YY / MM / DD</span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="f50-document-container">
            <div className="f50-master-layout">
                <DocumentHeader 
                    docTitle="RECORDS DISPOSAL REQUEST FORM" 
                    docNo="OF/DG/050" 
                    issueNo="1" 
                    pageInfo={`Page ${currentPage} of ${totalPages}`} 
                />
                <div className="f50-document-body">
                    {renderPageContent()}
                </div>
                
                <FormFooter 
                    onCancel={currentPage === 1 ? onBack : prevPage} 
                    onSubmit={currentPage === totalPages ? () => console.log(formData) : nextPage} 
                    isSubmitting={submitting}
                    submitText={currentPage === totalPages ? "SUBMIT" : "NEXT PAGE"}
                    cancelText={currentPage === 1 ? "CANCEL" : "BACK"}
                />
            </div>
        </div>
    );
};

export default Form50;