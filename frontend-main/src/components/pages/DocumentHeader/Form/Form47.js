import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form47.css';

const Form47 = ({ onBack, submitting }) => {
    // Initializing with 10 rows as per the source document structure 
    const [rows, setRows] = useState(
        Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i,
            settledObjective: '',
            mou: '',
            plan: '',
            accomplishment: '',
            performance: '',
            mainActivities: '',
            description: ''
        }))
    );

    const handleRowChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { 
            id: Date.now(), 
            settledObjective: '', 
            mou: '', 
            plan: '', 
            accomplishment: '', 
            performance: '', 
            mainActivities: '', 
            description: '' 
        }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    return (
        <div className="f47-wrapper">
            <div className="f47-container-fixed">
                <DocumentHeader 
                    docTitle="QUALITY OBJECTIVE EVALUATION FORM" 
                    docNo="OF/DG/047" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f47-body-content">
                    <table className="f47-eval-table">
                        <thead>
                            {/* Headers include both Amharic and English as per source  */}
                            <tr>
                                <th style={{ width: '40px' }}>ተ.ቁ <br/> S.N</th>
                                <th style={{ width: '15%' }}>የተቀመጠ ዓላማ <br/> Setteled Objective</th>
                                <th style={{ width: '10%' }}>መለኪያ <br/> MoU</th>
                                <th style={{ width: '8%' }}>ዕቅድ <br/> Plan</th>
                                <th style={{ width: '10%' }}>ክንውን <br/> Accomplishment</th>
                                <th style={{ width: '10%' }}>አፈፃፀም(%) <br/> Performance (%)</th>
                                <th style={{ width: '20%' }}>የተከናወኑ ዋና ዋና ግቦች <br/> Main Performed Activities</th>
                                <th>ከዕቅድ በላይ/በታች የተከናወነበት ምክንያት <br/> Description for Over/Under Accomplishments Against Plan</th>
                                <th style={{ width: '40px' }} className="no-print"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={row.id}>
                                    <td className="f47-center">{index + 1}</td>
                                    <td><textarea value={row.settledObjective} onChange={(e) => handleRowChange(row.id, 'settledObjective', e.target.value)} /></td>
                                    <td><input type="text" value={row.mou} onChange={(e) => handleRowChange(row.id, 'mou', e.target.value)} /></td>
                                    <td><input type="text" value={row.plan} onChange={(e) => handleRowChange(row.id, 'plan', e.target.value)} /></td>
                                    <td><input type="text" value={row.accomplishment} onChange={(e) => handleRowChange(row.id, 'accomplishment', e.target.value)} /></td>
                                    <td><input type="text" value={row.performance} onChange={(e) => handleRowChange(row.id, 'performance', e.target.value)} /></td>
                                    <td><textarea value={row.mainActivities} onChange={(e) => handleRowChange(row.id, 'mainActivities', e.target.value)} /></td>
                                    <td><textarea value={row.description} onChange={(e) => handleRowChange(row.id, 'description', e.target.value)} /></td>
                                    <td className="no-print f47-center">
                                        <button className="f47-remove-btn" onClick={() => removeRow(row.id)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button className="f47-add-btn no-print" onClick={addRow}>+ Add Objective</button>
                </div>

                
                <FormFooter onCancel={onBack} onSubmit={() => console.log(rows)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form47;