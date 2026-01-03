import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form35.css';

const Form35 = ({ onBack, submitting }) => {
    // Initializing with 5 rows as requested
    const [rows, setRows] = useState(
        Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            objectives: '',
            risk: '',
            riskCategory: ''
        }))
    );

    const [metaData, setMetaData] = useState({ department: '', date: '' });

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { id: Date.now(), objectives: '', risk: '', riskCategory: '' }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f35-wrapper">
            <div className="f35-container-fixed">
                <DocumentHeader 
                    docTitle="RISK IDENTIFICATION FORM" 
                    docNo="OF/DG/035" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f35-body-content">
                    {/* Metadata Section */}
                    <div className="f35-meta-section">
                        <div className="f35-input-row">
                            <span className="f35-label">Department</span>
                            <input 
                                type="text" 
                                className="f35-fill-line" 
                                value={metaData.department}
                                onChange={(e) => setMetaData({...metaData, department: e.target.value})}
                            />
                        </div>
                        <div className="f35-input-row">
                            <span className="f35-label">Date:</span>
                            <input 
                                type="date" 
                                className="f35-fill-line" 
                                value={metaData.date}
                                onChange={(e) => setMetaData({...metaData, date: e.target.value})}
                            />
                        </div>
                    </div>

                    {/* Main Identification Table */}
                    <table className="f35-table">
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}>S.N.</th>
                                <th>Objectives</th>
                                <th>Risk</th>
                                <th>Risk Category</th>
                                <th style={{ width: '40px' }}></th> {/* Action Column */}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="f35-sn-col">{index + 1}</td>
                                    <td><textarea value={row.objectives} onChange={(e) => handleRowChange(row.id, 'objectives', e.target.value)} /></td>
                                    <td><textarea value={row.risk} onChange={(e) => handleRowChange(row.id, 'risk', e.target.value)} /></td>
                                    <td><textarea value={row.riskCategory} onChange={(e) => handleRowChange(row.id, 'riskCategory', e.target.value)} /></td>
                                    <td className="f35-action-col">
                                        <button className="f35-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f35-add-row-btn" onClick={addRow}>+ Add Row</button>
                </div>

                <div className="f35-footer-area">
                    <FormFooter 
                        onCancel={onBack} 
                        onSubmit={() => console.log({ ...metaData, risks: rows })} 
                        isSubmitting={submitting} 
                    />
                </div>
            </div>
        </div>
    );
};

export default Form35;