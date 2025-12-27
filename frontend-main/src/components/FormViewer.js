import React, { useMemo } from 'react';
import { formComponents } from './FormManager';

/**
 * FormViewer Component
 * Renders forms with their exact structure in read-only view mode
 */
const FormViewer = ({ formId, formData, user, readOnly = true }) => {
  // Normalize formId: handle both 'form-01' and 'form-1' formats
  const normalizedFormId = formId?.replace('form-0', 'form-') || formId;
  const FormComponent = formComponents[normalizedFormId] || formComponents[formId];
  
  // Debug logging (can be removed in production)
  // console.log('FormViewer: formId:', formId, 'normalized:', normalizedFormId, 'Component:', FormComponent ? 'Found' : 'Not found');

  // Transform formData to match the form's expected structure
  const transformedData = useMemo(() => {
    if (!formData) return null;

    // Handle different form structures
    const isForm01 = normalizedFormId === 'form-1' || formId === 'form-01' || formId === 'form-1';
    
    if (isForm01) {
      // Form01 expects formState with: requestType, docTitle, docNo, issueNo, etc.
      if (formData.documentDetails) {
        // Transform from backend structure to form structure
        const transformed = {
          requestType: formData.requestType || 'new',
          docTitle: formData.documentDetails?.title || '',
          docNo: formData.documentDetails?.documentNumber || '',
          issueNo: formData.documentDetails?.issueNumber || '',
          affectedProcesses: formData.processDetails?.affectedProcesses || '',
          processOwner: formData.processDetails?.processOwner || '',
          justification: formData.justification || '',
          enclosure: formData.enclosure || '',
          requesterName: formData.requesterDetails?.name || user?.name || '',
          requesterSignature: formData.requesterDetails?.signature || '',
          requesterDate: formData.requesterDetails?.date || new Date().toISOString().split('T')[0]
        };
        return transformed;
      }
      // If formData already has the right structure (flat structure)
      return formData;
    }

    // For other forms, check if they need transformation
    if (formId === 'form-2' || formId === 'form-02') {
      // Form02 structure
      return formData;
    }

    // For forms that support editMode/existingData (Form04, Form14, Form09, etc.)
    return formData;
  }, [formData, formId, user]);

  const isForm01 = normalizedFormId === 'form-1' || formId === 'form-01' || formId === 'form-1';

  if (!FormComponent) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
        <p>Form component not found for: {formId} (tried: {normalizedFormId})</p>
        <p>Available form IDs: {Object.keys(formComponents).join(', ')}</p>
        <p>Form data:</p>
        <pre style={{ textAlign: 'left', background: '#f5f5f5', padding: '10px', borderRadius: '4px', overflow: 'auto' }}>
          {JSON.stringify(formData, null, 2)}
        </pre>
      </div>
    );
  }

  // Render the form with read-only styling
  return (
    <div className="form-viewer-container" style={{ position: 'relative', width: '100%' }}>
      {/* Add CSS to disable all inputs but keep structure visible */}
      <style>{`
        .form-viewer-container input:not([type="checkbox"]):not([type="radio"]),
        .form-viewer-container textarea,
        .form-viewer-container select {
          pointer-events: none !important;
          background-color: #f9f9f9 !important;
          cursor: default !important;
          opacity: 1 !important;
          border: 1px solid #ddd !important;
          color: #333 !important;
        }
        .form-viewer-container input[type="checkbox"],
        .form-viewer-container input[type="radio"] {
          pointer-events: none !important;
          cursor: default !important;
          opacity: 0.8;
        }
        .form-viewer-container .insa-footer-button-container {
          display: none !important;
        }
        .form-viewer-container .insa-footer-warning-block {
          display: none !important;
        }
        .form-viewer-container button[type="submit"],
        .form-viewer-container button[type="button"]:not(.modal-close):not(.insa-popup-close):not(.modal-close) {
          display: none !important;
        }
        .form-viewer-container .f01-status-message,
        .form-viewer-container .f01-validation-summary {
          display: none !important;
        }
        /* Ensure form structure is visible */
        .form-viewer-container .f01-wrapper,
        .form-viewer-container .f02-wrapper,
        .form-viewer-container .f04-wrapper {
          width: 100% !important;
          display: block !important;
        }
      `}</style>
      
      {/* Render the form component */}
      {transformedData ? (
        <FormComponent
          key={`${formId}-view-${JSON.stringify(transformedData).substring(0, 100)}`} // Force re-render when data changes
          user={user}
          onBack={() => {}} // Empty function since we're in view mode
          editMode={readOnly && !isForm01}
          existingData={isForm01 ? undefined : transformedData}
          initialData={isForm01 ? transformedData : undefined}
          readOnly={readOnly}
        />
      ) : (
        <FormComponent
          user={user}
          onBack={() => {}}
          readOnly={readOnly}
        />
      )}
    </div>
  );
};

export default FormViewer;

