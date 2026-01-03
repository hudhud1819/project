import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form45.css';

const Form45 = ({ onBack, submitting }) => {
    // Initializing with 15 rows to replicate the document density
    const [rows, setRows] = useState(
        Array.from({ length: 15 }, (_, i) => ({
            id: Date.now() + i,
            processPoint: '',
            plannedMeasurement: '',
            frequency: '',
            performedBy: '',
            acceptanceCriteria: '',
            workInstruction: '',
            recordOfResults: '',
            qualityObjectives: ''
        }))
    );

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { 
            id: Date.now(), 
            processPoint: '', 
            plannedMeasurement: '', 
            frequency: '', 
            performedBy: '', 
            acceptanceCriteria: '', 
            workInstruction: '', 
            recordOfResults: '', 
            qualityObjectives: '' 
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f45-wrapper">
            <div className="f45-container-fixed">
                <DocumentHeader 
                    docTitle="SERVICE REALIZATION MEASURING MONITORING" 
                    docNo="OF/DG/045" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f45-body-content">
                    <table className="f45-monitor-table">
                        <thead>
                            <tr>
                                <th style={{ width: '12%' }}>Process Point</th>
                                <th style={{ width: '12%' }}>Planned Measurement</th>
                                <th style={{ width: '10%' }}>Frequency</th>
                                <th style={{ width: '10%' }}>Performed by</th>
                                <th style={{ width: '12%' }}>Acceptance Criteria</th>
                                <th style={{ width: '10%' }}>Work Instruction</th>
                                <th style={{ width: '10%' }}>Record of Results</th>
                                <th style={{ width: '20%' }}>Quality Objectives</th>
                                <th style={{ width: '40px' }} className="no-print"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id}>
                                    <td><input type="text" value={row.processPoint} onChange={(e) => handleRowChange(row.id, 'processPoint', e.target.value)} /></td>
                                    <td><input type="text" value={row.plannedMeasurement} onChange={(e) => handleRowChange(row.id, 'plannedMeasurement', e.target.value)} /></td>
                                    <td><input type="text" value={row.frequency} onChange={(e) => handleRowChange(row.id, 'frequency', e.target.value)} /></td>
                                    <td><input type="text" value={row.performedBy} onChange={(e) => handleRowChange(row.id, 'performedBy', e.target.value)} /></td>
                                    <td><input type="text" value={row.acceptanceCriteria} onChange={(e) => handleRowChange(row.id, 'acceptanceCriteria', e.target.value)} /></td>
                                    <td><input type="text" value={row.workInstruction} onChange={(e) => handleRowChange(row.id, 'workInstruction', e.target.value)} /></td>
                                    <td><input type="text" value={row.recordOfResults} onChange={(e) => handleRowChange(row.id, 'recordOfResults', e.target.value)} /></td>
                                    <td>
                                        <textarea 
                                            className="f45-table-textarea" 
                                            value={row.qualityObjectives} 
                                            onChange={(e) => handleRowChange(row.id, 'qualityObjectives', e.target.value)} 
                                        />
                                    </td>
                                    <td className="f45-action-cell no-print">
                                        <button className="f45-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f45-add-btn no-print" onClick={addRow}>+ Add Row</button>

                    {/* Disclaimer Note from the form */}
                    <div className="f45-instruction-note">
                        *You can divide this table into sections, for different work areas. Each work area can refer to its table to determine measuring and monitoring requirements and acceptance criteria.
                    </div>
                </div>

                <div className="f45-bottom-disclaimer">
                    ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ :: <br />
                    PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
                </div>

                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form45;