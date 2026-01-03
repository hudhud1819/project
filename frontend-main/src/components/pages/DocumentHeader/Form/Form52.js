import React, { useState } from 'react';
import './Form52.css';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';

const Form52 = ({ onBack, submitting }) => {
    const [formData, setFormData] = useState({
        department: '',
        meetingTitle: '',
        date: '',
        time: '',
        location: '',
        medium: '',
        purpose: '',
        attendees: '',
        agenda: '',
        agendaItems: [
            { time: '', topic: '', presenter: '', duration: '' },
            { time: '', topic: '', presenter: '', duration: '' }
        ],
        headName: '',
        headDate: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAgendaChange = (index, field, value) => {
        const updatedItems = [...formData.agendaItems];
        updatedItems[index][field] = value;
        setFormData({ ...formData, agendaItems: updatedItems });
    };

    const addRow = () => {
        setFormData({
            ...formData,
            agendaItems: [...formData.agendaItems, { time: '', topic: '', presenter: '', duration: '' }]
        });
    };

    const removeRow = (index) => {
        const updatedItems = formData.agendaItems.filter((_, i) => i !== index);
        setFormData({ ...formData, agendaItems: updatedItems });
    };

    return (
        <div className="f52-master-wrapper">
            <div className="f52-paper">
                <DocumentHeader 
                    docTitle="MEETING NOTIFICATION FORM" 
                    docNo="OF/DG/052" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f52-content-area">
                    <div className="f52-header-fields">
                        <div className="f52-input-row">
                            <label>የስራ ክፍል / Department:</label>
                            <input type="text" name="department" className="f52-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f52-input-row">
                            <label>የስብሰባው ርዕስ / Meeting Title:</label>
                            <input type="text" name="meetingTitle" className="f52-dash-input" onChange={handleChange} />
                        </div>
                        
                        <div className="f52-grid-row">
                            <div className="f52-input-row">
                                <label>ቀን / Date:</label>
                                <input type="text" name="date" className="f52-dash-input" onChange={handleChange} />
                            </div>
                            <div className="f52-input-row">
                                <label>ሰዓት / Time:</label>
                                <input type="text" name="time" className="f52-dash-input" onChange={handleChange} />
                            </div>
                        </div>

                        <div className="f52-input-row">
                            <label>ቦታ / Location:</label>
                            <input type="text" name="location" className="f52-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f52-input-row">
                            <label>ስብሰባው የሚከናወንበት ዘዴ / Medium of the meeting:</label>
                            <input type="text" name="medium" className="f52-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f52-input-row">
                            <label>የስብሰባው ዓላማ / Purpose of the Meeting:</label>
                            <input type="text" name="purpose" className="f52-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f52-input-row">
                            <label>ተሳታፊዎች / Attendees:</label>
                            <input type="text" name="attendees" className="f52-dash-input" onChange={handleChange} />
                        </div>
                        <div className="f52-input-row">
                            <label>አጀንዳ / Agenda:</label>
                            <input type="text" name="agenda" className="f52-dash-input" onChange={handleChange} />
                        </div>
                    </div>

                    <div className="f52-table-container">
                        <table className="f52-agenda-table">
                            <thead>
                                <tr>
                                    <th>ጊዜ / Time</th>
                                    <th>ርዕስ / Topic</th>
                                    <th>አቅራቢ / Presenter</th>
                                    <th>ቆይታ / Duration</th>
                                    <th className="f52-action-header">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {formData.agendaItems.map((item, index) => (
                                    <tr key={index}>
                                        <td><input type="text" className="f52-table-input" value={item.time} onChange={(e) => handleAgendaChange(index, 'time', e.target.value)} /></td>
                                        <td><input type="text" className="f52-table-input" value={item.topic} onChange={(e) => handleAgendaChange(index, 'topic', e.target.value)} /></td>
                                        <td><input type="text" className="f52-table-input" value={item.presenter} onChange={(e) => handleAgendaChange(index, 'presenter', e.target.value)} /></td>
                                        <td><input type="text" className="f52-table-input" value={item.duration} onChange={(e) => handleAgendaChange(index, 'duration', e.target.value)} /></td>
                                        <td className="f52-action-cell">
                                            <button type="button" className="f52-remove-row-btn" onClick={() => removeRow(index)}>×</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <button type="button" className="f52-add-btn" onClick={addRow}>+ Add Row</button>
                    </div>

                    <div className="f52-footer-signature">
                        <div className="f52-head-title">የስራ ክፍል ሃላፊ / Department Head</div>
                        <div className="f52-sig-fields">
                            <div className="f52-input-row">
                                <label>ስም / Name:</label>
                                <input type="text" name="headName" className="f52-dash-input" onChange={handleChange} />
                            </div>
                            <div className="f52-input-row">
                                <label>ፊርማ / Signature:</label>
                                <div className="f52-dash-placeholder"></div>
                            </div>
                            <div className="f52-input-row">
                                <label>ቀን / Date:</label>
                                <input type="text" name="headDate" className="f52-dash-input" onChange={handleChange} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="f52-disclaimer">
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

export default Form52;