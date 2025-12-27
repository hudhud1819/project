import React, { useState, useEffect } from 'react';
import { useUser } from '../App';
import './Division.css';

const Division = ({ user, activeTab, sidebarItems, onLogout }) => {
  const [divisionData, setDivisionData] = useState({
    divisionName: '',
    teams: [],
    resources: {},
    metrics: {},
    pendingItems: [],
    recentActivities: [],
    archiveRequests: [] // Add this for archive requests
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [resourceModalOpen, setResourceModalOpen] = useState(false);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [stats, setStats] = useState({
    totalTeams: 0,
    totalMembers: 0,
    activeProjects: 0,
    budgetUtilization: 0,
    pendingApprovals: 0 // Add this
  });
  const [selectedArchiveRequest, setSelectedArchiveRequest] = useState(null);
  const [archiveModalOpen, setArchiveModalOpen] = useState(false);

  const API_BASE_URL = 'http://localhost:5001'; // Adjust based on your backend URL

  useEffect(() => {
    fetchDivisionData();
    if (activeTab === 'archive-approval') {
      fetchArchiveRequests();
    }
  }, [user, activeTab]);

  const fetchDivisionData = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Determine division name based on user's department
      let divisionName = 'Operations';
      if (user?.department) {
        if (user.department.includes('IT')) divisionName = 'IT';
        else if (user.department.includes('Finance')) divisionName = 'Finance';
        else if (user.department.includes('HR')) divisionName = 'Human Resources';
        else if (user.department.includes('Operations')) divisionName = 'Operations';
      }

      // Mock data
      const mockData = {
        divisionName: divisionName,
        teams: [
          { 
            id: 1, 
            name: 'Team Alpha', 
            lead: 'Alemayehu Kebede', 
            members: 8, 
            activeProjects: 3,
            performance: 92,
            status: 'active',
            skills: ['Java', 'Python', 'AWS', 'React']
          },
          { 
            id: 2, 
            name: 'Team Beta', 
            lead: 'Tigist Mekonnen', 
            members: 6, 
            activeProjects: 2,
            performance: 88,
            status: 'active',
            skills: ['Node.js', 'MongoDB', 'Docker', 'Angular']
          },
          { 
            id: 3, 
            name: 'Team Gamma', 
            lead: 'Dawit Haile', 
            members: 7, 
            activeProjects: 4,
            performance: 95,
            status: 'active',
            skills: ['.NET', 'SQL Server', 'Azure', 'Vue.js']
          }
        ],
        resources: {
          budget: {
            total: 2500000,
            allocated: 1850000,
            remaining: 650000,
            utilization: 74
          }
        },
        metrics: {
          efficiency: 89,
          completionRate: 94,
          pendingRequests: 8,
          approvedThisMonth: 15,
          budgetUtilization: 74,
          teamSatisfaction: 88
        },
        pendingItems: [
          { id: 301, type: 'request', title: 'Software License Renewal', department: 'IT', priority: 'high', daysPending: 2 },
          { id: 302, type: 'approval', title: 'Team Member Leave Request', department: 'HR', priority: 'medium', daysPending: 1 }
        ],
        recentActivities: [
          { id: 401, action: 'approved', item: 'Team Budget Allocation', user: 'Finance Team', time: '2 hours ago' },
          { id: 402, action: 'created', item: 'New Project Plan', user: 'Team Alpha', time: 'Yesterday' }
        ],
        archiveRequests: [] // Initialize empty
      };

      setDivisionData(mockData);

      // Calculate stats
      const totalTeams = mockData.teams.length;
      const totalMembers = mockData.teams.reduce((sum, team) => sum + team.members, 0);
      const activeProjects = mockData.teams.reduce((sum, team) => sum + team.activeProjects, 0);
      const budgetUtilization = mockData.metrics.budgetUtilization;

      setStats({
        totalTeams,
        totalMembers,
        activeProjects,
        budgetUtilization,
        pendingApprovals: 0 // Will be updated by fetchArchiveRequests
      });

    } catch (error) {
      console.error('Error fetching division data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // NEW FUNCTION: Fetch archive requests that need re-approval
  const fetchArchiveRequests = async () => {
    try {
      console.log('🔍 Fetching archive requests for Division Head...');
      
      // Fetch requests from the archive that need attention
      const response = await fetch(`${API_BASE_URL}/api/requests/recipient/division_head`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        console.log(`✅ Found ${data.count} archive requests`);
        
        // Filter for requests that might need re-approval or are in specific statuses
        const archiveRequests = data.data.filter(request => 
          request.status === 'returned' || 
          request.status === 'under_review' ||
          (request.recipient === 'division_head' && 
           (request.status === 'pending' || request.status === 'draft'))
        );
        
        // Also check FormArchive collection for archived versions that need attention
        const archiveResponse = await fetch(`${API_BASE_URL}/api/requests/archive`);
        if (archiveResponse.ok) {
          const archiveData = await archiveResponse.json();
          if (archiveData.success) {
            console.log(`📚 Archive collection: ${archiveData.count} entries`);
          }
        }
        
        setDivisionData(prev => ({
          ...prev,
          archiveRequests: archiveRequests
        }));
        
        // Update stats
        setStats(prev => ({
          ...prev,
          pendingApprovals: archiveRequests.length
        }));
        
        return archiveRequests;
      }
    } catch (error) {
      console.error('❌ Error fetching archive requests:', error);
      // Fallback to mock data
      const mockArchiveRequests = [
        {
          _id: 'arch_001',
          formId: 'form-01',
          formName: 'Document Creation Form',
          formNumber: 'OF/DG/001',
          status: 'returned',
          submittedBy: 'user123',
          submitterName: 'John Doe',
          department: 'IT',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-20T14:45:00Z',
          approvalComment: 'Please review the document type and resubmit',
          formData: {
            docTitle1: 'Updated Software Requirements Document',
            documentType: 'Technical Specification'
          }
        },
        {
          _id: 'arch_002',
          formId: 'form-02',
          formName: 'Document Approval Request',
          formNumber: 'OF/DG/002',
          status: 'under_review',
          submittedBy: 'user456',
          submitterName: 'Jane Smith',
          department: 'Finance',
          createdAt: '2024-01-18T09:15:00Z',
          updatedAt: '2024-01-19T16:20:00Z',
          approvalComment: 'Budget allocation needs adjustment',
          formData: {
            documentTitle: 'Q4 Financial Report',
            budgetAmount: 50000
          }
        }
      ];
      
      setDivisionData(prev => ({
        ...prev,
        archiveRequests: mockArchiveRequests
      }));
      
      setStats(prev => ({
        ...prev,
        pendingApprovals: mockArchiveRequests.length
      }));
      
      return mockArchiveRequests;
    }
  };

  // NEW FUNCTION: Handle archive request selection
  const handleArchiveRequestSelect = (request) => {
    setSelectedArchiveRequest(request);
    setArchiveModalOpen(true);
  };

  // NEW FUNCTION: Approve archive request
  const handleApproveArchiveRequest = async (requestId) => {
    try {
      console.log(`✅ Approving archive request: ${requestId}`);
      
      const response = await fetch(`${API_BASE_URL}/api/requests/${requestId}/approve`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'approve',
          comments: 'Archive request approved by Division Head',
          performedBy: user?.name || 'Division Head',
          performedById: user?.id || 'division_head',
          recipient: 'assistant_director' // Send to next approver
        })
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('✅ Archive request approved:', result);
        
        // Remove from list
        setDivisionData(prev => ({
          ...prev,
          archiveRequests: prev.archiveRequests.filter(req => req._id !== requestId)
        }));
        
        // Update stats
        setStats(prev => ({
          ...prev,
          pendingApprovals: prev.pendingApprovals - 1
        }));
        
        alert('Archive request approved successfully!');
        setArchiveModalOpen(false);
      } else {
        throw new Error('Failed to approve request');
      }
    } catch (error) {
      console.error('❌ Error approving archive request:', error);
      alert('Failed to approve archive request');
    }
  };

  // NEW FUNCTION: Reject archive request
  const handleRejectArchiveRequest = async (requestId) => {
    try {
      console.log(`❌ Rejecting archive request: ${requestId}`);
      
      const response = await fetch(`${API_BASE_URL}/api/requests/${requestId}/approve`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'reject',
          comments: 'Archive request rejected by Division Head',
          performedBy: user?.name || 'Division Head',
          performedById: user?.id || 'division_head',
          recipient: 'requester' // Send back to requester
        })
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('✅ Archive request rejected:', result);
        
        // Remove from list
        setDivisionData(prev => ({
          ...prev,
          archiveRequests: prev.archiveRequests.filter(req => req._id !== requestId)
        }));
        
        // Update stats
        setStats(prev => ({
          ...prev,
          pendingApprovals: prev.pendingApprovals - 1
        }));
        
        alert('Archive request rejected successfully!');
        setArchiveModalOpen(false);
      } else {
        throw new Error('Failed to reject request');
      }
    } catch (error) {
      console.error('❌ Error rejecting archive request:', error);
      alert('Failed to reject archive request');
    }
  };

  // NEW FUNCTION: Return archive request for revision
  const handleReturnArchiveRequest = async (requestId) => {
    try {
      console.log(`↩️ Returning archive request: ${requestId}`);
      
      const response = await fetch(`${API_BASE_URL}/api/requests/${requestId}/approve`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'return',
          comments: 'Please revise and resubmit',
          performedBy: user?.name || 'Division Head',
          performedById: user?.id || 'division_head',
          recipient: 'requester',
          status: 'returned'
        })
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('✅ Archive request returned:', result);
        
        // Remove from list (it will go back to requester)
        setDivisionData(prev => ({
          ...prev,
          archiveRequests: prev.archiveRequests.filter(req => req._id !== requestId)
        }));
        
        // Update stats
        setStats(prev => ({
          ...prev,
          pendingApprovals: prev.pendingApprovals - 1
        }));
        
        alert('Archive request returned for revision!');
        setArchiveModalOpen(false);
      } else {
        throw new Error('Failed to return request');
      }
    } catch (error) {
      console.error('❌ Error returning archive request:', error);
      alert('Failed to return archive request');
    }
  };

  // NEW FUNCTION: View archive request history
  const handleViewArchiveHistory = async (requestId) => {
    try {
      console.log(`📜 Viewing history for archive request: ${requestId}`);
      
      const response = await fetch(`${API_BASE_URL}/api/requests/${requestId}/history`);
      
      if (response.ok) {
        const history = await response.json();
        console.log('📜 Archive request history:', history);
        
        // You can display this in a modal or separate section
        alert(`History found: ${history.data.history?.length || 0} entries`);
      } else {
        throw new Error('Failed to fetch history');
      }
    } catch (error) {
      console.error('❌ Error fetching archive history:', error);
      alert('Failed to fetch archive history');
    }
  };

  // Update existing functions to handle archive requests
  const handleApproveRequest = (requestId) => {
    console.log('Approving request:', requestId);
    const updatedPending = divisionData.pendingItems.filter(item => item.id !== requestId);
    setDivisionData(prev => ({
      ...prev,
      pendingItems: updatedPending
    }));
    alert(`Request ${requestId} approved`);
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      high: '#e74c3c',
      medium: '#f39c12',
      low: '#2ecc71',
      urgent: '#c0392b',
      critical: '#8e44ad'
    };
    
    return (
      <span 
        className="priority-badge"
        style={{ backgroundColor: colors[priority] || '#95a5a6' }}
      >
        {priority?.toUpperCase() || 'MEDIUM'}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      pending: '#f39c12',
      approved: '#2ecc71',
      rejected: '#e74c3c',
      returned: '#3498db',
      under_review: '#9b59b6',
      draft: '#95a5a6',
      in_progress: '#1abc9c',
      completed: '#27ae60',
      forwarded: '#2980b9',
      cancelled: '#7f8c8d'
    };
    
    return (
      <span 
        className="status-badge"
        style={{ 
          backgroundColor: statusColors[status] || '#95a5a6',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '12px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}
      >
        {status?.replace('_', ' ').toUpperCase() || 'UNKNOWN'}
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="division-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading Division Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="division-container">
      {/* Header - Updated with pending approvals */}
      <div className="division-header">
        <div className="header-content">
          <div>
            <h1>{divisionData.divisionName} Division</h1>
            <p className="division-subtitle">Departmental Management & Operations</p>
            {stats.pendingApprovals > 0 && (
              <div className="approval-alert">
                ⚠️ {stats.pendingApprovals} archive requests require your approval
              </div>
            )}
          </div>
          <div className="header-badge">
            🏢 DIVISION HEAD
          </div>
        </div>
        
        <div className="user-info">
          <div className="user-avatar">
            {user?.name?.charAt(0) || 'D'}
          </div>
          <div className="user-details">
            <h4>{user?.name || 'Division Head'}</h4>
            <p className="user-role">Division Head</p>
            <p className="user-department">{divisionData.divisionName} Division</p>
            <div className="user-stats">
              <span className="stat-item">📊 {stats.totalTeams} Teams</span>
              <span className="stat-item">👥 {stats.totalMembers} Members</span>
              {stats.pendingApprovals > 0 && (
                <span className="stat-item alert">⚠️ {stats.pendingApprovals} Pending</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview - Updated */}
      <div className="stats-overview">
        <div className="stat-card">
          <div className="stat-icon total-teams">👥</div>
          <div className="stat-content">
            <h3>{stats.totalTeams}</h3>
            <p>Total Teams</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon total-members">👤</div>
          <div className="stat-content">
            <h3>{stats.totalMembers}</h3>
            <p>Team Members</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active-projects">📊</div>
          <div className="stat-content">
            <h3>{stats.activeProjects}</h3>
            <p>Active Projects</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon pending-approvals">⚠️</div>
          <div className="stat-content">
            <h3>{stats.pendingApprovals}</h3>
            <p>Pending Approvals</p>
            {stats.pendingApprovals > 0 && (
              <div className="stat-alert">Action Required</div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content - Add Archive Approval Tab */}
      <div className="division-content">
        {/* Add new tab for archive approvals */}
        {activeTab === 'archive-approval' && (
          <div className="archive-approval-view">
            <div className="section-header">
              <h3>📋 Archive Requests Requiring Approval</h3>
              <button 
                className="btn-refresh"
                onClick={fetchArchiveRequests}
              >
                🔄 Refresh List
              </button>
            </div>

            {divisionData.archiveRequests.length === 0 ? (
              <div className="no-requests">
                <div className="empty-state">
                  <div className="empty-icon">✅</div>
                  <h4>No Archive Requests Pending</h4>
                  <p>All archive requests have been processed.</p>
                  <button 
                    className="btn-check-again"
                    onClick={fetchArchiveRequests}
                  >
                    Check Again
                  </button>
                </div>
              </div>
            ) : (
              <div className="archive-requests-table">
                <table className="requests-table">
                  <thead>
                    <tr>
                      <th>Form</th>
                      <th>Request Details</th>
                      <th>Submitted By</th>
                      <th>Department</th>
                      <th>Status</th>
                      <th>Last Updated</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {divisionData.archiveRequests.map((request) => (
                      <tr key={request._id}>
                        <td>
                          <div className="form-info">
                            <div className="form-name">{request.formName}</div>
                            <div className="form-number">{request.formNumber}</div>
                          </div>
                        </td>
                        <td>
                          <div className="request-details">
                            <div className="request-title">
                              {request.formData?.docTitle1 || 
                               request.formData?.documentTitle || 
                               request.formData?.trainingTitle || 
                               'No Title'}
                            </div>
                            {request.approvalComment && (
                              <div className="request-comment">
                                <strong>Comment:</strong> {request.approvalComment}
                              </div>
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="submitted-by">
                            <div className="submitter-name">{request.submitterName}</div>
                            <div className="submitter-id">{request.submittedBy}</div>
                          </div>
                        </td>
                        <td>
                          <div className="department-badge">
                            {request.department}
                          </div>
                        </td>
                        <td>
                          {getStatusBadge(request.status)}
                        </td>
                        <td>
                          <div className="timestamp">
                            {new Date(request.updatedAt).toLocaleDateString()}
                          </div>
                        </td>
                        <td>
                          <div className="archive-actions">
                            <button 
                              className="btn-view-details"
                              onClick={() => handleArchiveRequestSelect(request)}
                            >
                              👁️ View
                            </button>
                            <button 
                              className="btn-approve-small"
                              onClick={() => handleApproveArchiveRequest(request._id)}
                            >
                              ✅
                            </button>
                            <button 
                              className="btn-reject-small"
                              onClick={() => handleRejectArchiveRequest(request._id)}
                            >
                              ❌
                            </button>
                            <button 
                              className="btn-history"
                              onClick={() => handleViewArchiveHistory(request._id)}
                            >
                              📜
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Archive Request Summary */}
            <div className="archive-summary">
              <h4>📊 Archive Request Summary</h4>
              <div className="summary-stats">
                <div className="summary-stat">
                  <span className="stat-label">Total Requests</span>
                  <span className="stat-value">{divisionData.archiveRequests.length}</span>
                </div>
                <div className="summary-stat">
                  <span className="stat-label">Returned</span>
                  <span className="stat-value">
                    {divisionData.archiveRequests.filter(r => r.status === 'returned').length}
                  </span>
                </div>
                <div className="summary-stat">
                  <span className="stat-label">Under Review</span>
                  <span className="stat-value">
                    {divisionData.archiveRequests.filter(r => r.status === 'under_review').length}
                  </span>
                </div>
                <div className="summary-stat">
                  <span className="stat-label">Pending</span>
                  <span className="stat-value">
                    {divisionData.archiveRequests.filter(r => r.status === 'pending').length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Rest of your existing tabs remain the same */}
        {activeTab === 'dashboard' && (
          <div className="dashboard-view">
            {/* ... existing dashboard content ... */}
          </div>
        )}

        {activeTab === 'teams' && (
          <div className="teams-view">
            {/* ... existing teams content ... */}
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="resources-view">
            {/* ... existing resources content ... */}
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="performance-view">
            {/* ... existing performance content ... */}
          </div>
        )}

        {/* Add link to archive approval in other tabs if needed */}
        {activeTab !== 'archive-approval' && stats.pendingApprovals > 0 && (
          <div className="archive-notification">
            <div className="notification-content">
              <span className="notification-icon">⚠️</span>
              <span>
                You have {stats.pendingApprovals} archive requests requiring approval. 
                <button 
                  className="btn-view-archive"
                  onClick={() => {/* Navigate to archive-approval tab */}}
                >
                  View Now
                </button>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Archive Request Detail Modal */}
      {archiveModalOpen && selectedArchiveRequest && (
        <div className="modal-overlay">
          <div className="archive-detail-modal">
            <div className="modal-header">
              <h3>📋 Archive Request Details</h3>
              <button className="modal-close" onClick={() => setArchiveModalOpen(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="request-header">
                <div className="request-title-large">
                  {selectedArchiveRequest.formName} - {selectedArchiveRequest.formNumber}
                </div>
                <div className="request-status-row">
                  <div className="status-display">
                    {getStatusBadge(selectedArchiveRequest.status)}
                    <span className="status-label">Current Status</span>
                  </div>
                  <div className="request-meta">
                    <span>Submitted: {new Date(selectedArchiveRequest.createdAt).toLocaleDateString()}</span>
                    <span>Last Updated: {new Date(selectedArchiveRequest.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="request-details-grid">
                <div className="detail-section">
                  <h4>Requester Information</h4>
                  <div className="detail-group">
                    <label>Name</label>
                    <p>{selectedArchiveRequest.submitterName}</p>
                  </div>
                  <div className="detail-group">
                    <label>Employee ID</label>
                    <p>{selectedArchiveRequest.submittedBy}</p>
                  </div>
                  <div className="detail-group">
                    <label>Department</label>
                    <p>{selectedArchiveRequest.department}</p>
                  </div>
                </div>

                <div className="detail-section">
                  <h4>Form Details</h4>
                  <div className="detail-group">
                    <label>Form Type</label>
                    <p>{selectedArchiveRequest.formName}</p>
                  </div>
                  <div className="detail-group">
                    <label>Form Number</label>
                    <p>{selectedArchiveRequest.formNumber}</p>
                  </div>
                  <div className="detail-group">
                    <label>Form ID</label>
                    <p>{selectedArchiveRequest.formId}</p>
                  </div>
                </div>

                <div className="detail-section full-width">
                  <h4>Form Data</h4>
                  <div className="form-data-display">
                    <pre>
                      {JSON.stringify(selectedArchiveRequest.formData, null, 2)}
                    </pre>
                  </div>
                </div>

                {selectedArchiveRequest.approvalComment && (
                  <div className="detail-section full-width">
                    <h4>Previous Comment</h4>
                    <div className="comment-display">
                      {selectedArchiveRequest.approvalComment}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="modal-footer">
              <div className="action-buttons">
                <button 
                  className="btn-return"
                  onClick={() => handleReturnArchiveRequest(selectedArchiveRequest._id)}
                >
                  ↩️ Return for Revision
                </button>
                <button 
                  className="btn-reject"
                  onClick={() => handleRejectArchiveRequest(selectedArchiveRequest._id)}
                >
                  ❌ Reject
                </button>
                <button 
                  className="btn-approve"
                  onClick={() => handleApproveArchiveRequest(selectedArchiveRequest._id)}
                >
                  ✅ Approve
                </button>
              </div>
              <button 
                className="btn-history-full"
                onClick={() => handleViewArchiveHistory(selectedArchiveRequest._id)}
              >
                📜 View Full History
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rest of your existing modals remain the same */}
      {teamModalOpen && selectedTeam && (
        <div className="modal-overlay">
          {/* ... existing team modal ... */}
        </div>
      )}

      {resourceModalOpen && (
        <div className="modal-overlay">
          {/* ... existing resource modal ... */}
        </div>
      )}
    </div>
  );
};

export default Division;