import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form46.css';

const Form46 = ({ onBack, submitting }) => {
    const [meta, setMeta] = useState({ departmentName: '' });
    
    // Page 1 state: List of Objectives
    const [objectivesList, setObjectivesList] = useState(
        Array.from({ length: 5 }, (_, i) => ({ id: i + 1, text: '' }))
    );

    // Page 2 state: Planning Matrix
    const [rows, setRows] = useState(
        Array.from({ length: 6 }, (_, i) => ({
            id: Date.now() + i,
            qualityObjective: '',
            activity: '',
            resourceNeeded: '',
            dateOfRealization: '',
            monitoringEvaluation: '',
            responsibility: ''
        }))
    );

    const handleMetaChange = (e) => setMeta({ ...meta, departmentName: e.target.value });

    const handleListChange = (id, value) => {
        setObjectivesList(objectivesList.map(obj => obj.id === id ? { ...obj, text: value } : obj));
    };

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { 
            id: Date.now(), qualityObjective: '', activity: '', resourceNeeded: '', 
            dateOfRealization: '', monitoringEvaluation: '', responsibility: '' 
        }]);
    };

    return (
        <div className="f46-wrapper">
            <div className="f46-container-fixed">
                
                {/* PAGE 1 */}
                <div className="f46-page">
                    <DocumentHeader 
                        docTitle="QUALITY OBJECTIVE AND PLANNING TO ACHIEVE THEM" 
                        docNo="OF/DG/046" 
                        issueNo="1" 
                        pageInfo="Page 1 of 2" 
                    />
                    <div className="f46-body">
                        <div className="f46-dept-row">
                            <span>Department Name:</span>
                            <input type="text" className="f46-dash-input" value={meta.departmentName} onChange={handleMetaChange} />
                        </div>

                        <div className="f46-objectives-section">
                            {objectivesList.map((obj) => (
                                <div key={obj.id} className="f46-obj-item">
                                    <div className="f46-obj-label">Objective -{obj.id}</div>
                                    <div className="f46-obj-input-wrapper">
                                        <span className="f46-bullet">➤</span>
                                        <textarea 
                                            rows="2" 
                                            value={obj.text} 
                                            onChange={(e) => handleListChange(obj.id, e.target.value)} 
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="f46-page-footer-disclaimer">
                        ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ :: <br />
                        PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
                    </div>
                </div>

                <div className="f46-page-divider no-print">Page Break</div>

                {/* PAGE 2 */}
                <div className="f46-page">
                    <DocumentHeader 
                        docTitle="QUALITY OBJECTIVE AND PLANNING TO ACHIEVE THEM" 
                        docNo="OF/DG/046" 
                        issueNo="1" 
                        pageInfo="Page 2 of 2" 
                    />
                    <div className="f46-body">
                        <div className="f46-dept-row">
                            <span>Department Name:</span>
                            <input type="text" className="f46-dash-input" value={meta.departmentName} readOnly />
                        </div>

                        <table className="f46-table">
                            <thead>
                                <tr>
                                    <th>Quality Objectives</th>
                                    <th>Activity</th>
                                    <th>Resource needed</th>
                                    <th>Date Of realization</th>
                                    <th>Monitoring & Evaluation</th>
                                    <th>Responsibility</th>
                                    <th style={{ width: '40px' }} className="no-print"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row) => (
                                    <tr key={row.id}>
                                        <td><textarea value={row.qualityObjective} onChange={(e) => handleRowChange(row.id, 'qualityObjective', e.target.value)} /></td>
                                        <td><textarea value={row.activity} onChange={(e) => handleRowChange(row.id, 'activity', e.target.value)} /></td>
                                        <td><textarea value={row.resourceNeeded} onChange={(e) => handleRowChange(row.id, 'resourceNeeded', e.target.value)} /></td>
                                        <td><input type="text" value={row.dateOfRealization} onChange={(e) => handleRowChange(row.id, 'dateOfRealization', e.target.value)} /></td>
                                        <td><textarea value={row.monitoringEvaluation} onChange={(e) => handleRowChange(row.id, 'monitoringEvaluation', e.target.value)} /></td>
                                        <td><input type="text" value={row.responsibility} onChange={(e) => handleRowChange(row.id, 'responsibility', e.target.value)} /></td>
                                        <td className="no-print" style={{textAlign: 'center'}}>
                                            <button className="f46-remove-btn" onClick={() => setRows(rows.filter(r => r.id !== row.id))}>×</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <button className="f46-add-btn no-print" onClick={addRow}>+ Add Planning Row</button>
                    </div>
                    <div className="f46-page-footer-disclaimer">
                        ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ :: <br />
                        PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
                    </div>
                </div>

                <FormFooter onCancel={onBack} onSubmit={() => console.log({meta, objectivesList, rows})} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form46;