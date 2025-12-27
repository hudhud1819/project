import React, { useState } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form25.css';

const Form25 = ({ onBack }) => {
    const [formState, setFormState] = useState({
        department: '',
        entries: Array(5).fill(null).map((_, i) => ({
            sn: i + 1,
            orgDept: '',
            name: '',
            city: '',
            phone: '',
            service: '',
            nature: '',
            subDate: '',
            decision: '',
            decDate: '',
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
            orgDept: '', name: '', city: '', phone: '',
            service: '', nature: '', subDate: '',
            decision: '', decDate: '', remark: ''
        };
        setFormState({ ...formState, entries: [...formState.entries, newRow] });
    };

    return (
        <div className="f25-page-container">
            {/* Strict 1200px Wrapper */}
            <div className="f25-fixed-layout">
                
                {/* Header Section */}
                <div className="f25-header-wrapper">
                    <DocumentHeader 
                        docTitle="የደንበኞች ቅሬታ መፍቻ ቅጽ" 
                        docNo="OF/DG/025" 
                        issueNo="1" 
                        pageInfo="Page 1 of 1"
                    />
                </div>

                {/* Form Body Section */}
                <div className="f25-body-wrapper">
                    <div className="f25-input-section">
                        <label>የስራ ክፍል</label>
                        <input 
                            type="text" 
                            className="f25-dotted-line" 
                            onChange={(e) => setFormState({...formState, department: e.target.value})}
                        />
                    </div>

                    <table className="f25-table">
                        <thead>
                            <tr>
                                <th rowSpan="2">ተ.ቁ</th>
                                <th rowSpan="2">ተቋም/የስራ ክፍል</th>
                                <th rowSpan="2">የቅሬታ አቅራቢው ስም</th>
                                <th colSpan="2">አድራሻ</th>
                                <th rowSpan="2">ቅሬታ የቀረበበት አገልግሎት/ምርት</th>
                                <th rowSpan="2">የቀረበው ቅሬታ</th>
                                <th rowSpan="2">ቅሬታ የቀረበበት ቀን</th>
                                <th rowSpan="2">ቅሬታውን በማጣራት የተሰጠ ውሳኔ</th>
                                <th rowSpan="2">ውሳኔ የተሰጠበት ቀን</th>
                                <th rowSpan="2">ምርመራ</th>
                            </tr>
                            <tr className="f25-sub-head">
                                <th>ከተማ</th>
                                <th>ስልክ ቁጥር</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formState.entries.map((row, index) => (
                                <tr key={index}>
                                    <td>{row.sn}</td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'orgDept', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'name', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'city', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'phone', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'service', e.target.value)} /></td>
                                    <td><textarea onChange={(e) => handleEntryChange(index, 'nature', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'subDate', e.target.value)} /></td>
                                    <td><textarea onChange={(e) => handleEntryChange(index, 'decision', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'decDate', e.target.value)} /></td>
                                    <td><input type="text" onChange={(e) => handleEntryChange(index, 'remark', e.target.value)} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <button type="button" className="f25-add-row" onClick={addRow}>+ Add Row</button>

                    <div className="f25-approval-block">
                        <div className="f25-sig-row"><span>ያረጋገጠው ሃላፊ ስም</span> <input type="text" className="f25-sig-input" /></div>
                        <div className="f25-sig-row"><span>ፊርማ</span> <input type="text" className="f25-sig-input" /></div>
                        <div className="f25-sig-row"><span>ቀን</span> <input type="text" className="f25-sig-input" /></div>
                    </div>

                </div>

                <div className="f25-actions">
                    <FormFooter onBack={onBack} onSubmit={() => console.log(formState)} />
                </div>
            </div>
        </div>
    );
};

export default Form25;