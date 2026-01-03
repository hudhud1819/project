import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form42.css';

const Form42 = ({ onBack, submitting }) => {
    // Initializing with 10 rows to fill the layout
    const [rows, setRows] = useState(
        Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            serviceType: '',
            customersName: '',
            companyReq: '',
            customerReq: '',
            remark: ''
        }))
    );

    const [meta, setMeta] = useState({ 
        no: '', 
        date: '', 
        registeredBy: '' 
    });

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { 
            id: Date.now(), 
            serviceType: '', 
            customersName: '', 
            companyReq: '', 
            customerReq: '', 
            remark: '' 
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f42-wrapper">
            <div className="f42-container-fixed">
                <DocumentHeader 
                    docTitle="CUSTOMER REQUIREMENT REGISTRATION FORM" 
                    docNo="OF/DG/042" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f42-body-content">
                    {/* Top Right Meta Section */}
                    <div className="f42-meta-top-right">
                        <div className="f42-meta-field">
                            <span className="f42-label">No</span>
                            <div className="f42-dash-wrapper">
                                <input type="text" className="f42-header-input" value={meta.no} onChange={(e) => setMeta({...meta, no: e.target.value})} />
                                <div className="f42-line-overlay"></div>
                            </div>
                        </div>
                        <div className="f42-meta-field">
                            <span className="f42-label">Date</span>
                            <div className="f42-dash-wrapper">
                                <input type="text" className="f42-header-input" value={meta.date} onChange={(e) => setMeta({...meta, date: e.target.value})} />
                                <div className="f42-line-overlay"></div>
                            </div>
                        </div>
                    </div>

                    <table className="f42-table">
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}>S. No</th>
                                <th>Service type</th>
                                <th>Customers' Name</th>
                                <th>Company's Requirement</th>
                                <th>Customer's Requirement</th>
                                <th>Remark</th>
                                <th style={{ width: '40px' }} className="no-print"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="f42-sn-cell">{index + 1}</td>
                                    <td><input type="text" value={row.serviceType} onChange={(e) => handleRowChange(row.id, 'serviceType', e.target.value)} /></td>
                                    <td><input type="text" value={row.customersName} onChange={(e) => handleRowChange(row.id, 'customersName', e.target.value)} /></td>
                                    <td><input type="text" value={row.companyReq} onChange={(e) => handleRowChange(row.id, 'companyReq', e.target.value)} /></td>
                                    <td><input type="text" value={row.customerReq} onChange={(e) => handleRowChange(row.id, 'customerReq', e.target.value)} /></td>
                                    <td><input type="text" value={row.remark} onChange={(e) => handleRowChange(row.id, 'remark', e.target.value)} /></td>
                                    <td className="f42-action-cell no-print">
                                        <button className="f42-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f42-add-btn no-print" onClick={addRow}>+ Add Row</button>

                    {/* Footer Registration Section */}
                    <div className="f42-footer-registration">
                        <span className="f42-label">Registered by</span>
                        <div className="f42-dash-wrapper" style={{ width: '300px' }}>
                            <input type="text" className="f42-header-input" value={meta.registeredBy} onChange={(e) => setMeta({...meta, registeredBy: e.target.value})} />
                            <div className="f42-line-overlay"></div>
                        </div>
                    </div>
                </div>

               

                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form42;