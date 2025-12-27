import React, { useState, useEffect } from 'react';
import DocumentHeader from '../../DocumentHeader/DocumentHeader';
import FormFooter from '../../DocumentHeader/FormFooter';
import './Form21.css'; 

const Form21 = ({ onBack, editMode, existingData }) => {
    const [formState, setFormState] = useState({
        clearanceRows: Array(10).fill(null).map((_, i) => ({
            sn: i + 1, date: '', ncNo: '', dept: '', description: '', 
            startDate: '', finishDate: '', decision: '', result: '', dateClosed: ''
        }))
    });

    return (
        <div className="f21-page-wrapper">
            {/* SECTION 1: HEADER (Individual Box) */}
            <div className="f21-header-box">
                <DocumentHeader 
                    docTitle="NON-CONFORMITY CLEARANCE REPORT FORM" 
                    docNo="OF/DG/021" 
                    issueNo="1" 
                    pageInfo="Page 1 of 1"
                />
            </div>

            {/* SECTION 2: FORM BODY (Individual Box) */}
            <div className="f21-body-box">
                <div className="f21-watermark">APPROVED</div>
                <table className="f21-table">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="f21-w-sn">S/N</th>
                            <th rowSpan="2" className="f21-w-date">Date</th>
                            <th rowSpan="2" className="f21-w-nc">NC No.</th>
                            <th rowSpan="2" className="f21-w-dept">Dept/ Service</th>
                            <th rowSpan="2" className="f21-w-desc">NC Description</th>
                            <th colSpan="2">Root Cause Investigation</th>
                            <th rowSpan="2" className="f21-w-dec">Management Decision</th>
                            <th rowSpan="2" className="f21-w-res">Result</th>
                            <th rowSpan="2" className="f21-w-closed">Date Closed</th>
                        </tr>
                        <tr className="f21-sub-head">
                            <th>Start Date</th>
                            <th>Finish Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {formState.clearanceRows.map((row, index) => (
                            <tr key={index}>
                                <td>{row.sn}</td>
                                <td><input type="date" className="f21-in" /></td>
                                <td><input type="text" className="f21-in" /></td>
                                <td><input type="text" className="f21-in" /></td>
                                <td><textarea className="f21-tx" /></td>
                                <td><input type="date" className="f21-in" /></td>
                                <td><input type="date" className="f21-in" /></td>
                                <td><textarea className="f21-tx" /></td>
                                <td><input type="text" className="f21-in" /></td>
                                <td><input type="date" className="f21-in" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>

              
            </div>

            {/* FOOTER (No Box) */}
            <div className="f21-actions">
                <FormFooter onCancel={onBack} onSubmit={() => {}} />
            </div>
        </div>
    );
};

export default Form21;