import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form26.css';

const Form26 = ({ onBack }) => {
    // Starting with 5 rows as requested
    const [formState, setFormState] = useState({
        participants: '',
        place: '',
        meetingDate: '',
        meetingTime: '',
        entries: Array(5).fill(null).map((_, i) => ({
            sn: i + 1,
            name: '',
            gender: '',
            dept: '',
            position: '',
            phone: '',
            email: '',
            signature: ''
        }))
    });

    const handleEntryChange = (index, field, value) => {
        const updatedEntries = [...formState.entries];
        updatedEntries[index][field] = value;
        setFormState({ ...formState, entries: updatedEntries });
    };

    const addRow = () => {
        const newRow = {
            sn: formState.entries.length + 1,
            name: '', gender: '', dept: '', position: '', phone: '', email: '', signature: ''
        };
        setFormState({ ...formState, entries: [...formState.entries, newRow] });
    };

    const removeRow = (index) => {
        const updatedEntries = formState.entries.filter((_, i) => i !== index)
            .map((entry, i) => ({ ...entry, sn: i + 1 })); 
        setFormState({ ...formState, entries: updatedEntries });
    };

    return (
        <div className="f26-page-wrapper">
            <div className="f26-layout-1200">
                
                <div className="f26-header-outer">
                    <DocumentHeader 
                        docTitle="የስብሰባ አቴንዳንስ / MEETING ATTENDANCE" 
                        docNo="OF/DG/026" 
                        issueNo="1" 
                        pageInfo="Page 1 of 2"
                    />
                </div>

               
                    <div className="f26-metadata-grid">
                        <div className="f26-input-row">
                            <label>የስብሰባው ተሳታፊዎች / The participants of the meeting</label>
                            <input type="text" className="f26-dot-line" />
                        </div>
                        <div className="f26-input-row">
                            <label>ቦታ / Place</label>
                            <input type="text" className="f26-dot-line" />
                        </div>
                        <div className="f26-split-row">
                            <div className="f26-input-row">
                                <label>የስብሰባው ቀን / Date of meeting</label>
                                <input type="text" className="f26-dot-line" />
                            </div>
                            <div className="f26-input-row">
                                <label>ሰዓት / Time</label>
                                <input type="text" className="f26-dot-line" />
                            </div>
                        </div>
                    </div>

                    <table className="f26-attendance-table">
                        <thead>
                            <tr>
                                <th>ተ.ቁ. <br/> S.N</th>
                                <th>ስም <br/> Name</th>
                                <th>ጾታ <br/> Gender</th>
                                <th>የስራ ክፍል <br/> Department</th>
                                <th>ሃላፊነት <br/> Position</th>
                                <th>ስልክ ቁጥር <br/> Phone No</th>
                                <th>ኢሜል <br/> Email</th>
                                <th>ፊርማ <br/> Signature</th>
                                <th className="f26-remove-column"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {formState.entries.map((row, index) => (
                                <tr key={index}>
                                    <td>{row.sn}</td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'name', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'gender', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'dept', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'position', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'phone', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'email', e.target.value)} /></td>
                                    <td><input type="text" disabled /></td>
                                    <td className="f26-remove-cell">
                                        <button type="button" className="f26-x-btn" onClick={() => removeRow(index)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="f26-table-actions">
                        <button type="button" className="f26-add-btn" onClick={addRow}>+ Add Row</button>
                    </div>

                  
               

                <div className="f26-footer-nav">
                    <FormFooter onBack={onBack} onSubmit={() => console.log(formState)} />
                </div>
            </div>
        </div>
    );
};

export default Form26;