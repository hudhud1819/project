/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// forms-config.js - Updated with complete real forms and priority field
export const formsDatabase = {
  // Document Control Forms
  'OF-DG-001': {
    id: 'OF-DG-001',
    name: 'Document Creation Form',
    category: 'Document Control',
    department: 'all',
    icon: '📄',
    description: 'Request creation of new controlled documents including procedures, policies, and work instructions',
    priority: 'medium',
    priorityOptions: true,
    comingSoon: false,
    component: null, // This will be linked to a React component
    // Add company header information
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Document Creation Form',
      formNumber: 'OF-DG-001',
      version: '1.0',
      effectiveDate: '2024-01-01',
      revision: 'A',
      page: '1 of 2'
    },
    fields: [
      {
        id: 'priority',
        label: 'Priority Level',
        type: 'select',
        required: true,
        options: [
          { value: 'urgent', label: 'Urgent - Immediate attention required' },
          { value: 'high', label: 'High - Within 24 hours' },
          { value: 'medium', label: 'Medium - Within 3 working days' },
          { value: 'low', label: 'Low - Within 1 week' }
        ],
        default: 'medium',
        description: 'Select the urgency level for this request'
      },
      {
        id: 'requestType',
        label: 'Request Type',
        type: 'radio',
        required: true,
        options: [
          { value: 'new', label: 'New document creation' },
          { value: 'change', label: 'Document change/update' },
          { value: 'external', label: 'External document adoption' }
        ],
        description: 'Select the type of document request'
      },
      {
        id: 'docTitle',
        label: 'Document Title',
        type: 'text',
        required: true,
        placeholder: 'Enter the complete document title',
        maxLength: 200,
        validation: 'required|min:10|max:200'
      },
      {
        id: 'docNumber',
        label: 'Proposed Document Number',
        type: 'text',
        placeholder: 'e.g., INS-QMS-PRO-001',
        pattern: '^[A-Z]{3}-[A-Z]{3}-[A-Z]{3}-[0-9]{3}$',
        description: 'Follow format: INS-(System)-(Type)-(Number)'
      },
      {
        id: 'issueNumber',
        label: 'Issue/Revision Number',
        type: 'select',
        options: [
          { value: '01', label: '01 - First Issue' },
          { value: '02', label: '02 - Second Issue' },
          { value: '03', label: '03 - Third Issue' },
          { value: 'A', label: 'A - First Revision' },
          { value: 'B', label: 'B - Second Revision' }
        ],
        default: '01'
      },
      {
        id: 'affectedProcesses',
        label: 'Affected Process(es)',
        type: 'textarea',
        required: true,
        placeholder: 'Describe all business processes affected by this document\n• Process 1: Description\n• Process 2: Description\n• Process 3: Description',
        rows: 4,
        description: 'List each affected process with a brief description'
      },
      {
        id: 'processOwner',
        label: 'Process Owner',
        type: 'text',
        required: true,
        placeholder: 'Enter full name of the process owner',
        description: 'Person responsible for the affected process'
      },
      {
        id: 'justification',
        label: 'Justification for the request',
        type: 'textarea',
        required: true,
        placeholder: 'Provide detailed justification including:\n1. Business need\n2. Regulatory requirements (if any)\n3. Expected benefits\n4. Risk assessment',
        rows: 5,
        description: 'Complete justification is required for approval'
      },
      {
        id: 'enclosure',
        label: 'Enclosure (Title and No. of pages)',
        type: 'table',
        columns: [
          { id: 'title', label: 'Document Title', type: 'text' },
          { id: 'pages', label: 'No. of Pages', type: 'number', min: 1 }
        ],
        rows: 3,
        placeholder: 'List all attached documents',
        description: 'Attach all supporting documents'
      },
      {
        id: 'urgencyReason',
        label: 'Reason for Urgency (if applicable)',
        type: 'textarea',
        placeholder: 'Explain why this request requires urgent processing\n• Regulatory deadline\n• Audit finding\n• Critical business impact',
        rows: 3,
        showIf: { field: 'priority', value: 'urgent' }
      },
      {
        id: 'targetCompletion',
        label: 'Target Completion Date',
        type: 'date',
        required: true,
        minDate: 'today',
        description: 'Expected completion date for document creation'
      }
    ],
    sections: [
      {
        title: 'Requester Information',
        description: 'Please provide your details'
      }
    ],
    workflow: {
      approvalSteps: [
        { role: 'department_manager', action: 'review' },
        { role: 'document_controller', action: 'verify' },
        { role: 'quality_manager', action: 'approve' }
      ],
      sla: {
        urgent: '24 hours',
        high: '3 days',
        medium: '1 week',
        low: '2 weeks'
      }
    }
  },

  'OF-DG-002': {
    id: 'OF-DG-002',
    name: 'Document Approval Request Form',
    category: 'Document Control',
    department: 'all',
    icon: '✅',
    description: 'Formal request for document approval through designated approval authorities',
    priority: 'medium',
    priorityOptions: true,
    comingSoon: false,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Document Approval Request Form',
      formNumber: 'OF-DG-002',
      version: '1.0',
      effectiveDate: '2024-01-01',
      revision: 'A',
      page: '1 of 3'
    },
    fields: [
      {
        id: 'priority',
        label: 'Priority Level',
        type: 'select',
        required: true,
        options: [
          { value: 'urgent', label: 'Urgent - Regulatory deadline' },
          { value: 'high', label: 'High - Critical business need' },
          { value: 'medium', label: 'Medium - Standard approval' },
          { value: 'low', label: 'Low - Routine update' }
        ],
        default: 'medium',
        description: 'Select priority based on business impact'
      },
      {
        id: 'assignmentDate',
        label: 'Previous Assignment Date',
        type: 'date',
        required: true,
        description: 'Date when document was initially assigned for review'
      },
      {
        id: 'documents',
        label: 'Documents for Approval',
        type: 'table',
        columns: [
          { id: 'title', label: 'Document Title', type: 'text', required: true },
          { id: 'number', label: 'Document Number', type: 'text', required: true },
          { id: 'version', label: 'Version', type: 'text' },
          { id: 'type', label: 'Document Type', type: 'select', 
            options: ['Policy', 'Procedure', 'Work Instruction', 'Form', 'Manual'] 
          }
        ],
        rows: 5,
        required: true,
        description: 'List all documents requiring approval',
        addMore: true
      },
      {
        id: 'approvalMatrix',
        label: 'Required Approvals',
        type: 'table',
        columns: [
          { id: 'approver', label: 'Approver Role/Name', type: 'text', required: true },
          { id: 'department', label: 'Department', type: 'text' },
          { id: 'required', label: 'Required?', type: 'checkbox' },
          { id: 'comments', label: 'Special Instructions', type: 'text' }
        ],
        rows: 4,
        description: 'Define approval hierarchy'
      },
      {
        id: 'distribution',
        label: 'Distribution List',
        type: 'table',
        columns: [
          { id: 'sn', label: 'S/N', type: 'number' },
          { id: 'function', label: 'Function/Department', type: 'text', required: true },
          { id: 'document', label: 'Document Title', type: 'text' },
          { id: 'number', label: 'Document No.', type: 'text' },
          { id: 'copies', label: 'Number of Copies', type: 'number', min: 1, default: 1 }
        ],
        rows: 10,
        description: 'List all functions/persons to receive the documents',
        addMore: true
      },
      {
        id: 'approvalNotes',
        label: 'Review and Approval Notes',
        type: 'textarea',
        placeholder: 'Provide any special instructions or context for approvers:\n• Key changes from previous version\n• Impact assessment\n• Training requirements\n• Implementation timeline',
        rows: 4,
        description: 'Additional information for approvers'
      },
      {
        id: 'implementationDate',
        label: 'Proposed Implementation Date',
        type: 'date',
        required: true,
        minDate: 'today+7',
        description: 'Date when document should be implemented after approval'
      }
    ],
    workflow: {
      approvalSteps: [
        { role: 'author', action: 'prepare' },
        { role: 'reviewer', action: 'technical_review' },
        { role: 'department_head', action: 'department_approval' },
        { role: 'quality_head', action: 'final_approval' },
        { role: 'document_control', action: 'publish' }
      ]
    }
  },

  'OF-DG-003': {
    id: 'OF-DG-003',
    name: 'Master Document List Form',
    category: 'Document Control',
    department: 'all',
    icon: '📋',
    description: 'Register and track all controlled documents in the organization',
    priority: 'low',
    priorityOptions: false,
    comingSoon: false,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Master Document List Form',
      formNumber: 'OF-DG-003',
      version: '1.0',
      effectiveDate: '2024-01-01'
    },
    fields: [
      {
        id: 'department',
        label: 'Department',
        type: 'select',
        required: true,
        options: [
          'Administration',
          'Finance',
          'Human Resources', 
          'Information Technology',
          'Operations',
          'Quality Assurance',
          'Security',
          'All Departments'
        ]
      },
      {
        id: 'documentList',
        label: 'Document Registry',
        type: 'table',
        columns: [
          { id: 'number', label: 'Document No.', type: 'text', required: true },
          { id: 'title', label: 'Document Title', type: 'text', required: true },
          { id: 'revision', label: 'Rev.', type: 'text' },
          { id: 'date', label: 'Date', type: 'date' },
          { id: 'location', label: 'Location/Path', type: 'text' },
          { id: 'owner', label: 'Document Owner', type: 'text' },
          { id: 'status', label: 'Status', type: 'select', 
            options: ['Active', 'Under Review', 'Obsolete', 'Archived'] 
          }
        ],
        rows: 20,
        addMore: true,
        description: 'Register all controlled documents'
      }
    ]
  },

  'OF-DG-004': {
    id: 'OF-DG-004',
    name: 'Training Program Form',
    category: 'Training & Development',
    department: 'HR',
    icon: '🎓',
    description: 'Plan, schedule and track employee training programs and certifications',
    priority: 'medium',
    priorityOptions: true,
    comingSoon: false,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Training Program Form',
      formNumber: 'OF-DG-004',
      version: '1.0',
      effectiveDate: '2024-01-01'
    },
    fields: [
      {
        id: 'priority',
        label: 'Priority Level',
        type: 'select',
        required: true,
        options: [
          { value: 'urgent', label: 'Urgent - Compliance/Regulatory' },
          { value: 'high', label: 'High - Critical skill gap' },
          { value: 'medium', label: 'Medium - Skill enhancement' },
          { value: 'low', label: 'Low - General development' }
        ],
        default: 'medium'
      },
      {
        id: 'trainingTitle',
        label: 'Training Program Title',
        type: 'text',
        required: true,
        placeholder: 'e.g., Advanced Network Security Training'
      },
      {
        id: 'trainingType',
        label: 'Training Type',
        type: 'select',
        required: true,
        options: [
          'Technical Skills',
          'Soft Skills',
          'Compliance Training',
          'Certification Program',
          'On-the-Job Training',
          'Workshop/Seminar'
        ]
      },
      {
        id: 'targetAudience',
        label: 'Target Audience',
        type: 'multiselect',
        required: true,
        options: [
          'All Employees',
          'Management',
          'Technical Staff',
          'Administrative Staff',
          'New Hires',
          'Department Specific'
        ]
      },
      {
        id: 'trainingDate',
        label: 'Training Date & Time',
        type: 'datetime-local',
        required: true
      },
      {
        id: 'duration',
        label: 'Duration',
        type: 'select',
        required: true,
        options: [
          '2 hours',
          '4 hours',
          '1 day',
          '2 days',
          '1 week',
          'Custom'
        ]
      },
      {
        id: 'facilitator',
        label: 'Facilitator/Trainer',
        type: 'text',
        required: true,
        placeholder: 'Enter facilitator name and credentials'
      },
      {
        id: 'venue',
        label: 'Training Venue',
        type: 'text',
        required: true,
        placeholder: 'Conference Room, Online Platform, External Venue'
      },
      {
        id: 'budget',
        label: 'Estimated Budget',
        type: 'currency',
        required: true,
        placeholder: '0.00'
      },
      {
        id: 'schedule',
        label: 'Detailed Training Schedule',
        type: 'table',
        columns: [
          { id: 'time', label: 'Time Slot', type: 'time' },
          { id: 'activity', label: 'Activity/Topic', type: 'text', required: true },
          { id: 'facilitator', label: 'Facilitator', type: 'text' },
          { id: 'materials', label: 'Required Materials', type: 'text' }
        ],
        rows: 8,
        addMore: true
      },
      {
        id: 'participants',
        label: 'Participant List',
        type: 'table',
        columns: [
          { id: 'name', label: 'Participant Name', type: 'text', required: true },
          { id: 'department', label: 'Department', type: 'text' },
          { id: 'employeeId', label: 'Employee ID', type: 'text' },
          { id: 'preTest', label: 'Pre-Test Score', type: 'number' },
          { id: 'postTest', label: 'Post-Test Score', type: 'number' }
        ],
        rows: 15,
        addMore: true
      },
      {
        id: 'learningObjectives',
        label: 'Learning Objectives',
        type: 'textarea',
        required: true,
        placeholder: 'List specific learning outcomes:\n1. Objective 1\n2. Objective 2\n3. Objective 3',
        rows: 4
      },
      {
        id: 'evaluationMethod',
        label: 'Evaluation Method',
        type: 'checkbox-group',
        options: [
          'Written Test',
          'Practical Assessment',
          'Presentation',
          'Project Work',
          'Observation',
          'Feedback Form'
        ]
      }
    ],
    workflow: {
      approvalSteps: [
        { role: 'department_manager', action: 'initiate' },
        { role: 'hr_manager', action: 'review' },
        { role: 'finance_manager', action: 'budget_approval' },
        { role: 'training_head', action: 'final_approval' }
      ]
    }
  },

  'OF-DG-005': {
    id: 'OF-DG-005',
    name: 'File Movement Control Form',
    category: 'Records Management',
    department: 'all',
    icon: '📁',
    description: 'Track and control physical file movement between departments and individuals',
    priority: 'medium',
    priorityOptions: true,
    comingSoon: false,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'File Movement Control Form',
      formNumber: 'OF-DG-005',
      version: '1.0',
      effectiveDate: '2024-01-01'
    },
    fields: [
      {
        id: 'priority',
        label: 'Priority Level',
        type: 'select',
        required: true,
        options: [
          { value: 'urgent', label: 'Urgent - Time-sensitive matter' },
          { value: 'high', label: 'High - Critical investigation' },
          { value: 'medium', label: 'Medium - Routine request' },
          { value: 'low', label: 'Low - Reference/archive' }
        ],
        default: 'medium'
      },
      {
        id: 'movementType',
        label: 'Movement Type',
        type: 'select',
        required: true,
        options: [
          'Internal Transfer',
          'External Loan',
          'Temporary Review',
          'Permanent Transfer',
          'Archival',
          'Destruction'
        ]
      },
      {
        id: 'fileMovements',
        label: 'File Movement Records',
        type: 'table',
        columns: [
          { id: 'sn', label: 'S.N.', type: 'number', readonly: true },
          { id: 'fileNo', label: 'File Number', type: 'text', required: true },
          { id: 'fileTitle', label: 'File Title/Subject', type: 'text', required: true },
          { id: 'recipientFunction', label: 'Function', type: 'text', required: true },
          { id: 'recipientName', label: 'Person Name', type: 'text', required: true },
          { id: 'dateDelivered', label: 'Date Delivered', type: 'date', required: true },
          { id: 'recipientSignature', label: 'Signature', type: 'signature' },
          { id: 'custodianName', label: 'Issued By (Custodian)', type: 'text', required: true },
          { id: 'dateReturned', label: 'Date Returned', type: 'date' },
          { id: 'custodianSignature', label: 'Received By', type: 'signature' },
          { id: 'remarks', label: 'Remarks', type: 'text' }
        ],
        rows: 10,
        addMore: true,
        description: 'Record each file movement transaction'
      },
      {
        id: 'securityLevel',
        label: 'Security Level',
        type: 'select',
        required: true,
        options: [
          'Confidential',
          'Restricted',
          'Internal Use Only',
          'Public',
          'Top Secret'
        ]
      },
      {
        id: 'expectedReturnDate',
        label: 'Expected Return Date',
        type: 'date',
        required: true,
        minDate: 'today'
      },
      {
        id: 'purpose',
        label: 'Purpose of Movement',
        type: 'textarea',
        required: true,
        rows: 3,
        placeholder: 'Explain the reason for file movement'
      }
    ],
    workflow: {
      approvalSteps: [
        { role: 'requester', action: 'request' },
        { role: 'file_custodian', action: 'verify' },
        { role: 'department_head', action: 'approve' },
        { role: 'records_manager', action: 'track' }
      ]
    }
  },

  'OF-DG-006': {
    id: 'OF-DG-006',
    name: 'Document Distribution Form',
    category: 'Document Control',
    department: 'all',
    icon: '📤',
    description: 'Manage controlled document distribution to internal and external parties',
    priority: 'medium',
    priorityOptions: true,
    comingSoon: true,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Document Distribution Form',
      formNumber: 'OF-DG-006',
      version: '1.0'
    },
    fields: []
  },

  'OF-DG-007': {
    id: 'OF-DG-007',
    name: 'Training Evaluation Form',
    category: 'Training & Development',
    department: 'HR',
    icon: '📝',
    description: 'Evaluate training effectiveness and participant feedback',
    priority: 'low',
    priorityOptions: false,
    comingSoon: true,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Training Evaluation Form',
      formNumber: 'OF-DG-007',
      version: '1.0'
    },
    fields: []
  },

  'OF-DG-008': {
    id: 'OF-DG-008',
    name: 'Records Retention Form',
    category: 'Records Management',
    department: 'all',
    icon: '🗃️',
    description: 'Manage records retention schedules and disposal',
    priority: 'low',
    priorityOptions: false,
    comingSoon: true,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Records Retention Form',
      formNumber: 'OF-DG-008',
      version: '1.0'
    },
    fields: []
  },

  'OF-IT-001': {
    id: 'OF-IT-001',
    name: 'IT Equipment Request Form',
    category: 'Information Technology',
    department: 'IT',
    icon: '💻',
    description: 'Request IT equipment, software, and accessories',
    priority: 'high',
    priorityOptions: true,
    comingSoon: true,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'IT Equipment Request Form',
      formNumber: 'OF-IT-001',
      version: '1.0'
    },
    fields: []
  },

  'OF-IT-002': {
    id: 'OF-IT-002',
    name: 'System Access Request Form',
    category: 'Information Technology',
    department: 'IT',
    icon: '🔐',
    description: 'Request access to systems, applications, and networks',
    priority: 'high',
    priorityOptions: true,
    comingSoon: true,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'System Access Request Form',
      formNumber: 'OF-IT-002',
      version: '1.0'
    },
    fields: []
  },

  'OF-FIN-001': {
    id: 'OF-FIN-001',
    name: 'Purchase Requisition Form',
    category: 'Finance',
    department: 'Finance',
    icon: '💰',
    description: 'Request purchase of goods and services',
    priority: 'medium',
    priorityOptions: true,
    comingSoon: true,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Purchase Requisition Form',
      formNumber: 'OF-FIN-001',
      version: '1.0'
    },
    fields: []
  },

  'OF-HR-001': {
    id: 'OF-HR-001',
    name: 'Leave Application Form',
    category: 'Human Resources',
    department: 'HR',
    icon: '🏖️',
    description: 'Apply for various types of leave',
    priority: 'medium',
    priorityOptions: true,
    comingSoon: true,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Leave Application Form',
      formNumber: 'OF-HR-001',
      version: '1.0'
    },
    fields: []
  },

  'OF-HR-002': {
    id: 'OF-HR-002',
    name: 'Staff Requisition Form',
    category: 'Human Resources',
    department: 'HR',
    icon: '👥',
    description: 'Request new staff positions or replacements',
    priority: 'high',
    priorityOptions: true,
    comingSoon: true,
    component: null,
    companyHeader: {
      logo: '🔒',
      companyName: 'Information Network Security Agency (INSA)',
      formTitle: 'Staff Requisition Form',
      formNumber: 'OF-HR-002',
      version: '1.0'
    },
    fields: []
  }
};

// Helper functions
export const getFormsByDepartment = (department) => {
  return Object.values(formsDatabase).filter(form => 
    form.department === 'all' || form.department === department || department === 'all'
  );
};

export const getAllCategories = () => {
  return [...new Set(Object.values(formsDatabase).map(form => form.category))];
};

export const getFormsByCategory = (category) => {
  return Object.values(formsDatabase).filter(form => 
    form.category === category
  );
};

export const getFormById = (id) => {
  return formsDatabase[id] || null;
};

export const getAvailableForms = () => {
  return Object.values(formsDatabase).filter(form => !form.comingSoon);
};

export const getComingSoonForms = () => {
  return Object.values(formsDatabase).filter(form => form.comingSoon);
};

export const getFormsWithPriority = () => {
  return Object.values(formsDatabase).filter(form => form.priorityOptions);
};

// Get forms for dashboard statistics
export const getFormStatistics = () => {
  const forms = Object.values(formsDatabase);
  return {
    total: forms.length,
    available: forms.filter(f => !f.comingSoon).length,
    comingSoon: forms.filter(f => f.comingSoon).length,
    byCategory: forms.reduce((acc, form) => {
      acc[form.category] = (acc[form.category] || 0) + 1;
      return acc;
    }, {}),
    byDepartment: forms.reduce((acc, form) => {
      acc[form.department] = (acc[form.department] || 0) + 1;
      return acc;
    }, {})
  };
};

// Get all form IDs for quick reference
export const getAllFormIds = () => {
  return Object.keys(formsDatabase);
};

// Get forms sorted by priority
export const getFormsSortedByPriority = () => {
  const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
  return Object.values(formsDatabase)
    .filter(form => !form.comingSoon)
    .sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
};

// Get forms for a specific user based on department and access
export const getFormsForUser = (userDepartment, userRole) => {
  return Object.values(formsDatabase).filter(form => {
    // Department check
    const departmentMatch = form.department === 'all' || form.department === userDepartment;
    
    // Role-based access (simplified - can be expanded)
    const roleMatch = true; // Implement role-based logic here
    
    return departmentMatch && roleMatch && !form.comingSoon;
  });
};