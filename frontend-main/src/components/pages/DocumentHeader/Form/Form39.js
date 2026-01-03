import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form39.css';

const Form39 = ({ onBack, submitting }) => {
    // Initializing with 20 rows to match the visual length of the paper form
    const [rows, setRows] = useState(
        Array.from({ length: 20 }, (_, i) => ({
            id: Date.now() + i,
            productType: '',
            companyReq: '',
            customerReq: '',
            reason: '',
            remark: ''
        }))
    );

    const [meta, setMeta] = useState({ 
        to: '', 
        date: '', 
        orderNo: '', 
        orderDate: '' 
    });

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const handleMetaChange = (field, value) => {
        setMeta({ ...meta, [field]: value });
    };

    return (
        <div className="f39-wrapper">
            <div className="f39-container-fixed">
                <DocumentHeader 
                    docTitle="CUSTOMER ORDER ACCEPTANCE NOTIFICATION FORM" 
                    docNo="OF/DG/039" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f39-body-content">
                    {/* Top Meta: To and Date */}
                    <div className="f39-meta-header">
                        <div className="f39-meta-left">
                            To <input type="text" className="f39-dash-line" value={meta.to} onChange={(e) => handleMetaChange('to', e.target.value)} />
                        </div>
                        <div className="f39-meta-right">
                            Date <input type="text" className="f39-dash-line" value={meta.date} onChange={(e) => handleMetaChange('date', e.target.value)} />
                        </div>
                    </div>

                    {/* Notification Table */}
                    <table className="f39-table">
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}>S. No</th>
                                <th>Product/Service type</th>
                                <th>Company's requirement</th>
                                <th>Customer's Requirement</th>
                                <th>Reason for Acceptance</th>
                                <th>Remark</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="f39-sn-cell">{index + 1}</td>
                                    <td><input type="text" value={row.productType} onChange={(e) => handleRowChange(row.id, 'productType', e.target.value)} /></td>
                                    <td><input type="text" value={row.companyReq} onChange={(e) => handleRowChange(row.id, 'companyReq', e.target.value)} /></td>
                                    <td><input type="text" value={row.customerReq} onChange={(e) => handleRowChange(row.id, 'customerReq', e.target.value)} /></td>
                                    <td><input type="text" value={row.reason} onChange={(e) => handleRowChange(row.id, 'reason', e.target.value)} /></td>
                                    <td><input type="text" value={row.remark} onChange={(e) => handleRowChange(row.id, 'remark', e.target.value)} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Unified Acceptance Paragraph */}
                    <div className="f39-acceptance-paragraph">
                        According to your Order No 
                        <input type="text" className="f39-inline-dash" value={meta.orderNo} onChange={(e) => handleMetaChange('orderNo', e.target.value)} /> 
                        date 
                        <input type="text" className="f39-inline-dash" value={meta.orderDate} onChange={(e) => handleMetaChange('orderDate', e.target.value)} /> 
                        we are happy to notify you that we have accepted your requirements and can provide the service mentioned above.
                    </div>

                    {/* Signature Block */}
                    <div className="f39-footer-signature">
                        <div className="f39-sig-line"></div>
                        <div className="f39-sig-title">DIRECTORATE DIRECTOR</div>
                    </div>
                </div>

                {/* Document Disclaimer */}
                <div className="f39-bottom-disclaimer">
                    ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ :: <br />
                    PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
                </div>

                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form39;