import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form38.css';

const Form38 = ({ onBack, submitting }) => {
    // Initializing with 5 rows as requested
    const [rows, setRows] = useState(
        Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            requestNo: '',
            description: '',
            deliveredTo: '',
            dateDelivered: '',
            signature: '',
            issuedBy: '',
            completedDate: '',
            remarks: ''
        }))
    );

    const [deptService, setDeptService] = useState('');

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { 
            id: Date.now(), requestNo: '', description: '', deliveredTo: '', 
            dateDelivered: '', signature: '', issuedBy: '', completedDate: '', remarks: '' 
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f38-wrapper">
            <div className="f38-container-fixed">
                <DocumentHeader 
                    docTitle="SERVICE REQUEST FOLLOW-UP FORM" 
                    docNo="OF/DG/038" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f38-body-content">
                    {/* Department/Service Input */}
                    <div className="f38-meta-section">
                        <span className="f38-label">Department/Service:</span>
                        <input 
                            type="text" 
                            className="f38-underline-input" 
                            value={deptService}
                            onChange={(e) => setDeptService(e.target.value)}
                        />
                    </div>

                    {/* Follow-up Table */}
                    <table className="f38-table">
                        <thead>
                            <tr>
                                <th style={{ width: '45px' }}>S.N.</th>
                                <th style={{ width: '80px' }}>Service Request No</th>
                                <th>Brief Description of the Requested Service</th>
                                <th>Service requests delivered to</th>
                                <th style={{ width: '90px' }}>Date Delivered</th>
                                <th>Signature of Recipient</th>
                                <th style={{ width: '80px' }}>Issued By</th>
                                <th style={{ width: '90px' }}>Service completed Date</th>
                                <th>Remarks</th>
                                <th style={{ width: '40px' }} className="no-print"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="f38-sn-cell">{index + 1}</td>
                                    <td><textarea value={row.requestNo} onChange={(e) => handleRowChange(row.id, 'requestNo', e.target.value)} /></td>
                                    <td><textarea value={row.description} onChange={(e) => handleRowChange(row.id, 'description', e.target.value)} /></td>
                                    <td><textarea value={row.deliveredTo} onChange={(e) => handleRowChange(row.id, 'deliveredTo', e.target.value)} /></td>
                                    <td><textarea value={row.dateDelivered} onChange={(e) => handleRowChange(row.id, 'dateDelivered', e.target.value)} /></td>
                                    <td><textarea value={row.signature} onChange={(e) => handleRowChange(row.id, 'signature', e.target.value)} /></td>
                                    <td><textarea value={row.issuedBy} onChange={(e) => handleRowChange(row.id, 'issuedBy', e.target.value)} /></td>
                                    <td><textarea value={row.completedDate} onChange={(e) => handleRowChange(row.id, 'completedDate', e.target.value)} /></td>
                                    <td><textarea value={row.remarks} onChange={(e) => handleRowChange(row.id, 'remarks', e.target.value)} /></td>
                                    <td className="f38-action-cell no-print">
                                        <button className="f38-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f38-add-btn no-print" onClick={addRow}>+ Add Row</button>
                </div>

             

                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form38;