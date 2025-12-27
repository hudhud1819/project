import React, { useState } from "react";
import "./FormFooter.css";

const FormFooter = ({ onCancel, onSubmit, isSubmitting = false, submitText = "Submit" }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState("");

  const recipientOptions = [
    { value: "head", label: "Head" },
    { value: "deputy_director", label: "Deputy Director" },
    { value: "assistant_director", label: "Assistant Director" },
    { value: "director", label: "Director" },
    { value: "division", label: "Division" }
  ];

  const handleSubmitClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowPopup(true);
  };

  const handlePopupSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!selectedRecipient) {
      alert("Please select a recipient before submitting");
      return;
    }

    console.log("FormFooter: Submit button clicked with recipient:", selectedRecipient);
    setShowPopup(false);
    
    if (onSubmit && typeof onSubmit === "function") {
      console.log("FormFooter: Calling onSubmit prop with recipient:", selectedRecipient);
      // Pass the selected recipient along with the event
      const submitEvent = {
        ...e,
        recipient: selectedRecipient
      };
      onSubmit(submitEvent);
    } else {
      console.error("FormFooter: onSubmit is not a function", onSubmit);
    }
    
    // Reset selection
    setSelectedRecipient("");
  };

  const handlePopupCancel = () => {
    setShowPopup(false);
    setSelectedRecipient("");
  };

  const handleCancel = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (onCancel && typeof onCancel === "function") {
      console.log("FormFooter: Calling onCancel prop"); // Debug log
      onCancel();
    }
  };

  return (
    <div className="insa-unique-footer-wrapper">
      {/* Popup Modal */}
      {showPopup && (
        <div className="insa-popup-overlay" onClick={handlePopupCancel}>
          <div className="insa-popup-content" onClick={(e) => e.stopPropagation()}>
            <div className="insa-popup-header">
              <h3>Select Recipient</h3>
              <button 
                className="insa-popup-close" 
                onClick={handlePopupCancel}
                type="button"
              >
                ×
              </button>
            </div>
            <div className="insa-popup-body">
              <p>Please select who you want to send this form to:</p>
              <div className="insa-popup-options">
                {recipientOptions.map((option) => (
                  <label key={option.value} className="insa-popup-option">
                    <input
                      type="radio"
                      name="recipient"
                      value={option.value}
                      checked={selectedRecipient === option.value}
                      onChange={(e) => setSelectedRecipient(e.target.value)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="insa-popup-footer">
              <button
                type="button"
                onClick={handlePopupCancel}
                className="insa-popup-btn-cancel"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePopupSubmit}
                className="insa-popup-btn-submit"
                disabled={!selectedRecipient || isSubmitting}
              >
                {isSubmitting ? "Processing..." : "Confirm & Submit"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* This section creates the clean line and centered text from the official doc */}
      {/* This section handles the UI buttons, hidden during printing */}
      <div className="insa-footer-button-container no-print">
        <button 
          type="button" 
          onClick={handleCancel} 
          className="insa-footer-btn-secondary"
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button 
          type="button" 
          onClick={handleSubmitClick} 
          className="insa-footer-btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Processing..." : submitText}
        </button>
      </div>
      <br></br>
      <div className="insa-footer-warning-block">
        <div className="insa-footer-divider-line"></div>
        <div className="insa-footer-amharic-text">
          ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ።
        </div>
        <div className="insa-footer-english-text">
          PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE
        </div>
      </div>
    </div>
  );
};

export default FormFooter;