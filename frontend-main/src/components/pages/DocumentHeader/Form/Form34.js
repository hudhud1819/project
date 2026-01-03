import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form34.css';

const Form34 = ({ onBack, submitting }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [formData, setFormData] = useState({
        decision: '', identifiedRisk: '', compiledBy: '', date: '',
        analysisWithout: { likelihood: '', consequence: '', riskLevel: '' },
        existingControls: '',
        analysisWith: { likelihood: '', consequence: '', riskLevel: '' },
        riskAcceptanceA: '', reasonsA: '',
        treatmentOptions: '',
        preferredOption: { text: '', description: '', reasons: '' },
        analysisPreferred: { likelihood: '', consequence: '', riskLevel: '' },
        riskAcceptanceB: '', reasonsB: '',
        personToImplement: '', timeFrame: '', monitorTreatment: '', reviewTimeFrame: '',
        name: '', sigDate: '', signature: ''
    });

    const handleChange = (field, value, section = null) => {
        if (section) {
            setFormData(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }));
        } else {
            setFormData(prev => ({ ...prev, [field]: value }));
        }
    };

    return (
        <div className="f34-container">
            <div className="f34-master-layout">
                <DocumentHeader 
                    docTitle="RISK EVALUATION FORM" 
                    docNo="OF/DG/034" 
                    issueNo="1" 
                    pageInfo={`Page ${currentPage} of 2`} 
                />

                <div className="f34-body-content">
                    {currentPage === 1 ? (
                        <div className="f34-page">
                            <div className="f34-instruction">(Complete one for each identified risk)</div>
                            
                            {/* Metadata Grid */}
                            <table className="f34-header-grid">
                                <tbody>
                                    <tr>
                                        <td className="f34-label-cell">Decision:</td>
                                        <td><input type="text" value={formData.decision} onChange={(e) => handleChange('decision', e.target.value)} /></td>
                                        <td className="f34-label-cell">Compiled By:</td>
                                        <td><input type="text" value={formData.compiledBy} onChange={(e) => handleChange('compiledBy', e.target.value)} /></td>
                                    </tr>
                                    <tr>
                                        <td className="f34-label-cell">Identified Risk:</td>
                                        <td><textarea value={formData.identifiedRisk} onChange={(e) => handleChange('identifiedRisk', e.target.value)} /></td>
                                        <td className="f34-label-cell">Date:</td>
                                        <td style={{ verticalAlign: 'middle' }}><input type="date" value={formData.date} onChange={(e) => handleChange('date', e.target.value)} /></td>
                                    </tr>
                                </tbody>
                            </table>

                            <div className="f34-section-title">PART A</div>
                            
                            {/* Analysis Without Controls */}
                            <table className="f34-table">
                                <thead>
                                    <tr>
                                        <th style={{ width: '30%' }}>Analysis of Risk Without Controls</th>
                                        <th style={{ width: '23%' }}>Likelihood</th>
                                        <th style={{ width: '23%' }}>Consequence</th>
                                        <th>Risk Level</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td></td>
                                        <td><input type="text" value={formData.analysisWithout.likelihood} onChange={(e) => handleChange('likelihood', e.target.value, 'analysisWithout')} /></td>
                                        <td><input type="text" value={formData.analysisWithout.consequence} onChange={(e) => handleChange('consequence', e.target.value, 'analysisWithout')} /></td>
                                        <td><input type="text" value={formData.analysisWithout.riskLevel} onChange={(e) => handleChange('riskLevel', e.target.value, 'analysisWithout')} /></td>
                                    </tr>
                                    <tr>
                                        <td className="f34-label-cell">Description of Any Existing Controls</td>
                                        <td colSpan="3"><textarea value={formData.existingControls} onChange={(e) => handleChange('existingControls', e.target.value)} /></td>
                                    </tr>
                                </tbody>
                            </table>

                            {/* Analysis With Controls */}
                            <table className="f34-table" style={{ marginTop: '-1px' }}>
                                <thead>
                                    <tr>
                                        <th style={{ width: '30%' }}>Analysis of Risk with Existing Controls</th>
                                        <th style={{ width: '23%' }}>Likelihood</th>
                                        <th style={{ width: '23%' }}>Consequence</th>
                                        <th>Risk Level</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td></td>
                                        <td><input type="text" value={formData.analysisWith.likelihood} onChange={(e) => handleChange('likelihood', e.target.value, 'analysisWith')} /></td>
                                        <td><input type="text" value={formData.analysisWith.consequence} onChange={(e) => handleChange('consequence', e.target.value, 'analysisWith')} /></td>
                                        <td><input type="text" value={formData.analysisWith.riskLevel} onChange={(e) => handleChange('riskLevel', e.target.value, 'analysisWith')} /></td>
                                    </tr>
                                    <tr>
                                        <td className="f34-label-cell">Risk Acceptance</td>
                                        <td colSpan="2" className="f34-checkbox-group">
                                            {['Accepted', 'Accepted with Existing Controls', 'Not Accepted', 'Not Accepted – Explore Treatment Options (complete Part B – see over page)'].map(opt => (
                                                <label key={opt}><input type="checkbox" checked={formData.riskAcceptanceA === opt} onChange={() => handleChange('riskAcceptanceA', opt)} /> {opt}</label>
                                            ))}
                                        </td>
                                        <td>
                                            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Reasons:</div>
                                            <textarea value={formData.reasonsA} onChange={(e) => handleChange('reasonsA', e.target.value)} />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <button className="f34-page-btn" onClick={() => setCurrentPage(2)}>Next Page (Part B) →</button>
                        </div>
                    ) : (
                        <div className="f34-page">
                            <div className="f34-section-title">PART B</div>
                            <table className="f34-table">
                                <tbody>
                                    <tr>
                                        <td className="f34-label-cell" style={{ width: '30%' }}>Identify Possible Treatment Options</td>
                                        <td colSpan="3"><textarea value={formData.treatmentOptions} onChange={(e) => handleChange('treatmentOptions', e.target.value)} /></td>
                                    </tr>
                                    <tr className="f34-sub-header">
                                        <td>Preferred Treatment Option</td>
                                        <td>Description</td>
                                        <td colSpan="2">Reasons:</td>
                                    </tr>
                                    <tr>
                                        <td><textarea value={formData.preferredOption.text} onChange={(e) => handleChange('text', e.target.value, 'preferredOption')} /></td>
                                        <td><textarea value={formData.preferredOption.description} onChange={(e) => handleChange('description', e.target.value, 'preferredOption')} /></td>
                                        <td colSpan="2"><textarea value={formData.preferredOption.reasons} onChange={(e) => handleChange('reasons', e.target.value, 'preferredOption')} /></td>
                                    </tr>
                                    <tr className="f34-sub-header">
                                        <td>Analysis of Risk with Preferred Treatment Option</td>
                                        <td>Likelihood</td>
                                        <td>Consequence</td>
                                        <td>Risk Level</td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td><input type="text" value={formData.analysisPreferred.likelihood} onChange={(e) => handleChange('likelihood', e.target.value, 'analysisPreferred')} /></td>
                                        <td><input type="text" value={formData.analysisPreferred.consequence} onChange={(e) => handleChange('consequence', e.target.value, 'analysisPreferred')} /></td>
                                        <td><input type="text" value={formData.analysisPreferred.riskLevel} onChange={(e) => handleChange('riskLevel', e.target.value, 'analysisPreferred')} /></td>
                                    </tr>
                                    <tr>
                                        <td className="f34-label-cell">Risk Acceptance</td>
                                        <td colSpan="2" className="f34-checkbox-group">
                                            {['Accepted', 'Not Accepted'].map(opt => (
                                                <label key={opt}><input type="checkbox" checked={formData.riskAcceptanceB === opt} onChange={() => handleChange('riskAcceptanceB', opt)} /> {opt}</label>
                                            ))}
                                        </td>
                                        <td>
                                            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Reasons:</div>
                                            <textarea value={formData.reasonsB} onChange={(e) => handleChange('reasonsB', e.target.value)} />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>

                            {/* Bottom Implementation Section */}
                            <div className="f34-bottom-grid">
                                {['Person to Implement Treatment', 'Time Frame for Implementation', 'Monitor Treatment', 'Time Frame for Review of Risk'].map((label, idx) => (
                                    <div className="f34-info-row" key={idx}>
                                        <label>{label}</label>
                                        <input type="text" />
                                    </div>
                                ))}
                            </div>

                            {/* Signatures */}
                            <div className="f34-signature-box">
                                <div className="f34-sig-line">Name ___________________________</div>
                                <div className="f34-sig-line">Date ___________________________</div>
                                <div className="f34-sig-line">Signature ________________________</div>
                            </div>
                            
                            <button className="f34-page-btn" onClick={() => setCurrentPage(1)}>← Back to Page 1</button>
                        </div>
                    )}
                </div>

                <div style={{ marginTop: '30px' }}>
                    <FormFooter onCancel={onBack} onSubmit={() => console.log(formData)} isSubmitting={submitting} />
                </div>
            </div>
        </div>
    );
};

export default Form34;