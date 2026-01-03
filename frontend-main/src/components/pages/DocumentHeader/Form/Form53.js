import React, { useState } from 'react';
import './Form53.css';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';

const Form53 = ({ onBack, submitting }) => {
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        callerName: '',
        gender: '',
        company: '',
        phone: '',
        email: '',
        messageFor: '',
        message: '',
        actionRequired: '',
        followUpDeadline: '',
        takenByName: '',
        takenByDept: '',
        takenByPosition: '',
        takenByDate: '',
        contactMethod: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="f53-master-wrapper">
            <div className="f53-paper">
                <DocumentHeader 
                    docTitle="DATA COLLECTION SHEET FORM" 
                    docNo="OF/DG/053" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f53-content-area">
                    {/* 1. Message Details Section */}
                    <div className="f53-section">
                        [cite_start]<h3 className="f53-section-title">Message Details: [cite: 47]</h3>
                        <div className="f53-row">
                            [cite_start]<label>Date: [cite: 48]</label>
                            <input type="text" name="date" className="f53-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Time: [cite: 49]</label>
                            <input type="text" name="time" className="f53-dash-input" onChange={handleChange} />
                        </div>
                    </div>

                    {/* 2. Caller Information Section */}
                    <div className="f53-section">
                        [cite_start]<h3 className="f53-section-title">Caller Information: [cite: 50]</h3>
                        <div className="f53-row">
                            [cite_start]<label>Name: [cite: 51]</label>
                            <input type="text" name="callerName" className="f53-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Gender: [cite: 52]</label>
                            <input type="text" name="gender" className="f53-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Company/Organization: [cite: 53]</label>
                            <input type="text" name="company" className="f53-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f53-row f53-dual-row">
                            <div className="f53-flex-item">
                                [cite_start]<label>Phone No: [cite: 54]</label>
                                <input type="text" name="phone" className="f53-dash-input" onChange={handleChange} />
                            </div>
                            <div className="f53-flex-item">
                                [cite_start]<label>Email: [cite: 54]</label>
                                <input type="text" name="email" className="f53-dash-input" onChange={handleChange} />
                            </div>
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Message For: [cite: 55]</label>
                            <input type="text" name="messageFor" className="f53-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Message: [cite: 56]</label>
                            <textarea name="message" className="f53-dash-area" rows="2" onChange={handleChange}></textarea>
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Action Required: [cite: 57]</label>
                            <input type="text" name="actionRequired" className="f53-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Follow Up Deadline: [cite: 58]</label>
                            <input type="text" name="followUpDeadline" className="f53-dash-input" onChange={handleChange} />
                        </div>
                    </div>

                    {/* 3. Message Taken By Section */}
                    <div className="f53-section">
                        [cite_start]<h3 className="f53-section-title">Message Taken By: [cite: 59]</h3>
                        <div className="f53-row">
                            [cite_start]<label>Name: [cite: 60]</label>
                            <input type="text" name="takenByName" className="f53-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Department: [cite: 61]</label>
                            <input type="text" name="takenByDept" className="f53-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Position: [cite: 62]</label>
                            <input type="text" name="takenByPosition" className="f53-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f53-row">
                            [cite_start]<label>Date: [cite: 63]</label>
                            <input type="text" name="takenByDate" className="f53-dash-input" onChange={handleChange} />
                        </div>
                    </div>

                    {/* 4. Contact Method Section */}
                    <div className="f53-section">
                        [cite_start]<h3 className="f53-section-title">Contact Method: [cite: 64]</h3>
                        <div className="f53-row">
                            [cite_start]<label>Preferred Contact Method: [cite: 65]</label>
                            <input type="text" name="contactMethod" className="f53-dash-input" onChange={handleChange} />
                        </div>
                    </div>
                </div>

                <FormFooter 
                    onCancel={onBack} 
                    onSubmit={() => console.log(formData)} 
                    isSubmitting={submitting} 
                />
            </div>
        </div>
    );
};

export default Form53;