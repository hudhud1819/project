import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form40.css';

const Form40 = ({ onBack, submitting }) => {
    // Initializing with 5 rows as requested
    const [rows, setRows] = useState(
        Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            productType: '',
            companyReq: '',
            customerReq: '',
            amendment: '',
            remark: ''
        }))
    );

    const [meta, setMeta] = useState({ to: '', date: '', orderNo: '', orderDate: '' });

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { 
            id: Date.now(), 
            productType: '', 
            companyReq: '', 
            customerReq: '', 
            amendment: '', 
            remark: '' 
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f40-wrapper">
            <div className="f40-container-fixed">
                <DocumentHeader 
                    docTitle="CUSTOMER ORDER MODIFICATION NOTIFICATION FORM" 
                    docNo="OF/DG/040" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f40-body-content">
                    {/* Header with dashed lines appearing behind the input area */}
                    <div className="f40-top-meta-row">
                        <div className="f40-meta-field f40-to-container">
                            <span className="f40-label">To</span>
                            <div className="f40-dash-wrapper">
                                <input type="text" className="f40-header-input" value={meta.to} onChange={(e) => setMeta({...meta, to: e.target.value})} />
                                <div className="f40-line-overlay"></div>
                            </div>
                        </div>
                        <div className="f40-meta-field f40-date-container">
                            <span className="f40-label">Date</span>
                            <div className="f40-dash-wrapper">
                                <input type="date" className="f40-header-input" value={meta.date} onChange={(e) => setMeta({...meta, date: e.target.value})} />
                                <div className="f40-line-overlay"></div>
                            </div>
                        </div>
                    </div>

                    <table className="f40-table">
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}>S.No</th>
                                <th>Product/Service type</th>
                                <th>Company's requirement</th>
                                <th>Customer's Requirement</th>
                                <th>Amendment/change/revised Requirement</th>
                                <th>Remark</th>
                                <th style={{ width: '40px' }} className="no-print"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="f40-sn-cell">{index + 1}</td>
                                    <td><input type="text" value={row.productType} onChange={(e) => handleRowChange(row.id, 'productType', e.target.value)} /></td>
                                    <td><input type="text" value={row.companyReq} onChange={(e) => handleRowChange(row.id, 'companyReq', e.target.value)} /></td>
                                    <td><input type="text" value={row.customerReq} onChange={(e) => handleRowChange(row.id, 'customerReq', e.target.value)} /></td>
                                    <td><input type="text" value={row.amendment} onChange={(e) => handleRowChange(row.id, 'amendment', e.target.value)} /></td>
                                    <td><input type="text" value={row.remark} onChange={(e) => handleRowChange(row.id, 'remark', e.target.value)} /></td>
                                    <td className="f40-action-cell no-print">
                                        <button className="f40-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f40-add-btn no-print" onClick={addRow}>+ Add Row</button>

                   <div className="f40-notification-para" style={{ lineHeight: '1.8', textAlign: 'justify' }}>
    <p>
        According to your order 
        <input 
            type="text" 
            className="f40-inline-dash" 
            style={{ width: '80px', margin: '0 5px' }} 
            value={meta.orderNo} 
            onChange={(e) => setMeta({...meta, orderNo: e.target.value})} 
        /> 
        date 
        <input 
            type="text" 
            className="f40-inline-dash" 
            style={{ width: '150px', margin: '0 5px' }} 
            value={meta.orderDate} 
            onChange={(e) => setMeta({...meta, orderDate: e.target.value})} 
        /> 
        we regret that we are unable to provide the above-mentioned items according to your requirement, 
        but we can provide the same item with the above amended/changed/revised requirement if there is still a need.
    </p>
</div>

              
                </div>

                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form40;