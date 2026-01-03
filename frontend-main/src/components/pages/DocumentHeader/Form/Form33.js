import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form33.css';

const Form33 = ({ onBack, submitting }) => {
    // Updated to start with 5 empty rows
    const [rows, setRows] = useState(
        Array(5).fill({
            processPoint: '',
            plannedMeasurement: '',
            frequency: '',
            performedBy: '',
            analyzedBy: '',
            analysisMethodology: '',
            documentation: '',
            qualityObjectives: ''
        })
    );

    const handleInputChange = (index, field, value) => {
        const updatedRows = [...rows];
        updatedRows[index] = { ...updatedRows[index], [field]: value };
        setRows(updatedRows);
    };

    const addRow = () => {
        setRows([...rows, {
            processPoint: '', plannedMeasurement: '', frequency: '',
            performedBy: '', analyzedBy: '', analysisMethodology: '',
            documentation: '', qualityObjectives: ''
        }]);
    };

    const removeRow = (index) => {
        if (rows.length > 1) {
            setRows(rows.filter((_, i) => i !== index));
        }
    };

    return (
        <div className="f33-document-container">
            <div className="f33-master-layout">
                
                <div style={{ marginBottom: '20px' }}>
                    <DocumentHeader 
                        docTitle="QMS MEASURING MONITORING AND ANALYSIS TABLE" 
                        docNo="OF/DG/033" 
                        issueNo="1" 
                        pageInfo="Page 1 of 1" 
                    />
                </div>

                <div className="f33-document-body">
                    <table className="f33-main-table">
                        <thead>
                            <tr>
                                <th style={{ width: '12%' }}>Process Point</th>
                                <th style={{ width: '12%' }}>Planned Measurement</th>
                                <th style={{ width: '10%' }}>Frequency</th>
                                <th style={{ width: '11%' }}>Performed by</th>
                                <th style={{ width: '11%' }}>Analyzed by</th>
                                <th style={{ width: '13%' }}>Analysis Methodology</th>
                                <th style={{ width: '12%' }}>Documentation</th>
                                <th style={{ width: '13%' }}>Quality Objectives</th>
                                {/* Action column is now part of the table header */}
                                <th style={{ width: '6%' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, i) => (
                                <tr key={i}>
                                    <td><textarea className="f33-cell-input" value={row.processPoint} onChange={(e) => handleInputChange(i, 'processPoint', e.target.value)} /></td>
                                    <td><textarea className="f33-cell-input" value={row.plannedMeasurement} onChange={(e) => handleInputChange(i, 'plannedMeasurement', e.target.value)} /></td>
                                    <td><textarea className="f33-cell-input" value={row.frequency} onChange={(e) => handleInputChange(i, 'frequency', e.target.value)} /></td>
                                    <td><textarea className="f33-cell-input" value={row.performedBy} onChange={(e) => handleInputChange(i, 'performedBy', e.target.value)} /></td>
                                    <td><textarea className="f33-cell-input" value={row.analyzedBy} onChange={(e) => handleInputChange(i, 'analyzedBy', e.target.value)} /></td>
                                    <td><textarea className="f33-cell-input" value={row.analysisMethodology} onChange={(e) => handleInputChange(i, 'analysisMethodology', e.target.value)} /></td>
                                    <td><textarea className="f33-cell-input" value={row.documentation} onChange={(e) => handleInputChange(i, 'documentation', e.target.value)} /></td>
                                    <td><textarea className="f33-cell-input" value={row.qualityObjectives} onChange={(e) => handleInputChange(i, 'qualityObjectives', e.target.value)} /></td>
                                    <td className="f33-action-cell">
                                        <button type="button" className="f33-remove-btn" onClick={() => removeRow(i)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button type="button" className="f33-add-btn" onClick={addRow}>+ Add Row</button>

                
                </div>

                <div className="f33-footer-wrapper">
                    <FormFooter 
                        onCancel={onBack} 
                        onSubmit={() => console.log("Form Submitted:", rows)} 
                        isSubmitting={submitting}
                        submitText="SUBMIT"
                        cancelText="CANCEL"
                    />
                </div>
            </div>
        </div>
    );
};

export default Form33;