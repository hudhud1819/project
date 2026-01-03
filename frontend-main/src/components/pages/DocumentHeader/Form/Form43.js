import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form43.css';

const Form43 = ({ onBack, submitting }) => {
    const [formData, setFormData] = useState({
        reportNo: '',
        surveyPeriodFrom: '',
        surveyPeriodTo: '',
        totalQuestionnaires: '',
        characteristicsRatedLower: '',
        numReasonableComplaints: '',
        mostCommonComplaints: '',
        conclusion: '',
        taskForceLeader: { name: '', sig: '', date: '' },
        processOwner: { name: '', sig: '', date: '' }
    });

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNestedChange = (group, field, value) => {
        setFormData(prev => ({
            ...prev,
            [group]: { ...prev[group], [field]: value }
        }));
    };

    return (
        <div className="f43-wrapper">
            <div className="f43-container-fixed">
                <DocumentHeader 
                    docTitle="CUSTOMER SATISFACTION REPORT FORM" 
                    docNo="OF/DG/043" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1" 
                />

                <div className="f43-body-content">
                    {/* Survey Details Table */}
                    <table className="f43-main-table">
                        <tbody>
                            <tr>
                                <td className="f43-label-cell">Report No.</td>
                                <td style={{ width: '20%' }}><input type="text" value={formData.reportNo} onChange={(e) => handleChange('reportNo', e.target.value)} /></td>
                                <td className="f43-label-cell">Survey conducting period:</td>
                                <td colSpan="2">
                                    <div className="f43-period-box">
                                        From <input type="text" className="f43-period-input" value={formData.surveyPeriodFrom} onChange={(e) => handleChange('surveyPeriodFrom', e.target.value)} />
                                        to <input type="text" className="f43-period-input" value={formData.surveyPeriodTo} onChange={(e) => handleChange('surveyPeriodTo', e.target.value)} />
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td className="f43-label-cell">Total number of questionnaires sent:</td>
                                <td><input type="text" value={formData.totalQuestionnaires} onChange={(e) => handleChange('totalQuestionnaires', e.target.value)} /></td>
                                <td colSpan="3"></td>
                            </tr>
                            <tr>
                                <td className="f43-label-cell">Characteristics rated lower than the aimed value</td>
                                <td colSpan="4" className="f43-textarea-cell">
                                    <textarea rows="4" value={formData.characteristicsRatedLower} onChange={(e) => handleChange('characteristicsRatedLower', e.target.value)}></textarea>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan="5" className="f43-section-header">Customer Complaints</td>
                            </tr>
                            <tr>
                                <td className="f43-label-cell">The number of reasonable complaints:</td>
                                <td style={{ width: '15%' }}><input type="text" value={formData.numReasonableComplaints} onChange={(e) => handleChange('numReasonableComplaints', e.target.value)} /></td>
                                <td colSpan="3"></td>
                            </tr>
                            <tr>
                                <td colSpan="5" className="f43-section-header">Most common complaints</td>
                            </tr>
                            <tr>
                                <td colSpan="5" className="f43-textarea-cell">
                                    <textarea rows="4" value={formData.mostCommonComplaints} onChange={(e) => handleChange('mostCommonComplaints', e.target.value)}></textarea>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan="5" className="f43-section-header">Conclusion about customer satisfaction:</td>
                            </tr>
                            <tr>
                                <td colSpan="5" className="f43-textarea-cell">
                                    <div className="f43-note-prefix">Note: If the number of complaints exceeds the targeted value, ....</div>
                                    <textarea rows="4" value={formData.conclusion} onChange={(e) => handleChange('conclusion', e.target.value)}></textarea>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    {/* Signature Section */}
                    <div className="f43-sig-section">
                        <div className="f43-sig-column">
                            <div className="f43-sig-title">Task force team leader</div>
                            <div className="f43-sig-row">
                                <span>Name:</span>
                                <input type="text" className="f43-sig-dash" value={formData.taskForceLeader.name} onChange={(e) => handleNestedChange('taskForceLeader', 'name', e.target.value)} />
                            </div>
                            <div className="f43-sig-row">
                                <span>Sig.</span>
                                <input type="text" className="f43-sig-dash" value={formData.taskForceLeader.sig} onChange={(e) => handleNestedChange('taskForceLeader', 'sig', e.target.value)} />
                            </div>
                            <div className="f43-sig-row">
                                <span>Date</span>
                                <input type="text" className="f43-sig-dash" value={formData.taskForceLeader.date} onChange={(e) => handleNestedChange('taskForceLeader', 'date', e.target.value)} />
                            </div>
                        </div>

                        <div className="f43-sig-column">
                            <div className="f43-sig-title">Process Owner</div>
                            <div className="f43-sig-row">
                                <span>Name:</span>
                                <input type="text" className="f43-sig-dash" value={formData.processOwner.name} onChange={(e) => handleNestedChange('processOwner', 'name', e.target.value)} />
                            </div>
                            <div className="f43-sig-row">
                                <span>Sig.</span>
                                <input type="text" className="f43-sig-dash" value={formData.processOwner.sig} onChange={(e) => handleNestedChange('processOwner', 'sig', e.target.value)} />
                            </div>
                            <div className="f43-sig-row">
                                <span>Date:</span>
                                <input type="text" className="f43-sig-dash" value={formData.processOwner.date} onChange={(e) => handleNestedChange('processOwner', 'date', e.target.value)} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="f43-bottom-disclaimer">
                    ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ :: <br />
                    PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
                </div>

                <FormFooter onCancel={onBack} onSubmit={() => console.log(formData)} isSubmitting={submitting} />
            </div>
        </div>
    );
};

export default Form43;