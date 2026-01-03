import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form36.css';

const Form36 = ({ onBack, submitting }) => {
    // Starts with 5 Risk Entries as requested
    const [entries, setEntries] = useState(
        Array.from({ length: 1 }, (_, i) => ({
            id: Date.now() + i,
            dateIdentified: '',
            targetCompletion: '',
            description: '',
            riskType: '',
            likelihood: '',
            severity: '',
            countermeasures: '',
            owner: '',
            statusBefore: '',
            statusAfterExisting: '',
            statusAfterFuture: ''
        }))
    );

    const handleFieldChange = (id, field, value) => {
        setEntries(entries.map(e => e.id === id ? { ...e, [field]: value } : e));
    };

    const addEntry = () => {
        setEntries([...entries, { 
            id: Date.now(), dateIdentified: '', targetCompletion: '', description: '', 
            riskType: '', likelihood: '', severity: '', countermeasures: '', 
            owner: '', statusBefore: '', statusAfterExisting: '', statusAfterFuture: '' 
        }]);
    };

    const removeEntry = (id) => {
        if (entries.length > 1) {
            setEntries(entries.filter(e => e.id !== id));
        }
    };

    return (
        <div className="f36-wrapper">
            <div className="f36-container-fixed">
                <DocumentHeader 
                    docTitle="RISK REGISTRATION FORM" 
                    docNo="OF/DG/036" 
                    issueNo="1" 
                    pageInfo="Page 1 of 2" 
                />

                <div className="f36-body-content">
                    {entries.map((entry, index) => (
                        <div key={entry.id} className="f36-block-wrapper">
                            {/* Action Header for managing entries */}
                            <div className="f36-entry-controls no-print">
                                <span>Risk Entry #{index + 1}</span>
                                <button className="f36-remove-btn" onClick={() => removeEntry(entry.id)}>×</button>
                            </div>

                            <table className="f36-master-table">
                                <tbody>
                                    {/* 1. Dates */}
                                    <tr>
                                        <td className="f36-num">1</td>
                                        <td className="f36-side-label">Dates</td>
                                        <td className="f36-main-cell">
                                            <div className="f36-inner-row">
                                                <div className="f36-inner-label">Risk identified or modified</div>
                                                <div className="f36-inner-input">
                                                    <input type="text" placeholder="DD/MM/YY" value={entry.dateIdentified} onChange={(e) => handleFieldChange(entry.id, 'dateIdentified', e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="f36-inner-row border-top">
                                                <div className="f36-inner-label">Target and completion</div>
                                                <div className="f36-inner-input">
                                                    <input type="text" placeholder="DD/MM/YY" value={entry.targetCompletion} onChange={(e) => handleFieldChange(entry.id, 'targetCompletion', e.target.value)} />
                                                </div>
                                            </div>
                                        </td>
                                    </tr>

                                    {/* 2. Description */}
                                    <tr>
                                        <td className="f36-num">2</td>
                                        <td className="f36-side-label">Description of the risk</td>
                                        <td className="f36-main-cell"><textarea value={entry.description} onChange={(e) => handleFieldChange(entry.id, 'description', e.target.value)} /></td>
                                    </tr>

                                    {/* 3. Risk Type */}
                                    <tr>
                                        <td className="f36-num">3</td>
                                        <td className="f36-side-label">Risk type</td>
                                        <td className="f36-main-cell"><textarea value={entry.riskType} onChange={(e) => handleFieldChange(entry.id, 'riskType', e.target.value)} /></td>
                                    </tr>

                                    {/* 4. Likelihood */}
                                    <tr>
                                        <td className="f36-num">4</td>
                                        <td className="f36-side-label">Likelihood of occurrence</td>
                                        <td className="f36-main-cell"><textarea value={entry.likelihood} onChange={(e) => handleFieldChange(entry.id, 'likelihood', e.target.value)} /></td>
                                    </tr>

                                    {/* 5. Severity */}
                                    <tr>
                                        <td className="f36-num">5</td>
                                        <td className="f36-side-label">Severity of the effect</td>
                                        <td className="f36-main-cell"><textarea value={entry.severity} onChange={(e) => handleFieldChange(entry.id, 'severity', e.target.value)} /></td>
                                    </tr>

                                    {/* 6. Countermeasures */}
                                    <tr>
                                        <td className="f36-num">6</td>
                                        <td className="f36-side-label">Countermeasures</td>
                                        <td className="f36-main-cell"><textarea value={entry.countermeasures} onChange={(e) => handleFieldChange(entry.id, 'countermeasures', e.target.value)} /></td>
                                    </tr>

                                    {/* 7. Owner */}
                                    <tr>
                                        <td className="f36-num">7</td>
                                        <td className="f36-side-label">Owner</td>
                                        <td className="f36-main-cell"><input type="text" value={entry.owner} onChange={(e) => handleFieldChange(entry.id, 'owner', e.target.value)} /></td>
                                    </tr>

                                    {/* 8. Risk Status */}
                                    <tr>
                                        <td className="f36-num">8</td>
                                        <td className="f36-side-label">Risk Status</td>
                                        <td className="f36-main-cell">
                                            <div className="f36-inner-row">
                                                <div className="f36-inner-label">Before existing mitigation</div>
                                                <div className="f36-inner-input"><input type="text" value={entry.statusBefore} onChange={(e) => handleFieldChange(entry.id, 'statusBefore', e.target.value)} /></div>
                                            </div>
                                            <div className="f36-inner-row border-top">
                                                <div className="f36-inner-label">After existing mitigation</div>
                                                <div className="f36-inner-input"><input type="text" value={entry.statusAfterExisting} onChange={(e) => handleFieldChange(entry.id, 'statusAfterExisting', e.target.value)} /></div>
                                            </div>
                                            <div className="f36-inner-row border-top">
                                                <div className="f36-inner-label">After future mitigation</div>
                                                <div className="f36-inner-input"><input type="text" value={entry.statusAfterFuture} onChange={(e) => handleFieldChange(entry.id, 'statusAfterFuture', e.target.value)} /></div>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    ))}

                   

                    <div className="f36-compiled-by">
                        <div>Compiled by: __________________________</div>
                        <div>Signature: ___________________________</div>
                    </div>
                </div>

                <FormFooter onCancel={onBack} onSubmit={() => console.log(entries)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form36;