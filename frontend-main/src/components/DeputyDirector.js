import React, { useState, useEffect, useCallback } from 'react';
import FormViewer from './FormViewer';
import './DeputyDirector.css';

const DeputyDirector = ({ user, activeTab, sidebarItems, onLogout }) => {
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [viewFormModalOpen, setViewFormModalOpen] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // New state for popups
  const [showApprovePopup, setShowApprovePopup] = useState(false);
  const [showRejectPopup, setShowRejectPopup] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [selectedRecipientName, setSelectedRecipientName] = useState(''); // New state for recipient name

  const API_BASE_URL = 'http://localhost:5001/api';

  // Handle ESC key for closing form view
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === 'Escape' && viewFormModalOpen) {
        handleCloseForm();
      }
    };
    
    if (viewFormModalOpen) {
      document.addEventListener('keydown', handleEscKey);
      document.body.classList.add('form-viewer-open');
      document.documentElement.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.classList.remove('form-viewer-open');
      document.documentElement.style.overflow = 'auto';
    };
  }, [viewFormModalOpen]);

  // Cleanup effect for popups when form closes
  useEffect(() => {
    if (!viewFormModalOpen) {
      // Reset all popup states when form is closed
      setShowApprovePopup(false);
      setShowRejectPopup(false);
      setSelectedRecipient('');
      setSelectedRecipientName('');
    }
  }, [viewFormModalOpen]);

  // Show temporary notification
  const showTempNotification = (message, type = 'info') => {
    const notificationDiv = document.createElement('div');
    notificationDiv.className = `notification-banner ${type}`;
    notificationDiv.innerHTML = `
      <div class="notification-content">
        <span class="notification-text">${message}</span>
        <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
      </div>
    `;
    document.body.appendChild(notificationDiv);
    setTimeout(() => {
      if (notificationDiv.parentNode) {
        notificationDiv.remove();
      }
    }, 5000);
  };

  // Fetch requests approved by 1st approver and ready for Deputy Director's 2nd approval
  const fetchPendingApprovals = async () => {
    setIsLoading(true);
    try {
      console.log('🔍 Fetching requests approved by 1st approver, ready for 2nd approval...');
      
      const url = `${API_BASE_URL}/requests/recipient/deputy_director?status=approved&limit=100`;
      console.log('📡 Calling:', url);
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('📊 Response:', result);
      
      if (result.success) {
        const approvals = result.data || [];
        console.log(`✅ Found ${approvals.length} requests ready for 2nd approval by Deputy Director`);
        
        // Filter for requests specifically sent to deputy_director
        const deputyApprovals = approvals.filter(request => 
          (request.sendTo === 'deputy_director' || 
           request.recipient === 'deputy_director' ||
           request.nextApprover === 'deputy_director') &&
          request.status === 'approved'
        );
        
        console.log(`✅ Confirmed ${deputyApprovals.length} requests for deputy director 2nd approval`);
        setPendingApprovals(deputyApprovals);
        
        if (deputyApprovals.length > 0) {
          console.log('📋 Deputy Director Requests:', deputyApprovals.map(r => ({
            id: r._id?.substring(0, 8),
            formId: r.formId,
            formName: r.formName,
            sendTo: r.sendTo,
            recipient: r.recipient,
            nextApprover: r.nextApprover,
            status: r.status,
            approvedBy: r.approvedBy,
            approvalComment: r.approvalComment,
            sentToPerson: r.sentToPerson, // Check if recipient name exists
            sentToRole: r.sentToRole // Check if recipient role exists
          })));
        }
      } else {
        console.error('❌ Error from server:', result.message);
        showTempNotification(result.message || 'Failed to load approvals', 'error');
        setPendingApprovals([]);
      }
    } catch (error) {
      console.error('❌ Network error:', error);
      showTempNotification('Network error. Please check if backend is running.', 'error');
      setPendingApprovals([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper functions
  const getRequestTitle = (request) => {
    if (request.formData) {
      if (request.formData.docTitle1) return request.formData.docTitle1;
      if (request.formData.trainingTitle) return request.formData.trainingTitle;
      if (request.formData.requesterName) return `Request from ${request.formData.requesterName}`;
      if (request.formData.documentTitle) return request.formData.documentTitle;
      if (request.formData.purpose) return request.formData.purpose.substring(0, 50) + '...';
    }
    return request.formName || 'Untitled Request';
  };

  const getRequestDescription = (request) => {
    if (request.formData) {
      if (request.formData.description) return request.formData.description;
      if (request.formData.purpose) return request.formData.purpose;
      if (request.formData.justification) return request.formData.justification;
    }
    return `${request.formName} submitted by ${request.submitterName}`;
  };

  const getRequestAmount = (request) => {
    if (request.formData) {
      if (request.formData.estimatedCost) return parseInt(request.formData.estimatedCost) || 0;
      if (request.formData.budgetAmount) return parseInt(request.formData.budgetAmount) || 0;
      if (request.formData.amount) return parseInt(request.formData.amount) || 0;
    }
    return 0;
  };

  const getPreviousApprover = (request) => {
    // Check if Deputy Director already approved (for viewing history)
    if (request.secondApprovalBy) {
      return `Deputy Director: ${request.secondApprovalBy}`;
    }
    
    // Check if there's an approvedBy field (1st approver)
    if (request.approvedBy) {
      return request.approvedBy;
    }
    
    // Check approval history
    if (request.approvalHistory && request.approvalHistory.length > 0) {
      const approvalActions = request.approvalHistory.filter(history => 
        history.action === 'approve'
      );
      
      if (approvalActions.length > 0) {
        const lastApproval = approvalActions[approvalActions.length - 1];
        return lastApproval.performedBy || 'Previous Approver';
      }
    }
    
    return 'First Approver';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  // View form details
  const handleViewForm = (request) => {
    console.log('📄 Viewing form:', {
      formId: request.formId,
      formName: request.formName,
      formData: request.formData,
      status: request.status,
      sendTo: request.sendTo,
      recipient: request.recipient,
      approvalComment: request.approvalComment,
      approvedBy: request.approvedBy,
      sentToPerson: request.sentToPerson,
      sentToRole: request.sentToRole
    });
    
    // If there's an existing approval comment, pre-fill the textarea
    if (request.approvalComment) {
      setCommentText(request.approvalComment);
    } else {
      setCommentText('');
    }
    
    setSelectedRequest(request);
    setViewFormModalOpen(true);
    // Ensure popups are closed when opening form
    setShowApprovePopup(false);
    setShowRejectPopup(false);
    setSelectedRecipient('');
    setSelectedRecipientName('');
  };

  // Close form view
  const handleCloseForm = useCallback(() => {
    // Close popups first
    setShowApprovePopup(false);
    setShowRejectPopup(false);
    setSelectedRecipient('');
    setSelectedRecipientName('');
    
    // Close form viewer
    setViewFormModalOpen(false);
    
    // Reset states
    setTimeout(() => {
      setSelectedRequest(null);
      setCommentText('');
      setIsSubmitting(false);
    }, 100);
  }, []);

  // Update request status with recipient selection
  const updateRequestStatus = async (action, recipient = null) => {
    if (!selectedRequest) return;
    
    setIsSubmitting(true);
    try {
      console.log(`🔄 Deputy Director action: ${action} on request ${selectedRequest._id}, recipient: ${recipient}`);
      
      const userData = JSON.parse(localStorage.getItem('insa_user') || '{}');
      
      // Determine recipient and label based on action and selection
      let finalRecipient = recipient;
      let recipientLabel = '';
      
      if (action === 'approve') {
        switch (recipient) {
          case 'director':
            finalRecipient = 'director';
            recipientLabel = 'Director General';
            break;
          case 'division':
            finalRecipient = 'division_head';
            recipientLabel = 'Division Head';
            break;
          case 'expert':
            finalRecipient = 'expert';
            recipientLabel = 'Technical Expert';
            break;
          default:
            finalRecipient = 'director';
            recipientLabel = 'Director General';
        }
      } else if (action === 'reject') {
        switch (recipient) {
          case 'head':
            finalRecipient = 'division_head';
            recipientLabel = 'Division Head';
            break;
          case 'requester':
            finalRecipient = 'requester';
            recipientLabel = 'Requester';
            break;
          default:
            finalRecipient = 'requester';
            recipientLabel = 'Requester';
        }
      }
      
      // Get Deputy Director's name and ID from user data
      const deputyDirectorName = userData.name || 'Deputy Director';
      const deputyDirectorId = userData.id || 'deputy_director_id';
      
      // Create the comment that includes both the Deputy Director's comment and the recipient name
      const fullComment = `${commentText.trim()}${commentText.trim() ? ' ' : ''}[Sent to: ${selectedRecipientName}]`;
      
      // Prepare the complete payload for backend
      const payload = {
        action: action,
        comments: fullComment,  // Use the full comment with recipient name
        performedBy: deputyDirectorName,
        performedById: deputyDirectorId,
        recipient: finalRecipient,
        recipientLabel: recipientLabel,
        status: action === 'approve' ? 'approved' : 'rejected',
        
        // Save approver info
        approvedBy: action === 'approve' ? deputyDirectorName : undefined,
        approvedById: action === 'approve' ? deputyDirectorId : undefined,
        rejectedBy: action === 'reject' ? deputyDirectorName : undefined,
        rejectedById: action === 'reject' ? deputyDirectorId : undefined,
        
        // Save recipient name that was selected in popup
        sentToPerson: selectedRecipientName,  // Save the selected person's name
        sentToRole: recipientLabel,  // Save the role
        
        // For tracking 2nd approval
        secondApprovalBy: action === 'approve' ? deputyDirectorName : undefined,
        secondApprovalAt: action === 'approve' ? new Date().toISOString() : undefined,
        
        // Save original comment separately
        deputyDirectorComment: commentText.trim(),
        deputyDirectorName: deputyDirectorName
      };
      
      console.log('📤 Sending payload to backend:', JSON.stringify(payload, null, 2));
      
      const response = await fetch(`${API_BASE_URL}/requests/${selectedRequest._id}/approve`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('insa_token') || ''}`
        },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Server response:', errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }
      
      const result = await response.json();
      console.log('📊 Update result from backend:', result);
      
      if (result.success) {
        const actionMessage = action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'forwarded';
        
        // Reset recipient name after successful submission
        setSelectedRecipientName('');
        
        showTempNotification(`Request ${actionMessage} successfully! Sent to ${selectedRecipientName} (${recipientLabel})`, 'success');
        
        // Close everything and refresh
        await fetchPendingApprovals();
        handleCloseForm();
        
      } else {
        showTempNotification(result.message || 'Failed to update request', 'error');
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('❌ Error updating request:', error);
      showTempNotification(error.message || 'Network error', 'error');
      setIsSubmitting(false);
    }
  };

  // Get form data for FormViewer
  const getFormViewerData = (request) => {
    if (!request) return {};
    
    if (request.formId === 'form-01') {
      if (request.formData && request.formData.documentDetails) {
        return request.formData;
      }
      return {
        requestType: 'new',
        documentDetails: {
          title: request.formData?.docTitle1 || request.formData?.docTitle || '',
          documentNumber: request.formData?.docNo || '',
          issueNumber: request.formData?.issueNo || ''
        },
        processDetails: {
          affectedProcesses: request.formData?.affectedProcesses || '',
          processOwner: request.formData?.processOwner || ''
        },
        justification: request.formData?.justification || '',
        enclosure: request.formData?.enclosure || '',
        requesterDetails: {
          name: request.submitterName || '',
          signature: '',
          date: request.createdAt ? new Date(request.createdAt).toISOString().split('T')[0] : ''
        }
      };
    }
    
    return request.formData || {};
  };

  // Handle approve button click
  const handleApproveClick = () => {
    // Comments are optional for approval, but recommended
    if (!commentText.trim()) {
      const proceed = window.confirm('No comments added. Are you sure you want to approve without comments?');
      if (!proceed) return;
    }
    setShowApprovePopup(true);
    setSelectedRecipient('');
    setSelectedRecipientName('');
  };

  // Handle reject button click
  const handleRejectClick = () => {
    if (!commentText.trim()) {
      alert('Please provide a reason for rejection.');
      return;
    }
    setShowRejectPopup(true);
    setSelectedRecipient('');
    setSelectedRecipientName('');
  };

  // Handle confirm and submit for approve
  const handleConfirmApprove = () => {
    if (!selectedRecipient) {
      alert('Please select a recipient first.');
      return;
    }
    
    if (!selectedRecipientName.trim()) {
      alert('Please enter the recipient\'s name.');
      return;
    }
    
    // Close popup first
    setShowApprovePopup(false);
    
    // Process approval
    updateRequestStatus('approve', selectedRecipient);
  };

  // Handle confirm and submit for reject
  const handleConfirmReject = () => {
    if (!selectedRecipient) {
      alert('Please select a recipient first.');
      return;
    }
    
    if (!selectedRecipientName.trim()) {
      alert('Please enter the recipient\'s name.');
      return;
    }
    
    // Close popup first
    setShowRejectPopup(false);
    
    // Process rejection
    updateRequestStatus('reject', selectedRecipient);
  };

  // Cancel popup handlers
  const handleCancelApprove = () => {
    setShowApprovePopup(false);
    setSelectedRecipient('');
    setSelectedRecipientName('');
  };

  const handleCancelReject = () => {
    setShowRejectPopup(false);
    setSelectedRecipient('');
    setSelectedRecipientName('');
  };

  // Quick action handlers
  const handleQuickApprove = async (requestId, requestTitle) => {
    const comment = prompt(`Add approval comments for "${requestTitle}" (optional):`) || '';
    if (comment === null) return;
    
    setIsLoading(true);
    try {
      const userData = JSON.parse(localStorage.getItem('insa_user') || '{}');
      
      const payload = {
        action: 'approve',
        comments: comment,
        performedBy: userData.name || 'Deputy Director',
        performedById: userData.id || 'deputy_director_id',
        recipient: 'director',
        recipientLabel: 'Director General',
        status: 'approved',
        approvedBy: userData.name || 'Deputy Director',
        approvedById: userData.id || 'deputy_director_id',
        deputyDirectorComment: comment,
        secondApprovalBy: userData.name || 'Deputy Director'
      };
      
      const response = await fetch(`${API_BASE_URL}/requests/${requestId}/approve`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('insa_token') || ''}`
        },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        showTempNotification(`Request approved and sent to Director General`, 'success');
        await fetchPendingApprovals();
      } else {
        showTempNotification(result.message || 'Failed to approve request', 'error');
      }
    } catch (error) {
      console.error('❌ Error:', error);
      showTempNotification(error.message || 'Network error', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickReject = async (requestId, requestTitle) => {
    const comment = prompt(`Reason for rejecting "${requestTitle}" (required):`);
    if (comment === null) return;
    
    if (!comment.trim()) {
      showTempNotification('Please provide a reason for rejection', 'error');
      return;
    }
    
    setIsLoading(true);
    try {
      const userData = JSON.parse(localStorage.getItem('insa_user') || '{}');
      
      const payload = {
        action: 'reject',
        comments: comment,
        performedBy: userData.name || 'Deputy Director',
        performedById: userData.id || 'deputy_director_id',
        recipient: 'requester',
        recipientLabel: 'Requester',
        status: 'rejected',
        rejectedBy: userData.name || 'Deputy Director',
        rejectedById: userData.id || 'deputy_director_id',
        deputyDirectorComment: comment
      };
      
      const response = await fetch(`${API_BASE_URL}/requests/${requestId}/approve`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('insa_token') || ''}`
        },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        showTempNotification(`Request rejected and returned to requester`, 'success');
        await fetchPendingApprovals();
      } else {
        showTempNotification(result.message || 'Failed to reject request', 'error');
      }
    } catch (error) {
      console.error('❌ Error:', error);
      showTempNotification(error.message || 'Network error', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickForward = async (requestId, requestTitle) => {
    const comment = prompt(`Comments for Director about "${requestTitle}" (optional):`) || '';
    if (comment === null) return;
    
    setIsLoading(true);
    try {
      const userData = JSON.parse(localStorage.getItem('insa_user') || '{}');
      
      const payload = {
        action: 'forward',
        comments: comment,
        performedBy: userData.name || 'Deputy Director',
        performedById: userData.id || 'deputy_director_id',
        recipient: 'director',
        recipientLabel: 'Director General',
        status: 'forwarded',
        deputyDirectorComment: comment,
        forwardedBy: userData.name || 'Deputy Director'
      };
      
      const response = await fetch(`${API_BASE_URL}/requests/${requestId}/approve`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('insa_token') || ''}`
        },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        showTempNotification(`Request forwarded to Director General`, 'success');
        await fetchPendingApprovals();
      } else {
        showTempNotification(result.message || 'Failed to forward request', 'error');
      }
    } catch (error) {
      console.error('❌ Error:', error);
      showTempNotification(error.message || 'Network error', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data on component mount and when activeTab changes
  useEffect(() => {
    fetchPendingApprovals();
  }, [activeTab]);

  if (isLoading) {
    return (
      <div className="deputy-director-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading Deputy Director Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="deputy-director-container">
      {/* Header */}
      <div className="deputy-header">
        <div className="header-content">
          <div>
            <h1>Deputy Director Dashboard</h1>
            <p className="deputy-subtitle">Second-Level Approval Authority</p>
          </div>
          <div className="header-badge">
            ⚖️ SECOND APPROVER
          </div>
        </div>
        
        <div className="user-info">
          <div className="user-avatar">
            {user?.name?.charAt(0) || 'D'}
          </div>
          <div className="user-details">
            <h4>{user?.name || 'Deputy Director'}</h4>
            <p className="user-role">Deputy Director</p>
            <p className="user-department">Executive Office</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="executive-stats">
        <div className="executive-stat-card">
          <div className="stat-icon pending">📋</div>
          <div className="stat-content">
            <h3>{pendingApprovals.length}</h3>
            <p>Ready for 2nd Approval</p>
          </div>
        </div>
        <div className="executive-stat-card">
          <div className="stat-icon critical">🚨</div>
          <div className="stat-content">
            <h3>{pendingApprovals.filter(r => r.priority === 'urgent').length}</h3>
            <p>Urgent Requests</p>
          </div>
        </div>
        <div className="executive-stat-card">
          <div className="stat-icon decisions">⚖️</div>
          <div className="stat-content">
            <h3>0</h3>
            <p>Decisions Today</p>
          </div>
        </div>
        <div className="executive-stat-card">
          <div className="stat-icon efficiency">📈</div>
          <div className="stat-content">
            <h3>0%</h3>
            <p>Approval Rate</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="deputy-content">
        {/* Quick Actions */}
        <div className="quick-actions-section">
          <h3>⚡ Deputy Director Actions</h3>
          <div className="quick-actions-grid">
           
          
          </div>
        </div>

        {/* Pending Approvals Section */}
        <div className="section-card critical-alert">
          <div className="section-header">
            <h3>📋 Ready for 2nd Approval</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="approval-stage-badge">
                <span style={{ 
                  background: '#4caf50', 
                  color: 'white', 
                  padding: '4px 8px', 
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  2nd APPROVAL STAGE
                </span>
              </div>
              <span className="alert-badge">{pendingApprovals.length} requests</span>
              <button 
                onClick={fetchPendingApprovals}
                style={{
                  padding: '6px 12px',
                  background: '#283593',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Refresh
              </button>
            </div>
          </div>
          
          {pendingApprovals.length > 0 ? (
            <div className="approval-requests">
              {pendingApprovals.map((request) => (
                <div key={request._id} className="approval-request-card">
                  <div style={{
                    background: '#e8f5e9',
                    borderLeft: '4px solid #4caf50',
                    padding: '8px 12px',
                    marginBottom: '10px',
                    borderRadius: '4px 0 0 4px'
                  }}>
                    <strong>✅ 1st Approval Completed</strong> by {getPreviousApprover(request)}
                    {request.approvalComment && (
                      <div style={{ fontSize: '12px', color: '#666', marginTop: '4px', fontStyle: 'italic' }}>
                        Previous comment: "{request.approvalComment}"
                      </div>
                    )}
                    {/* Add this section to show Deputy Director's previous approval if exists */}
                    {request.deputyDirectorComment && (
                      <div style={{ 
                        fontSize: '12px', 
                        color: '#4caf50', 
                        marginTop: '4px',
                        fontWeight: 'bold',
                        borderTop: '1px solid #c8e6c9',
                        paddingTop: '4px'
                      }}>
                        Deputy Director's comment: "{request.deputyDirectorComment}"
                      </div>
                    )}
                    {/* Add this to show who it was sent to */}
                    {request.sentToPerson && (
                      <div style={{ 
                        fontSize: '12px', 
                        color: '#1976d2', 
                        marginTop: '4px',
                        backgroundColor: '#e3f2fd',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        display: 'inline-block'
                      }}>
                        <strong>Sent to:</strong> {request.sentToPerson} ({request.sentToRole || request.recipientLabel})
                      </div>
                    )}
                  </div>
                  
                  <div className="request-header">
                    <div className="request-title-section">
                      <h4>{getRequestTitle(request)}</h4>
                      <div className="request-meta">
                        <span className="request-id">ID: #{request._id?.substring(0, 8)}</span>
                        <span className="request-department">{request.department || 'General'}</span>
                        <span className="request-date">1st Approved: {formatDate(request.updatedAt)}</span>
                        <span className="request-previous">1st Approver: {getPreviousApprover(request)}</span>
                      </div>
                    </div>
                    <div className="request-priority">
                      <span 
                        style={{ 
                          backgroundColor: request.priority === 'urgent' ? '#e74c3c' : 
                                        request.priority === 'high' ? '#f39c12' : 
                                        request.priority === 'medium' ? '#3498db' : '#2ecc71',
                          color: 'white',
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontSize: '11px',
                          fontWeight: 'bold',
                          display: 'inline-block'
                        }}
                      >
                        {request.priority?.toUpperCase() || 'MEDIUM'}
                      </span>
                      <span 
                        style={{ 
                          backgroundColor: request.formType === 'creation' ? '#9b59b6' :
                                        request.formType === 'approval' ? '#3498db' :
                                        request.formType === 'training' ? '#2ecc71' : '#e67e22',
                          color: 'white',
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontSize: '11px',
                          fontWeight: 'bold',
                          display: 'inline-block',
                          marginLeft: '8px'
                        }}
                      >
                        {request.formType === 'creation' ? 'Document Creation' :
                         request.formType === 'approval' ? 'Approval Request' :
                         request.formType === 'training' ? 'Training' : 
                         request.formType === 'movement' ? 'File Movement' : request.formType}
                      </span>
                    </div>
                  </div>
                  
                  <div className="request-body">
                    <p className="request-description">{getRequestDescription(request)}</p>
                    {getRequestAmount(request) > 0 && (
                      <div className="request-amount">
                        <strong>Amount:</strong> ETB {getRequestAmount(request)?.toLocaleString()}
                      </div>
                    )}
                    <div className="request-history">
                      <small>Form: {request.formName || request.formType}</small>
                      <small style={{ marginLeft: '15px' }}>Requester: {request.submitterName}</small>
                      <small style={{ marginLeft: '15px' }}>Status: <strong style={{ color: '#4caf50' }}>{request.status}</strong></small>
                    </div>
                  </div>
                  
                  <div className="request-footer">
                    <div className="request-actions">
                      
                    
                    
                     
                  
                      <button 
                        className="btn-view-form"
                        onClick={() => handleViewForm(request)}
                        style={{
                          padding: '8px 16px',
                          background: '#6a1b9a',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}
                      >
                        📄 View Form
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>📭</div>
              <h4>No Requests Ready for 2nd Approval</h4>
              <p>There are no requests that have been approved by first approver and are ready for your 2nd approval.</p>
              <div style={{ 
                background: '#fff3e0', 
                padding: '15px', 
                borderRadius: '6px',
                marginTop: '15px',
                fontSize: '14px'
              }}>
                <strong>Note:</strong> These are requests that have been:
                <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
                  <li>✅ Approved by Division Head or Assistant Director</li>
                  <li>🔄 Forwarded to Deputy Director for 2nd approval</li>
                  <li>📋 Have status "approved" (after 1st approval)</li>
                  <li>🔍 Are sent to "deputy_director" as recipient</li>
                </ul>
                <p style={{ marginTop: '10px', fontSize: '12px' }}>
                  <strong>Tip:</strong> Check if the backend is running and if there are any approved requests 
                  with recipient set to "deputy_director".
                </p>
              </div>
              <button 
                onClick={fetchPendingApprovals}
                style={{
                  marginTop: '15px',
                  padding: '10px 20px',
                  background: '#283593',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Refresh
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Form Viewer - Full Screen Modal */}
      {viewFormModalOpen && selectedRequest && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 9999,
            backgroundColor: '#f5f5f5',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}
          className="full-page-form-container"
        >
          {/* Header */}
          <div style={{
            backgroundColor: 'white',
            padding: '12px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #e0e0e0',
            flexShrink: 0
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h3 style={{ margin: 0, color: '#333', fontSize: '16px' }}>
                📄 {selectedRequest.formName || 'Form Details'} - 2nd Approval Required
              </h3>
              <div style={{ 
                display: 'inline-block',
                background: '#4caf50',
                color: 'white',
                padding: '3px 8px',
                borderRadius: '10px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                ID: #{selectedRequest._id?.substring(0, 8)}
              </div>
              <div style={{ 
                display: 'inline-block',
                background: '#2196f3',
                color: 'white',
                padding: '3px 8px',
                borderRadius: '10px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                Status: {selectedRequest.status}
              </div>
            </div>
            
            <button 
              onClick={handleCloseForm}
              style={{
                background: 'transparent',
                color: '#666',
                border: '1px solid #ddd',
                borderRadius: '4px',
                padding: '6px 12px',
                fontSize: '13px',
                cursor: 'pointer',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <span>✕</span> Close (ESC)
            </button>
          </div>

          {/* Form Content Area */}
          <div style={{
            flex: 1,
            overflow: 'auto',
            backgroundColor: '#f5f5f5',
            padding: '20px'
          }}>
            <div style={{
              maxWidth: '1200px',
              margin: '0 auto',
              backgroundColor: 'white',
              borderRadius: '8px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              overflow: 'hidden'
            }}>
              {/* Main Form Content */}
              <div style={{ padding: '30px' }}>
                <FormViewer
                  formId={selectedRequest.formId}
                  formData={getFormViewerData(selectedRequest)}
                  user={user}
                  readOnly={true}
                />
              </div>

              {/* Comment Section */}
              <div style={{ 
                backgroundColor: '#f8f9fa',
                borderTop: '2px solid #e9ecef',
                padding: '25px 30px'
              }}>
                <div style={{ 
                  fontSize: '18px', 
                  fontWeight: '600', 
                  color: '#2c3e50',
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  paddingBottom: '10px',
                  borderBottom: '2px solid #dee2e6'
                }}>
                  <div style={{
                    background: '#4caf50',
                    color: 'white',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px'
                  }}>
                    💬
                  </div>
                  <div>
                    Deputy Director's Comments for 2nd Approval
                    <div style={{ 
                      fontSize: '14px', 
                      color: '#6c757d',
                      fontWeight: 'normal',
                      marginTop: '3px'
                    }}>
                      Add your comments for the 2nd approval decision
                    </div>
                  </div>
                </div>
                
                {/* Previous Comment Display */}
                {selectedRequest.approvalComment && (
                  <div style={{ 
                    backgroundColor: '#e8f5e9',
                    borderLeft: '4px solid #4caf50',
                    padding: '15px',
                    marginBottom: '20px',
                    borderRadius: '4px'
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      marginBottom: '8px'
                    }}>
                      <span style={{ 
                        background: '#4caf50',
                        color: 'white',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        1
                      </span>
                      <strong style={{ color: '#2e7d32' }}>Previous Comment from 1st Approver:</strong>
                    </div>
                    <div style={{ 
                      fontStyle: 'italic',
                      color: '#555',
                      paddingLeft: '32px'
                    }}>
                      "{selectedRequest.approvalComment}"
                    </div>
                  </div>
                )}
                
                {/* Add this section for Deputy Director's previous comments */}
                {selectedRequest.deputyDirectorComment && (
                  <div style={{ 
                    backgroundColor: '#e3f2fd',
                    borderLeft: '4px solid #2196f3',
                    padding: '15px',
                    marginBottom: '20px',
                    borderRadius: '4px'
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      marginBottom: '8px'
                    }}>
                      <span style={{ 
                        background: '#2196f3',
                        color: 'white',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        2
                      </span>
                      <strong style={{ color: '#1565c0' }}>
                        Your Previous Comment as Deputy Director:
                        {selectedRequest.secondApprovalBy && ` (Approved by: ${selectedRequest.secondApprovalBy})`}
                      </strong>
                    </div>
                    <div style={{ 
                      fontStyle: 'italic',
                      color: '#1565c0',
                      paddingLeft: '32px'
                    }}>
                      "{selectedRequest.deputyDirectorComment}"
                    </div>
                  </div>
                )}
                
                {/* Comment Input Area */}
                <div style={{ 
                  backgroundColor: 'white',
                  border: '1px solid #ced4da',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  marginBottom: '25px'
                }}>
                  <div style={{
                    backgroundColor: '#f8f9fa',
                    padding: '12px 15px',
                    borderBottom: '1px solid #dee2e6',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#495057'
                  }}>
                    <span style={{ color: '#4caf50', marginRight: '8px' }}>📝</span>
                    Your Comments (will be saved and visible to next approver)
                  </div>
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Enter your detailed comments, feedback, or instructions for the next approver. This is required for proper documentation and audit trail."
                    rows={5}
                    style={{
                      width: '100%',
                      padding: '15px',
                      border: 'none',
                      fontSize: '14px',
                      fontFamily: 'inherit',
                      resize: 'vertical',
                      boxSizing: 'border-box',
                      minHeight: '150px',
                      outline: 'none'
                    }}
                  />
                </div>
                
                {/* Action Buttons */}
                <div style={{ 
                  borderTop: '2px solid #e9ecef',
                  paddingTop: '25px',
                  marginTop: '15px'
                }}>
                  <div style={{ 
                    fontSize: '16px', 
                    fontWeight: '600', 
                    color: '#2c3e50',
                    marginBottom: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <div style={{
                      background: '#6c757d',
                      color: 'white',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px'
                    }}>
                    ⚖️
                    </div>
                    <div>
                      Take Action
                      <div style={{ 
                        fontSize: '14px', 
                        color: '#6c757d',
                        fontWeight: 'normal',
                        marginTop: '3px'
                      }}>
                        Approve or reject this request
                      </div>
                    </div>
                  </div>
                  
                  {isSubmitting && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      marginBottom: '20px',
                      padding: '12px 15px',
                      backgroundColor: '#e7f5ff',
                      borderLeft: '4px solid #3498db',
                      borderRadius: '4px'
                    }}>
                      <div className="loading-spinner" style={{ 
                        width: '20px', 
                        height: '20px', 
                        border: '3px solid #f3f3f3',
                        borderTop: '3px solid #3498db',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                      }}></div>
                      <span style={{ color: '#2c3e50', fontWeight: '500' }}>
                        Processing your decision...
                      </span>
                    </div>
                  )}
                  
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '20px'
                  }}>
                    {/* Request Info */}
                    <div style={{ 
                      fontSize: '13px', 
                      color: '#666',
                      maxWidth: '400px'
                    }}>
                      <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'auto 1fr',
                        gap: '8px 15px',
                        alignItems: 'center'
                      }}>
                        <div style={{ fontWeight: '600', color: '#495057' }}>Request:</div>
                        <div><strong>#{selectedRequest._id?.substring(0, 8)}</strong></div>
                        
                        <div style={{ fontWeight: '600', color: '#495057' }}>Submitted by:</div>
                        <div>{selectedRequest.submitterName}</div>
                        
                        <div style={{ fontWeight: '600', color: '#495057' }}>Department:</div>
                        <div>{selectedRequest.department || 'General'}</div>
                        
                        <div style={{ fontWeight: '600', color: '#495057' }}>1st Approved by:</div>
                        <div>{getPreviousApprover(selectedRequest)}</div>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div style={{ 
                      display: 'flex', 
                      gap: '15px',
                      flexWrap: 'wrap',
                      justifyContent: 'flex-end'
                    }}>
                      <button 
                        onClick={handleRejectClick}
                        disabled={isSubmitting}
                        style={{
                          padding: '12px 30px',
                          background: 'linear-gradient(135deg, #dc3545, #c82333)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: isSubmitting ? 'not-allowed' : 'pointer',
                          fontWeight: '600',
                          fontSize: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          opacity: isSubmitting ? 0.6 : 1,
                          minWidth: '150px',
                          justifyContent: 'center',
                          boxShadow: '0 3px 8px rgba(220, 53, 69, 0.3)',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={e => !isSubmitting && (e.currentTarget.style.transform = 'translateY(-2px)')}
                        onMouseLeave={e => !isSubmitting && (e.currentTarget.style.transform = 'translateY(0)')}
                      >
                        <span style={{ fontSize: '18px' }}>❌</span> Reject
                      </button>
                      
                      <button 
                        onClick={handleApproveClick}
                        disabled={isSubmitting}
                        style={{
                          padding: '12px 30px',
                          background: 'linear-gradient(135deg, #198754, #157347)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: isSubmitting ? 'not-allowed' : 'pointer',
                          fontWeight: '600',
                          fontSize: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          opacity: isSubmitting ? 0.6 : 1,
                          minWidth: '150px',
                          justifyContent: 'center',
                          boxShadow: '0 3px 8px rgba(25, 135, 84, 0.3)',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={e => !isSubmitting && (e.currentTarget.style.transform = 'translateY(-2px)')}
                        onMouseLeave={e => !isSubmitting && (e.currentTarget.style.transform = 'translateY(0)')}
                      >
                        <span style={{ fontSize: '18px' }}>✅</span> Approve (2nd)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Approve Popup */}
      {showApprovePopup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '8px',
            maxWidth: '500px',
            width: '90%',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
          }}>
            <h3 style={{ marginTop: 0, color: '#198754', marginBottom: '20px' }}>
              ✅ Select Approval Recipient
            </h3>
            <p style={{ marginBottom: '20px', color: '#555' }}>
              <strong>Your comment:</strong> "{commentText || 'No comment'}"
            </p>
            <p style={{ marginBottom: '20px', color: '#666', fontSize: '14px' }}>
              This will save your approval comment and send the request to the selected recipient.
              <strong> Please specify the recipient's name.</strong>
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px' }}>
              <div
                onClick={() => setSelectedRecipient('director')}
                style={{
                  padding: '15px',
                  background: selectedRecipient === 'director' ? '#e8f4ff' : '#f8f9fa',
                  color: '#212529',
                  border: selectedRecipient === 'director' ? '2px solid #0d6efd' : '1px solid #dee2e6',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: selectedRecipient === 'director' ? '#0d6efd' : '#e9ecef',
                  color: selectedRecipient === 'director' ? 'white' : '#495057',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  border: selectedRecipient === 'director' ? '2px solid #0a58ca' : '1px solid #adb5bd'
                }}>
                  {selectedRecipient === 'director' ? '✓' : '1'}
                </div>
                <div>
                  <div style={{ fontWeight: 'bold', color: selectedRecipient === 'director' ? '#0d6efd' : '#212529' }}>Director General</div>
                  <div style={{ fontSize: '12px', opacity: 0.7 }}>Final approval required - Normal workflow</div>
                </div>
              </div>
              
              <div
                onClick={() => setSelectedRecipient('division')}
                style={{
                  padding: '15px',
                  background: selectedRecipient === 'division' ? '#f3e8ff' : '#f8f9fa',
                  color: '#212529',
                  border: selectedRecipient === 'division' ? '2px solid #6f42c1' : '1px solid #dee2e6',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: selectedRecipient === 'division' ? '#6f42c1' : '#e9ecef',
                  color: selectedRecipient === 'division' ? 'white' : '#495057',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  border: selectedRecipient === 'division' ? '2px solid #59359a' : '1px solid #adb5bd'
                }}>
                  {selectedRecipient === 'division' ? '✓' : '2'}
                </div>
                <div>
                  <div style={{ fontWeight: 'bold', color: selectedRecipient === 'division' ? '#6f42c1' : '#212529' }}>Division Head</div>
                  <div style={{ fontSize: '12px', opacity: 0.7 }}>Return for additional processing or clarification</div>
                </div>
              </div>
              
              <div
                onClick={() => setSelectedRecipient('expert')}
                style={{
                  padding: '15px',
                  background: selectedRecipient === 'expert' ? '#fff3e8' : '#f8f9fa',
                  color: '#212529',
                  border: selectedRecipient === 'expert' ? '2px solid #fd7e14' : '1px solid #dee2e6',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: selectedRecipient === 'expert' ? '#fd7e14' : '#e9ecef',
                  color: selectedRecipient === 'expert' ? 'white' : '#495057',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  border: selectedRecipient === 'expert' ? '2px solid #dc6502' : '1px solid #adb5bd'
                }}>
                  {selectedRecipient === 'expert' ? '✓' : '3'}
                </div>
                <div>
                  <div style={{ fontWeight: 'bold', color: selectedRecipient === 'expert' ? '#fd7e14' : '#212529' }}>Technical Expert</div>
                  <div style={{ fontSize: '12px', opacity: 0.7 }}>Technical review required before final approval</div>
                </div>
              </div>
            </div>
            
            {/* Add input for recipient's name */}
            {selectedRecipient && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: '600',
                  color: '#495057'
                }}>
                  {selectedRecipient === 'director' ? 'Director General Name:' :
                   selectedRecipient === 'division' ? 'Division Head Name:' :
                   'Technical Expert Name:'}
                </label>
                <input
                  type="text"
                  placeholder={`Enter ${selectedRecipient === 'director' ? 'Director General' : 
                              selectedRecipient === 'division' ? 'Division Head' : 
                              'Technical Expert'} name`}
                  value={selectedRecipientName}
                  onChange={(e) => setSelectedRecipientName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
                <p style={{ fontSize: '12px', color: '#6c757d', marginTop: '5px' }}>
                  This name will be saved in the database along with your comment.
                </p>
              </div>
            )}
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginTop: '20px'
            }}>
              <button
                onClick={handleCancelApprove}
                disabled={isSubmitting}
                style={{
                  padding: '10px 20px',
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  opacity: isSubmitting ? 0.6 : 1,
                  minWidth: '100px'
                }}
              >
                Cancel
              </button>
              
              <div style={{ fontSize: '12px', color: '#666', fontStyle: 'italic', textAlign: 'center' }}>
                {selectedRecipient ? 
                  `Will save comment and send to: ${selectedRecipient === 'director' ? 'Director General' : 
                                                     selectedRecipient === 'division' ? 'Division Head' : 
                                                     'Technical Expert'}` : 
                  'Please select a recipient'}
              </div>
              
              <button
                onClick={handleConfirmApprove}
                disabled={isSubmitting || !selectedRecipient || !selectedRecipientName}
                style={{
                  padding: '10px 20px',
                  background: (selectedRecipient && selectedRecipientName) ? '#198754' : '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: (isSubmitting || !selectedRecipient || !selectedRecipientName) ? 'not-allowed' : 'pointer',
                  opacity: (isSubmitting || !selectedRecipient || !selectedRecipientName) ? 0.6 : 1,
                  minWidth: '150px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner" style={{ 
                      width: '16px', 
                      height: '16px', 
                      border: '2px solid #f3f3f3',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <span>✅</span> Save & Send
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Popup */}
      {showRejectPopup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '8px',
            maxWidth: '500px',
            width: '90%',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
          }}>
            <h3 style={{ marginTop: 0, color: '#dc3545', marginBottom: '20px' }}>
              ❌ Select Rejection Recipient
            </h3>
            <p style={{ marginBottom: '20px', color: '#555' }}>
              <strong>Your reason:</strong> "{commentText || 'No reason provided'}"
            </p>
            <p style={{ marginBottom: '20px', color: '#666', fontSize: '14px' }}>
              This will save your rejection reason and send the request back.
              <strong> Please specify the recipient's name.</strong>
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px' }}>
              <div
                onClick={() => setSelectedRecipient('head')}
                style={{
                  padding: '15px',
                  background: selectedRecipient === 'head' ? '#ffeaea' : '#f8f9fa',
                  color: '#212529',
                  border: selectedRecipient === 'head' ? '2px solid #dc3545' : '1px solid #dee2e6',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: selectedRecipient === 'head' ? '#dc3545' : '#e9ecef',
                  color: selectedRecipient === 'head' ? 'white' : '#495057',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  border: selectedRecipient === 'head' ? '2px solid #b02a37' : '1px solid #adb5bd'
                }}>
                  {selectedRecipient === 'head' ? '✓' : '1'}
                </div>
                <div>
                  <div style={{ fontWeight: 'bold', color: selectedRecipient === 'head' ? '#dc3545' : '#212529' }}>Division Head</div>
                  <div style={{ fontSize: '12px', opacity: 0.7 }}>Return to Division Head for correction and resubmission</div>
                </div>
              </div>
              
              <div
                onClick={() => setSelectedRecipient('requester')}
                style={{
                  padding: '15px',
                  background: selectedRecipient === 'requester' ? '#ffeaea' : '#f8f9fa',
                  color: '#212529',
                  border: selectedRecipient === 'requester' ? '2px solid #dc3545' : '1px solid #dee2e6',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: selectedRecipient === 'requester' ? '#dc3545' : '#e9ecef',
                  color: selectedRecipient === 'requester' ? 'white' : '#495057',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  border: selectedRecipient === 'requester' ? '2px solid #b02a37' : '1px solid #adb5bd'
                }}>
                  {selectedRecipient === 'requester' ? '✓' : '2'}
                </div>
                <div>
                  <div style={{ fontWeight: 'bold', color: selectedRecipient === 'requester' ? '#dc3545' : '#212529' }}>Original Requester</div>
                  <div style={{ fontSize: '12px', opacity: 0.7 }}>Send rejection directly to original requester</div>
                </div>
              </div>
            </div>
            
            {/* Add input for recipient's name */}
            {selectedRecipient && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: '600',
                  color: '#495057'
                }}>
                  {selectedRecipient === 'head' ? 'Division Head Name:' : 'Requester Name:'}
                </label>
                <input
                  type="text"
                  placeholder={`Enter ${selectedRecipient === 'head' ? 'Division Head' : 'Requester'} name`}
                  value={selectedRecipientName}
                  onChange={(e) => setSelectedRecipientName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
                <p style={{ fontSize: '12px', color: '#6c757d', marginTop: '5px' }}>
                  This name will be saved in the database along with your comment.
                </p>
              </div>
            )}
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginTop: '20px'
            }}>
              <button
                onClick={handleCancelReject}
                disabled={isSubmitting}
                style={{
                  padding: '10px 20px',
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  opacity: isSubmitting ? 0.6 : 1,
                  minWidth: '100px'
                }}
              >
                Cancel
              </button>
              
              <div style={{ fontSize: '12px', color: '#666', fontStyle: 'italic', textAlign: 'center' }}>
                {selectedRecipient ? 
                  `Will save rejection reason and send to: ${selectedRecipient === 'head' ? 'Division Head' : 'Original Requester'}` : 
                  'Please select a recipient'}
              </div>
              
              <button
                onClick={handleConfirmReject}
                disabled={isSubmitting || !selectedRecipient || !selectedRecipientName}
                style={{
                  padding: '10px 20px',
                  background: (selectedRecipient && selectedRecipientName) ? '#dc3545' : '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: (isSubmitting || !selectedRecipient || !selectedRecipientName) ? 'not-allowed' : 'pointer',
                  opacity: (isSubmitting || !selectedRecipient || !selectedRecipientName) ? 0.6 : 1,
                  minWidth: '150px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner" style={{ 
                      width: '16px', 
                      height: '16px', 
                      border: '2px solid #f3f3f3',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <span>❌</span> Save & Send
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .form-viewer-open {
          overflow: hidden !important;
        }
        
        .full-page-form-container *::-webkit-scrollbar {
          width: 6px;
        }
        
        .full-page-form-container *::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        
        .full-page-form-container *::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 3px;
        }
        
        .full-page-form-container *::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};

export default DeputyDirector;