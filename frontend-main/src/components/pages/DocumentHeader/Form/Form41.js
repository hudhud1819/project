import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form41.css';

const Form41 = ({ onBack, submitting }) => {
    // Initializing with 5 rows as requested
    const [rows, setRows] = useState(
        Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            productType: '',
            companyReq: '',
            customerReq: '',
            rejectionReason: '',
            remark: ''
        }))
    );

    const [meta, setMeta] = useState({ to: '', date: '', orderNo: '', orderDate: '' });

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { 
            id: Date.now() + rows.length, 
            productType: '', 
            companyReq: '', 
            customerReq: '', 
            rejectionReason: '', 
            remark: '' 
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f41-wrapper">
            <div className="f41-container-fixed">
                <DocumentHeader 
                    docTitle="CUSTOMER ORDER REJECTION NOTIFICATION FORM" 
                    docNo="OF/DG/041" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f41-body-content">
                    {/* Header with dashed lines appearing behind/after labels */}
                    <div className="f41-top-meta-row">
                        <div className="f41-meta-field f41-to-container">
                            <span className="f41-label">To</span>
                            <div className="f41-dash-wrapper">
                                <input type="text" className="f41-header-input" value={meta.to} onChange={(e) => setMeta({...meta, to: e.target.value})} />
                                <div className="f41-line-overlay"></div>
                            </div>
                        </div>
                        <div className="f41-meta-field f41-date-container">
                            <span className="f41-label">Date</span>
                            <div className="f41-dash-wrapper">
                                <input type="date" className="f41-header-input" value={meta.date} onChange={(e) => setMeta({...meta, date: e.target.value})} />
                                <div className="f41-line-overlay"></div>
                            </div>
                        </div>
                    </div>

                    <table className="f41-table">
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}>S.No</th>
                                <th>Product Service/type</th>
                                <th>Company's requirement</th>
                                <th>Customers' Requirement</th>
                                <th>Reasons for rejection</th>
                                <th>Remark</th>
                                <th style={{ width: '40px' }} className="no-print"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="f41-sn-cell">{index + 1}</td>
                                    <td><input type="text" value={row.productType} onChange={(e) => handleRowChange(row.id, 'productType', e.target.value)} /></td>
                                    <td><input type="text" value={row.companyReq} onChange={(e) => handleRowChange(row.id, 'companyReq', e.target.value)} /></td>
                                    <td><input type="text" value={row.customerReq} onChange={(e) => handleRowChange(row.id, 'customerReq', e.target.value)} /></td>
                                    <td><input type="text" value={row.rejectionReason} onChange={(e) => handleRowChange(row.id, 'rejectionReason', e.target.value)} /></td>
                                    <td><input type="text" value={row.remark} onChange={(e) => handleRowChange(row.id, 'remark', e.target.value)} /></td>
                                    <td className="f41-action-cell no-print">
                                        <button className="f41-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f41-add-btn no-print" onClick={addRow}>+ Add Row</button>

                    <div className="f41-notification-para">
                        According to your order No <input type="text" className="f41-inline-dash" style={{width: '320px'}} value={meta.orderNo} onChange={(e) => setMeta({...meta, orderNo: e.target.value})} /> 
                        date <input type="text" className="f41-inline-dash" style={{width: '200px'}} value={meta.orderDate} onChange={(e) => setMeta({...meta, orderDate: e.target.value})} /> 
                        we kindly notify you that we are unable to provide the service due to the reasons mentioned above.
                    </div>

                    
                </div>

            
                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form41;