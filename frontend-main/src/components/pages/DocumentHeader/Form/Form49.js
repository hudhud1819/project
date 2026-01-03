import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form49.css';

const Form49 = ({ onBack, submitting }) => {
    const [deptName, setDeptName] = useState('');
    
    // Initializing with 15 rows as per the document structure 
    const [rows, setRows] = useState(
        Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            drc: '',
            recordTitle: '',
            hard: '',
            electronics: '',
            roomNo: '',
            shelfNo: ''
        }))
    );

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { 
            id: Date.now(), drc: '', recordTitle: '', hard: '', 
            electronics: '', roomNo: '', shelfNo: '' 
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f49-wrapper">
            <div className="f49-container-fixed">
                <DocumentHeader 
                    docTitle="DOCUMENT AND RECORD CLASSIFICATION AND INDEX FORM" 
                    docNo="OF/DG/049" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f49-body-content">
                    {/* Department Name Section  */}
                    <div className="f49-dept-section">
                        <span className="f49-label">የስራ ክፍል ስም/ Name of Department:</span>
                        <div className="f49-dash-wrapper">
                            <input 
                                type="text" 
                                value={deptName} 
                                onChange={(e) => setDeptName(e.target.value)} 
                            />
                            <div className="f49-line-overlay"></div>
                        </div>
                    </div>

                    <table className="f49-index-table">
                        <thead>
                            {/* Level 1 Header  */}
                            <tr>
                                <th rowSpan="2" style={{ width: '12%' }}>መለያ ኮድ <br/> DRC</th>
                                <th rowSpan="2" style={{ width: '25%' }}>የሪኮርድ ርዕስ <br/> Record Title</th>
                                <th colSpan="2" style={{ width: '25%' }}>የክምችት ሁኔታ <br/> Storage Media</th>
                                <th colSpan="2" style={{ width: '30%' }}>የሚገኝበት ስፍራ <br/> Location</th>
                                <th rowSpan="2" className="no-print" style={{ width: '45px' }}></th>
                            </tr>
                            {/* Level 2 Sub-Headers  */}
                            <tr>
                                <th>በወረቀት <br/> Hard</th>
                                <th>በኤሌክትሮኒክስ <br/> Electronics</th>
                                <th>የክፍል ቁጥር <br/> Room No.</th>
                                <th>መደርደሪያ ቁጥር <br/> Shelf No.</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id}>
                                    <td><input type="text" value={row.drc} onChange={(e) => handleRowChange(row.id, 'drc', e.target.value)} /></td>
                                    <td><textarea value={row.recordTitle} onChange={(e) => handleRowChange(row.id, 'recordTitle', e.target.value)} /></td>
                                    <td><input type="text" value={row.hard} onChange={(e) => handleRowChange(row.id, 'hard', e.target.value)} /></td>
                                    <td><input type="text" value={row.electronics} onChange={(e) => handleRowChange(row.id, 'electronics', e.target.value)} /></td>
                                    <td><input type="text" value={row.roomNo} onChange={(e) => handleRowChange(row.id, 'roomNo', e.target.value)} /></td>
                                    <td><input type="text" value={row.shelfNo} onChange={(e) => handleRowChange(row.id, 'shelfNo', e.target.value)} /></td>
                                    <td className="no-print f49-center">
                                        <button className="f49-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f49-add-btn no-print" onClick={addRow}>+ Add Record</button>
                </div>

               

                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form49;