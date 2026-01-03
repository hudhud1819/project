import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form32.css';

const Form32 = ({ onBack, submitting }) => {
    const [formData, setFormData] = useState({
        meetingTitle: '',
        rows: Array(5).fill({ sn: '', minutesNo: '', decisions: '', responsibility: '', performance: '' })
    });

    const handleInputChange = (index, field, value) => {
        const updatedRows = [...formData.rows];
        updatedRows[index] = { ...updatedRows[index], [field]: value };
        setFormData({ ...formData, rows: updatedRows });
    };

    const addRow = () => {
        setFormData({
            ...formData,
            rows: [...formData.rows, { sn: '', minutesNo: '', decisions: '', responsibility: '', performance: '' }]
        });
    };

    const removeRow = (index) => {
        if (formData.rows.length > 1) {
            const updatedRows = formData.rows.filter((_, i) => i !== index);
            setFormData({ ...formData, rows: updatedRows });
        }
    };

    return (
        <div className="f32-container">
            <div className="f32-master-layout">
                
                <div style={{ marginBottom: '20px' }}>
                    <DocumentHeader 
                        docTitle="የከፍተኛ አመራር ውሳኔ የመከታተያ ቅጽ" 
                        docNo="OF/DG/032" 
                        issueNo="1" 
                        pageInfo="Page 1 of 1" 
                    />
                </div>

                <div className="f32-body">
                    <div className="f32-meeting-title-row">
                        <input 
                            type="text" 
                            className="f32-title-input" 
                            placeholder="...................."
                            value={formData.meetingTitle}
                            onChange={(e) => setFormData({...formData, meetingTitle: e.target.value})}
                        />
                        <span className="f32-amharic-label">ኛው የአመራር ስብሰባ</span>
                    </div>

                    <table className="f32-table">
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}>ተ.ቁ</th>
                                <th style={{ width: '150px' }}>የስብሰባው ቃለ ጉባኤ ቁጥር</th>
                                <th>በስብሰባው ወቅት የተላለፉ ውሳኔዎች</th>
                                <th style={{ width: '150px' }}>ሃላፊነት</th>
                                <th style={{ width: '150px' }}>አፈጻጸም</th>
                                <th style={{ width: '70px' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formData.rows.map((row, i) => (
                                <tr key={i}>
                                    <td className="f32-sn-cell">{i + 1}</td>
                                    <td>
                                        <textarea 
                                            className="f32-cell-input" 
                                            value={row.minutesNo} 
                                            onChange={(e) => handleInputChange(i, 'minutesNo', e.target.value)} 
                                        />
                                    </td>
                                    <td>
                                        <textarea 
                                            className="f32-cell-input" 
                                            value={row.decisions} 
                                            onChange={(e) => handleInputChange(i, 'decisions', e.target.value)} 
                                        />
                                    </td>
                                    <td>
                                        <textarea 
                                            className="f32-cell-input" 
                                            value={row.responsibility} 
                                            onChange={(e) => handleInputChange(i, 'responsibility', e.target.value)} 
                                        />
                                    </td>
                                    <td>
                                        <textarea 
                                            className="f32-cell-input" 
                                            value={row.performance} 
                                            onChange={(e) => handleInputChange(i, 'performance', e.target.value)} 
                                        />
                                    </td>
                                    <td className="f32-action-cell">
                                        <button type="button" className="f32-remove-btn" onClick={() => removeRow(i)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button type="button" className="f32-add-btn" onClick={addRow}>+ Add Row</button>
                </div>

                <div style={{ marginTop: '30px' }}>
                    <FormFooter 
                        onCancel={onBack} 
                        onSubmit={() => console.log("Form Data:", formData)} 
                        isSubmitting={submitting}
                    />
                </div>
            </div>
        </div>
    );
};

export default Form32;