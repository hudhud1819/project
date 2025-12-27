import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form22.css';

const Form22 = ({ onBack, editMode, existingData }) => {
    const [formData, setFormData] = useState({
        date: '',
        recipientName: '',
        officeName: '',
        accuser: '',
        chargeDate: '',
        witnessType: '',
        summonsDate: '',
        summonsPlace: '',
        summonsTime: ''
    });

    const handleInputChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        console.log("Submitting Form 22:", formData);
    };

    return (
        <div className="f22-page-wrapper">
            {/* SECTION 1: HEADER BOX */}
            <div className="f22-header-box">
                <DocumentHeader 
                    docTitle="የዲሲፕሊን ክስ ምስክር መጥሪያ ቅጽ" 
                    docNo="OF/DG/022" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1"
                />
            </div>

            {/* SECTION 2: FORM BODY BOX (Now with a gap above it) */}
            <div className="f22-body-box">
            

                <div className="f22-content-area">
                    <div className="f22-date-row">
                        <label>ቀን</label>
                        <input 
                            type="text" 
                            className="f22-line-input f22-w-200" 
                            value={formData.date} 
                            onChange={(e) => handleInputChange('date', e.target.value)} 
                        />
                    </div>

                    <div className="f22-recipient-row">
                        <label>ለአቶ</label>
                        <input 
                            type="text" 
                            className="f22-line-input f22-w-400" 
                            value={formData.recipientName}
                            onChange={(e) => handleInputChange('recipientName', e.target.value)}
                        />
                    </div>

                    <h2 className="f22-subject-title">የምስክር መጥሪያ</h2>

                    <div className="f22-letter-text">
                        የኢመደአ <input type="text" className="f22-line-input f22-w-300" /> 
                        በአቶ/ወ/ሮ <input type="text" className="f22-line-input f22-w-300" /> 
                        በኩል በ <input type="text" className="f22-line-input f22-w-150" />
                        ዓ/ም <input type="text" className="f22-line-input f22-w-300" /> ላይ ለቀረቡት ክስ የ 
                        <input type="text" className="f22-line-input f22-w-200" /> ምስክር ሆነው ቀርበዋል :: በመሆኑም ----
                        <br /><br />
                        <input type="text" className="f22-line-input f22-w-200" /> ቀን 
                        <input type="text" className="f22-line-input f22-w-200" /> ቦታ 
                        <input type="text" className="f22-line-input f22-w-200" /> ሰዓት ቀርበው የምስክርነት ቃልዎን እንዲሰጡ ኮሚቴው ይጠይቃል :: 
                        ሆኖም ግን ይህን ያላደረጉ ሆነው ቢገኙ ግን በኢመደአ የሰራተኞች መተዳደሪያ ደንብ መሰረት የሚያስጠይቅዎት መሆኑን እንገልፃለን ::
                    </div>

                    <div className="f22-signature-section">
                        የዲሲፕሊን ኮሚቴ ሰብሳቢ
                    </div>
                </div>
            </div>

            <div className="f22-actions">
                <FormFooter onCancel={onBack} onSubmit={handleSubmit} />
            </div>
        </div>
    );
};

export default Form22;