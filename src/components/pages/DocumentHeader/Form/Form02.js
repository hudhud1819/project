import React, { useState } from 'react';
// Assuming the path is ../../DocumentHeader/DocumentHeader relative to the Form/ folder
import DocumentHeader from '../../DocumentHeader/DocumentHeader'; 
import './Form.css'; // Import the shared CSS for form body and inputs

const Form02_Approval = () => {
  // Initialize State for all fillable fields unique to this form
  const [formState, setFormState] = useState({
    assignmentDate: '',
    docTitle1: '',
    docNumber1: '',
    requesterName: '',
    requesterSignature: '',
    requesterDate: '',

    approvalNotes: '',

    // State for the Part 2 registration table (using an array of objects)
    registrationList: [
      { sn: 1, function: '', docTitle: '', docNo: '', copies: '' },
      { sn: 2, function: '', docTitle: '', docNo: '', copies: '' },
      // Add more rows as needed
    ],
  });

  // Universal change handler function
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handler for changes within the registration table (Part 2)
  const handleListChange = (index, field, value) => {
    const newList = [...formState.registrationList];
    newList[index][field] = value;
    setFormState(prevState => ({
      ...prevState,
      registrationList: newList,
    }));
  };

  return (
    <div className="document-container">
      
      {/* ========================================================================= */}
      {/* 1. DOCUMENT HEADER (USING REUSABLE COMPONENT)                             */}
      {/* (Details based on OF/DG/002 content)                                      */}
      {/* ========================================================================= */}
      <DocumentHeader 
        docTitle="DOCUMENT APPROVAL REQUEST FORM" 
        docNo="OF/DG/002" 
        issueNo="1" 
        pageInfo="Page 1 of 1"
      />

      {/* ========================================================================= */}
      {/* 2. FORM BODY - PART 1 (REQUESTER)                                         */}
      {/* ========================================================================= */}
      <div className="form-body-container">
          
        <div className="part-section part-1">
          <div className="part-header">PART 1: TO BE COMPLETED BY THE REQUESTER</div>

          {/* Introductory Text and Dated Field */}
          <div className="form-row-group" style={{padding: '10px', borderBottom: '1px solid black'}}>
              <p style={{margin: 0, fontSize: '14px', lineHeight: '1.4'}}>
                In accordance with the previous assignment dated 
                <input 
                  type="text" 
                  className="field-input" 
                  style={{width: '250px', marginLeft: '5px', borderBottom: '1px solid black'}}
                  value={formState.assignmentDate} 
                  onChange={handleChange} 
                  name="assignmentDate" 
                />
                [cite_start], I am submitting the following documents for your approval. [cite: 1]
              </p>
          </div>
          
          {/* Document Title and Document Number Table */}
          <table className="form-table numbered-fields-table" style={{border: 'none', margin: 0}}>
            <tbody>
                <tr>
                    [cite_start]<td className="numbered-label" style={{width: '200px', borderLeft: 'none'}}>Document Title: [cite: 2]</td>
                    <td className="large-input-cell">
                        <input type="text" className="field-input large-input" value={formState.docTitle1} onChange={handleChange} name="docTitle1" />
                    </td>
                </tr>
                <tr>
                    [cite_start]<td className="numbered-label" style={{width: '200px', borderLeft: 'none'}}>Document Number: [cite: 2]</td>
                    <td className="large-input-cell">
                        <input type="text" className="field-input large-input" value={formState.docNumber1} onChange={handleChange} name="docNumber1" />
                    </td>
                </tr>
            </tbody>
          </table>

          {/* Signature Block (Name, Signature, Date - Aligned Right) */}
          <table className="form-table numbered-fields-table">
            <tbody>
                <tr className="signature-row">
                    {/* colSpan=2 to span the width of the main content */}
                    <td colSpan="2"> 
                        <div className="signature-block" style={{justifyContent: 'flex-end'}}>
                            
                            [cite_start]{/* Signature field is included in this form [cite: 2] */}
                            <div className="signature-field">
                                [cite_start]<span className="field-label">Name: [cite: 2]</span>
                                <input type="text" className="signature-line" value={formState.requesterName} onChange={handleChange} name="requesterName" />
                            </div>
                            <div className="signature-field">
                                [cite_start]<span className="field-label">Signature: [cite: 2]</span>
                                <input type="text" className="signature-line" value={formState.requesterSignature} onChange={handleChange} name="requesterSignature" />
                            </div>
                            <div className="signature-field">
                                [cite_start]<span className="field-label">Date: [cite: 2]</span>
                                <input type="date" className="signature-line" value={formState.requesterDate} onChange={handleChange} name="requesterDate" />
                            </div>
                        </div>
                    </td>
                </tr>
            </tbody>
          </table>
        </div>

        {/* ========================================================================= */}
        {/* 3. FORM BODY - PART 2 (APPROVER)                                          */}
        {/* ========================================================================= */}
        <div className="part-section part-2" style={{marginTop: '20px'}}>
          <div className="part-header">PART 2: TO BE COMPLETED BY THE PERSON WHO IS AUTHORIZED TO APPROVE DOCUMENTS</div>
          
          {/* Review and Approval Notes Textarea */}
          <table className="form-table numbered-fields-table" style={{border: 'none', margin: 0}}>
            <tbody>
                <tr>
                    <td className="numbered-label justification-field-label" style={{borderLeft: 'none', verticalAlign: 'top', paddingTop: '15px', width: '250px'}}>
                        [cite_start]Review and approval notes: [cite: 2]
                    </td>
                    <td className="large-input-cell justification-field-cell" style={{borderRight: 'none'}}>
                        <textarea className="field-input large-input tall-input" value={formState.approvalNotes} onChange={handleChange} name="approvalNotes" />
                    </td>
                </tr>
            </tbody>
          </table>

          {/* Quality Representative Instruction */}
          <div style={{padding: '10px 10px 5px 10px', fontSize: '14px', borderBottom: '1px solid black'}}>
              <p style={{fontWeight: 'bold', margin: '0 0 5px 0'}}>To: The Quality Representative:</p>
              <p style={{margin: 0}}>
                [cite_start]Please register and issue the aforementioned documents to the following function(s) / person(s) [cite: 2]
              </p>
          </div>

          {/* Document Registration Table */}
          <table className="form-table" style={{margin: 0, border: 'none'}}>
              <thead>
                  <tr>
                      [cite_start]<th style={{width: '50px', border: '1px solid black'}}>S/N [cite: 2]</th>
                      [cite_start]<th style={{width: '150px', border: '1px solid black'}}>Function [cite: 2]</th>
                      [cite_start]<th style={{width: '300px', border: '1px solid black'}}>Document Title [cite: 2]</th>
                      [cite_start]<th style={{width: '200px', border: '1px solid black'}}>Document No. [cite: 2]</th>
                      [cite_start]<th style={{width: '100px', border: '1px solid black'}}>Number of Copies [cite: 2]</th>
                  </tr>
              </thead>
              <tbody>
                  {formState.registrationList.map((item, index) => (
                      <tr key={index}>
                          <td style={{textAlign: 'center', border: '1px solid black'}}>{item.sn}</td>
                          <td style={{border: '1px solid black', padding: 0}}>
                              <input type="text" className="field-input large-input" value={item.function} onChange={(e) => handleListChange(index, 'function', e.target.value)} />
                          </td>
                          <td style={{border: '1px solid black', padding: 0}}>
                              <input type="text" className="field-input large-input" value={item.docTitle} onChange={(e) => handleListChange(index, 'docTitle', e.target.value)} />
                          </td>
                          <td style={{border: '1px solid black', padding: 0}}>
                              <input type="text" className="field-input large-input" value={item.docNo} onChange={(e) => handleListChange(index, 'docNo', e.target.value)} />
                          </td>
                          <td style={{border: '1px solid black', padding: 0}}>
                              <input type="text" className="field-input large-input" value={item.copies} onChange={(e) => handleListChange(index, 'copies', e.target.value)} />
                          </td>
                      </tr>
                  ))}
              </tbody>
          </table>
          
          {/* Empty Space for Approver Signature/Date (Based on lack of fields in content) */}
          <div style={{height: '50px', borderTop: '1px solid black'}}></div>
          
        </div>

        [cite_start]{/* Footer Notes [cite: 3] */}
        <div className="footer-notes">
            <p className="amharic-note">ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ።</p>
            <p className="english-note">PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE</p>
        </div>
      </div>
    </div>
  );
};

export default Form02_Approval;