import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form24.css';

const Form24 = ({ onBack, editMode, existingData }) => {
    const [formData, setFormData] = useState({
        org: '', orgEn: '',
        name: '', nameEn: '',
        city: '', cityEn: '',
        phone: '', phoneEn: '',
        email: '', emailEn: '',
        service: '', serviceEn: '',
        complaint: '', complaintEn: '',
        date: '', dateEn: '',
        sign: '', signEn: ''
    });

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    return (
        <div className="f24-page-wrapper">
                  <DocumentHeader 
                    docTitle="የደንበኞች ቅሬታ ማመልከቻ ቅጽ" 
                    docSubtitle="CUSTOMER COMPLIANT APPLICATION FORM"
                    docNo="OF/DG/024" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1"
                />
            {/* 1. Header Box with 4 borders */}
            <div className="f24-header-box">
          
            </div>

            {/* 2. Body Box with 4 borders and gap */}
            <div className="f24-body-box">


                <div className="f24-content">
                    {/* Section 1 */}
                    <div className="f24-section">
                        <div className="f24-line">
                            <span className="f24-num">1.</span>
                            <label>ተቋም/የስራ ክፍል</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('org', e.target.value)} />
                        </div>
                        <div className="f24-line f24-sub">
                            <label>Organization/Department</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('orgEn', e.target.value)} />
                        </div>
                    </div>

                    {/* Section 2 */}
                    <div className="f24-section">
                        <div className="f24-line">
                            <span className="f24-num">2.</span>
                            <label>ቅሬታውን ያቀረበው ሰው ስም</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('name', e.target.value)} />
                        </div>
                        <div className="f24-line f24-sub">
                            <label>The name of the person who submitted the complaint</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('nameEn', e.target.value)} />
                        </div>
                    </div>

                    {/* Section 3 - Multi Column */}
                    <div className="f24-section">
                        <div className="f24-line">
                            <span className="f24-num">3.</span>
                            <label>አድራሻ፡ ከተማ</label>
                            <input type="text" className="f24-input f24-w-150" onChange={(e) => handleChange('city', e.target.value)} />
                            <label>ስልክ ቁጥር</label>
                            <input type="text" className="f24-input f24-w-150" onChange={(e) => handleChange('phone', e.target.value)} />
                            <label>ኢሜል</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('email', e.target.value)} />
                        </div>
                        <div className="f24-line f24-sub">
                            <label>Address: City</label>
                            <input type="text" className="f24-input f24-w-150" onChange={(e) => handleChange('cityEn', e.target.value)} />
                            <label>Phone Number</label>
                            <input type="text" className="f24-input f24-w-150" onChange={(e) => handleChange('phoneEn', e.target.value)} />
                            <label>E-mail</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('emailEn', e.target.value)} />
                        </div>
                    </div>

                    {/* Section 4 */}
                    <div className="f24-section">
                        <div className="f24-line">
                            <span className="f24-num">4.</span>
                            <label>ቅሬታ የቀረበበት አገልግሎት/ምርት</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('service', e.target.value)} />
                        </div>
                        <div className="f24-line f24-sub">
                            <label>Complained of Service/Product</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('serviceEn', e.target.value)} />
                        </div>
                    </div>

                    {/* Section 5 */}
                    <div className="f24-section">
                        <div className="f24-line">
                            <span className="f24-num">5.</span>
                            <label>ቅሬታ</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('complaint', e.target.value)} />
                        </div>
                        <div className="f24-line f24-sub">
                            <label>The complaint</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('complaintEn', e.target.value)} />
                        </div>
                    </div>

                    {/* Section 6 */}
                    <div className="f24-section">
                        <div className="f24-line">
                            <span className="f24-num">6.</span>
                            <label>ቅሬታ የቀረበበት ቀን</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('date', e.target.value)} />
                        </div>
                        <div className="f24-line f24-sub">
                            <label>Date of Complaint</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('dateEn', e.target.value)} />
                        </div>
                    </div>

                    {/* Section 7 */}
                    <div className="f24-section">
                        <div className="f24-line">
                            <span className="f24-num">7.</span>
                            <label>ፊርማ</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('sign', e.target.value)} />
                        </div>
                        <div className="f24-line f24-sub">
                            <label>Signiture</label>
                            <input type="text" className="f24-input" onChange={(e) => handleChange('signEn', e.target.value)} />
                        </div>
                    </div>
                </div>

            </div>

            <div className="f24-actions">
                <FormFooter onBack={onBack} onSubmit={() => {}} />
            </div>
        </div>
    );
};

export default Form24;