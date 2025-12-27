import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form23.css';

const Form23 = ({ onBack, editMode, existingData }) => {
    // 1. Initial state minimized to 5 rows
    const [formState, setFormState] = useState({
        department: '',
        entries: Array(5).fill(null).map((_, i) => ({
            sn: i + 1,
            institution: '',
            complaintName: '',
            city: '',
            phone: '',
            email: '',
            serviceType: '',
            complaintNature: '',
            submissionDate: '',
            remark: ''
        }))
    });

    const handleEntryChange = (index, field, value) => {
        const updatedEntries = [...formState.entries];
        updatedEntries[index][field] = value;
        setFormState({ ...formState, entries: updatedEntries });
    };

    // 2. Add Row Function
    const addRow = () => {
        const newRow = {
            sn: formState.entries.length + 1,
            institution: '',
            complaintName: '',
            city: '',
            phone: '',
            email: '',
            serviceType: '',
            complaintNature: '',
            submissionDate: '',
            remark: ''
        };
        setFormState({
            ...formState,
            entries: [...formState.entries, newRow]
        });
    };

    // 3. Remove Row Function
    const removeRow = (index) => {
        const updatedEntries = formState.entries
            .filter((_, i) => i !== index)
            .map((row, i) => ({ ...row, sn: i + 1 })); // Re-index S/N
        setFormState({ ...formState, entries: updatedEntries });
    };

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        console.log("Submitting Grievance Register:", formState);
    };

    return (
        <div className="f23-page-wrapper">
            <div className="f23-header-box">
                <DocumentHeader 
                    docTitle="የደንበኞች ቅሬታ መመዝገቢያ ቅጽ" 
                    docNo="OF/DG/023" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1"
                />
            </div>

            <div className="f23-top-info">
                <label>የስራ ክፍል</label>
                <input 
                    type="text" 
                    className="f23-border-input" 
                    value={formState.department}
                    onChange={(e) => setFormState({...formState, department: e.target.value})}
                />
             
            </div>

            <div className="f23-body-box">
                <table className="f23-main-table">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="f23-col-sn">ተ.ቁ</th>
                            <th rowSpan="2" className="f23-col-inst">የቅሬታ አቅራቢው ተቋም</th>
                            <th rowSpan="2" className="f23-col-name">ቅሬታውን ያቀረበው ሰው ስም</th>
                            <th colSpan="3">አድራሻ</th>
                            <th rowSpan="2" className="f23-col-service">ቅሬታ የቀረበበት አገልግሎት/ምርት</th>
                            <th rowSpan="2" className="f23-col-nature">የቀረበው ቅሬታ</th>
                            <th rowSpan="2" className="f23-col-date">ቅሬታ የቀረበበት ቀን</th>
                            <th rowSpan="2" className="f23-col-remark">መግለጫ</th>
                            {/* 5. Action Column Header */}
                            <th rowSpan="2" className="f23-col-action"></th>
                        </tr>
                        <tr className="f23-sub-header">
                            <th className="f23-col-addr">ከተማ</th>
                            <th className="f23-col-addr">ስልክ ቁጥር</th>
                            <th className="f23-col-addr">ኢሜል</th>
                        </tr>
                    </thead>
                    <tbody>
                        {formState.entries.map((row, index) => (
                            <tr key={index}>
                                <td>{row.sn}</td>
                                <td><input type="text" value={row.institution} onChange={(e) => handleEntryChange(index, 'institution', e.target.value)} /></td>
                                <td><input type="text" value={row.complaintName} onChange={(e) => handleEntryChange(index, 'complaintName', e.target.value)} /></td>
                                <td><input type="text" value={row.city} onChange={(e) => handleEntryChange(index, 'city', e.target.value)} /></td>
                                <td><input type="text" value={row.phone} onChange={(e) => handleEntryChange(index, 'phone', e.target.value)} /></td>
                                <td><input type="text" value={row.email} onChange={(e) => handleEntryChange(index, 'email', e.target.value)} /></td>
                                <td><input type="text" value={row.serviceType} onChange={(e) => handleEntryChange(index, 'serviceType', e.target.value)} /></td>
                                <td><textarea value={row.complaintNature} onChange={(e) => handleEntryChange(index, 'complaintNature', e.target.value)} /></td>
                                <td><input type="date" value={row.submissionDate} onChange={(e) => handleEntryChange(index, 'submissionDate', e.target.value)} /></td>
                                <td><textarea value={row.remark} onChange={(e) => handleEntryChange(index, 'remark', e.target.value)} /></td>
                                {/* 6. Remove Row Button (x) */}
                                <td>
                                    <button 
                                        type="button" 
                                        className="f23-remove-btn" 
                                        onClick={() => removeRow(index)}
                                        title="Remove Row"
                                    >
                                        ×
                                    </button>
                                </td>
                        
                            </tr>

                        ))}
                    </tbody>
                </table>
            </div>
                               {/* 4. Add Row Button (+) */}
                <button type="button" className="f23-add-btn" onClick={addRow} title="Add Row">+</button>
            <div className="f23-actions">
                <FormFooter onCancel={onBack} onSubmit={handleSubmit} />
            </div>
        </div>
    );
};

export default Form23;