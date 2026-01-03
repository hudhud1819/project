import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form31.css';

const Form31 = ({ onBack, submitting }) => {
    const [formData, setFormData] = useState({
        planEntries: Array(5).fill({ 
            targetAudience: '', 
            whatToCommunicate: '', 
            modeOfCommunication: '', 
            when: '', 
            responsibility: '' 
        })
    });

    const handleInputChange = (index, field, value) => {
        const updatedEntries = [...formData.planEntries];
        updatedEntries[index] = { ...updatedEntries[index], [field]: value };
        setFormData({ ...formData, planEntries: updatedEntries });
    };

    const addRow = () => {
        setFormData({
            ...formData,
            planEntries: [...formData.planEntries, { 
                targetAudience: '', whatToCommunicate: '', modeOfCommunication: '', when: '', responsibility: '' 
            }]
        });
    };

    const removeRow = (index) => {
        if (formData.planEntries.length > 1) {
            const updatedEntries = formData.planEntries.filter((_, i) => i !== index);
            setFormData({ ...formData, planEntries: updatedEntries });
        }
    };

    return (
        <div className="f31-document-container">
            <div className="f31-master-layout">
                
                {/* Header Section */}
                <div style={{ marginBottom: '30px' }}>
                    <DocumentHeader 
                        docTitle="INTERNAL AND EXTERNAL COMMUNICATION WORK PLAN" 
                        docNo="OF/DG/031" 
                        issueNo="1" 
                        pageInfo="Page 1 of 1" 
                    />
                </div>

                {/* Body Content - Border Removed */}
                <div className="f31-document-body">
                    <table className="f31-plan-table">
                        <thead>
                            <tr>
                                <th>Target Audience</th>
                                <th>What to Communicate</th>
                                <th>Mode of Communication</th>
                                <th>When</th>
                                <th>Responsibility</th>
                                <th className="f31-action-header">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formData.planEntries.map((row, i) => (
                                <tr key={i}>
                                    <td><textarea className="f31-input" value={row.targetAudience} onChange={(e) => handleInputChange(i, 'targetAudience', e.target.value)} /></td>
                                    <td><textarea className="f31-input" value={row.whatToCommunicate} onChange={(e) => handleInputChange(i, 'whatToCommunicate', e.target.value)} /></td>
                                    <td><textarea className="f31-input" value={row.modeOfCommunication} onChange={(e) => handleInputChange(i, 'modeOfCommunication', e.target.value)} /></td>
                                    <td><textarea className="f31-input" value={row.when} onChange={(e) => handleInputChange(i, 'when', e.target.value)} /></td>
                                    <td><textarea className="f31-input" value={row.responsibility} onChange={(e) => handleInputChange(i, 'responsibility', e.target.value)} /></td>
                                    <td className="f31-action-cell">
                                        <button type="button" className="f31-remove-btn" onClick={() => removeRow(i)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button type="button" className="f31-add-btn" onClick={addRow}>+ Add Row</button>

                   
                </div>

                <div style={{ marginTop: '30px' }}>
                    <FormFooter 
                        onCancel={onBack} 
                        onSubmit={() => console.log(formData)} 
                        isSubmitting={submitting}
                        submitText="SUBMIT"
                        cancelText="CANCEL"
                    />
                </div>
            </div>
        </div>
    );
};

export default Form31;