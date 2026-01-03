import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form37.css';

const Form37 = ({ onBack, submitting }) => {
    // Initial state with 5 rows as a starting point
    const [rows, setRows] = useState(
        Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            currentRisk: '',
            beforeMitigation: '',
            afterExisting: '',
            afterFuture: '',
            trend: ''
        }))
    );

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { 
            id: Date.now(), currentRisk: '', beforeMitigation: '', 
            afterExisting: '', afterFuture: '', trend: '' 
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f37-wrapper">
            <div className="f37-container-fixed">
                <DocumentHeader 
                    docTitle="RISK SUMMARY FORM" 
                    docNo="OF/DG/037" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f37-body-content">
                    <table className="f37-main-table">
                        <thead>
                            {/* Top Header Layer */}
                            <tr>
                                <th rowSpan="2" style={{ width: '25%' }}>Current Risks (Summary)</th>
                                <th colSpan="3">Status</th>
                                <th rowSpan="2" style={{ width: '15%' }}>Trend</th>
                                <th rowSpan="2" style={{ width: '40px' }} className="no-print"></th>
                            </tr>
                            {/* Sub-Header Layer for Status */}
                            <tr>
                                <th style={{ width: '20%' }}>Before existing mitigation</th>
                                <th style={{ width: '20%' }}>After existing mitigation</th>
                                <th style={{ width: '20%' }}>After future mitigation actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id}>
                                    <td>
                                        <textarea value={row.currentRisk} onChange={(e) => handleRowChange(row.id, 'currentRisk', e.target.value)} />
                                    </td>
                                    <td>
                                        <textarea value={row.beforeMitigation} onChange={(e) => handleRowChange(row.id, 'beforeMitigation', e.target.value)} />
                                    </td>
                                    <td>
                                        <textarea value={row.afterExisting} onChange={(e) => handleRowChange(row.id, 'afterExisting', e.target.value)} />
                                    </td>
                                    <td>
                                        <textarea value={row.afterFuture} onChange={(e) => handleRowChange(row.id, 'afterFuture', e.target.value)} />
                                    </td>
                                    <td>
                                        <textarea value={row.trend} onChange={(e) => handleRowChange(row.id, 'trend', e.target.value)} />
                                    </td>
                                    <td className="f37-action-cell no-print">
                                        <button className="f37-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f37-add-btn no-print" onClick={addRow}>+ Add Row</button>

                    <div className="f37-signature-section">
                        <div className="f37-sig-line">Compiled by: _________________________________________________</div>
                        <div className="f37-sig-line">Signature: ____________________________________________________</div>
                    </div>
                </div>


                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form37;