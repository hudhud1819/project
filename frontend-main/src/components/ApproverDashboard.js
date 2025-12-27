import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './ApproverDashboard.css';
import FormViewer from './FormViewer';

const ApproverDashboard = ({ user, activeTab }) => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [fullPageView, setFullPageView] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    priority: 'all',
    dateRange: 'all',
    searchTerm: ''
  });
  const [approvalComment, setApprovalComment] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [selectedAction, setSelectedAction] = useState(''); // 'approve', 'reject', or 'bypass'
  const [isForm01Request, setIsForm01Request] = useState(false);
  
  const API_BASE_URL = 'http://localhost:5001/api';

  // Recipient options for submit popup
  const recipientOptions = [
    { value: 'deputy_director', label: 'Deputy Director' },
    { value: 'director', label: 'Director' },
    { value: 'division_head', label: 'Division Head' },
    { value: 'expert', label: 'Expert' },
    { value: 'requester', label: 'Return to Requester' }
  ];

  // Show temporary notification
  const showTempNotification = useCallback((message, type = 'info') => {
    setNotificationMessage({ text: message, type });
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
      setNotificationMessage('');
    }, 5000);
  }, []);

  // Fetch requests from backend with filtering
  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      // Build query parameters based on active tab
      const queryParams = new URLSearchParams();
      
      // Filter by status based on active tab (except for 'dashboard' and 'all-requests' which show all)
      if (activeTab === 'pending') {
        queryParams.append('status', 'pending');
      } else if (activeTab === 'approved') {
        queryParams.append('status', 'approved');
      } else if (activeTab === 'rejected') {
        queryParams.append('status', 'rejected');
      }
      
      // Add limit to prevent loading too many requests at once
      queryParams.append('limit', '100');
      
      const url = `${API_BASE_URL}/requests${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      console.log('🔄 Fetching requests from:', url);
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        const fetchedRequests = result.data || [];
        console.log(`✅ Fetched ${fetchedRequests.length} requests from backend`);
        setRequests(fetchedRequests);
      } else {
        console.error('❌ Error fetching requests:', result.message);
        showTempNotification(result.message || 'Failed to load requests', 'error');
        setRequests([]); // Set empty array on error
      }
    } catch (error) {
      console.error('❌ Network error fetching requests:', error);
      showTempNotification('Network error. Please check if backend is running.', 'error');
      setRequests([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL, activeTab, showTempNotification]);

  // Load requests when active tab changes
  useEffect(() => {
    if (activeTab === 'dashboard' || activeTab === 'pending' || 
        activeTab === 'approved' || activeTab === 'rejected' || 
        activeTab === 'all-requests') {
      fetchRequests();
    }
  }, [activeTab, fetchRequests]);

  // Check if a request is Form01
  const checkIsForm01Request = useCallback((request) => {
    return request?.formId === 'form-01' || 
           request?.formId === 'form-1' || 
           request?.formType === 'form-01' || 
           request?.formType === 'form-1' ||
           request?.formType === 'creation';
  }, []);

  // When selected request changes, check if it's Form01
  useEffect(() => {
    if (selectedRequest) {
      setIsForm01Request(checkIsForm01Request(selectedRequest));
    } else {
      setIsForm01Request(false);
    }
  }, [selectedRequest, checkIsForm01Request]);

  // Helper functions
  const getStatusBadge = useCallback((status) => {
    const statusConfig = {
      pending: { class: 'status-pending', label: 'Pending', emoji: '⏳' },
      approved: { class: 'status-approved', label: 'Approved', emoji: '✅' },
      rejected: { class: 'status-rejected', label: 'Rejected', emoji: '❌' },
      'in-progress': { class: 'status-in-progress', label: 'In Progress', emoji: '🔄' },
      completed: { class: 'status-completed', label: 'Completed', emoji: '✅' },
      forwarded: { class: 'status-forwarded', label: 'Forwarded', emoji: '📤' },
      bypassed: { class: 'status-bypassed', label: 'Bypassed', emoji: '⏭️' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`status-badge ${config.class}`}>
        {config.emoji} {config.label}
      </span>
    );
  }, []);

  const getPriorityBadge = useCallback((priority) => {
    const priorityConfig = {
      urgent: { class: 'priority-urgent', label: 'Urgent', emoji: '🔴' },
      high: { class: 'priority-high', label: 'High', emoji: '🟠' },
      medium: { class: 'priority-medium', label: 'Medium', emoji: '🟡' },
      low: { class: 'priority-low', label: 'Low', emoji: '🟢' }
    };

    const config = priorityConfig[priority] || priorityConfig.medium;
    return (
      <span className={`priority-badge ${config.class}`}>
        {config.emoji} {config.label}
      </span>
    );
  }, []);

  const formatDate = useCallback((date) => {
    if (!date) return 'N/A';
    try {
      return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  }, []);

  // Update request status
  const updateRequestStatus = useCallback(async (requestId, status, comment = '', recipient = '') => {
    setLoading(true);
    try {
      console.log(`🔄 Updating request ${requestId} to status: ${status}${recipient ? ` with recipient: ${recipient}` : ''}`);
      
      const response = await fetch(`${API_BASE_URL}/requests/${requestId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('insa_token') || ''}`
        },
        body: JSON.stringify({ 
          status: status,
          approvalComment: comment,
          ...(recipient && { sendTo: recipient }),
          updatedAt: new Date().toISOString()
        })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        console.log(`✅ Request ${status} successfully`);
        const recipientMsg = recipient ? ` and sent to ${recipientOptions.find(r => r.value === recipient)?.label || recipient}` : '';
        showTempNotification(`Request ${status} successfully${recipientMsg}`, 'success');
        
        // Reset state
        setSelectedAction('');
        setSelectedRecipient('');
        setApprovalComment('');
        
        // Refresh requests from backend
        await fetchRequests();
        
        // Close modals
        setShowDetailsModal(false);
        setFullPageView(false);
        setShowSubmitPopup(false);
        setSelectedRequest(null);
      } else {
        console.error('❌ Error updating request:', result.message);
        showTempNotification(result.message || 'Failed to update request', 'error');
      }
    } catch (error) {
      console.error('❌ Network error updating request:', error);
      showTempNotification('Network error updating request. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL, showTempNotification, fetchRequests, recipientOptions]);

  // Handle action selection (approve/reject/bypass)
  const handleActionSelect = useCallback((action) => {
    setSelectedAction(action);
    
    if (action === 'bypass') {
      // For bypass, we can proceed directly without further steps
      if (selectedRequest) {
        updateRequestStatus(selectedRequest._id, 'bypassed', approvalComment);
      }
    } else {
      // For approve/reject, open the submit popup to select recipient
      setShowSubmitPopup(true);
    }
  }, [selectedRequest, approvalComment, updateRequestStatus]);

  // Handle submit with selected action and recipient
  const handleSubmitWithAction = useCallback(() => {
    if (!selectedAction) {
      showTempNotification('Please select an action (Approve or Reject) first', 'error');
      return;
    }
    
    if (!selectedRecipient) {
      showTempNotification('Please select a recipient for the submission', 'error');
      return;
    }
    
    if (!selectedRequest) {
      showTempNotification('No request selected', 'error');
      return;
    }
    
    // Determine the status based on selected action
    const status = selectedAction === 'approve' ? 'approved' : 'rejected';
    
    // Update the request
    updateRequestStatus(selectedRequest._id, status, approvalComment, selectedRecipient);
  }, [selectedAction, selectedRecipient, selectedRequest, approvalComment, updateRequestStatus, showTempNotification]);

  // Get request title from form data
  const getRequestTitle = useCallback((request) => {
    if (!request) return 'No Title';
    
    // Check formData for different form types
    if (request.formData) {
      if (request.formData.docTitle1) return request.formData.docTitle1;
      if (request.formData.trainingTitle) return request.formData.trainingTitle;
      if (request.formData.requesterName) return `Request from ${request.formData.requesterName}`;
      if (request.formData.documentTitle) return request.formData.documentTitle;
    }
    
    return request.formName || 'No Title';
  }, []);

  // Get form icon based on form type
  const getFormIcon = useCallback((formType) => {
    const iconMap = {
      'creation': '📋',
      'approval': '✓',
      'training': '📚',
      'movement': '📦',
      'form-01': '📋',
      'form-02': '✓',
      'form-04': '📚',
      'form-05': '📦'
    };
    return iconMap[formType] || '📋';
  }, []);

  // Filter and sort requests
  const sortedRequests = useMemo(() => {
    if (!requests || !Array.isArray(requests)) {
      return [];
    }

    const searchLower = (filters.searchTerm || '').toLowerCase();
    
    const filteredRequests = requests.filter(request => {
      if (!request) return false;
      
      // Filter by active tab
      const matchesTab = 
        activeTab === 'pending' ? request.status === 'pending' :
        activeTab === 'approved' ? request.status === 'approved' :
        activeTab === 'rejected' ? request.status === 'rejected' :
        activeTab === 'all-requests' ? true :
        activeTab === 'dashboard' ? true : true;
      
      // Filter by category (using formType or formId)
      const requestCategory = request.formType || request.formId || '';
      const matchesCategory = filters.category === 'all' || 
                            requestCategory.toLowerCase().includes(filters.category.toLowerCase());
      
      // Filter by priority
      const matchesPriority = filters.priority === 'all' || 
                            (request.priority && request.priority === filters.priority);
      
      // Filter by search term
      const requestTitle = getRequestTitle(request);
      const matchesSearch = 
        (requestTitle || '').toLowerCase().includes(searchLower) ||
        (request.submitterName || '').toLowerCase().includes(searchLower) ||
        (request.department || '').toLowerCase().includes(searchLower) ||
        (request.formName || '').toLowerCase().includes(searchLower) ||
        (request.formId || '').toLowerCase().includes(searchLower);

      return matchesTab && matchesCategory && matchesPriority && matchesSearch;
    });

    // Sort by priority and submission date
    const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
    
    return [...filteredRequests].sort((a, b) => {
      const aPriority = priorityOrder[a.priority] || 2;
      const bPriority = priorityOrder[b.priority] || 2;
      
      if (aPriority !== bPriority) {
        return aPriority - bPriority;
      }
      
      // Sort by date (newest first)
      const aDate = new Date(a.createdAt || a.submittedAt || 0);
      const bDate = new Date(b.createdAt || b.submittedAt || 0);
      return bDate - aDate;
    });
  }, [requests, activeTab, filters, getRequestTitle]);

  // Dashboard metrics
  const metrics = useMemo(() => ({
    pending: requests.filter(r => r.status === 'pending').length,
    approved: requests.filter(r => r.status === 'approved').length,
    rejected: requests.filter(r => r.status === 'rejected').length,
    urgent: requests.filter(r => r.priority === 'urgent' && r.status === 'pending').length,
    total: requests.length
  }), [requests]);

  // Render content based on active tab
  const renderContent = () => {
    switch(activeTab) {
      case 'notifications':
        return (
          <div className="dashboard-content">
            <h2>🔔 Notifications</h2>
            <div className="insa-card">
              <p>Notifications will appear here when requests are updated.</p>
              <div className="placeholder-content">
                <p>No new notifications at the moment.</p>
              </div>
            </div>
          </div>
        );
      
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <h2>📊 Approver Dashboard</h2>
            
            {/* Stats Overview */}
            <div className="stats-grid">
              <div className="insa-card stat-card">
                <h3>Pending Requests</h3>
                <p className="stat-number">{metrics.pending}</p>
                <div className="stat-detail">
                  {metrics.urgent > 0 && <span className="urgent-count">{metrics.urgent} urgent</span>}
                </div>
              </div>
              <div className="insa-card stat-card">
                <h3>Approved</h3>
                <p className="stat-number">{metrics.approved}</p>
              </div>
              <div className="insa-card stat-card">
                <h3>Rejected</h3>
                <p className="stat-number">{metrics.rejected}</p>
              </div>
              <div className="insa-card stat-card">
                <h3>Total Requests</h3>
                <p className="stat-number">{metrics.total}</p>
              </div>
            </div>
            
            {/* Recent Requests */}
            <div className="insa-card">
              <h3>Recent Activity</h3>
              {sortedRequests.length > 0 ? (
                <div className="recent-requests">
                  {sortedRequests.slice(0, 5).map(request => (
                    <div 
                      key={request._id}
                      className="request-item"
                      onClick={() => {
                        setSelectedRequest(request);
                        // For Form01, open directly in full page mode
                        if (checkIsForm01Request(request)) {
                          setFullPageView(true);
                          setShowDetailsModal(false);
                        } else {
                          setShowDetailsModal(true);
                          setFullPageView(false);
                        }
                      }}
                    >
                      <div className="request-info">
                        <div className="request-title">{getRequestTitle(request)}</div>
                        <div className="request-meta">
                          <span className="request-id">#{request._id?.substr(-6) || 'N/A'}</span>
                          <span className="request-category">{request.formType || 'General'}</span>
                          {getPriorityBadge(request.priority)}
                        </div>
                      </div>
                      <div className="request-details">
                        {getStatusBadge(request.status)}
                        <div className="request-date">
                          {formatDate(request.createdAt)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No recent requests</p>
              )}
            </div>
          </div>
        );
      
      case 'all-requests':
      case 'pending':
      case 'approved':
      case 'rejected':
        return (
          <div className="dashboard-content">
            <h2>
              {activeTab === 'pending' && '⏳ Pending Requests'}
              {activeTab === 'approved' && '✅ Approved Requests'}
              {activeTab === 'rejected' && '❌ Rejected Requests'}
              {activeTab === 'all-requests' && '📄 All Requests'}
            </h2>
            
            {/* Temporary Notification Banner */}
            {showNotification && (
              <div className={`notification-banner ${notificationMessage.type || 'info'}`}>
                <div className="notification-content">
                  <span className="notification-text">{notificationMessage.text}</span>
                  <button 
                    className="notification-close"
                    onClick={() => setShowNotification(false)}
                  >
                    ×
                  </button>
                </div>
              </div>
            )}
            
            {/* Filters */}
            <div className="insa-card">
              <div className="filters-section">
                <input
                  type="text"
                  placeholder="Search by title, requester, or department..."
                  value={filters.searchTerm}
                  onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
                  className="search-input"
                  style={{ marginBottom: '15px', width: '100%' }}
                />
                
                <div className="filter-row">
                  <select 
                    value={filters.category}
                    onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                    className="filter-select"
                  >
                    <option value="all">All Categories</option>
                    <option value="creation">Document Creation</option>
                    <option value="approval">Approval Requests</option>
                    <option value="training">Training</option>
                  </select>
                  
                  <select 
                    value={filters.priority}
                    onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
                    className="filter-select"
                  >
                    <option value="all">All Priorities</option>
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                  
                  <button 
                    onClick={fetchRequests}
                    className="insa-btn primary refresh-btn"
                    disabled={loading}
                  >
                    {loading ? '🔄 Refreshing...' : '↻ Refresh'}
                  </button>
                </div>
              </div>
              
              {/* Requests Table */}
              {loading ? (
                <div className="loading-state">
                  <div className="loading-spinner"></div>
                  <p>Loading requests...</p>
                </div>
              ) : sortedRequests.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📭</div>
                  <h3>No requests found</h3>
                  <p>Try adjusting your filters</p>
                </div>
              ) : (
                <div className="requests-table">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Form</th>
                        <th>Title</th>
                        <th>Requester</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Submitted</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedRequests.map(request => (
                        <tr key={request._id}>
                          <td>#{request._id?.substr(-6) || 'N/A'}</td>
                          <td>
                            <div className="form-info">
                              <span className="form-icon-small">{getFormIcon(request.formType || request.formId)}</span>
                              <span>{request.formName || 'Unknown Form'}</span>
                            </div>
                          </td>
                          <td>{getRequestTitle(request)}</td>
                          <td>
                            <div className="requester-info">
                              <strong>{request.submitterName || 'Unknown'}</strong>
                              <div className="requester-dept">{request.department || 'General'}</div>
                            </div>
                          </td>
                          <td>{getPriorityBadge(request.priority)}</td>
                          <td>{getStatusBadge(request.status)}</td>
                          <td>{formatDate(request.createdAt)}</td>
                          <td>
                            <div className="action-buttons">
                              <button 
                                className="btn-view"
                                onClick={() => {
                                  setSelectedRequest(request);
                                  // For Form01, open directly in full page mode
                                  if (checkIsForm01Request(request)) {
                                    setFullPageView(true);
                                    setShowDetailsModal(false);
                                  } else {
                                    setShowDetailsModal(true);
                                    setFullPageView(false);
                                  }
                                }}
                              >
                                View
                              </button>
                              
                              {activeTab === 'pending' && request.status === 'pending' && (
                                <>
                                  <button 
                                    className="btn-approve-sm"
                                    onClick={() => {
                                      setSelectedRequest(request);
                                      setSelectedAction('approve');
                                      setShowSubmitPopup(true);
                                    }}
                                    disabled={loading}
                                  >
                                    Approve
                                  </button>
                                  <button 
                                    className="btn-reject-sm"
                                    onClick={() => {
                                      setSelectedRequest(request);
                                      setSelectedAction('reject');
                                      setShowSubmitPopup(true);
                                    }}
                                    disabled={loading}
                                  >
                                    Reject
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="dashboard-content">
            <h2>Welcome to Approver Portal</h2>
            <div className="insa-card">
              <p>Select an option from the sidebar to get started.</p>
              <div className="quick-stats">
                <div className="quick-stat">
                  <div className="stat-number">{metrics.pending}</div>
                  <div className="stat-label">Pending Requests</div>
                </div>
                <div className="quick-stat">
                  <div className="stat-number">{metrics.approved}</div>
                  <div className="stat-label">Approved Today</div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  // Request Details Modal
  const renderRequestModal = () => {
    if (!selectedRequest) return null;

    return (
      <div className="modal-overlay" onClick={() => setShowDetailsModal(false)}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Request Details #{selectedRequest._id?.substr(-6) || 'N/A'}</h2>
            <button 
              className="modal-close"
              onClick={() => setShowDetailsModal(false)}
            >
              ×
            </button>
          </div>
          
          <div className="modal-body">
            <div className="request-details-grid">
              <div className="detail-section">
                <h3>Basic Information</h3>
                <div className="detail-row">
                  <span className="detail-label">Form:</span>
                  <span className="detail-value">{selectedRequest.formName || 'Unknown Form'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Title:</span>
                  <span className="detail-value">{getRequestTitle(selectedRequest)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Requester:</span>
                  <span className="detail-value">{selectedRequest.submitterName || 'Unknown'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Department:</span>
                  <span className="detail-value">{selectedRequest.department || 'General'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Category:</span>
                  <span className="detail-value">
                    <span className="category-badge">{selectedRequest.formType || 'General'}</span>
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Priority:</span>
                  <span className="detail-value">{getPriorityBadge(selectedRequest.priority)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Status:</span>
                  <span className="detail-value">{getStatusBadge(selectedRequest.status)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Form ID:</span>
                  <span className="detail-value">{selectedRequest.formId || 'N/A'}</span>
                </div>
              </div>

              <div className="detail-section">
                <h3>Timeline</h3>
                <div className="detail-row">
                  <span className="detail-label">Submitted:</span>
                  <span className="detail-value">{formatDate(selectedRequest.createdAt)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Last Updated:</span>
                  <span className="detail-value">{formatDate(selectedRequest.updatedAt)}</span>
                </div>
              </div>

              {selectedRequest.formData && Object.keys(selectedRequest.formData).length > 0 && (
                <div className="detail-section full-width">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h3 style={{ margin: 0 }}>Form Content</h3>
                    <button
                      onClick={() => {
                        setShowDetailsModal(false);
                        setFullPageView(true);
                      }}
                      style={{
                        padding: '8px 16px',
                        background: '#1a4a7c',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '14px'
                      }}
                    >
                      📄 View Full Page
                    </button>
                  </div>
                  <div className="form-viewer-wrapper" style={{ 
                    border: '1px solid #ddd', 
                    borderRadius: '4px', 
                    padding: '0',
                    backgroundColor: '#fff',
                    maxHeight: '70vh',
                    overflowY: 'auto'
                  }}>
                    <FormViewer
                      formId={selectedRequest.formId || selectedRequest.formType}
                      formData={selectedRequest.formData}
                      user={user}
                      readOnly={true}
                    />
                  </div>
                </div>
              )}
            </div>
            
            {/* Approval Actions for pending requests */}
            {selectedRequest.status === 'pending' && (
              <div className="approval-actions">
                <h3>Decision</h3>
                <textarea
                  placeholder="Add comments for your decision..."
                  value={approvalComment}
                  onChange={(e) => setApprovalComment(e.target.value)}
                  className="comment-textarea"
                  rows="3"
                />
                
                {/* Action Selection */}
                <div className="action-selection">
                  <div className="action-buttons-horizontal">
                   
                    <button 
                      className={`action-btn ${selectedAction === 'reject' ? 'selected' : ''}`}
                      onClick={() => handleActionSelect('reject')}
                      disabled={loading}
                    >
                      ❌ Reject
                    </button>
                    <button 
                      className={`action-btn ${selectedAction === 'approve' ? 'selected' : ''}`}
                      onClick={() => handleActionSelect('approve')}
                      disabled={loading}
                    >
                      ✅ Approve
                    </button>
                  </div>
                  
                  {/* Submit Button - Only enabled when action is selected */}
                  <div className="submit-section">
                   
                    
                    {selectedAction && (
                      <div className="action-info">
                        Selected action: <strong>{selectedAction.toUpperCase()}</strong>
                     
                        {selectedAction === 'approve' && ' - Will approve and forward'}
                        {selectedAction === 'reject' && ' - Will reject and return to requester'}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Handle full page view
  useEffect(() => {
    if (fullPageView) {
      document.body.classList.add('form-full-page-mode');
    } else {
      document.body.classList.remove('form-full-page-mode');
    }
    
    // Cleanup on unmount
    return () => {
      document.body.classList.remove('form-full-page-mode');
    };
  }, [fullPageView]);

  // Render full page form view
  const renderFullPageForm = () => {
    if (!fullPageView || !selectedRequest) return null;

    return (
      <div className="form-full-page-container" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '20px 0'
      }}>
        <div className="form-full-page-wrapper" style={{ 
          width: '1200px',
          maxWidth: '1200px',
          margin: '0 auto',
          minHeight: 'calc(100vh - 40px)'
        }}>
          <div style={{ 
            position: 'sticky', 
            top: 0, 
            zIndex: 1000, 
            padding: '15px 20px', 
            borderBottom: '1px solid #ddd',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 600 }}>
                {selectedRequest.formName || 'Form View'}
              </h2>
              <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                Request #{selectedRequest._id?.substr(-6) || 'N/A'} • {getRequestTitle(selectedRequest)}
              </p>
            </div>
            <button
              onClick={() => {
                setFullPageView(false);
                setShowDetailsModal(true);
              }}
              style={{
                padding: '10px 20px',
                background: '#1a4a7c',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '14px'
              }}
            >
              ← Back to Details
            </button>
          </div>
          <div style={{ padding: '20px' }}>
            <FormViewer
              formId={selectedRequest.formId || selectedRequest.formType}
              formData={selectedRequest.formData}
              user={user}
              readOnly={true}
            />
          </div>
          
          {/* APPROVER ACTIONS SECTION */}
          {selectedRequest.status === 'pending' && (
            <div style={{
              padding: '20px',
              borderTop: '1px solid #ddd',
              width: '100%',
              background: '#f5f7fa'
            }}>
              <h3 style={{ marginTop: 0, marginBottom: '15px', color: '#1a4a7c' }}>
                Approver Decision Section
              </h3>
              
              {/* Comment Section */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: 600,
                  color: '#333'
                }}>
                  Comments/Remarks
                </label>
                <textarea
                  placeholder="Enter your comments or remarks about this request..."
                  value={approvalComment}
                  onChange={(e) => setApprovalComment(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    marginBottom: '15px',
                    minHeight: '100px',
                    fontFamily: 'inherit',
                    fontSize: '14px',
                    resize: 'vertical'
                  }}
                  rows="4"
                />
              </div>
              
              {/* Action Selection */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: 600,
                  color: '#333'
                }}>
                  Select Action
                </label>
                <div style={{ 
                  display: 'flex', 
                  gap: '12px',
                  flexWrap: 'wrap'
                }}>
                 
                  <button
                    onClick={() => handleActionSelect('reject')}
                    disabled={loading}
                    style={{
                      padding: '12px 28px',
                      background: selectedAction === 'reject' ? '#dc3545' : '#fff',
                      color: selectedAction === 'reject' ? 'white' : '#dc3545',
                      border: `2px solid #dc3545`,
                      borderRadius: '4px',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      fontWeight: 600,
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      minWidth: '120px'
                    }}
                  >
                    ❌ Reject
                  </button>
                  <button
                    onClick={() => handleActionSelect('approve')}
                    disabled={loading}
                    style={{
                      padding: '12px 28px',
                      background: selectedAction === 'approve' ? '#28a745' : '#fff',
                      color: selectedAction === 'approve' ? 'white' : '#28a745',
                      border: `2px solid #28a745`,
                      borderRadius: '4px',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      fontWeight: 600,
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      minWidth: '120px'
                    }}
                  >
                    ✅ Approve
                  </button>
                </div>
              </div>
              
              {/* Submit Button */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: '15px'
              }}>
                {selectedAction && (
                  <div style={{ 
                    fontSize: '14px',
                    color: '#666',
                    marginRight: 'auto'
                  }}>
                    Selected: <strong style={{ color: '#1a4a7c' }}>{selectedAction.toUpperCase()}</strong>
                  </div>
                )}
                
               
              </div>
              
              {/* Status Info */}
              <div style={{ 
                marginTop: '15px', 
                padding: '12px', 
                background: '#e7f3ff', 
                borderRadius: '4px',
                fontSize: '13px',
                color: '#1a4a7c'
              }}>
                <strong>Note:</strong> Select an action (Approve or Reject) to enable the Submit button. 
                Bypass will immediately forward to the next approver.
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render Submit Popup
  const renderSubmitPopup = () => {
    if (!showSubmitPopup) return null;

    const handlePopupSubmit = (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      if (!selectedAction) {
        showTempNotification('Please select an action first', 'error');
        return;
      }
      
      if (!selectedRecipient && selectedAction !== 'bypass') {
        showTempNotification('Please select a recipient for the submission', 'error');
        return;
      }

      handleSubmitWithAction();
    };

    const handlePopupCancel = () => {
      setShowSubmitPopup(false);
      setSelectedRecipient('');
    };

    return (
      <div className="insa-popup-overlay" onClick={handlePopupCancel} style={{ zIndex: 2000 }}>
        <div className="insa-popup-content" onClick={(e) => e.stopPropagation()}>
          <div className="insa-popup-header">
            <h3>Submit Decision</h3>
            <button 
              className="insa-popup-close" 
              onClick={handlePopupCancel}
              type="button"
            >
              ×
            </button>
          </div>
          <div className="insa-popup-body">
            {selectedAction === 'bypass' ? (
              <div>
                <p>You have selected to <strong>BYPASS</strong> this request.</p>
                <p>This will forward the request to the next approver in the chain.</p>
              </div>
            ) : (
              <>
                <p>You have selected to <strong>{selectedAction.toUpperCase()}</strong> this request.</p>
                <p>Please select who you want to send this request to:</p>
                <div className="insa-popup-options">
                  {selectedAction === 'approve' && (
                    <>
                      {recipientOptions.filter(option => option.value !== 'requester').map((option) => (
                        <label key={option.value} className="insa-popup-option">
                          <input
                            type="radio"
                            name="submit-recipient"
                            value={option.value}
                            checked={selectedRecipient === option.value}
                            onChange={(e) => setSelectedRecipient(e.target.value)}
                          />
                          <span>{option.label}</span>
                        </label>
                      ))}
                    </>
                  )}
                  {selectedAction === 'reject' && (
                    <label className="insa-popup-option">
                      <input
                        type="radio"
                        name="submit-recipient"
                        value="requester"
                        checked={selectedRecipient === 'requester'}
                        onChange={(e) => setSelectedRecipient(e.target.value)}
                      />
                      <span>Return to Requester</span>
                    </label>
                  )}
                </div>
              </>
            )}
            
            {/* Display comment preview */}
            {approvalComment && (
              <div className="comment-preview" style={{ 
                marginTop: '15px',
                padding: '10px',
                background: '#f8f9fa',
                border: '1px solid #dee2e6',
                borderRadius: '4px'
              }}>
                <strong>Your Comment:</strong>
                <p style={{ margin: '5px 0 0 0' }}>{approvalComment}</p>
              </div>
            )}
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
              disabled={(!selectedRecipient && selectedAction !== 'bypass') || loading}
            >
              {loading ? 'Processing...' : 
               selectedAction === 'bypass' ? 'Confirm Bypass' : 
               `Confirm ${selectedAction.toUpperCase()}`}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="approver-dashboard">
      {/* Submit Popup */}
      {renderSubmitPopup()}
      
      {/* Full Page Form View */}
      {fullPageView && renderFullPageForm()}
      
      {/* Request Details Modal */}
      {!fullPageView && showDetailsModal && renderRequestModal()}
      
      {/* Main Content - Hide when in full page view */}
      {!fullPageView && renderContent()}
    </div>
  );
};

export default ApproverDashboard;