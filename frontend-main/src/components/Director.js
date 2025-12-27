import React, { useState, useEffect } from 'react';
import { useUser } from '../App';
import './Director.css'; // Changed to Director.css

const Director = ({ user, activeTab, sidebarItems, onLogout }) => {
  const [directorData, setDirectorData] = useState({
    directorateName: '',
    departments: [], // Changed from teams to departments
    strategicInitiatives: [],
    budgetAllocations: {},
    executiveMetrics: {},
    pendingApprovals: [], // Higher-level approvals
    executiveDecisions: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [strategyModalOpen, setStrategyModalOpen] = useState(false);
  const [stats, setStats] = useState({
    totalDepartments: 0,
    totalEmployees: 0,
    strategicInitiatives: 0,
    annualBudget: 0,
    budgetUtilization: 0,
    pendingDirectApprovals: 0
  });

  const API_BASE_URL = 'http://localhost:5001';

  useEffect(() => {
    fetchDirectorData();
    if (activeTab === 'high-level-approvals') {
      fetchHighLevelApprovals();
    }
  }, [user, activeTab]);

  const fetchDirectorData = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Determine directorate name based on user
      let directorateName = 'Director General';
      if (user?.role === 'director') {
        directorateName = user.department ? `${user.department} Directorate` : 'General Directorate';
      }

      // Mock data for Director-level view
      const mockData = {
        directorateName: directorateName,
        departments: [
          { 
            id: 1, 
            name: 'Operations Directorate', 
            director: 'Dr. Samuel Bekele', 
            employees: 85, 
            annualBudget: 8500000,
            performance: 94,
            status: 'excellent',
            keyInitiatives: ['Digital Transformation', 'Process Optimization', 'Quality Improvement']
          },
          { 
            id: 2, 
            name: 'Finance Directorate', 
            director: 'Mrs. Helen Tadesse', 
            employees: 42, 
            annualBudget: 6500000,
            performance: 96,
            status: 'excellent',
            keyInitiatives: ['Financial Automation', 'Cost Control', 'Revenue Enhancement']
          },
          { 
            id: 3, 
            name: 'IT & Digital Directorate', 
            director: 'Eng. Michael Assefa', 
            employees: 68, 
            annualBudget: 7200000,
            performance: 91,
            status: 'good',
            keyInitiatives: ['Cloud Migration', 'Cybersecurity', 'AI Implementation']
          },
          { 
            id: 4, 
            name: 'Human Resources Directorate', 
            director: 'Mrs. Sarah Mohammed', 
            employees: 35, 
            annualBudget: 4500000,
            performance: 89,
            status: 'good',
            keyInitiatives: ['Talent Development', 'HR Digitalization', 'Performance Management']
          }
        ],
        strategicInitiatives: [
          { 
            id: 1, 
            name: 'Digital Transformation 2024', 
            budget: 12500000, 
            timeline: '2024-2025',
            progress: 65,
            status: 'in-progress',
            departments: ['IT', 'Operations', 'Finance']
          },
          { 
            id: 2, 
            name: 'Organizational Restructuring', 
            budget: 8500000, 
            timeline: '2024',
            progress: 40,
            status: 'in-progress',
            departments: ['HR', 'All Departments']
          },
          { 
            id: 3, 
            name: 'Market Expansion', 
            budget: 18500000, 
            timeline: '2024-2026',
            progress: 25,
            status: 'planning',
            departments: ['Operations', 'Finance', 'Marketing']
          }
        ],
        budgetAllocations: {
          totalAnnualBudget: 45000000,
          allocated: 38500000,
          remaining: 6500000,
          utilization: 86,
          byDepartment: {
            operations: 8500000,
            finance: 6500000,
            it: 7200000,
            hr: 4500000,
            marketing: 3800000,
            logistics: 5200000,
            legal: 2800000
          }
        },
        executiveMetrics: {
          organizationalEfficiency: 92,
          financialHealth: 94,
          employeeSatisfaction: 88,
          strategicAlignment: 91,
          riskExposure: 15,
          growthRate: 12.5
        },
        pendingApprovals: [
          { 
            id: 501, 
            type: 'budget', 
            title: 'Annual Budget Approval', 
            amount: 45000000, 
            department: 'Finance',
            priority: 'critical', 
            daysPending: 1 
          },
          { 
            id: 502, 
            type: 'strategy', 
            title: 'Digital Transformation Strategy', 
            department: 'IT', 
            priority: 'high', 
            daysPending: 3 
          },
          { 
            id: 503, 
            type: 'policy', 
            title: 'New Remote Work Policy', 
            department: 'HR', 
            priority: 'high', 
            daysPending: 2 
          },
          { 
            id: 504, 
            type: 'investment', 
            title: 'New Office Building Investment', 
            amount: 85000000, 
            department: 'Operations',
            priority: 'critical', 
            daysPending: 5 
          }
        ],
        executiveDecisions: [
          { 
            id: 601, 
            decision: 'Approved Organizational Restructure', 
            impact: 'High', 
            date: '2024-01-15',
            status: 'implemented' 
          },
          { 
            id: 602, 
            decision: 'Signed Partnership Agreement', 
            impact: 'Very High', 
            date: '2024-01-10',
            status: 'implemented' 
          },
          { 
            id: 603, 
            decision: 'Initiated Digital Transformation', 
            impact: 'Transformational', 
            date: '2024-01-05',
            status: 'in-progress' 
          }
        ]
      };

      setDirectorData(mockData);

      // Calculate stats
      const totalDepartments = mockData.departments.length;
      const totalEmployees = mockData.departments.reduce((sum, dept) => sum + dept.employees, 0);
      const strategicInitiatives = mockData.strategicInitiatives.length;
      const annualBudget = mockData.budgetAllocations.totalAnnualBudget;
      const budgetUtilization = mockData.budgetAllocations.utilization;

      setStats({
        totalDepartments,
        totalEmployees,
        strategicInitiatives,
        annualBudget,
        budgetUtilization,
        pendingDirectApprovals: mockData.pendingApprovals.length
      });

    } catch (error) {
      console.error('Error fetching director data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch high-level approvals from backend
  const fetchHighLevelApprovals = async () => {
    try {
      console.log('🔍 Fetching director-level approvals...');
      
      // Fetch requests that need director approval
      const response = await fetch(`${API_BASE_URL}/api/requests/recipient/director`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        console.log(`✅ Found ${data.count} requests for director approval`);
        
        // Filter for critical or high-priority items
        const highLevelApprovals = data.data.filter(request => 
          request.priority === 'critical' || 
          request.priority === 'urgent' ||
          request.approvalLevel === 'director' ||
          request.sendTo === 'director' ||
          request.amount > 1000000 // Large amounts need director approval
        );
        
        setDirectorData(prev => ({
          ...prev,
          pendingApprovals: highLevelApprovals
        }));
        
        setStats(prev => ({
          ...prev,
          pendingDirectApprovals: highLevelApprovals.length
        }));
      }
    } catch (error) {
      console.error('❌ Error fetching director approvals:', error);
    }
  };

  const handleDepartmentSelect = (department) => {
    setSelectedDepartment(department);
    // Could open a modal or navigate to department details
  };

  const handleStrategicApproval = async (approvalId, action) => {
    try {
      console.log(`${action} strategic approval: ${approvalId}`);
      
      const approval = directorData.pendingApprovals.find(a => a.id === approvalId);
      if (!approval) return;
      
      if (action === 'approve') {
        // Call backend to approve
        const response = await fetch(`${API_BASE_URL}/api/requests/${approvalId}/approve`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            action: 'approve',
            comments: 'Approved by Director General',
            performedBy: user?.name || 'Director General',
            performedById: user?.id || 'director_general',
            recipient: 'executive' // Move to executive level if needed
          })
        });
        
        if (response.ok) {
          // Remove from pending list
          setDirectorData(prev => ({
            ...prev,
            pendingApprovals: prev.pendingApprovals.filter(a => a.id !== approvalId)
          }));
          
          // Add to executive decisions
          const newDecision = {
            id: Date.now(),
            decision: `Approved ${approval.title}`,
            impact: 'High',
            date: new Date().toISOString().split('T')[0],
            status: 'approved'
          };
          
          setDirectorData(prev => ({
            ...prev,
            executiveDecisions: [newDecision, ...prev.executiveDecisions]
          }));
          
          alert(`${approval.title} approved successfully!`);
        }
      } else if (action === 'reject') {
        // Similar logic for rejection
        const response = await fetch(`${API_BASE_URL}/api/requests/${approvalId}/approve`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            action: 'reject',
            comments: 'Rejected by Director General - requires further review',
            performedBy: user?.name || 'Director General',
            performedById: user?.id || 'director_general',
            recipient: 'division_head' // Send back for revision
          })
        });
        
        if (response.ok) {
          setDirectorData(prev => ({
            ...prev,
            pendingApprovals: prev.pendingApprovals.filter(a => a.id !== approvalId)
          }));
          
          alert(`${approval.title} rejected and returned for revision.`);
        }
      }
      
      // Update stats
      setStats(prev => ({
        ...prev,
        pendingDirectApprovals: prev.pendingDirectApprovals - 1
      }));
      
    } catch (error) {
      console.error('Error processing strategic approval:', error);
      alert('Failed to process approval');
    }
  };

  const handleBudgetReview = (budgetId) => {
    console.log('Reviewing budget:', budgetId);
    setBudgetModalOpen(true);
  };

  const handleStrategyReview = (strategyId) => {
    console.log('Reviewing strategy:', strategyId);
    setStrategyModalOpen(true);
  };

  const generateExecutiveReport = (reportType) => {
    console.log(`Generating ${reportType} executive report`);
    alert(`${reportType} executive report generated for board review`);
  };

  const getImpactBadge = (impact) => {
    const colors = {
      'low': '#2ecc71',
      'medium': '#f39c12',
      'high': '#e74c3c',
      'very high': '#c0392b',
      'critical': '#8e44ad',
      'transformational': '#9b59b6'
    };
    
    return (
      <span 
        className="impact-badge"
        style={{ backgroundColor: colors[impact?.toLowerCase()] || '#95a5a6' }}
      >
        {impact?.toUpperCase() || 'MEDIUM'}
      </span>
    );
  };

  const getPerformanceBadge = (performance) => {
    if (performance >= 90) return <span className="performance-badge excellent">EXCELLENT</span>;
    if (performance >= 80) return <span className="performance-badge good">GOOD</span>;
    if (performance >= 70) return <span className="performance-badge satisfactory">SATISFACTORY</span>;
    return <span className="performance-badge needs-improvement">NEEDS IMPROVEMENT</span>;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="director-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading Director Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="director-container">
      {/* Executive Header */}
      <div className="director-header">
        <div className="header-content">
          <div>
            <h1>{directorData.directorateName}</h1>
            <p className="director-subtitle">Executive Leadership & Strategic Oversight</p>
            {stats.pendingDirectApprovals > 0 && (
              <div className="executive-alert">
                ⚠️ {stats.pendingDirectApprovals} strategic approvals require your immediate attention
              </div>
            )}
          </div>
          <div className="header-badge executive">
            👑 DIRECTOR GENERAL
          </div>
        </div>
        
        <div className="executive-info">
          <div className="executive-avatar">
            {user?.name?.charAt(0) || 'DG'}
          </div>
          <div className="executive-details">
            <h4>{user?.name || 'Director General'}</h4>
            <p className="executive-role">Director General</p>
            <p className="executive-authority">Ultimate Signatory Authority</p>
            <div className="executive-stats">
              <span className="stat-item">🏢 {stats.totalDepartments} Departments</span>
              <span className="stat-item">👥 {stats.totalEmployees.toLocaleString()} Employees</span>
              <span className="stat-item">💰 {formatCurrency(stats.annualBudget)} Budget</span>
            </div>
          </div>
        </div>
      </div>

      {/* Executive Stats Overview */}
      <div className="executive-stats-overview">
        <div className="executive-stat-card">
          <div className="stat-icon departments">🏢</div>
          <div className="stat-content">
            <h3>{stats.totalDepartments}</h3>
            <p>Departments</p>
            <div className="stat-trend positive">+2 this year</div>
          </div>
        </div>
        <div className="executive-stat-card">
          <div className="stat-icon employees">👥</div>
          <div className="stat-content">
            <h3>{stats.totalEmployees.toLocaleString()}</h3>
            <p>Employees</p>
            <div className="stat-trend positive">+5.2% growth</div>
          </div>
        </div>
        <div className="executive-stat-card">
          <div className="stat-icon budget">💰</div>
          <div className="stat-content">
            <h3>{formatCurrency(stats.annualBudget)}</h3>
            <p>Annual Budget</p>
            <div className="stat-trend positive">+12% increase</div>
          </div>
        </div>
        <div className="executive-stat-card urgent">
          <div className="stat-icon approvals">⚠️</div>
          <div className="stat-content">
            <h3>{stats.pendingDirectApprovals}</h3>
            <p>Pending Approvals</p>
            <div className="stat-alert">Executive Action Required</div>
          </div>
        </div>
      </div>

      {/* Main Content based on activeTab */}
      <div className="director-content">
        {activeTab === 'dashboard' && (
          <div className="executive-dashboard">
            {/* Executive Metrics */}
            <div className="executive-metrics-grid">
              <div className="executive-metric-card">
                <div className="metric-icon">📈</div>
                <div className="metric-details">
                  <h3>{directorData.executiveMetrics.organizationalEfficiency}%</h3>
                  <p>Organizational Efficiency</p>
                  <div className="executive-progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${directorData.executiveMetrics.organizationalEfficiency}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="executive-metric-card">
                <div className="metric-icon">💹</div>
                <div className="metric-details">
                  <h3>{directorData.executiveMetrics.financialHealth}%</h3>
                  <p>Financial Health</p>
                  <div className="executive-progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${directorData.executiveMetrics.financialHealth}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="executive-metric-card">
                <div className="metric-icon">😊</div>
                <div className="metric-details">
                  <h3>{directorData.executiveMetrics.employeeSatisfaction}%</h3>
                  <p>Employee Satisfaction</p>
                  <div className="executive-progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${directorData.executiveMetrics.employeeSatisfaction}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="executive-metric-card">
                <div className="metric-icon">🎯</div>
                <div className="metric-details">
                  <h3>{directorData.executiveMetrics.strategicAlignment}%</h3>
                  <p>Strategic Alignment</p>
                  <div className="executive-progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${directorData.executiveMetrics.strategicAlignment}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Departments Overview */}
            <div className="section-card executive">
              <div className="section-header">
                <h3>🏢 Departmental Performance</h3>
                <button className="btn-executive-report" onClick={() => generateExecutiveReport('Departmental')}>
                  📊 Generate Performance Report
                </button>
              </div>
              <div className="departments-grid">
                {directorData.departments.map((dept) => (
                  <div key={dept.id} className="department-card">
                    <div className="department-header">
                      <h4>{dept.name}</h4>
                      {getPerformanceBadge(dept.performance)}
                    </div>
                    <div className="department-details">
                      <p><strong>Director:</strong> {dept.director}</p>
                      <p><strong>Employees:</strong> {dept.employees.toLocaleString()}</p>
                      <p><strong>Annual Budget:</strong> {formatCurrency(dept.annualBudget)}</p>
                      <p><strong>Performance:</strong> {dept.performance}%</p>
                    </div>
                    <div className="department-initiatives">
                      <strong>Key Initiatives:</strong>
                      <div className="initiative-tags">
                        {dept.keyInitiatives.slice(0, 2).map((initiative, idx) => (
                          <span key={idx} className="initiative-tag">{initiative}</span>
                        ))}
                        {dept.keyInitiatives.length > 2 && (
                          <span className="more-initiatives">+{dept.keyInitiatives.length - 2}</span>
                        )}
                      </div>
                    </div>
                    <button 
                      className="btn-review-department"
                      onClick={() => handleDepartmentSelect(dept)}
                    >
                      Review Department
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Approvals */}
            <div className="section-card executive">
              <div className="section-header">
                <h3>⚠️ Strategic Approvals Pending</h3>
                <span className="count-badge critical">{directorData.pendingApprovals.length}</span>
              </div>
              <div className="strategic-approvals">
                {directorData.pendingApprovals.map((approval) => (
                  <div key={approval.id} className="strategic-approval-item">
                    <div className="approval-header">
                      <div>
                        <h4>{approval.title}</h4>
                        <div className="approval-meta">
                          <span className="approval-type">{approval.type}</span>
                          <span className="approval-department">{approval.department}</span>
                          {approval.amount && (
                            <span className="approval-amount">{formatCurrency(approval.amount)}</span>
                          )}
                          <span className="approval-days">Pending: {approval.daysPending} days</span>
                        </div>
                      </div>
                      <div className="approval-priority">
                        {getImpactBadge(approval.priority)}
                      </div>
                    </div>
                    <div className="approval-actions">
                      <button 
                        className="btn-executive-approve"
                        onClick={() => handleStrategicApproval(approval.id, 'approve')}
                      >
                        ✅ Approve
                      </button>
                      <button 
                        className="btn-executive-reject"
                        onClick={() => handleStrategicApproval(approval.id, 'reject')}
                      >
                        ❌ Reject
                      </button>
                      <button 
                        className="btn-executive-review"
                        onClick={() => handleBudgetReview(approval.id)}
                      >
                        📊 Review Details
                      </button>
                      <button 
                        className="btn-executive-delegate"
                        onClick={() => alert('Delegate to deputy')}
                      >
                        👥 Delegate to Deputy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Initiatives */}
            <div className="section-card executive">
              <div className="section-header">
                <h3>🎯 Strategic Initiatives</h3>
                <button className="btn-add-initiative">➕ New Initiative</button>
              </div>
              <div className="initiatives-grid">
                {directorData.strategicInitiatives.map((initiative) => (
                  <div key={initiative.id} className="initiative-card">
                    <div className="initiative-header">
                      <h4>{initiative.name}</h4>
                      <span className={`initiative-status ${initiative.status}`}>
                        {initiative.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="initiative-details">
                      <p><strong>Budget:</strong> {formatCurrency(initiative.budget)}</p>
                      <p><strong>Timeline:</strong> {initiative.timeline}</p>
                      <p><strong>Departments:</strong> {initiative.departments.join(', ')}</p>
                    </div>
                    <div className="initiative-progress">
                      <div className="progress-label">Progress: {initiative.progress}%</div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill"
                          style={{ width: `${initiative.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <button 
                      className="btn-review-initiative"
                      onClick={() => handleStrategyReview(initiative.id)}
                    >
                      Review Progress
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Executive Decisions */}
            <div className="section-card executive">
              <h3>📋 Recent Executive Decisions</h3>
              <div className="executive-decisions">
                {directorData.executiveDecisions.map((decision) => (
                  <div key={decision.id} className="decision-item">
                    <div className="decision-icon">
                      {decision.status === 'implemented' ? '✅' : 
                       decision.status === 'approved' ? '👍' : '🔄'}
                    </div>
                    <div className="decision-content">
                      <p>
                        <span className="decision-text">{decision.decision}</span>
                      </p>
                      <div className="decision-meta">
                        <span className="decision-impact">{getImpactBadge(decision.impact)}</span>
                        <span className="decision-date">{decision.date}</span>
                        <span className={`decision-status ${decision.status}`}>
                          {decision.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'budget' && (
          <div className="budget-view">
            <div className="section-header">
              <h3>💰 Executive Budget Oversight</h3>
              <button className="btn-budget-report" onClick={() => generateExecutiveReport('Budget')}>
                📈 Generate Budget Report
              </button>
            </div>

            <div className="budget-summary">
              <div className="budget-overview-card">
                <h4>Annual Budget Overview</h4>
                <div className="budget-totals">
                  <div className="budget-total">
                    <span className="total-label">Total Annual Budget</span>
                    <span className="total-value">{formatCurrency(directorData.budgetAllocations.totalAnnualBudget)}</span>
                  </div>
                  <div className="budget-total">
                    <span className="total-label">Allocated</span>
                    <span className="total-value allocated">{formatCurrency(directorData.budgetAllocations.allocated)}</span>
                  </div>
                  <div className="budget-total">
                    <span className="total-label">Remaining</span>
                    <span className="total-value remaining">{formatCurrency(directorData.budgetAllocations.remaining)}</span>
                  </div>
                  <div className="budget-total">
                    <span className="total-label">Utilization</span>
                    <span className="total-value utilization">{directorData.budgetAllocations.utilization}%</span>
                  </div>
                </div>
              </div>

              <div className="department-budget-chart">
                <h4>Budget Allocation by Department</h4>
                <div className="budget-bars">
                  {Object.entries(directorData.budgetAllocations.byDepartment).map(([dept, amount]) => (
                    <div key={dept} className="budget-bar-item">
                      <span className="dept-name">{dept.toUpperCase()}</span>
                      <div className="budget-bar-container">
                        <div 
                          className="budget-bar"
                          style={{ 
                            width: `${(amount / directorData.budgetAllocations.totalAnnualBudget) * 100}%` 
                          }}
                        ></div>
                      </div>
                      <span className="dept-amount">{formatCurrency(amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'high-level-approvals' && (
          <div className="high-level-approvals-view">
            <div className="section-header">
              <h3>⚠️ High-Level Approvals Dashboard</h3>
              <button 
                className="btn-refresh-approvals"
                onClick={fetchHighLevelApprovals}
              >
                🔄 Refresh Approvals
              </button>
            </div>

            <div className="approvals-dashboard">
              {/* Summary Cards */}
              <div className="approvals-summary">
                <div className="summary-card critical">
                  <h4>Critical Approvals</h4>
                  <div className="summary-count">
                    {directorData.pendingApprovals.filter(a => a.priority === 'critical').length}
                  </div>
                  <p>Require immediate attention</p>
                </div>
                <div className="summary-card high">
                  <h4>High Priority</h4>
                  <div className="summary-count">
                    {directorData.pendingApprovals.filter(a => a.priority === 'high').length}
                  </div>
                  <p>Review within 48 hours</p>
                </div>
                <div className="summary-card budget">
                  <h4>Budget Approvals</h4>
                  <div className="summary-count">
                    {directorData.pendingApprovals.filter(a => a.type === 'budget' || a.type === 'investment').length}
                  </div>
                  <p>Financial commitments</p>
                </div>
                <div className="summary-card policy">
                  <h4>Policy Approvals</h4>
                  <div className="summary-count">
                    {directorData.pendingApprovals.filter(a => a.type === 'policy' || a.type === 'strategy').length}
                  </div>
                  <p>Organizational policies</p>
                </div>
              </div>

              {/* Detailed Table */}
              <div className="approvals-table-container">
                <table className="executive-approvals-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Request Details</th>
                      <th>Department</th>
                      <th>Amount</th>
                      <th>Priority</th>
                      <th>Days Pending</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {directorData.pendingApprovals.map((approval) => (
                      <tr key={approval.id} className={`priority-${approval.priority}`}>
                        <td>
                          <span className={`approval-type-badge ${approval.type}`}>
                            {approval.type.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <div className="approval-details">
                            <div className="approval-title">{approval.title}</div>
                            <div className="approval-description">
                              {approval.description || 'No description available'}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="department-cell">
                            {approval.department}
                          </div>
                        </td>
                        <td>
                          {approval.amount ? (
                            <div className="amount-cell">
                              {formatCurrency(approval.amount)}
                            </div>
                          ) : (
                            <div className="amount-cell">N/A</div>
                          )}
                        </td>
                        <td>
                          {getImpactBadge(approval.priority)}
                        </td>
                        <td>
                          <div className="days-cell">
                            <span className={`days-badge ${approval.daysPending > 3 ? 'overdue' : ''}`}>
                              {approval.daysPending} days
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="approval-actions">
                            <button 
                              className="btn-approve-exec"
                              onClick={() => handleStrategicApproval(approval.id, 'approve')}
                            >
                              ✅
                            </button>
                            <button 
                              className="btn-reject-exec"
                              onClick={() => handleStrategicApproval(approval.id, 'reject')}
                            >
                              ❌
                            </button>
                            <button 
                              className="btn-review-exec"
                              onClick={() => handleBudgetReview(approval.id)}
                            >
                              📊
                            </button>
                            <button 
                              className="btn-history-exec"
                              onClick={() => alert('View approval history')}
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

              {directorData.pendingApprovals.length === 0 && (
                <div className="no-approvals">
                  <div className="empty-state">
                    <div className="empty-icon">✅</div>
                    <h4>All Approvals Processed</h4>
                    <p>No pending high-level approvals at this time.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'strategic-planning' && (
          <div className="strategic-planning-view">
            <div className="section-header">
              <h3>🎯 Strategic Planning</h3>
              <button className="btn-new-strategy">➕ New Strategic Plan</button>
            </div>
            {/* Add strategic planning content */}
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="reports-view">
            <div className="section-header">
              <h3>📊 Executive Reports</h3>
              <div className="report-actions">
                <button className="btn-report quarterly" onClick={() => generateExecutiveReport('Quarterly')}>
                  📅 Quarterly Report
                </button>
                <button className="btn-report financial" onClick={() => generateExecutiveReport('Financial')}>
                  💰 Financial Report
                </button>
                <button className="btn-report performance" onClick={() => generateExecutiveReport('Performance')}>
                  📈 Performance Report
                </button>
                <button className="btn-report strategic" onClick={() => generateExecutiveReport('Strategic')}>
                  🎯 Strategic Report
                </button>
              </div>
            </div>
            {/* Add reports content */}
          </div>
        )}
      </div>

      {/* Executive Modals */}
      {budgetModalOpen && (
        <div className="modal-overlay executive">
          <div className="budget-review-modal">
            <div className="modal-header">
              <h3>💰 Budget Review</h3>
              <button className="modal-close" onClick={() => setBudgetModalOpen(false)}>×</button>
            </div>
            <div className="modal-body">
              {/* Budget review form */}
            </div>
          </div>
        </div>
      )}

      {strategyModalOpen && (
        <div className="modal-overlay executive">
          <div className="strategy-review-modal">
            <div className="modal-header">
              <h3>🎯 Strategy Review</h3>
              <button className="modal-close" onClick={() => setStrategyModalOpen(false)}>×</button>
            </div>
            <div className="modal-body">
              {/* Strategy review form */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Director;