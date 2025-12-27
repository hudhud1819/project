import React, { useState, useEffect } from 'react';
import { useUser } from '../App';
import './Expert.css';

const Expert = ({ user, activeTab, sidebarItems, onLogout }) => {
  const [expertiseAreas, setExpertiseAreas] = useState([]);
  const [pendingReviews, setPendingReviews] = useState([]);
  const [completedReviews, setCompletedReviews] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    technicalFeasibility: '',
    riskAssessment: '',
    recommendations: '',
    estimatedCost: '',
    timeEstimate: '',
    priority: 'medium',
    status: 'pending'
  });
  const [stats, setStats] = useState({
    totalAssigned: 0,
    pendingReview: 0,
    completed: 0,
    avgReviewTime: 0
  });

  // Get expertise areas based on user's department
  useEffect(() => {
    const getExpertiseAreas = (department) => {
      const expertiseMap = {
        'IT Department': ['Cybersecurity', 'Software Development', 'Network Infrastructure', 'Cloud Computing'],
        'Finance Department': ['Budget Analysis', 'Financial Compliance', 'Risk Assessment', 'Investment Planning'],
        'HR Department': ['Policy Review', 'Compliance', 'Training Programs', 'Organizational Development'],
        'Operations Department': ['Process Optimization', 'Quality Assurance', 'Logistics', 'Resource Management']
      };
      return expertiseMap[department] || ['General Technical Review'];
    };

    const areas = getExpertiseAreas(user?.department);
    setExpertiseAreas(areas);
    loadMockData();
  }, [user]);

  const loadMockData = () => {
    // Mock pending reviews
    const mockPendingReviews = [
      {
        id: 'EXP001',
        title: 'Cloud Migration Security Assessment',
        requester: 'IT Operations Team',
        department: 'IT Department',
        submittedDate: '2024-01-15',
        dueDate: '2024-01-22',
        expertiseRequired: ['Cybersecurity', 'Cloud Computing'],
        priority: 'high',
        description: 'Review security implications of migrating critical applications to AWS cloud environment.',
        documents: 2,
        budget: 500000,
        complexity: 'high'
      },
      {
        id: 'EXP002',
        title: 'Financial Software Compliance Review',
        requester: 'Finance Department',
        department: 'Finance Department',
        submittedDate: '2024-01-14',
        dueDate: '2024-01-20',
        expertiseRequired: ['Financial Compliance', 'Software Development'],
        priority: 'medium',
        description: 'Review new financial software for compliance with government regulations.',
        documents: 3,
        budget: 250000,
        complexity: 'medium'
      },
      {
        id: 'EXP003',
        title: 'Network Infrastructure Upgrade Proposal',
        requester: 'Network Team',
        department: 'IT Department',
        submittedDate: '2024-01-13',
        dueDate: '2024-01-25',
        expertiseRequired: ['Network Infrastructure', 'Budget Analysis'],
        priority: 'low',
        description: 'Technical review of proposed network infrastructure upgrade.',
        documents: 4,
        budget: 1500000,
        complexity: 'high'
      }
    ];

    // Mock completed reviews
    const mockCompletedReviews = [
      {
        id: 'EXP004',
        title: 'Data Privacy Policy Update',
        requester: 'Legal Department',
        department: 'HR Department',
        submittedDate: '2024-01-05',
        completedDate: '2024-01-10',
        expertiseRequired: ['Policy Review', 'Compliance'],
        priority: 'high',
        status: 'approved',
        recommendations: 'Minor revisions needed for GDPR compliance section.',
        reviewTime: 5
      },
      {
        id: 'EXP005',
        title: 'Employee Training Platform Evaluation',
        requester: 'Training Department',
        department: 'HR Department',
        submittedDate: '2024-01-03',
        completedDate: '2024-01-08',
        expertiseRequired: ['Training Programs', 'Software Development'],
        priority: 'medium',
        status: 'approved_with_revisions',
        recommendations: 'Platform meets requirements but needs additional security features.',
        reviewTime: 3
      }
    ];

    setPendingReviews(mockPendingReviews);
    setCompletedReviews(mockCompletedReviews);

    // Calculate stats
    const totalAssigned = mockPendingReviews.length + mockCompletedReviews.length;
    const pendingReview = mockPendingReviews.length;
    const completed = mockCompletedReviews.length;
    const avgReviewTime = mockCompletedReviews.length > 0 
      ? mockCompletedReviews.reduce((sum, review) => sum + review.reviewTime, 0) / mockCompletedReviews.length
      : 0;

    setStats({
      totalAssigned,
      pendingReview,
      completed,
      avgReviewTime: avgReviewTime.toFixed(1)
    });
  };

  const handleSelectRequest = (request) => {
    setSelectedRequest(request);
    setReviewModalOpen(true);
  };

  const handleSubmitReview = () => {
    if (!selectedRequest) return;
    
    // Remove from pending, add to completed
    const updatedPending = pendingReviews.filter(r => r.id !== selectedRequest.id);
    const newCompleted = {
      ...selectedRequest,
      ...reviewForm,
      completedDate: new Date().toISOString().split('T')[0],
      reviewTime: 2
    };
    
    setPendingReviews(updatedPending);
    setCompletedReviews([newCompleted, ...completedReviews]);
    setReviewModalOpen(false);
    setSelectedRequest(null);
    
    // Update stats
    setStats(prev => ({
      ...prev,
      pendingReview: updatedPending.length,
      completed: prev.completed + 1
    }));
    
    alert('Expert review submitted successfully!');
  };

  const calculateDaysRemaining = (dueDate) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getStatusBadge = (status) => {
    const colors = {
      approved: '#2ecc71',
      approved_with_revisions: '#f39c12',
      rejected: '#e74c3c',
      pending: '#3498db'
    };
    
    const labels = {
      approved: 'Approved',
      approved_with_revisions: 'Approved with Revisions',
      rejected: 'Rejected',
      pending: 'Pending'
    };
    
    return (
      <span 
        className="status-badge"
        style={{ backgroundColor: colors[status] }}
      >
        {labels[status]}
      </span>
    );
  };

  const handleReviewFormChange = (field, value) => {
    setReviewForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="expert-dashboard">
      {/* Header */}
      <div className="expert-header">
        <div className="header-left">
          <h1>Technical Expert Dashboard</h1>
          <p className="expert-subtitle">Specialized Technical Review & Assessment</p>
        </div>
        <div className="expert-badge">
          🔬 TECHNICAL EXPERT
        </div>
      </div>

      <div className="user-welcome">
        Welcome, <strong>{user?.name || 'Expert'}</strong> | 
        <span className="expertise-list"> Expertise in: {expertiseAreas.join(', ')}</span>
      </div>

      {/* Stats Overview */}
      <div className="stats-overview">
        <div className="stat-card">
          <div className="stat-icon total">📋</div>
          <div className="stat-content">
            <h3>{stats.totalAssigned}</h3>
            <p>Total Assigned</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon pending">⏳</div>
          <div className="stat-content">
            <h3>{stats.pendingReview}</h3>
            <p>Pending Review</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon completed">✅</div>
          <div className="stat-content">
            <h3>{stats.completed}</h3>
            <p>Completed</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon time">⏱️</div>
          <div className="stat-content">
            <h3>{stats.avgReviewTime}</h3>
            <p>Avg. Days</p>
          </div>
        </div>
      </div>

      {/* Main Content based on activeTab */}
      <div className="expert-content">
        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            <div className="expert-card">
              <h3>🎯 My Expertise Areas</h3>
              <div className="expertise-areas">
                {expertiseAreas.map((area, index) => (
                  <div key={index} className="expertise-area">
                    <div className="area-icon">
                      {area.includes('Security') ? '🔒' : 
                       area.includes('Cloud') ? '☁️' : 
                       area.includes('Network') ? '🌐' : 
                       area.includes('Software') ? '💻' : 
                       area.includes('Finance') ? '💰' : 
                       area.includes('Policy') ? '📜' : 
                       area.includes('Training') ? '🎓' : '🔍'}
                    </div>
                    <div className="area-details">
                      <h4>{area}</h4>
                      <div className="area-stats">
                        <span>3 pending</span>
                        <span>12 completed</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="expert-card">
              <h3>📊 Quick Actions</h3>
              <div className="quick-actions">
                <button className="action-btn primary">
                  <span className="action-icon">📝</span>
                  Start New Review
                </button>
                <button className="action-btn secondary">
                  <span className="action-icon">📊</span>
                  Generate Report
                </button>
                <button className="action-btn success">
                  <span className="action-icon">📚</span>
                  Knowledge Base
                </button>
                <button className="action-btn warning">
                  <span className="action-icon">👥</span>
                  Peer Consultation
                </button>
              </div>
            </div>

            <div className="expert-card">
              <h3>📋 Recent Reviews</h3>
              <div className="recent-reviews">
                {completedReviews.slice(0, 3).map((review) => (
                  <div key={review.id} className="recent-review">
                    <div className="review-title">{review.title}</div>
                    <div className="review-meta">
                      <span>{review.department}</span>
                      <span>{review.completedDate}</span>
                      {getStatusBadge(review.status)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pending-reviews' && (
          <div className="pending-reviews-section">
            <div className="section-header">
              <h3>⏳ Pending Technical Reviews</h3>
              <span className="count-badge">{pendingReviews.length} items</span>
            </div>
            
            {pendingReviews.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🎉</div>
                <h4>No pending reviews</h4>
                <p>All technical reviews have been completed!</p>
              </div>
            ) : (
              <div className="reviews-grid">
                {pendingReviews.map((request) => {
                  const daysRemaining = calculateDaysRemaining(request.dueDate);
                  const isUrgent = daysRemaining <= 2 || request.priority === 'high';
                  
                  return (
                    <div key={request.id} className={`review-card ${isUrgent ? 'urgent' : ''}`}>
                      <div className="card-header">
                        <div>
                          <h4>{request.title}</h4>
                          <div className="card-meta">
                            <span className="request-id">#{request.id}</span>
                            <span className="department">{request.department}</span>
                            <span className="due-date">Due: {request.dueDate}</span>
                          </div>
                        </div>
                        <div className="priority-section">
                          <span className={`priority-badge ${request.priority}`}>
                            {request.priority.toUpperCase()}
                          </span>
                          {isUrgent && <span className="urgent-badge">🚨 URGENT</span>}
                        </div>
                      </div>
                      
                      <p className="card-description">{request.description}</p>
                      
                      <div className="card-details">
                        <div className="detail-row">
                          <span className="label">Expertise Required:</span>
                          <div className="expertise-tags">
                            {request.expertiseRequired.map((exp, idx) => (
                              <span key={idx} className="expertise-tag">{exp}</span>
                            ))}
                          </div>
                        </div>
                        <div className="detail-row">
                          <span className="label">Budget:</span>
                          <span className="value">ETB {request.budget.toLocaleString()}</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">Documents:</span>
                          <span className="value">{request.documents} files</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">Days Remaining:</span>
                          <span className={`value ${isUrgent ? 'urgent-text' : ''}`}>
                            {daysRemaining} days
                          </span>
                        </div>
                      </div>
                      
                      <div className="card-actions">
                        <button 
                          className="btn-review"
                          onClick={() => handleSelectRequest(request)}
                        >
                          🔍 Start Review
                        </button>
                        <button className="btn-details">
                          📄 View Details
                        </button>
                        <button className="btn-extension">
                          📅 Request Extension
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'completed-reviews' && (
          <div className="completed-reviews-section">
            <div className="section-header">
              <h3>✅ Completed Reviews</h3>
              <span className="count-badge">{completedReviews.length} items</span>
            </div>
            
            {completedReviews.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📊</div>
                <h4>No completed reviews yet</h4>
                <p>Start reviewing pending requests to build your history</p>
              </div>
            ) : (
              <div className="reviews-table">
                <table>
                  <thead>
                    <tr>
                      <th>Request ID</th>
                      <th>Title</th>
                      <th>Department</th>
                      <th>Completed Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {completedReviews.map((review) => (
                      <tr key={review.id}>
                        <td>#{review.id}</td>
                        <td>{review.title}</td>
                        <td>{review.department}</td>
                        <td>{review.completedDate}</td>
                        <td>{getStatusBadge(review.status)}</td>
                        <td>
                          <button className="btn-view">View</button>
                          <button className="btn-edit">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'expertise-areas' && (
          <div className="expertise-areas-section">
            <div className="section-header">
              <h3>🎯 Expertise Management</h3>
              <p>Manage your technical expertise areas and specialties</p>
            </div>
            
            <div className="expertise-management">
              <div className="expertise-list-card">
                <h4>Current Expertise Areas</h4>
                <div className="expertise-tags-list">
                  {expertiseAreas.map((area, index) => (
                    <div key={index} className="expertise-tag-large">
                      <span className="tag-icon">
                        {area.includes('Security') ? '🔒' : 
                         area.includes('Cloud') ? '☁️' : 
                         area.includes('Network') ? '🌐' : 
                         area.includes('Software') ? '💻' : 
                         area.includes('Finance') ? '💰' : 
                         area.includes('Policy') ? '📜' : 
                         area.includes('Training') ? '🎓' : '🔍'}
                      </span>
                      <span className="tag-text">{area}</span>
                      <span className="tag-stats">18 reviews</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="expertise-stats-card">
                <h4>Expertise Statistics</h4>
                <div className="stats-list">
                  <div className="stat-item">
                    <span className="stat-label">Total Reviews by Expertise:</span>
                    <span className="stat-value">84</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Average Review Time:</span>
                    <span className="stat-value">2.5 days</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Approval Rate:</span>
                    <span className="stat-value">92%</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Peer Consultations:</span>
                    <span className="stat-value">12</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Common tabs */}
        {activeTab === 'notifications' && (
          <div className="notifications-section">
            <h3>🔔 Notifications</h3>
            <div className="notifications-list">
              <div className="notification-item new">
                <div className="notification-icon">📋</div>
                <div className="notification-content">
                  <p><strong>New assignment:</strong> Security Audit Review</p>
                  <small>Just now</small>
                </div>
              </div>
              <div className="notification-item">
                <div className="notification-icon">⏰</div>
                <div className="notification-content">
                  <p><strong>Reminder:</strong> Cloud Migration review due in 2 days</p>
                  <small>2 hours ago</small>
                </div>
              </div>
              <div className="notification-item">
                <div className="notification-icon">✅</div>
                <div className="notification-content">
                  <p><strong>Completed:</strong> Financial Software review approved</p>
                  <small>Yesterday</small>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'request' && (
          <div className="request-section">
            <h3>📄 Request Management</h3>
            <div className="request-actions">
              <button className="insa-btn primary">Submit New Review</button>
              <button className="insa-btn secondary">Request Additional Information</button>
              <button className="insa-btn success">Schedule Peer Review</button>
              <button className="insa-btn warning">Update Expertise Profile</button>
            </div>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {reviewModalOpen && selectedRequest && (
        <div className="modal-overlay">
          <div className="review-modal">
            <div className="modal-header">
              <h3>🔬 Expert Review: {selectedRequest.title}</h3>
              <button className="modal-close" onClick={() => setReviewModalOpen(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="form-section">
                <label>Technical Feasibility</label>
                <textarea 
                  value={reviewForm.technicalFeasibility}
                  onChange={(e) => handleReviewFormChange('technicalFeasibility', e.target.value)}
                  placeholder="Assess technical viability, resources, and implementation challenges..."
                  rows={4}
                />
              </div>
              
              <div className="form-section">
                <label>Risk Assessment</label>
                <textarea 
                  value={reviewForm.riskAssessment}
                  onChange={(e) => handleReviewFormChange('riskAssessment', e.target.value)}
                  placeholder="Identify potential risks, security concerns, compliance issues..."
                  rows={4}
                />
              </div>
              
              <div className="form-section">
                <label>Recommendations</label>
                <textarea 
                  value={reviewForm.recommendations}
                  onChange={(e) => handleReviewFormChange('recommendations', e.target.value)}
                  placeholder="Provide specific recommendations, alternatives, or improvements..."
                  rows={4}
                />
              </div>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>Estimated Cost Impact</label>
                  <input 
                    type="text"
                    value={reviewForm.estimatedCost}
                    onChange={(e) => handleReviewFormChange('estimatedCost', e.target.value)}
                    placeholder="e.g., ETB 50,000 additional"
                  />
                </div>
                
                <div className="form-group">
                  <label>Time Estimate</label>
                  <input 
                    type="text"
                    value={reviewForm.timeEstimate}
                    onChange={(e) => handleReviewFormChange('timeEstimate', e.target.value)}
                    placeholder="e.g., 2-3 months"
                  />
                </div>
                
                <div className="form-group">
                  <label>Priority Level</label>
                  <select 
                    value={reviewForm.priority}
                    onChange={(e) => handleReviewFormChange('priority', e.target.value)}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Review Status</label>
                  <select 
                    value={reviewForm.status}
                    onChange={(e) => handleReviewFormChange('status', e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="approved_with_revisions">Approved with Revisions</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setReviewModalOpen(false)}>Cancel</button>
              <button className="btn-submit" onClick={handleSubmitReview}>Submit Expert Review</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Expert;