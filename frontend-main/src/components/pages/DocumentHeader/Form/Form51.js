import React, { useState } from 'react';
import './Form51.css';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';

const Form51 = ({ onBack, submitting }) => {
    const [formData, setFormData] = useState({
        refNo: '',
        date: '',
        toOfficial: '',
        accusedName: '',
        caseDate: '',
        caseTime: '',
        officeNo: '',
        issuerName: '',
        issuerTitle: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="f51-document-container">
            <div className="f51-paper-layout">
                <DocumentHeader 
                    docTitle="የዲሲፕሊን ክስ ላቀረበው ሃላፊ የሚሰጥ መጥሪያ ቅፅ" 
                    docNo="OF/DG/051" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f51-content-body">
                    {/* Header Metadata */}
                    <div className="f51-meta-header">
                        <div className="f51-meta-row">
                            <label>ቁጥር (Ref No):</label>
                            <input type="text" name="refNo" className="f51-underline-input" onChange={handleChange} />
                        </div>
                        <div className="f51-meta-row">
                            <div className="f51-date-group">
                                <label>ቀን (Date):</label>
                                <input type="text" name="date" className="f51-underline-input" onChange={handleChange} />
                                <span className="f51-date-sub">YY/MM/DD</span>
                            </div>
                        </div>
                    </div>

                    {/* Address Section */}
                    <div className="f51-address-block">
                        <div className="f51-flex-row">
                            <label>ለ (To):</label>
                            <input type="text" name="toOfficial" className="f51-underline-input" onChange={handleChange} />
                        </div>
                        <p className="f51-location-label">ባሉበት (At Location) ::</p>
                    </div>

                    {/* Paragraph Layout with Embedded Fields */}
                    <div className="f51-paragraph-section">
                        <p className="f51-main-text">
                            በመሆኑም የቀረበውን የዲሲፕሊን ክስ በሚመለከት ምላሽ ለመስጠት እንዲቻል 
                            በ <input type="text" name="accusedName" className="f51-inline-field" placeholder="የተከሳሽ ስም" onChange={handleChange} /> 
                            ላይ ያቀረቡትን ክስ ለመስማት ለ <input type="text" name="caseDate" className="f51-inline-field" placeholder="ቀን" onChange={handleChange} /> 
                            በ <input type="text" name="caseTime" className="f51-inline-field" placeholder="ሰዓት" onChange={handleChange} /> 
                            ሰዓት በቢሮ ቁጥር <input type="text" name="officeNo" className="f51-inline-field" placeholder="ቢሮ ቁጥር" onChange={handleChange} /> 
                            ተገኝተው ቃሎን እንዲሰጡ እናሳስባለን ::
                        </p>

                        <p className="f51-translation-text">
                            (Therefore, to enable a response regarding the submitted disciplinary case, we urge you to 
                            appear on <span className="f51-placeholder-text">{formData.caseDate || "____"}</span> at 
                            <span className="f51-placeholder-text"> {formData.caseTime || "____"}</span> o'clock in Office 
                            No. <span className="f51-placeholder-text">{formData.officeNo || "____"}</span> to give your 
                            testimony regarding the charges filed against 
                            <span className="f51-placeholder-text"> {formData.accusedName || "____"}</span>.)
                        </p>
                    </div>

                    {/* Signature Section */}
                    <div className="f51-signature-area">
                        <div className="f51-sig-box">
                            <div className="f51-sig-row">
                                <label>ስም (Name):</label>
                                <input type="text" name="issuerName" className="f51-underline-input" onChange={handleChange} />
                            </div>
                            <div className="f51-sig-row">
                                <label>ፊርማ (Signature):</label>
                                <input type="text" className="f51-underline-input" disabled />
                            </div>
                            <div className="f51-sig-row">
                                <label>ኃላፊነት (Title):</label>
                                <input type="text" name="issuerTitle" className="f51-underline-input" onChange={handleChange} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="f51-footer-note">
                    ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ። <br />
                    PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
                </div>

                <FormFooter 
                    onCancel={onBack} 
                    onSubmit={() => console.log(formData)} 
                    isSubmitting={submitting}
                    submitText="SUBMIT"
                    cancelText="CANCEL"
                />
            </div>
        </div>
    );
};

export default Form51;