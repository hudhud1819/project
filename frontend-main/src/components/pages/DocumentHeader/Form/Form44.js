import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form44.css';

const Form44 = ({ onBack, submitting }) => {
    // Initializing with 8 rows
    const [rows, setRows] = useState(
        Array.from({ length: 8 }, (_, i) => ({
            id: Date.now() + i,
            activity: '',
            input: '',
            q1: { m1: '', m2: '', m3: '' },
            q2: { m1: '', m2: '', m3: '' },
            q3: { m1: '', m2: '', m3: '' },
            q4: { m1: '', m2: '', m3: '' },
            output: ''
        }))
    );

    const [efy, setEfy] = useState('');

    const handleCellChange = (id, field, value, month = null) => {
        setRows(rows.map(row => {
            if (row.id === id) {
                if (month) {
                    return { ...row, [field]: { ...row[field], [month]: value } };
                }
                return { ...row, [field]: value };
            }
            return row;
        }));
    };

    const addRow = () => {
        setRows([...rows, {
            id: Date.now(),
            activity: '',
            input: '',
            q1: { m1: '', m2: '', m3: '' },
            q2: { m1: '', m2: '', m3: '' },
            q3: { m1: '', m2: '', m3: '' },
            q4: { m1: '', m2: '', m3: '' },
            output: ''
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f44-wrapper">
            <div className="f44-container-fixed">
                <DocumentHeader 
                    docTitle="CUSTOMER SATISFACTION SURVEY PLAN FORM" 
                    docNo="OF/DG/044" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f44-body-content">
                    {/* Ethiopian Fiscal Year Header */}
                    <div className="f44-efy-row">
                        <span className="f44-label">Ethiopian Fiscal Year (EFY)</span>
                        <div className="f44-dash-wrapper">
                            <input 
                                type="text" 
                                className="f44-header-input" 
                                value={efy} 
                                onChange={(e) => setEfy(e.target.value)} 
                            />
                            <div className="f44-line-overlay"></div>
                        </div>
                    </div>

                    <table className="f44-plan-table">
                        <thead>
                            {/* Level 1 Header */}
                            <tr>
                                <th rowSpan="3" className="f44-col-sn">S.N <br/> º</th>
                                <th rowSpan="3" className="f44-col-activity">Activity</th>
                                <th rowSpan="3" className="f44-col-input">Input</th>
                                <th colSpan="12">Duration</th>
                                <th rowSpan="3" className="f44-col-output">Output</th>
                                <th rowSpan="3" className="no-print f44-col-action"></th>
                            </tr>
                            {/* Level 2 Header: Quarters */}
                            <tr>
                                <th colSpan="3">1<sup>st</sup> Quarter</th>
                                <th colSpan="3">2<sup>nd</sup> Quarter</th>
                                <th colSpan="3">3<sup>rd</sup> Quarter</th>
                                <th colSpan="3">4<sup>th</sup> Quarter</th>
                            </tr>
                            {/* Level 3 Header: Months */}
                            <tr className="f44-month-row">
                                <th>1</th><th>2</th><th>3</th>
                                <th>1</th><th>2</th><th>3</th>
                                <th>1</th><th>2</th><th>3</th>
                                <th>1</th><th>2</th><th>3</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="f44-center">{index + 1}</td>
                                    <td>
                                        <textarea 
                                            className="f44-table-textarea"
                                            value={row.activity} 
                                            onChange={(e) => handleCellChange(row.id, 'activity', e.target.value)} 
                                        />
                                    </td>
                                    <td><input type="text" value={row.input} onChange={(e) => handleCellChange(row.id, 'input', e.target.value)} /></td>
                                    {/* Duration Cells */}
                                    {['q1', 'q2', 'q3', 'q4'].map(q => (
                                        <React.Fragment key={q}>
                                            <td><input className="f44-small-input" type="text" value={row[q].m1} onChange={(e) => handleCellChange(row.id, q, e.target.value, 'm1')} /></td>
                                            <td><input className="f44-small-input" type="text" value={row[q].m2} onChange={(e) => handleCellChange(row.id, q, e.target.value, 'm2')} /></td>
                                            <td><input className="f44-small-input" type="text" value={row[q].m3} onChange={(e) => handleCellChange(row.id, q, e.target.value, 'm3')} /></td>
                                        </React.Fragment>
                                    ))}
                                    <td><input type="text" value={row.output} onChange={(e) => handleCellChange(row.id, 'output', e.target.value)} /></td>
                                    <td className="no-print f44-center">
                                        <button className="f44-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f44-add-btn no-print" onClick={addRow}>+ Add Activity</button>
                </div>

                <div className="f44-bottom-disclaimer">
                    ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ :: <br />
                    PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
                </div>

                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form44;