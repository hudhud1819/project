import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form48.css';

const Form48 = ({ onBack, submitting }) => {
    const [headerData, setHeaderData] = useState({
        courseTitle: '',
        duration: '',
        targetGroup: ''
    });

    const [rows, setRows] = useState(
        Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            fullNameAmharic: '',
            fullNameEnglish: '',
            sex: '',
            days: Array(5).fill({ morning: '', afternoon: '' })
        }))
    );

    const handleHeaderChange = (e) => {
        setHeaderData({ ...headerData, [e.target.name]: e.target.value });
    };

    const handleRowDataChange = (rowId, field, value) => {
        setRows(rows.map(row => row.id === rowId ? { ...row, [field]: value } : row));
    };

    const handleAttendanceChange = (rowId, dayIndex, session, value) => {
        setRows(rows.map(row => {
            if (row.id === rowId) {
                const newDays = [...row.days];
                newDays[dayIndex] = { ...newDays[dayIndex], [session]: value };
                return { ...row, days: newDays };
            }
            return row;
        }));
    };

    const addRow = () => {
        setRows([...rows, {
            id: Date.now(),
            fullNameAmharic: '',
            fullNameEnglish: '',
            sex: '',
            days: Array(5).fill({ morning: '', afternoon: '' })
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f48-wrapper">
            <div className="f48-container-fixed">
                <DocumentHeader 
                    docTitle="TRAINEE ATTENDANCE FORM" 
                    docNo="OF/DG/048" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f48-body-content">
                    {/* Top Metadata Section with Dashed Lines [cite: 2, 3, 4] */}
                    <div className="f48-meta-section">
                        <div className="f48-meta-row">
                            <span>የኮርሱ ርዕስ/ Course Title:</span>
                            <div className="f48-dashed-wrapper">
                                <input type="text" name="courseTitle" onChange={handleHeaderChange} />
                                <div className="f48-line"></div>
                            </div>
                        </div>
                        <div className="f48-meta-row">
                            <span>ኮርሱ የሚወስደው ጊዜ/ Course Duration:</span>
                            <div className="f48-dashed-wrapper">
                                <input type="text" name="duration" onChange={handleHeaderChange} />
                                <div className="f48-line"></div>
                            </div>
                        </div>
                        <div className="f48-meta-row">
                            <span>ኮርሱን የሚወስደው ቡድን/ Target Group:</span>
                            <div className="f48-dashed-wrapper">
                                <input type="text" name="targetGroup" onChange={handleHeaderChange} />
                                <div className="f48-line"></div>
                            </div>
                        </div>
                    </div>

                    <table className="f48-attendance-table">
                        <thead>
                            <tr>
                                <th rowSpan="3" style={{ width: '45px' }}>ተ.ቁ <br/> S.N</th>
                                {/* Separated Name Columns  */}
                                <th rowSpan="3" style={{ width: '180px' }}>ሙሉ ስም</th>
                                <th rowSpan="3" style={{ width: '180px' }}>Full Name</th>
                                <th rowSpan="3" style={{ width: '60px' }}>ፆታ <br/> sex</th>
                                <th colSpan="10">ፊርማ / Signature </th>
                                <th rowSpan="3" className="no-print" style={{ width: '40px' }}></th>
                            </tr>
                            <tr>
                                <th colSpan="2">ቀን 1</th>
                                <th colSpan="2">ቀን 2</th>
                                <th colSpan="2">ቀን 3</th>
                                <th colSpan="2">ቀን 4</th>
                                <th colSpan="2">ቀን 5</th>
                            </tr>
                            <tr className="f48-session-header">
                                {Array(5).fill(0).map((_, i) => (
                                    <React.Fragment key={i}>
                                        <th>ጠዋት <br/> MR</th>
                                        <th>ከሰዓት <br/> AN</th>
                                    </React.Fragment>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="f48-center">{index + 1}</td>
                                    <td><input type="text" value={row.fullNameAmharic} onChange={(e) => handleRowDataChange(row.id, 'fullNameAmharic', e.target.value)} /></td>
                                    <td><input type="text" value={row.fullNameEnglish} onChange={(e) => handleRowDataChange(row.id, 'fullNameEnglish', e.target.value)} /></td>
                                    <td><input type="text" className="f48-center" value={row.sex} onChange={(e) => handleRowDataChange(row.id, 'sex', e.target.value)} /></td>
                                    {row.days.map((day, i) => (
                                        <React.Fragment key={i}>
                                            <td><input type="text" onChange={(e) => handleAttendanceChange(row.id, i, 'morning', e.target.value)} /></td>
                                            <td><input type="text" onChange={(e) => handleAttendanceChange(row.id, i, 'afternoon', e.target.value)} /></td>
                                        </React.Fragment>
                                    ))}
                                    <td className="no-print f48-center">
                                        <button className="f48-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f48-add-btn no-print" onClick={addRow}>+ Add Trainee</button>

                    {/* Bottom Signature Section [cite: 6] */}
                    <div className="f48-signature-section">
                        <div className="f48-sig-box">
                            <span>Training Coordinator's Signature:</span>
                            <div className="f48-dashed-wrapper">
                                <input type="text" />
                                <div className="f48-line"></div>
                            </div>
                        </div>
                        <div className="f48-sig-box">
                            <span>Date (YY/MM/DD): [cite: 7]</span>
                            <div className="f48-dashed-wrapper">
                                <input type="text" />
                                <div className="f48-line"></div>
                            </div>
                        </div>
                    </div>

                    <div className="f48-footer-note">
                        Note &nbsp;&nbsp;&nbsp; MR: Morning [cite: 8]<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; AN: Afternoon [cite: 9]
                    </div>
                </div>

                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form48;