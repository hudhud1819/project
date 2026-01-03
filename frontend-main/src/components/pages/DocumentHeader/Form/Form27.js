import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form27.css';

const Form27 = ({ onBack }) => {
    // Initializing with 5 rows and the specific Form 27 columns
    const [formState, setFormState] = useState({
        directorateName: '',
        entries: Array(5).fill(null).map((_, i) => ({
            sn: i + 1,
            docTitle: '',
            docNo: '',
            copyNo: '',
            issuedTo: '',
            issuedDate: '',
            sign: '',
            returnedDate: '',
            remark: ''
        }))
    });

    const handleEntryChange = (index, field, value) => {
        const updatedEntries = [...formState.entries];
        updatedEntries[index][field] = value;
        setFormState({ ...formState, entries: updatedEntries });
    };

    const addRow = () => {
        const newRow = {
            sn: formState.entries.length + 1,
            docTitle: '', docNo: '', copyNo: '', issuedTo: '',
            issuedDate: '', sign: '', returnedDate: '', remark: ''
        };
        setFormState({ ...formState, entries: [...formState.entries, newRow] });
    };

    const removeRow = (index) => {
        const updatedEntries = formState.entries
            .filter((_, i) => i !== index)
            .map((entry, i) => ({ ...entry, sn: i + 1 }));
        setFormState({ ...formState, entries: updatedEntries });
    };

    return (
        <div className="f27-page-container">
            <div className="f27-fixed-layout">
                
                {/* Header Section */}
                <div className="f27-header-border">
                    <DocumentHeader 
                        docTitle="DOCUMENT DISTRIBUTION LIST FORM" 
                        docNo="OF/DG/027" 
                        issueNo="1" 
                        pageInfo="Page 1 of 1"
                    />
                </div>

                {/* Body Section */}
                
                    <div className="f27-top-input">
                        <label>Directorate/Centre Name:</label>
                        <input 
                            type="text" 
                            className="f27-underline" 
                            onChange={(e) => setFormState({...formState, directorateName: e.target.value})}
                        />
                    </div>

                    <table className="f27-distribution-table">
                        <thead>
                            <tr>
                                <th>S. N</th>
                                <th>Document Title</th>
                                <th>Doc. No</th>
                                <th>Copy No</th>
                                <th>Issued To</th>
                                <th>Issued date</th>
                                <th>Sign.</th>
                                <th>Returned date</th>
                                <th>Remark</th>
                                <th className="f27-x-column">X</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formState.entries.map((row, index) => (
                                <tr key={index}>
                                    <td>{row.sn}</td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'docTitle', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'docNo', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'copyNo', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'issuedTo', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'issuedDate', e.target.value)} /></td>
                                    <td><input type="text" disabled /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'returnedDate', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'remark', e.target.value)} /></td>
                                    <td className="f27-x-cell">
                                        <button type="button" className="f27-remove-btn" onClick={() => removeRow(index)}>×</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="f27-btn-wrapper">
                        <button type="button" className="f27-add-btn" onClick={addRow}>+ Add Row</button>
                    </div>

              

                <div className="f27-footer-actions">
                    <FormFooter onBack={onBack} onSubmit={() => console.log(formState)} />
                </div>
            </div>
        </div>
    );
};

export default Form27;