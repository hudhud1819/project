import React, { useState } from 'react';
import './Form54.css';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';

const Form54 = ({ onBack, submitting }) => {
    const [formData, setFormData] = useState({
        refNo: '',
        witnessName: '',
        accusedName: '',
        testimony: '',
        witnessSignature: '',
        recorderName: '',
        recorderSignature: '',
        date: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        console.log("Form 54 Data Submitted:", formData);
    };

    return (
        <div className="f54-master-wrapper">
            <div className="f54-paper">
                <DocumentHeader 
                    docTitle="የዲሲፕሊን ክስ የምስክር መስሚያ ቅፅ" 
                    docNo="OF/DG/054" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f54-content-area">
                    {/* Top Reference Dotted Lines  */}
                    <div className="f54-top-section">
                        <div className="f54-input-row">
                            <input type="text" name="refNo" className="f54-dot-line" placeholder="…………………………………….." onChange={handleChange} />
                        </div>
                        <div className="f54-input-row">
                            <input type="text" className="f54-dot-line" placeholder="…………………………………….." />
                        </div>
                        <div className="f54-input-row">
                            <input type="text" className="f54-dot-line" placeholder="…………………………………….." />
                        </div>
                    </div>

                    {/* Witness Identification Section  */}
                    <div className="f54-identification">
                        <div className="f54-flex-row">
                            <span className="f54-label">1 - የምስክሩ ስም:</span>
                            <input type="text" name="witnessName" className="f54-dash-line" onChange={handleChange} />
                        </div>
                        <div className="f54-flex-row">
                            <span className="f54-label">የተከሳሹ ስም:</span>
                            <input type="text" name="accusedName" className="f54-dash-line" onChange={handleChange} />
                        </div>
                    </div>

                    {/* Testimony Area  */}
                    <div className="f54-testimony-section">
                        <label className="f54-block-label">የምስክርነት ቃል:</label>
                        <textarea 
                            name="testimony" 
                            className="f54-testimony-area" 
                            rows="15" 
                            placeholder="………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………"
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    {/* Signature Block  */}
                    <div className="f54-footer-signatures">
                        <div className="f54-date-row">
                            <input type="text" name="date" className="f54-dot-line-small" placeholder="……………." onChange={handleChange} />
                        </div>
                        <div className="f54-sig-row">
                            <div className="f54-sig-item">
                                <input type="text" name="witnessSignature" className="f54-dot-line" placeholder="………………….." />
                                <label>የምስክሩ ፊርማ</label>
                            </div>
                            <div className="f54-sig-item">
                                <input type="text" name="recorderName" className="f54-dot-line" placeholder="……………………" />
                                <label>የመዝጋቢው ስም</label>
                            </div>
                            <div className="f54-sig-item">
                                <input type="text" name="recorderSignature" className="f54-dot-line" placeholder="…………………………." />
                                <label>ፊርማ</label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="f54-bilingual-footer">
                    ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ። <br />
                    PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
                </div>

                <FormFooter 
                    onCancel={onBack} 
                    onSubmit={handleSubmit} 
                    isSubmitting={submitting}
                    submitText="SUBMIT"
                    cancelText="CANCEL"
                />
            </div>
        </div>
    );
};

export default Form54;