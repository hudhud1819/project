// form-config.js
// Centralized form configurations for all forms in the system

// ==================== FIELD TYPES CONFIGURATION ====================
export const fieldTypes = {
  text: {
    component: 'Input',
    props: ['placeholder', 'maxLength', 'minLength', 'pattern'],
    validation: 'string'
  },
  textarea: {
    component: 'TextArea',
    props: ['placeholder', 'rows', 'maxLength', 'minLength'],
    validation: 'string'
  },
  select: {
    component: 'Select',
    props: ['options', 'placeholder', 'multiple', 'searchable'],
    validation: 'option'
  },
  date: {
    component: 'DatePicker',
    props: ['minDate', 'maxDate', 'dateFormat', 'disabledDates'],
    validation: 'date'
  },
  number: {
    component: 'InputNumber',
    props: ['min', 'max', 'step', 'placeholder', 'precision'],
    validation: 'number'
  },
  file: {
    component: 'FileUpload',
    props: ['multiple', 'accept', 'maxSize', 'maxFiles'],
    validation: 'file'
  },
  checkbox: {
    component: 'Checkbox',
    props: ['label', 'checked', 'disabled'],
    validation: 'boolean'
  },
  radio: {
    component: 'RadioGroup',
    props: ['options', 'defaultValue', 'inline'],
    validation: 'option'
  },
  email: {
    component: 'Input',
    props: ['placeholder', 'pattern'],
    validation: 'email'
  },
  phone: {
    component: 'Input',
    props: ['placeholder', 'pattern', 'countryCode'],
    validation: 'phone'
  },
  url: {
    component: 'Input',
    props: ['placeholder', 'pattern'],
    validation: 'url'
  },
  multiselect: {
    component: 'MultiSelect',
    props: ['options', 'placeholder', 'maxSelections'],
    validation: 'array'
  },
  richtext: {
    component: 'RichTextEditor',
    props: ['toolbar', 'maxLength', 'minLength'],
    validation: 'string'
  },
  switch: {
    component: 'Switch',
    props: ['label', 'checked', 'disabled'],
    validation: 'boolean'
  },
  time: {
    component: 'TimePicker',
    props: ['format', 'interval', 'minTime', 'maxTime'],
    validation: 'time'
  },
  datetime: {
    component: 'DateTimePicker',
    props: ['format', 'showTime', 'minDate', 'maxDate'],
    validation: 'datetime'
  },
  color: {
    component: 'ColorPicker',
    props: ['format', 'presetColors'],
    validation: 'string'
  },
  rating: {
    component: 'Rating',
    props: ['max', 'size', 'disabled'],
    validation: 'number'
  },
  table: {
    component: 'DynamicTable',
    props: ['columns', 'rows', 'addMore', 'validation'],
    validation: 'table'
  },
  signature: {
    component: 'SignaturePad',
    props: ['width', 'height', 'penColor'],
    validation: 'signature'
  },
  currency: {
    component: 'CurrencyInput',
    props: ['currency', 'precision', 'placeholder'],
    validation: 'number'
  }
};

// ==================== FORM VALIDATORS ====================
export const formValidators = {
  required: (value) => {
    if (value === null || value === undefined || value === '') {
      return 'This field is required';
    }
    if (Array.isArray(value) && value.length === 0) {
      return 'At least one item is required';
    }
    return true;
  },
  
  minLength: (value, length) => {
    if (value && value.length < length) {
      return `Minimum ${length} characters required`;
    }
    return true;
  },
  
  maxLength: (value, length) => {
    if (value && value.length > length) {
      return `Maximum ${length} characters allowed`;
    }
    return true;
  },
  
  email: (value) => {
    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Please enter a valid email address';
    }
    return true;
  },
  
  pattern: (value, pattern) => {
    if (value && !new RegExp(pattern).test(value)) {
      return 'Invalid format';
    }
    return true;
  },
  
  min: (value, min) => {
    if (value && Number(value) < min) {
      return `Value must be at least ${min}`;
    }
    return true;
  },
  
  max: (value, max) => {
    if (value && Number(value) > max) {
      return `Value must not exceed ${max}`;
    }
    return true;
  },
  
  url: (value) => {
    if (value && !/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(value)) {
      return 'Please enter a valid URL';
    }
    return true;
  },
  
  phone: (value) => {
    if (value && !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(value)) {
      return 'Please enter a valid phone number';
    }
    return true;
  },
  
  fileSize: (files, maxSize) => {
    if (files) {
      const fileList = Array.isArray(files) ? files : [files];
      for (const file of fileList) {
        if (file.size > maxSize * 1024 * 1024) { // MB to bytes
          return `File size must not exceed ${maxSize}MB`;
        }
      }
    }
    return true;
  },
  
  fileType: (files, accept) => {
    if (files && accept) {
      const fileList = Array.isArray(files) ? files : [files];
      const allowedTypes = accept.split(',').map(type => type.trim());
      
      for (const file of fileList) {
        const fileType = file.type || file.name.split('.').pop();
        if (!allowedTypes.some(allowed => 
          allowed === fileType || 
          allowed === `.${fileType}` ||
          allowed === `*.${fileType}` ||
          allowed.includes(fileType)
        )) {
          return `File type not allowed. Accepted types: ${accept}`;
        }
      }
    }
    return true;
  }
};

// ==================== ALL FORM CONFIGURATIONS ====================
export const formsDatabase = {
  // Form 1 - Custom Form Interface
  'form-1': {
    id: 'form-1',
    name: 'Form 1 - Document Creation Form',
    description: 'Custom form interface with advanced features and attachments',
    category: 'Document Control',
    categoryGroup: 'general',
    icon: '📄',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF-DG-001',
    
    // Form fields configuration
    fields: [
      {
        id: 'title',
        label: 'Request Title',
        type: 'text',
        required: true,
        placeholder: 'Enter request title',
        validation: {
          minLength: 5,
          maxLength: 200
        }
      },
      {
        id: 'description',
        label: 'Detailed Description',
        type: 'textarea',
        required: true,
        placeholder: 'Provide detailed description of your request',
        validation: {
          minLength: 20,
          maxLength: 2000
        }
      },
      {
        id: 'priority',
        label: 'Priority Level',
        type: 'select',
        required: true,
        options: [
          { value: 'urgent', label: 'Urgent' },
          { value: 'high', label: 'High' },
          { value: 'medium', label: 'Medium' },
          { value: 'low', label: 'Low' }
        ]
      },
      {
        id: 'category',
        label: 'Request Category',
        type: 'select',
        required: true,
        options: [
          { value: 'general', label: 'General' },
          { value: 'technical', label: 'Technical' },
          { value: 'administrative', label: 'Administrative' },
          { value: 'financial', label: 'Financial' }
        ]
      },
      {
        id: 'dueDate',
        label: 'Required Completion Date',
        type: 'date',
        required: false
      },
      {
        id: 'attachments',
        label: 'Supporting Documents',
        type: 'file',
        multiple: true,
        accept: '.pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png',
        validation: {
          fileSize: 25,
          maxFiles: 10
        }
      }
    ],
    
    // Form settings
    settings: {
      allowEdit: true,
      allowDuplication: true,
      allowWithdrawal: true,
      saveDraft: true,
      maxSubmissionsPerDay: 5
    },
    
    // Metadata
    metadata: {
      createdDate: '2024-01-01',
      version: '1.0.0',
      lastUpdated: '2024-01-15',
      createdBy: 'System Admin'
    }
  },
  
  // Form 2 - Document Approval
  'form-2': {
    id: 'form-2',
    name: 'Form 2 - Document Approval Request',
    description: 'Document approval request form with registration workflow',
    category: 'Document Control',
    categoryGroup: 'general',
    icon: '✅',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF-DG-002',
    
    fields: [
      {
        id: 'documentType',
        label: 'Document Type',
        type: 'select',
        required: true,
        options: [
          { value: 'policy', label: 'Policy Document' },
          { value: 'procedure', label: 'Procedure' },
          { value: 'report', label: 'Report' },
          { value: 'contract', label: 'Contract' },
          { value: 'manual', label: 'Manual' },
          { value: 'guideline', label: 'Guideline' }
        ]
      },
      {
        id: 'documentTitle',
        label: 'Document Title',
        type: 'text',
        required: true,
        placeholder: 'Enter document title',
        validation: {
          minLength: 10,
          maxLength: 500
        }
      },
      {
        id: 'referenceNumber',
        label: 'Reference Number',
        type: 'text',
        placeholder: 'Enter reference number if available',
        helpText: 'Leave blank if new document'
      },
      {
        id: 'version',
        label: 'Document Version',
        type: 'text',
        required: true,
        placeholder: 'e.g., 1.0.0'
      },
      {
        id: 'approvalLevel',
        label: 'Required Approval Level',
        type: 'select',
        required: true,
        options: [
          { value: 'level1', label: 'Level 1 - Department Head' },
          { value: 'level2', label: 'Level 2 - Director' },
          { value: 'level3', label: 'Level 3 - Executive' },
          { value: 'level4', label: 'Level 4 - Board' }
        ]
      },
      {
        id: 'approvers',
        label: 'Specific Approvers',
        type: 'multiselect',
        required: false,
        placeholder: 'Select specific approvers'
      },
      {
        id: 'effectiveDate',
        label: 'Requested Effective Date',
        type: 'date',
        required: true
      },
      {
        id: 'documentFile',
        label: 'Document File',
        type: 'file',
        required: true,
        accept: '.pdf,.doc,.docx',
        validation: {
          fileSize: 50
        }
      }
    ]
  },
  
  // Form 3 - Advanced Document Request
  'form-3': {
    id: 'form-3',
    name: 'Form 3 - Advanced Document Request',
    description: 'Advanced document request form with approval workflow',
    category: 'Document Control',
    categoryGroup: 'general',
    icon: '📊',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF-DG-003',
    
    fields: [
      {
        id: 'requestType',
        label: 'Request Type',
        type: 'select',
        required: true,
        options: [
          { value: 'new', label: 'New Document Creation' },
          { value: 'revision', label: 'Document Revision' },
          { value: 'withdrawal', label: 'Document Withdrawal' },
          { value: 'archival', label: 'Document Archival' },
          { value: 'distribution', label: 'Distribution Request' }
        ]
      },
      {
        id: 'documentDetails',
        label: 'Document Details',
        type: 'text',
        required: true,
        placeholder: 'Enter document details or reference'
      },
      {
        id: 'documentId',
        label: 'Document ID (if applicable)',
        type: 'text',
        required: false,
        placeholder: 'Enter existing document ID'
      },
      {
        id: 'reason',
        label: 'Reason for Request',
        type: 'textarea',
        required: true,
        placeholder: 'Explain the reason for this request',
        validation: {
          minLength: 30,
          maxLength: 1000
        }
      },
      {
        id: 'urgency',
        label: 'Urgency Level',
        type: 'select',
        required: true,
        options: [
          { value: 'normal', label: 'Normal (7 business days)' },
          { value: 'fast', label: 'Fast Track (3 business days)' },
          { value: 'immediate', label: 'Immediate (24 hours)' }
        ]
      }
    ]
  },
  
  // Form 4 - Training Schedule
  'form-4': {
    id: 'form-4',
    name: 'Form 4 - Training Schedule',
    description: 'Training schedule planning form with bilingual support',
    category: 'Training & Development',
    categoryGroup: 'general',
    icon: '📚',
    priorityOptions: true,
    department: 'HR',
    comingSoon: false,
    formNumber: 'OF-DG-004',
    
    fields: [
      {
        id: 'trainingTopic',
        label: 'Training Topic',
        type: 'text',
        required: true,
        placeholder: 'Enter training topic'
      },
      {
        id: 'trainingType',
        label: 'Training Type',
        type: 'select',
        required: true,
        options: [
          { value: 'technical', label: 'Technical Training' },
          { value: 'soft_skills', label: 'Soft Skills' },
          { value: 'compliance', label: 'Compliance Training' },
          { value: 'leadership', label: 'Leadership Development' },
          { value: 'onboarding', label: 'New Employee Onboarding' },
          { value: 'safety', label: 'Safety Training' }
        ]
      },
      {
        id: 'participantsCount',
        label: 'Number of Participants',
        type: 'number',
        required: true,
        min: 1,
        max: 100,
        step: 1
      },
      {
        id: 'trainingDate',
        label: 'Training Date',
        type: 'date',
        required: true
      },
      {
        id: 'duration',
        label: 'Duration',
        type: 'select',
        required: true,
        options: [
          { value: '2h', label: '2 Hours' },
          { value: '4h', label: '4 Hours' },
          { value: '1d', label: '1 Day' },
          { value: '2d', label: '2 Days' },
          { value: '3d', label: '3 Days' },
          { value: '5d', label: '5 Days' }
        ]
      },
      {
        id: 'language',
        label: 'Training Language',
        type: 'select',
        required: true,
        options: [
          { value: 'english', label: 'English' },
          { value: 'arabic', label: 'Arabic' },
          { value: 'bilingual', label: 'Bilingual (English & Arabic)' },
          { value: 'other', label: 'Other' }
        ]
      }
    ]
  },
  
  // Form 5 - File Movement
  'form-5': {
    id: 'form-5',
    name: 'Form 5 - File Movement Control',
    description: 'File movement tracking and transfer register form',
    category: 'Records Management',
    categoryGroup: 'general',
    icon: '📁',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF-DG-005',
    
    fields: [
      {
        id: 'fileNumber',
        label: 'File Number',
        type: 'text',
        required: true,
        placeholder: 'Enter file number',
        validation: {
          pattern: '^[A-Z]{2,3}-[0-9]{4,6}$'
        }
      },
      {
        id: 'fileTitle',
        label: 'File Title',
        type: 'text',
        required: true,
        placeholder: 'Enter file title'
      },
      {
        id: 'fromDepartment',
        label: 'From Department',
        type: 'select',
        required: true,
        options: [
          { value: 'hr', label: 'Human Resources' },
          { value: 'finance', label: 'Finance' },
          { value: 'it', label: 'IT Department' },
          { value: 'operations', label: 'Operations' },
          { value: 'sales', label: 'Sales' },
          { value: 'marketing', label: 'Marketing' }
        ]
      },
      {
        id: 'toDepartment',
        label: 'To Department',
        type: 'select',
        required: true,
        options: [
          { value: 'hr', label: 'Human Resources' },
          { value: 'finance', label: 'Finance' },
          { value: 'it', label: 'IT Department' },
          { value: 'operations', label: 'Operations' },
          { value: 'sales', label: 'Sales' },
          { value: 'marketing', label: 'Marketing' }
        ]
      },
      {
        id: 'transferDate',
        label: 'Transfer Date',
        type: 'date',
        required: true
      },
      {
        id: 'transferType',
        label: 'Transfer Type',
        type: 'select',
        required: true,
        options: [
          { value: 'permanent', label: 'Permanent Transfer' },
          { value: 'temporary', label: 'Temporary Transfer' },
          { value: 'review', label: 'For Review Only' },
          { value: 'reference', label: 'For Reference' }
        ]
      },
      {
        id: 'purpose',
        label: 'Purpose of Movement',
        type: 'textarea',
        required: true,
        rows: 3,
        placeholder: 'Explain the reason for file movement'
      }
    ]
  },
  
  // Form 6 - Incoming Records
  'form-6': {
    id: 'form-6',
    name: 'Form 6 - Incoming Records',
    description: 'Incoming records and document registration form',
    category: 'Records Management',
    categoryGroup: 'general',
    icon: '📋',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF-DG-003', // Master Document List
    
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
        id: 'recordType',
        label: 'Record Type',
        type: 'select',
        required: true,
        options: [
          { value: 'letter', label: 'Letter' },
          { value: 'memo', label: 'Memo' },
          { value: 'report', label: 'Report' },
          { value: 'invoice', label: 'Invoice' },
          { value: 'contract', label: 'Contract' }
        ]
      },
      {
        id: 'subject',
        label: 'Subject',
        type: 'text',
        required: true,
        placeholder: 'Enter subject of the record'
      },
      {
        id: 'receiptDate',
        label: 'Date Received',
        type: 'date',
        required: true
      },
      {
        id: 'actionRequired',
        label: 'Action Required',
        type: 'select',
        required: true,
        options: [
          { value: 'review', label: 'For Review' },
          { value: 'approval', label: 'For Approval' },
          { value: 'information', label: 'For Information Only' },
          { value: 'action', label: 'Requires Action' }
        ]
      },
      {
        id: 'priority',
        label: 'Priority Level',
        type: 'select',
        required: true,
        options: [
          { value: 'low', label: 'Low' },
          { value: 'medium', label: 'Medium' },
          { value: 'high', label: 'High' },
          { value: 'urgent', label: 'Urgent' }
        ]
      }
    ]
  },
  
  // Form 7 - Access Controlled Records
  'form-7': {
    id: 'form-7',
    name: 'Form 7 - Access Controlled Records',
    description: 'Access controlled records registration and authorization form',
    category: 'Security & Compliance',
    categoryGroup: 'general',
    icon: '🔒',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF-SEC-001', // Custom security form number
    
    fields: [
      {
        id: 'recordClassification',
        label: 'Record Classification',
        type: 'select',
        required: true,
        options: [
          { value: 'public', label: 'Public' },
          { value: 'internal', label: 'Internal Use Only' },
          { value: 'confidential', label: 'Confidential' },
          { value: 'restricted', label: 'Restricted' },
          { value: 'secret', label: 'Secret' }
        ]
      },
      {
        id: 'recordTitle',
        label: 'Record Title',
        type: 'text',
        required: true,
        placeholder: 'Enter record title',
        validation: {
          minLength: 5,
          maxLength: 200
        }
      },
      {
        id: 'accessLevel',
        label: 'Required Access Level',
        type: 'select',
        required: true,
        options: [
          { value: 'level1', label: 'Level 1 - Basic Access (Read Only)' },
          { value: 'level2', label: 'Level 2 - Department Access' },
          { value: 'level3', label: 'Level 3 - Management Access' },
          { value: 'level4', label: 'Level 4 - Executive Access' }
        ]
      },
      {
        id: 'accessDuration',
        label: 'Access Duration',
        type: 'select',
        required: true,
        options: [
          { value: 'temporary', label: 'Temporary (30 days)' },
          { value: 'quarterly', label: 'Quarterly Review' },
          { value: 'annual', label: 'Annual Review' },
          { value: 'permanent', label: 'Permanent (with review)' }
        ]
      },
      {
        id: 'accessReason',
        label: 'Reason for Access',
        type: 'textarea',
        required: true,
        placeholder: 'Explain why access is required',
        validation: {
          minLength: 30,
          maxLength: 500
        }
      }
    ]
  },
  
  // Form 8 - File Closing Form (COMPLETE VERSION)
  'form-8': {
    id: 'form-8',
    name: 'Form 8 - File Closing Form',
    description: 'Close files officially and document closure reasons with authorization',
    category: 'General',
    categoryGroup: 'general',
    icon: '📂',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF/DG/008',
    
    // Form fields configuration based on the React component
    fields: [
      {
        id: 'fileNumber',
        label: 'የፋይል ቁጥር / File Number',
        type: 'text',
        required: true,
        placeholder: 'Enter file number',
        validation: {
          pattern: '^[A-Z]{2,3}-[0-9]{4,6}$',
          minLength: 3,
          maxLength: 20
        }
      },
      {
        id: 'reasonForClosing',
        label: 'ፋይሉ የተዘጋበት ምክንያት / Reason(s) for closing this File',
        type: 'textarea',
        required: true,
        placeholder: 'Describe the reason(s) for closing this file...',
        validation: {
          minLength: 20,
          maxLength: 1000
        },
        rows: 3
      },
      {
        id: 'closureAuthorizedBy',
        label: 'ፋይሉ እንዲዘጋ የፈቀደው / Closure is authorized by',
        type: 'text',
        required: true,
        placeholder: 'Enter authorizer\'s name',
        validation: {
          minLength: 5,
          maxLength: 100
        }
      },
      {
        id: 'dateClosed',
        label: 'የተዘጋበት ቀን / Date closed',
        type: 'date',
        required: true,
        validation: {
          maxDate: new Date().toISOString().split('T')[0]
        }
      },
      {
        id: 'successiveFileNumber',
        label: 'ቀጣዩ የፋይል ቁጥር / The successive File Number',
        type: 'text',
        required: false,
        placeholder: 'Enter successive file number (if applicable)',
        validation: {
          pattern: '^[A-Z]{2,3}-[0-9]{4,6}$',
          maxLength: 20
        }
      },
      {
        id: 'custodianName',
        label: 'የፋይል ደህንነት ጠባቂ ስም / Name of the Custodian',
        type: 'text',
        required: false,
        placeholder: 'Enter custodian name',
        validation: {
          minLength: 5,
          maxLength: 100
        }
      },
      {
        id: 'closureNotes',
        label: 'Additional Notes / ተጨማሪ ማስታወሻ',
        type: 'textarea',
        required: false,
        placeholder: 'Any additional notes about the file closure...',
        validation: {
          maxLength: 500
        },
        rows: 2
      }
    ],
    
    // Form settings
    settings: {
      allowEdit: true,
      allowDuplication: true,
      allowWithdrawal: false,
      saveDraft: true,
      maxSubmissionsPerDay: 10,
      requiresApproval: false,
      retentionPeriod: 'Permanent',
      allowFileAttachment: true,
      attachmentTypes: ['.pdf', '.doc', '.docx'],
      maxAttachmentSize: 10
    },
    
    // Metadata
    metadata: {
      createdDate: '2024-01-01',
      version: '1.0.0',
      lastUpdated: '2024-01-15',
      createdBy: 'Records Management Department',
      confidentiality: 'Internal Use Only',
      retentionSchedule: 'Section 5.2',
      bilingualForm: true,
      languages: ['English', 'Amharic']
    },
    
    // Workflow configuration
    workflow: {
      steps: [
        {
          id: 'submission',
          name: 'Submitted',
          role: 'user',
          action: 'submit'
        },
        {
          id: 'verification',
          name: 'Records Verification',
          role: 'records_officer',
          action: 'verify'
        },
        {
          id: 'archiving',
          name: 'Archived',
          role: 'archivist',
          action: 'archive'
        },
        {
          id: 'closed',
          name: 'Closed',
          role: 'system',
          action: 'close'
        }
      ],
      transitions: [
        { from: 'submission', to: 'verification', condition: 'auto' },
        { from: 'verification', to: 'archiving', condition: 'verified' },
        { from: 'archiving', to: 'closed', condition: 'archived' }
      ],
      approvalRequired: false,
      autoArchiveDays: 30
    },
    
    // Default values
    defaultValues: {
      dateClosed: () => new Date().toISOString().split('T')[0]
    },
    
    // Field dependencies
    dependencies: {
      successiveFileNumber: {
        dependsOn: 'fileNumber',
        condition: (fileNumber) => fileNumber && fileNumber.length > 0,
        message: 'Successive file number is only required if replacing an existing file'
      }
    },
    
    // Audit trail configuration
    auditTrail: {
      trackChanges: true,
      trackFields: ['fileNumber', 'dateClosed', 'closureAuthorizedBy'],
      requireReasonForChange: true,
      logLevel: 'detailed'
    }
  },
  
  // Form 9 - Risk Assessment Form (COMPLETE VERSION)
  'form-9': {
    id: 'form-9',
    name: 'Form 9 - Risk Assessment Form',
    description: 'Comprehensive risk assessment and management planning',
    category: 'Risk Management',
    categoryGroup: 'general',
    icon: '⚠️',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF/DG/009',
    pages: 13,
    
    // Form fields configuration
    fields: [
      {
        id: 'directorateService',
        label: 'Directorate or Service',
        type: 'text',
        required: true,
        placeholder: 'Enter directorate/service',
        page: 1,
        validation: {
          minLength: 3,
          maxLength: 100
        }
      },
      {
        id: 'assessmentNo',
        label: 'Assessment Number',
        type: 'text',
        required: true,
        placeholder: 'Enter assessment number',
        page: 1,
        validation: {
          minLength: 2,
          maxLength: 50
        }
      },
      {
        id: 'assessmentDate',
        label: 'Assessment Date',
        type: 'date',
        required: true,
        page: 1
      },
      {
        id: 'reviewDate',
        label: 'Review Date',
        type: 'date',
        required: false,
        page: 1
      },
      {
        id: 'riskAreaDescription',
        label: 'Risk Area Description',
        type: 'textarea',
        required: true,
        placeholder: 'Describe the risk area...',
        page: 2,
        rows: 8,
        validation: {
          minLength: 20,
          maxLength: 2000
        }
      },
      {
        id: 'riskAssessmentTeam',
        label: 'Risk Assessment Team',
        type: 'textarea',
        required: true,
        placeholder: 'List team members...',
        page: 3,
        rows: 4,
        validation: {
          minLength: 5,
          maxLength: 1000
        }
      },
      {
        id: 'consultants',
        label: 'Consultants',
        type: 'textarea',
        required: false,
        placeholder: 'List consultants...',
        page: 3,
        rows: 4
      },
      {
        id: 'physicalEnvironmentRisks',
        label: 'Physical Work Environment Risks',
        type: 'textarea',
        required: false,
        placeholder: 'Describe physical risks...',
        page: 3,
        rows: 6
      },
      {
        id: 'ergonomicRisks',
        label: 'Ergonomic Risks',
        type: 'textarea',
        required: false,
        placeholder: 'Describe ergonomic risks...',
        page: 3,
        rows: 6
      },
      {
        id: 'psychologicalRisks',
        label: 'Psychological Risks',
        type: 'textarea',
        required: false,
        placeholder: 'Describe psychological risks...',
        page: 3,
        rows: 6
      },
      {
        id: 'specificCircumstances',
        label: 'Specific Circumstances',
        type: 'textarea',
        required: false,
        placeholder: 'Describe specific circumstances...',
        page: 5,
        rows: 6
      },
      {
        id: 'identifiedRisks',
        label: 'Identified Risks',
        type: 'array',
        page: 4,
        fields: [
          {
            id: 'description',
            label: 'Risk Description',
            type: 'text',
            required: true,
            placeholder: 'Describe risk...'
          }
        ]
      },
      {
        id: 'riskAssessments',
        label: 'Risk Assessments',
        type: 'array',
        page: 7,
        fields: [
          {
            id: 'risk',
            label: 'Risk',
            type: 'text',
            required: true,
            placeholder: 'Enter risk description'
          },
          {
            id: 'consequence',
            label: 'Consequence',
            type: 'select',
            required: true,
            options: ['Critical', 'High', 'Medium', 'Low', 'Negligible'],
            placeholder: 'Select consequence level'
          },
          {
            id: 'likelihood',
            label: 'Likelihood',
            type: 'select',
            required: true,
            options: ['Almost Certain', 'Likely', 'Moderate', 'Unlikely', 'Rare'],
            placeholder: 'Select likelihood'
          },
          {
            id: 'rating',
            label: 'Rating',
            type: 'text',
            required: false,
            placeholder: 'Risk rating'
          }
        ]
      },
      {
        id: 'implementationPlan',
        label: 'Implementation Plan',
        type: 'array',
        page: 8,
        fields: [
          {
            id: 'controlOption',
            label: 'Control Option',
            type: 'text',
            required: true,
            placeholder: 'Enter control option'
          },
          {
            id: 'resources',
            label: 'Resources Required',
            type: 'text',
            required: false,
            placeholder: 'Enter required resources'
          },
          {
            id: 'responsiblePerson',
            label: 'Responsible Person',
            type: 'text',
            required: true,
            placeholder: 'Enter responsible person'
          },
          {
            id: 'implementationDate',
            label: 'Implementation Date',
            type: 'date',
            required: true
          }
        ]
      }
    ],
    
    // Form settings
    settings: {
      allowEdit: true,
      allowDuplication: true,
      allowWithdrawal: true,
      saveDraft: true,
      maxSubmissionsPerDay: 3,
      requiresApproval: true,
      approvalLevel: 'level2',
      retentionPeriod: '5 years'
    },
    
    // Metadata
    metadata: {
      createdDate: '2024-01-01',
      version: '1.0.0',
      lastUpdated: '2024-01-15',
      createdBy: 'Risk Management Department',
      confidentiality: 'Internal Use Only',
      basedOnStandard: 'ISO 31000',
      reviewFrequency: 'Annual'
    }
  },
    // Form 10 - Outgoing Document Registration
  'form-10': {
    id: 'form-10',
    name: 'Form 10 - Outgoing Document Registration',
    description: 'Register and track outgoing documents with comprehensive details',
    category: 'Document Management',
    categoryGroup: 'general',
    icon: '📤',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF/DG/010',
    
    // Form fields configuration
    fields: [
      {
        id: 'registrationTable',
        label: 'Outgoing Document Registration Table',
        type: 'array',
        required: true,
        fields: [
          {
            id: 'regNumber',
            label: 'Registration Number',
            type: 'text',
            required: true,
            placeholder: 'Enter registration number'
          },
          {
            id: 'dateRegistered',
            label: 'Date Registered',
            type: 'date',
            required: true
          },
          {
            id: 'title',
            label: 'Title of the Record/Document/Subject',
            type: 'text',
            required: true,
            placeholder: 'Enter document title'
          },
          {
            id: 'enclosures',
            label: 'Enclosures',
            type: 'text',
            required: false,
            placeholder: 'Enter enclosures if any'
          },
          {
            id: 'sendTo',
            label: 'Send to',
            type: 'text',
            required: true,
            placeholder: 'Enter recipient name/department'
          },
          {
            id: 'fileNo',
            label: 'File No. In which the Copy is Attached',
            type: 'text',
            required: false,
            placeholder: 'Enter file number'
          },
          {
            id: 'registeredBy',
            label: 'Registered by Name & Sign.',
            type: 'text',
            required: true,
            placeholder: 'Enter name and signature'
          },
          {
            id: 'implementation',
            label: 'Implementation',
            type: 'text',
            required: false,
            placeholder: 'Enter implementation details'
          },
          {
            id: 'signature',
            label: 'Signature',
            type: 'text',
            required: false,
            placeholder: 'Signature'
          }
        ]
      }
    ],
    
    // Form settings
    settings: {
      allowEdit: true,
      allowDuplication: true,
      allowWithdrawal: true,
      saveDraft: true,
      maxSubmissionsPerDay: 10,
      requiresApproval: false,
      retentionPeriod: '5 years',
      minRows: 1,
      maxRows: 50,
      defaultRows: 2
    },
    
    // Metadata
    metadata: {
      createdDate: '2024-01-01',
      version: '1.0.0',
      lastUpdated: '2024-01-15',
      createdBy: 'Records Management Department',
      confidentiality: 'Internal Use Only',
      documentType: 'Outgoing',
      trackingRequired: true,
      requiresAcknowledgement: false
    },
    
    // Workflow configuration
    workflow: {
      steps: [
        {
          id: 'registration',
          name: 'Registered',
          role: 'user',
          action: 'register'
        },
        {
          id: 'dispatch',
          name: 'Dispatched',
          role: 'dispatch_officer',
          action: 'dispatch'
        },
        {
          id: 'acknowledgement',
          name: 'Acknowledged',
          role: 'recipient',
          action: 'acknowledge'
        },
        {
          id: 'archived',
          name: 'Archived',
          role: 'archivist',
          action: 'archive'
        }
      ],
      transitions: [
        { from: 'registration', to: 'dispatch', condition: 'auto' },
        { from: 'dispatch', to: 'acknowledgement', condition: 'optional' },
        { from: 'acknowledgement', to: 'archived', condition: '30_days' }
      ],
      requiresAcknowledgement: false,
      acknowledgementDeadline: '7 days'
    },
    
    // Default values
    defaultValues: {
      dateRegistered: () => new Date().toISOString().split('T')[0]
    },
    
    // Validation rules
    validationRules: {
      registrationTable: {
        required: true,
        minRows: 1,
        rowValidation: {
          regNumber: { required: true, minLength: 3 },
          title: { required: true, minLength: 5 },
          sendTo: { required: true, minLength: 3 },
          registeredBy: { required: true, minLength: 3 }
        }
      }
    },
    
    // Column configurations for the table view
    tableColumns: [
      { id: 'regNumber', label: 'Reg No.', width: '100px', sortable: true },
      { id: 'dateRegistered', label: 'Date', width: '90px', type: 'date' },
      { id: 'title', label: 'Title', width: '200px', sortable: true },
      { id: 'enclosures', label: 'Enclosures', width: '100px' },
      { id: 'sendTo', label: 'Send To', width: '120px' },
      { id: 'fileNo', label: 'File No.', width: '100px' },
      { id: 'registeredBy', label: 'Registered By', width: '120px' },
      { id: 'implementation', label: 'Implementation', width: '120px' },
      { id: 'signature', label: 'Signature', width: '100px' }
    ]
  },
    // Form 11 - Disciplinary Case Submission Form
  'form-11': {
    id: 'form-11',
    name: 'Form 11 - Disciplinary Case Submission Form',
    description: 'Submit disciplinary complaints with evidence and witness details',
    category: 'Human Resources',
    categoryGroup: 'general',
    icon: '⚖️',
    priorityOptions: true,
    department: 'HR',
    comingSoon: false,
    formNumber: 'OF/DG/011',
    pages: 4,
    
    // Form fields configuration based on the React component
    fields: [
      {
        id: 'caseType',
        label: 'ክስ የቀረበበት ጉዳይ / Case Presented For',
        type: 'radio',
        required: true,
        options: [
          { value: 'yes', label: 'አዎ / Yes' },
          { value: 'no', label: 'አይደለም / No' }
        ],
        page: 1
      },
      {
        id: 'applicantName',
        label: 'የአመልካች ስም / Applicant\'s Name',
        type: 'text',
        required: true,
        placeholder: 'Enter applicant name',
        page: 1,
        validation: {
          minLength: 3,
          maxLength: 100
        }
      },
      {
        id: 'applicantSignature',
        label: 'Applicant Signature',
        type: 'text',
        required: false,
        placeholder: 'Signature',
        page: 1
      },
      {
        id: 'applicantDate',
        label: 'ቀን / Date',
        type: 'date',
        required: true,
        page: 1
      },
      {
        id: 'complaintSubject',
        label: 'የክሱ አድራሻ / Subject of the Complaint',
        type: 'text',
        required: true,
        placeholder: 'Enter complaint subject',
        page: 1,
        validation: {
          minLength: 5,
          maxLength: 200
        }
      },
      {
        id: 'accusedName',
        label: '1. ስም / Name',
        type: 'text',
        required: true,
        placeholder: 'Enter accused employee name',
        page: 2,
        validation: {
          minLength: 3,
          maxLength: 100
        }
      },
      {
        id: 'accusedPosition',
        label: '2. የስራ መደብ / Position',
        type: 'text',
        required: true,
        placeholder: 'Enter accused position',
        page: 2,
        validation: {
          minLength: 2,
          maxLength: 100
        }
      },
      {
        id: 'accusedId',
        label: '3. የሠራተኛ መለያ ቁጥር / ID No',
        type: 'text',
        required: true,
        placeholder: 'Enter employee ID',
        page: 2,
        validation: {
          minLength: 3,
          maxLength: 20
        }
      },
      {
        id: 'offenseDetails',
        label: 'የተከሰሰበት የዲሲፕሊን ግድፈት ዝርዝር / Details of the disciplinary offense',
        type: 'textarea',
        required: true,
        rows: 8,
        placeholder: 'Enter detailed description of the offense',
        page: 2,
        validation: {
          minLength: 20,
          maxLength: 2000
        }
      },
      {
        id: 'evidences',
        label: 'ለክሱ ማረጋገጫ የቀረቡ ማስረጃዎች / Evidences submitted for the case',
        type: 'array',
        page: 3,
        fields: [
          {
            id: 'evidence',
            label: 'Evidence',
            type: 'text',
            required: false,
            placeholder: 'Enter evidence description'
          }
        ]
      },
      {
        id: 'witnesses',
        label: 'የምስክር ስም ዝርዝር / List of Witnesses',
        type: 'array',
        page: 3,
        fields: [
          {
            id: 'witness',
            label: 'Witness Name',
            type: 'text',
            required: false,
            placeholder: 'Enter witness name'
          }
        ]
      },
      {
        id: 'concludingRequest',
        label: 'የመደምደሚያ ጥያቄ / Concluding Request',
        type: 'textarea',
        required: true,
        rows: 6,
        placeholder: 'Enter your requested solution/remedy',
        page: 4,
        validation: {
          minLength: 20,
          maxLength: 1000
        }
      },
      {
        id: 'complainantSignature',
        label: 'ክስ አቅራቢ ፊርማ / Complainant Signature',
        type: 'text',
        required: false,
        placeholder: 'Signature',
        page: 4
      },
      {
        id: 'complainantDate',
        label: 'ቀን / Date',
        type: 'date',
        required: false,
        page: 4
      }
    ],
    
    // Form settings
    settings: {
      allowEdit: true,
      allowDuplication: true,
      allowWithdrawal: true,
      saveDraft: true,
      maxSubmissionsPerDay: 3,
      requiresApproval: true,
      approvalLevel: 'level3',
      retentionPeriod: '10 years',
      confidentialityLevel: 'High',
      requiresHRReview: true,
      autoAssignToHR: true
    },
    
    // Metadata
    metadata: {
      createdDate: '2024-01-01',
      version: '1.0.0',
      lastUpdated: '2024-01-15',
      createdBy: 'Human Resources Department',
      confidentiality: 'Confidential',
      basedOnPolicy: 'Disciplinary Policy Section 4.2',
      requiresInvestigation: true,
      bilingualForm: true,
      languages: ['English', 'Amharic']
    },
    
    // Workflow configuration
    workflow: {
      steps: [
        {
          id: 'submission',
          name: 'Submitted',
          role: 'employee',
          action: 'submit'
        },
        {
          id: 'hr_review',
          name: 'HR Review',
          role: 'hr_officer',
          action: 'review'
        },
        {
          id: 'investigation',
          name: 'Under Investigation',
          role: 'investigator',
          action: 'investigate'
        },
        {
          id: 'hearing',
          name: 'Hearing Scheduled',
          role: 'hr_manager',
          action: 'schedule'
        },
        {
          id: 'decision',
          name: 'Decision Made',
          role: 'disciplinary_committee',
          action: 'decide'
        },
        {
          id: 'closed',
          name: 'Case Closed',
          role: 'system',
          action: 'close'
        }
      ],
      transitions: [
        { from: 'submission', to: 'hr_review', condition: 'auto' },
        { from: 'hr_review', to: 'investigation', condition: 'valid' },
        { from: 'investigation', to: 'hearing', condition: 'evidence_found' },
        { from: 'hearing', to: 'decision', condition: 'hearing_completed' },
        { from: 'decision', to: 'closed', condition: 'decision_made' }
      ],
      requiresHearing: true,
      maxInvestigationDays: 30,
      requiresDocumentation: true
    },
    
    // Default values
    defaultValues: {
      applicantDate: () => new Date().toISOString().split('T')[0],
      complainantDate: () => new Date().toISOString().split('T')[0],
      caseType: 'yes'
    },
    
    // Field dependencies
    dependencies: {
      accusedId: {
        dependsOn: 'accusedName',
        condition: (accusedName) => accusedName && accusedName.length > 0,
        message: 'Employee ID is required when an employee name is provided'
      }
    },
    
    // Investigation specific properties
    investigationProperties: {
      requiresEvidence: true,
      requiresWitnesses: false,
      maxWitnesses: 5,
      requiresAccusedStatement: true,
      requiresManagementReview: true,
      appealPeriod: '14 days'
    },
    
    // Legal compliance
    legalCompliance: {
      followsLaborLaws: true,
      requiresDocumentation: true,
      privacyProtected: true,
      rightToAppeal: true,
      fairHearingRequired: true
    }
  },
    // Form 12 - Master List of Document Form
  'form-12': {
    id: 'form-12',
    name: 'Form 12 - Master List of Document Form',
    description: 'Comprehensive master list for tracking all organizational documents',
    category: 'Document Control',
    categoryGroup: 'general',
    icon: '📋',
    priorityOptions: false,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF/DG/012',
    
    // Form fields configuration based on the React component
    fields: [
      {
        id: 'masterListTable',
        label: 'Master Document List',
        type: 'array',
        required: true,
        fields: [
          {
            id: 'title',
            label: 'Document Title',
            type: 'text',
            required: true,
            placeholder: 'Enter document title'
          },
          {
            id: 'docNumber',
            label: 'Document Number',
            type: 'text',
            required: true,
            placeholder: 'Doc. No.'
          },
          {
            id: 'issueNumber',
            label: 'Issue Number',
            type: 'text',
            required: false,
            placeholder: 'Issue No.'
          },
          {
            id: 'directorate',
            label: 'Directorate',
            type: 'text',
            required: false,
            placeholder: 'Directorate'
          },
          {
            id: 'type',
            label: 'Type',
            type: 'text',
            required: false,
            placeholder: 'Type'
          },
          {
            id: 'remark',
            label: 'Remark',
            type: 'text',
            required: false,
            placeholder: 'Remark'
          }
        ]
      }
    ],
    
    // Form settings
    settings: {
      allowEdit: true,
      allowDuplication: true,
      allowWithdrawal: true,
      saveDraft: true,
      maxSubmissionsPerDay: 5,
      requiresApproval: false,
      retentionPeriod: 'Permanent',
      minRows: 2,
      maxRows: 100,
      defaultRows: 2
    },
    
    // Metadata
    metadata: {
      createdDate: '2024-01-01',
      version: '1.0.0',
      lastUpdated: '2024-01-15',
      createdBy: 'Document Control Department',
      confidentiality: 'Internal Use Only',
      documentType: 'Master List',
      requiresPeriodicReview: true,
      reviewFrequency: 'Quarterly',
      isMasterDocument: true
    },
    
    // Workflow configuration
    workflow: {
      steps: [
        {
          id: 'creation',
          name: 'Created',
          role: 'document_controller',
          action: 'create'
        },
        {
          id: 'verification',
          name: 'Verified',
          role: 'quality_officer',
          action: 'verify'
        },
        {
          id: 'approval',
          name: 'Approved',
          role: 'department_head',
          action: 'approve'
        },
        {
          id: 'published',
          name: 'Published',
          role: 'system',
          action: 'publish'
        }
      ],
      transitions: [
        { from: 'creation', to: 'verification', condition: 'auto' },
        { from: 'verification', to: 'approval', condition: 'verified' },
        { from: 'approval', to: 'published', condition: 'approved' }
      ],
      requiresApproval: true,
      approvalLevel: 'level2',
      autoPublish: true
    },
    
    // Default values
    defaultValues: {
      defaultRows: [
        { sn: 1, title: '', docNumber: '', issueNumber: '', directorate: '', type: '', remark: '' },
        { sn: 2, title: '', docNumber: '', issueNumber: '', directorate: '', type: '', remark: '' }
      ]
    },
    
    // Validation rules
    validationRules: {
      masterListTable: {
        required: true,
        minRows: 1,
        rowValidation: {
          title: { required: true, minLength: 3, maxLength: 200 },
          docNumber: { required: true, minLength: 3, maxLength: 50 }
        }
      }
    },
    
    // Column configurations for the table view
    tableColumns: [
      { id: 'sn', label: 'S.N', width: '60px', sortable: false },
      { id: 'title', label: 'Document Title', width: '250px', sortable: true },
      { id: 'docNumber', label: 'Doc. No.', width: '120px', sortable: true },
      { id: 'issueNumber', label: 'Issue No.', width: '100px', sortable: false },
      { id: 'directorate', label: 'Directorate', width: '150px', sortable: true },
      { id: 'type', label: 'Type', width: '100px', sortable: true },
      { id: 'remark', label: 'Remark', width: '150px', sortable: false }
    ],
    
    // Search and filter options
    searchOptions: {
      searchableColumns: ['title', 'docNumber', 'directorate', 'type'],
      filterableColumns: ['directorate', 'type'],
      defaultSort: { column: 'docNumber', direction: 'asc' }
    },
    
    // Export options
    exportOptions: {
      formats: ['pdf', 'excel', 'csv'],
      includeMetadata: true,
      includeAllRows: true,
      customHeaders: true
    }
  },
  // Add this to the formsDatabase object after form-9 and before form-18:

// Form 14 - Service Request Form
'form-14': {
  id: 'form-14',
  name: 'Form 14 - Service Request Form',
  description: 'Service request and delivery tracking form with follow-up mechanism',
  category: 'Service Management',
  categoryGroup: 'general',
  icon: '🛠️',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/014',
  
  // Form fields configuration based on the React component
  fields: [
    // Part A - Requesting Body
    {
      id: 'requestNo',
      label: 'Request No.',
      type: 'text',
      required: true,
      placeholder: 'Enter request number',
      validation: {
        pattern: '^SR-[0-9]{4}-[0-9]{3}$',
        minLength: 3,
        maxLength: 20
      },
      section: 'Part A'
    },
    {
      id: 'registrationNo',
      label: 'Registration No.',
      type: 'text',
      required: false,
      placeholder: 'Enter registration number',
      validation: {
        maxLength: 20
      },
      section: 'Part A'
    },
    {
      id: 'to',
      label: 'To',
      type: 'text',
      required: true,
      placeholder: 'Enter recipient',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Part A'
    },
    {
      id: 'requestedBy',
      label: 'Requested by',
      type: 'text',
      required: true,
      placeholder: 'Enter requester name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Part A'
    },
    {
      id: 'serviceRequested',
      label: 'Service requested',
      type: 'textarea',
      required: true,
      placeholder: 'Describe the service requested...',
      validation: {
        minLength: 20,
        maxLength: 1000
      },
      rows: 4,
      section: 'Part A'
    },
    {
      id: 'attachedDocuments',
      label: 'Attached documents (Title and No. of pages)',
      type: 'text',
      required: false,
      placeholder: 'List attached documents',
      validation: {
        maxLength: 300
      },
      section: 'Part A'
    },
    {
      id: 'additionalInformation',
      label: 'Additional information (if any)',
      type: 'text',
      required: false,
      placeholder: 'Enter additional information',
      validation: {
        maxLength: 500
      },
      section: 'Part A'
    },
    {
      id: 'dateOfRequest',
      label: 'Date of request (YY/MM/DD/TIME)',
      type: 'text',
      required: true,
      placeholder: 'YYYY/MM/DD/HH:MM',
      validation: {
        pattern: '^[0-9]{4}/[0-9]{2}/[0-9]{2}/[0-9]{2}:[0-9]{2}$',
        maxLength: 16
      },
      section: 'Part A'
    },
    {
      id: 'authorizedBy',
      label: 'Authorized by',
      type: 'text',
      required: false,
      placeholder: 'Enter authorizer name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Part A'
    },
    
    // Part B - Service Giving Body (Dynamic rows)
    {
      id: 'followUpRows',
      label: 'Follow-up Information',
      type: 'array',
      required: false,
      minItems: 1,
      addButtonText: 'Add Follow-up Entry',
      removeButtonText: 'Remove Entry',
      fields: [
        {
          id: 'sn',
          label: 'S/N',
          type: 'number',
          required: true,
          min: 1
        },
        {
          id: 'receivedBy',
          label: 'Received by',
          type: 'text',
          required: true,
          placeholder: 'Enter receiver name',
          validation: {
            minLength: 3,
            maxLength: 100
          }
        },
        {
          id: 'serviceDelivered',
          label: 'Service delivered',
          type: 'textarea',
          required: true,
          placeholder: 'Describe service delivered...',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 3
        },
        {
          id: 'dateTime',
          label: 'Date/Time',
          type: 'text',
          required: true,
          placeholder: 'YYYY/MM/DD/HH:MM',
          validation: {
            pattern: '^[0-9]{4}/[0-9]{2}/[0-9]{2}/[0-9]{2}:[0-9]{2}$'
          }
        },
        {
          id: 'idSign',
          label: 'ID/Sign',
          type: 'text',
          required: true,
          placeholder: 'Enter ID or signature'
        }
      ],
      section: 'Part B'
    },
    
    // Common fields
    {
      id: 'submittedBy',
      label: 'Submitted By',
      type: 'text',
      required: false,
      readonly: true
    },
    {
      id: 'submissionDate',
      label: 'Submission Date',
      type: 'date',
      required: false,
      readonly: true
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 20,
    requiresApproval: false,
    retentionPeriod: '2 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.jpg', '.png'],
    maxAttachmentSize: 10,
    requiresFollowUp: true,
    autoGenerateRequestNumber: true,
    requestNumberPrefix: 'SR',
    defaultFollowUpDays: 7
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Service Management Department',
    confidentiality: 'Internal Use Only',
    serviceLevelAgreement: 'Standard',
    responseTime: '48 hours',
    escalationTime: '72 hours'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'requester',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'requester',
        action: 'submit'
      },
      {
        id: 'acknowledged',
        name: 'Acknowledged',
        role: 'service_desk',
        action: 'acknowledge'
      },
      {
        id: 'in_progress',
        name: 'In Progress',
        role: 'service_provider',
        action: 'start'
      },
      {
        id: 'completed',
        name: 'Completed',
        role: 'service_provider',
        action: 'complete'
      },
      {
        id: 'verified',
        name: 'Verified',
        role: 'requester',
        action: 'verify'
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'system',
        action: 'close'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'acknowledged', condition: 'auto' },
      { from: 'acknowledged', to: 'in_progress', condition: 'assigned' },
      { from: 'in_progress', to: 'completed', condition: 'finished' },
      { from: 'completed', to: 'verified', condition: 'confirmed' },
      { from: 'verified', to: 'closed', condition: 'verified' }
    ],
    approvalRequired: false,
    autoAcknowledge: true,
    slaMonitoring: true,
    escalationRules: [
      { condition: 'pending_48h', action: 'escalate_to_supervisor' },
      { condition: 'pending_72h', action: 'escalate_to_manager' }
    ]
  },
  
  // Default values
  defaultValues: {
    dateOfRequest: () => {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      return `${year}/${month}/${day}/${hours}:${minutes}`;
    },
    requestedBy: (user) => user?.name || '',
    followUpRows: [
      {
        id: 1,
        sn: 1,
        receivedBy: '',
        serviceDelivered: '',
        dateTime: '',
        idSign: ''
      }
    ]
  },
  
  // Service request specific properties
  serviceProperties: {
    categories: [
      'IT Support',
      'Facilities Management',
      'Administrative',
      'Technical',
      'Maintenance',
      'Consultation',
      'Other'
    ],
    priorities: [
      { value: 'urgent', label: 'Urgent (4 hours)', color: '#dc2626' },
      { value: 'high', label: 'High (24 hours)', color: '#ea580c' },
      { value: 'medium', label: 'Medium (48 hours)', color: '#ca8a04' },
      { value: 'low', label: 'Low (5 days)', color: '#16a34a' }
    ],
    statuses: [
      'New',
      'Acknowledged',
      'In Progress',
      'On Hold',
      'Resolved',
      'Closed',
      'Cancelled'
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['requestNo', 'serviceRequested', 'followUpRows'],
    requireReasonForChange: true,
    logLevel: 'standard',
    trackResponseTimes: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: ['service_summary', 'timeline', 'performance'],
    includeMetrics: true,
    metrics: ['response_time', 'resolution_time', 'satisfaction_rate'],
    autoGenerateCharts: true
  }
},
  // Add this to the formsDatabase object after form-14:

// Form 15 - Corrective Action Plan
'form-15': {
  id: 'form-15',
  name: 'Form 15 - Corrective Action Plan',
  description: 'Track and manage corrective actions for non-conformities with root cause analysis',
  category: 'Quality Assurance',
  categoryGroup: 'general',
  icon: '⚡',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/015',
  
  // Form fields configuration based on the React component
  fields: [
    // Top section
    {
      id: 'functionName',
      label: 'Name of the Function: (Planner)',
      type: 'text',
      required: true,
      placeholder: 'Enter function/planner name',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Basic Information'
    },
    {
      id: 'date',
      label: 'Date',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Basic Information'
    },
    
    // Dynamic rows for corrective actions
    {
      id: 'correctiveActions',
      label: 'Corrective Action Items',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 5,
      addButtonText: 'Add Corrective Action',
      removeButtonText: 'Remove Action',
      fields: [
        {
          id: 'nonConformity',
          label: 'Actual/Potential Non-conformities',
          type: 'textarea',
          required: true,
          placeholder: 'Describe the non-conformity',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 2
        },
        {
          id: 'ncrNo',
          label: 'NCR No. (if applicable)',
          type: 'text',
          required: false,
          placeholder: 'Enter NCR number',
          validation: {
            pattern: '^NCR-[0-9]{4}-[0-9]{3}$',
            maxLength: 20
          }
        },
        {
          id: 'rootCauses',
          label: 'Root Causes',
          type: 'textarea',
          required: true,
          placeholder: 'Identify root causes',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2
        },
        {
          id: 'actions',
          label: 'Actions to be taken',
          type: 'textarea',
          required: true,
          placeholder: 'Describe corrective actions',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 2
        },
        {
          id: 'realizationDate',
          label: 'Specific Date of Realization',
          type: 'date',
          required: true,
          validation: {
            minDate: new Date().toISOString().split('T')[0]
          }
        },
        {
          id: 'followUpDate',
          label: 'Follow-up Date(s)',
          type: 'date',
          required: true,
          validation: {
            minDate: new Date().toISOString().split('T')[0]
          }
        },
        {
          id: 'responsibility',
          label: 'Responsibility',
          type: 'text',
          required: true,
          placeholder: 'Enter responsible person/team',
          validation: {
            minLength: 3,
            maxLength: 100
          }
        },
        {
          id: 'isClosed',
          label: 'Closed',
          type: 'checkbox',
          required: false
        },
        {
          id: 'isNotClosed',
          label: 'Not Closed',
          type: 'checkbox',
          required: false
        }
      ],
      section: 'Corrective Actions'
    },
    
    // Common fields
    {
      id: 'submittedBy',
      label: 'Submitted By',
      type: 'text',
      required: false,
      readonly: true
    },
    {
      id: 'submissionDate',
      label: 'Submission Date',
      type: 'date',
      required: false,
      readonly: true
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '5 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    requiresQualityManagerCopy: true,
    autoGenerateNCRNumbers: true,
    ncrNumberPrefix: 'NCR',
    defaultNumberOfRows: 5,
    maxNumberOfRows: 20
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Assurance Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2008',
    complianceLevel: 'Mandatory',
    relatedForms: ['form-18', 'form-19', 'form-20'],
    qualityManagerCopyRequired: true,
    bilingualForm: true,
    languages: ['English', 'Amharic']
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'planner',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'planner',
        action: 'submit'
      },
      {
        id: 'quality_review',
        name: 'Quality Review',
        role: 'quality_manager',
        action: 'review'
      },
      {
        id: 'implementation',
        name: 'Implementation',
        role: 'responsible_party',
        action: 'implement'
      },
      {
        id: 'follow_up',
        name: 'Follow-up',
        role: 'quality_auditor',
        action: 'follow_up'
      },
      {
        id: 'verification',
        name: 'Verification',
        role: 'quality_manager',
        action: 'verify'
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'system',
        action: 'close'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'quality_review', condition: 'auto' },
      { from: 'quality_review', to: 'implementation', condition: 'approved' },
      { from: 'implementation', to: 'follow_up', condition: 'implemented' },
      { from: 'follow_up', to: 'verification', condition: 'followed_up' },
      { from: 'verification', to: 'closed', condition: 'verified' }
    ],
    approvalRequired: true,
    requiresQualityManagerApproval: true,
    followUpRequired: true,
    defaultFollowUpDays: 30
  },
  
  // Default values
  defaultValues: {
    date: () => new Date().toISOString().split('T')[0],
    correctiveActions: () => Array(5).fill().map((_, index) => ({
      nonConformity: '',
      ncrNo: '',
      rootCauses: '',
      actions: '',
      realizationDate: '',
      followUpDate: '',
      responsibility: '',
      isClosed: false,
      isNotClosed: false
    }))
  },
  
  // Validation rules specific to Form15
  validationRules: {
    mutuallyExclusiveCheckboxes: {
      fields: ['isClosed', 'isNotClosed'],
      rule: 'only_one_can_be_true'
    },
    followUpDateAfterRealization: {
      field: 'followUpDate',
      dependsOn: 'realizationDate',
      rule: 'date_must_be_after'
    },
    ncrNumberFormat: {
      field: 'ncrNo',
      pattern: '^NCR-[0-9]{4}-[0-9]{3}$',
      message: 'NCR number must be in format: NCR-YYYY-NNN'
    }
  },
  
  // Corrective action specific properties
  correctiveActionProperties: {
    statusOptions: ['Open', 'In Progress', 'Completed', 'Verified', 'Closed'],
    priorityLevels: ['High', 'Medium', 'Low'],
    categories: [
      'Process Non-conformity',
      'Product Non-conformity',
      'Documentation Issue',
      'Equipment Failure',
      'Training Deficiency',
      'Other'
    ],
    effectivenessMeasures: [
      'Prevention of Recurrence',
      'Process Improvement',
      'Cost Reduction',
      'Customer Satisfaction',
      'Other'
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['correctiveActions', 'functionName', 'date'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackClosureDates: true,
    trackEffectiveness: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: ['corrective_action_summary', 'timeline', 'effectiveness'],
    includeMetrics: true,
    metrics: ['completion_rate', 'timeliness', 'effectiveness_score'],
    autoGenerateCharts: true,
    exportFormats: ['pdf', 'excel']
  }
},
// Add this to the formsDatabase object after form-15:
// Add this to the formsDatabase object after form-15:

// Form 016 - Internal Audit Program
'form-16': {
  id: 'form-16',
  name: 'Form 016 - Internal Audit Program',
  description: 'Annual internal audit schedule and program with directorate-wise monthly planning',
  category: 'Quality Assurance',
  categoryGroup: 'general',
  icon: '📅',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF DG 016',
  
  // Form fields configuration based on the React component
  fields: [
    // Year field
    {
      id: 'year',
      label: 'Year',
      type: 'number',
      required: true,
      placeholder: 'Enter year',
      validation: {
        min: 2000,
        max: 2100
      },
      section: 'Program Information'
    },
    
    // Dynamic directorate rows
    {
      id: 'auditRows',
      label: 'Audit Schedule by Directorate',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 1,
      addButtonText: 'Add New Directorate',
      removeButtonText: 'Remove Directorate',
      fields: [
        {
          id: 'directorate',
          label: 'Directorate/Service',
          type: 'text',
          required: true,
          placeholder: 'Enter directorate/service name',
          validation: {
            minLength: 3,
            maxLength: 200
          }
        },
        // Monthly data - using a nested object structure
        {
          id: 'monthData',
          label: 'Monthly Audit Activities',
          type: 'object',
          fields: [
            {
              id: 'Sep',
              label: 'September',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Oct',
              label: 'October',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Nov',
              label: 'November',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Dec',
              label: 'December',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Jan',
              label: 'January',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Feb',
              label: 'February',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Mar',
              label: 'March',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Apr',
              label: 'April',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'May',
              label: 'May',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Jun',
              label: 'June',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Jul',
              label: 'July',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            },
            {
              id: 'Aug',
              label: 'August',
              type: 'select',
              options: [
                { value: '', label: '--' },
                { value: 'IA', label: 'IA' },
                { value: 'MR', label: 'MR' },
                { value: 'CA&V', label: 'CA&V' },
                { value: 'IA, MR', label: 'IA, MR' },
                { value: 'IA, CA&V', label: 'IA, CA&V' },
                { value: 'MR, CA&V', label: 'MR, CA&V' },
                { value: 'IA, MR, CA&V', label: 'IA, MR, CA&V' }
              ]
            }
          ]
        }
      ],
      section: 'Audit Schedule'
    },
    
    // Common fields
    {
      id: 'submittedBy',
      label: 'Submitted By',
      type: 'text',
      required: false,
      readonly: true
    },
    {
      id: 'submissionDate',
      label: 'Submission Date',
      type: 'date',
      required: false,
      readonly: true
    }
  ],
  
  // Abbreviation definitions (for display/hints)
  abbreviations: {
    IA: 'Internal Audit',
    MR: 'Management Review',
    'CA&V': 'Corrective Action and Verification'
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 2,
    requiresApproval: true,
    approvalLevel: 'level3',
    retentionPeriod: '3 years',
    allowFileAttachment: false,
    maxNumberOfRows: 15,
    defaultNumberOfRows: 1,
    fiscalYearFormat: true,
    fiscalYearStartMonth: 'September',
    requiresQualityManagerReview: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Assurance Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2015',
    complianceLevel: 'Mandatory',
    relatedForms: ['form-017', 'form-018', 'form-019'],
    fiscalYear: 'September - August',
    requiresAnnualUpdate: true,
    managementReviewRequired: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'quality_manager',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'quality_manager',
        action: 'submit'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'executive_director',
        action: 'approve'
      },
      {
        id: 'published',
        name: 'Published',
        role: 'quality_manager',
        action: 'publish'
      },
      {
        id: 'in_progress',
        name: 'In Progress',
        role: 'audit_team',
        action: 'execute'
      },
      {
        id: 'completed',
        name: 'Completed',
        role: 'system',
        action: 'close'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_review', condition: 'auto' },
      { from: 'department_review', to: 'management_approval', condition: 'reviewed' },
      { from: 'management_approval', to: 'published', condition: 'approved' },
      { from: 'published', to: 'in_progress', condition: 'year_start' },
      { from: 'in_progress', to: 'completed', condition: 'year_end' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    annualProgram: true,
    autoRollover: false
  },
  
  // Default values
  defaultValues: {
    year: () => new Date().getFullYear(),
    auditRows: () => [
      {
        id: 1,
        directorate: '',
        monthData: {
          Sep: '', Oct: '', Nov: '', Dec: '',
          Jan: '', Feb: '', Mar: '', Apr: '',
          May: '', Jun: '', Jul: '', Aug: ''
        }
      }
    ]
  },
  
  // Validation rules specific to Form016
  validationRules: {
    minDirectorates: {
      field: 'auditRows',
      minItems: 1,
      message: 'At least one Directorate/Service must be specified'
    },
    fiscalYearCompleteness: {
      rule: 'annual_coverage_check',
      message: 'All months should have appropriate audit activities assigned'
    }
  },
  
  // Audit program specific properties
  auditProgramProperties: {
    monthsOrder: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    activityTypes: ['IA', 'MR', 'CA&V'],
    combinedActivities: ['IA, MR', 'IA, CA&V', 'MR, CA&V', 'IA, MR, CA&V'],
    frequencyOptions: ['Monthly', 'Quarterly', 'Bi-Annually', 'Annually'],
    departmentOptions: [
      'Quality Assurance',
      'Production',
      'Engineering',
      'Purchasing',
      'Human Resources',
      'Finance',
      'Administration',
      'All Directorates'
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['year', 'auditRows'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackScheduleChanges: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: ['annual_schedule', 'department_coverage', 'activity_summary'],
    includeMetrics: true,
    metrics: ['coverage_percentage', 'activity_distribution', 'compliance_rate'],
    autoGenerateCharts: true,
    exportFormats: ['pdf', 'excel', 'calendar']
  }
},
// Form 017 - Internal Quality Audit Plan
'form-17': {
  id: 'form-17',
  name: 'Form 017 - Internal Quality Audit Plan',
  description: 'Plan and schedule internal quality audits with detailed audit scope, objectives, and team assignments',
  category: 'Quality Assurance',
  categoryGroup: 'general',
  icon: '📋',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/017',
  
  // Form fields configuration based on the React component
  fields: [
    // Section 1: Basic Audit Information
    {
      id: 'auditee',
      label: '1. AUDITEE',
      type: 'text',
      required: true,
      placeholder: 'Enter auditee name/department',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Audit Information'
    },
    {
      id: 'auditNumber',
      label: '2. AUDIT NUMBER',
      type: 'text',
      required: true,
      placeholder: 'Enter audit number',
      validation: {
        pattern: '^AUD-[0-9]{4}-[0-9]{3}$',
        maxLength: 20
      },
      section: 'Audit Information'
    },
    {
      id: 'auditDate',
      label: '3. DATE OF AUDIT',
      type: 'date',
      required: true,
      validation: {
        minDate: new Date().toISOString().split('T')[0]
      },
      section: 'Audit Information'
    },
    {
      id: 'auditors',
      label: '4. AUDITORS',
      type: 'text',
      required: true,
      placeholder: 'Enter auditor names',
      validation: {
        minLength: 5,
        maxLength: 300
      },
      section: 'Audit Information'
    },
    {
      id: 'standard',
      label: '5. STANDARD',
      type: 'text',
      required: true,
      placeholder: 'e.g., ISO 9001:2015, ISO 14001:2015',
      validation: {
        minLength: 5,
        maxLength: 200
      },
      section: 'Audit Information'
    },
    {
      id: 'objectives',
      label: '6. OBJECTIVES',
      type: 'textarea',
      required: true,
      placeholder: 'Describe the audit objectives',
      validation: {
        minLength: 20,
        maxLength: 1000
      },
      rows: 3,
      section: 'Audit Information'
    },
    {
      id: 'scope',
      label: '7. SCOPE',
      type: 'textarea',
      required: true,
      placeholder: 'Define the audit scope',
      validation: {
        minLength: 20,
        maxLength: 1000
      },
      rows: 3,
      section: 'Audit Information'
    },
    
    // Section 2: Dynamic Audit Plan Rows
    {
      id: 'planRows',
      label: '8. AUDIT PLAN',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 5,
      addButtonText: 'Add Schedule Entry',
      removeButtonText: 'Remove Entry',
      fields: [
        {
          id: 'place',
          label: 'Place',
          type: 'text',
          required: true,
          placeholder: 'Enter location/place',
          validation: {
            minLength: 3,
            maxLength: 100
          }
        },
        {
          id: 'contact',
          label: 'Person to be contacted',
          type: 'text',
          required: true,
          placeholder: 'Enter contact person name',
          validation: {
            minLength: 3,
            maxLength: 100
          }
        },
        {
          id: 'dateTime',
          label: 'Date and Time',
          type: 'text',
          required: true,
          placeholder: 'DD/MM/YYYY HH:MM or specific time',
          validation: {
            minLength: 5,
            maxLength: 50
          }
        },
        {
          id: 'auditors',
          label: 'Auditor(s)',
          type: 'text',
          required: true,
          placeholder: 'Enter assigned auditor(s)',
          validation: {
            minLength: 3,
            maxLength: 100
          }
        }
      ],
      section: 'Audit Schedule'
    },
    
    // Section 3: Lead Auditor Information
    {
      id: 'leadAuditor',
      label: 'Lead Auditor\'s Name',
      type: 'text',
      required: true,
      placeholder: 'Enter lead auditor name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Approval'
    },
    {
      id: 'signature',
      label: 'Signature',
      type: 'text',
      required: true,
      placeholder: 'Lead auditor signature/initials',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Approval'
    },
    {
      id: 'signDate',
      label: 'Date',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Approval'
    },
    
    // Common fields
    {
      id: 'submittedBy',
      label: 'Submitted By',
      type: 'text',
      required: false,
      readonly: true
    },
    {
      id: 'submissionDate',
      label: 'Submission Date',
      type: 'date',
      required: false,
      readonly: true
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '3 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx'],
    maxAttachmentSize: 10,
    requiresLeadAuditorSignature: true,
    autoGenerateAuditNumber: true,
    auditNumberPrefix: 'AUD',
    defaultScheduleEntries: 5,
    maxScheduleEntries: 20,
    requiresAuditTeamAssignment: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Assurance Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2015',
    complianceLevel: 'Mandatory',
    relatedForms: ['form-18', 'form-19'],
    auditFrequency: 'Annual/Quarterly',
    requiresManagementReview: true,
    bilingualForm: true,
    languages: ['English', 'Amharic']
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'lead_auditor',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'lead_auditor',
        action: 'submit'
      },
      {
        id: 'quality_review',
        name: 'Quality Review',
        role: 'quality_manager',
        action: 'review'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'department_head',
        action: 'approve'
      },
      {
        id: 'audit_execution',
        name: 'Audit Execution',
        role: 'audit_team',
        action: 'execute'
      },
      {
        id: 'report_submission',
        name: 'Report Submission',
        role: 'lead_auditor',
        action: 'submit_report'
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'system',
        action: 'close'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'quality_review', condition: 'auto' },
      { from: 'quality_review', to: 'management_approval', condition: 'reviewed' },
      { from: 'management_approval', to: 'audit_execution', condition: 'approved' },
      { from: 'audit_execution', to: 'report_submission', condition: 'completed' },
      { from: 'report_submission', to: 'closed', condition: 'submitted' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    auditTeamRequired: true,
    minimumAuditors: 2
  },
  
  // Default values
  defaultValues: {
    auditDate: () => {
      const date = new Date();
      date.setDate(date.getDate() + 14); // Default to 2 weeks from now
      return date.toISOString().split('T')[0];
    },
    signDate: () => new Date().toISOString().split('T')[0],
    standard: 'ISO 9001:2015',
    planRows: () => Array(5).fill().map((_, index) => ({
      place: '',
      contact: '',
      dateTime: '',
      auditors: ''
    }))
  },
  
  // Validation rules specific to Form017
  validationRules: {
    auditNumberFormat: {
      field: 'auditNumber',
      pattern: '^AUD-[0-9]{4}-[0-9]{3}$',
      message: 'Audit number must be in format: AUD-YYYY-NNN'
    },
    dateSequence: {
      field: 'auditDate',
      dependsOn: 'signDate',
      rule: 'date_must_be_after'
    },
    minimumAuditors: {
      field: 'auditors',
      minCount: 2,
      message: 'Minimum 2 auditors required for the audit team'
    }
  },
  
  // Audit plan specific properties
  auditPlanProperties: {
    auditTypes: ['Internal', 'External', 'Supplier', 'Process', 'System'],
    auditMethods: ['Document Review', 'Interview', 'Observation', 'Sampling'],
    durationOptions: ['Half Day', 'Full Day', '2 Days', '3 Days', '5 Days'],
    frequencyOptions: ['Monthly', 'Quarterly', 'Semi-Annually', 'Annually', 'As Needed'],
    departmentOptions: [
      'Quality Assurance',
      'Production',
      'Engineering',
      'Purchasing',
      'Human Resources',
      'Administration',
      'All Departments'
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['auditNumber', 'auditee', 'planRows', 'leadAuditor'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackAuditScheduleChanges: true,
    trackTeamAssignments: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: ['audit_plan_summary', 'schedule', 'team_assignment'],
    includeMetrics: true,
    metrics: ['audit_coverage', 'schedule_adherence', 'team_utilization'],
    autoGenerateCharts: true,
    exportFormats: ['pdf', 'excel', 'calendar']
  }
},
  // Form 18 - Internal Audit Report
  'form-18': {
    id: 'form-18',
    name: 'Form 18 - Internal Audit Report',
    description: 'Document internal audit findings, non-conformities, and improvement opportunities',
    category: 'Audit',
    categoryGroup: 'general',
    icon: '📊',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF/DG/018',
    
    // Form fields configuration based on Form18 component
    fields: [
      {
        id: 'auditee',
        label: '1. Auditee',
        type: 'text',
        required: true,
        placeholder: 'Enter auditee name or department',
        validation: {
          minLength: 2,
          maxLength: 100
        }
      },
      {
        id: 'auditProcess',
        label: '2. Audit Process',
        type: 'text',
        required: true,
        placeholder: 'Enter audit process name',
        validation: {
          minLength: 5,
          maxLength: 200
        }
      },
      {
        id: 'description',
        label: '3. Short Description of the audit',
        type: 'textarea',
        required: true,
        rows: 2,
        placeholder: 'Provide a short description of the audit',
        validation: {
          minLength: 20,
          maxLength: 500
        }
      },
      {
        id: 'dateConducted',
        label: '4. Date Audit conducted',
        type: 'date',
        required: true
      },
      {
        id: 'objectives',
        label: '5. Objective(s) of the audit',
        type: 'textarea',
        required: true,
        rows: 3,
        placeholder: 'Describe the objectives of this audit',
        validation: {
          minLength: 30,
          maxLength: 1000
        }
      },
      {
        id: 'scope',
        label: '6. Scope of the audit',
        type: 'text',
        required: true,
        placeholder: 'Enter the scope of the audit',
        validation: {
          minLength: 10,
          maxLength: 300
        }
      },
      {
        id: 'documentsUsed',
        label: '7. Documents used',
        type: 'text',
        required: true,
        placeholder: 'List documents used during the audit',
        validation: {
          minLength: 5,
          maxLength: 200
        }
      },
      {
        id: 'auditPlan',
        label: '8. Audit Plan',
        type: 'text',
        required: true,
        placeholder: 'Enter audit plan reference',
        validation: {
          minLength: 5,
          maxLength: 200
        }
      },
      {
        id: 'strength',
        label: '9.1 Strength',
        type: 'textarea',
        required: false,
        rows: 3,
        placeholder: 'Document strengths found during audit'
      },
      {
        id: 'potentialImprovements',
        label: '9.2 Potential for Improvements',
        type: 'textarea',
        required: false,
        rows: 3,
        placeholder: 'Document potential improvement areas'
      },
      {
        id: 'nonConformities',
        label: '9.3 Agreed non-conformities',
        type: 'textarea',
        required: true,
        rows: 4,
        placeholder: 'Document all agreed non-conformities',
        validation: {
          minLength: 10
        }
      },
      {
        id: 'excludedRequirements',
        label: '10. Excluded requirements of ISO 9001:2008',
        type: 'text',
        required: false,
        placeholder: 'List excluded requirements if any'
      },
      {
        id: 'conclusion',
        label: '11. Conclusion',
        type: 'textarea',
        required: true,
        rows: 3,
        placeholder: 'Provide audit conclusion',
        validation: {
          minLength: 30,
          maxLength: 500
        }
      },
      {
        id: 'leadAuditor',
        label: 'Lead Auditor Name',
        type: 'text',
        required: true,
        placeholder: 'Enter lead auditor name',
        validation: {
          minLength: 5,
          maxLength: 100
        }
      },
      {
        id: 'signature',
        label: 'Signature',
        type: 'text',
        required: true,
        placeholder: 'Auditor signature or initials'
      },
      {
        id: 'date',
        label: 'Date',
        type: 'date',
        required: true
      }
    ],
    
    // Form settings
    settings: {
      allowEdit: true,
      allowDuplication: true,
      allowWithdrawal: true,
      saveDraft: true,
      maxSubmissionsPerDay: 3,
      requiresApproval: true,
      approvalLevel: 'level3',
      retentionPeriod: '7 years'
    },
    
    // Metadata
    metadata: {
      createdDate: '2024-01-01',
      version: '1.0.0',
      lastUpdated: '2024-01-15',
      createdBy: 'Quality Assurance Department',
      basedOnStandard: 'ISO 9001:2008',
      complianceLevel: 'Mandatory',
      frequency: 'Quarterly',
      confidentiality: 'Internal Use Only'
    }
  },
  
  // Form 19 - Non-Conformance Report
  'form-19': {
    id: 'form-19',
    name: 'Form 19 - Non-Conformance Report',
    description: 'Report and track non-conformities identified during audits with corrective actions',
    category: 'Audit',
    categoryGroup: 'general',
    icon: '⚠️',
    priorityOptions: true,
    department: 'all',
    comingSoon: false,
    formNumber: 'OF/DG/019',
    
    // Form fields configuration based on Form19 component
    fields: [
      {
        id: 'dateAuditConducted',
        label: '1. Date audit conducted',
        type: 'date',
        required: true
      },
      {
        id: 'auditRefNo',
        label: '2. Audit Reference Number',
        type: 'text',
        required: true,
        placeholder: 'Enter audit reference number',
        validation: {
          minLength: 3,
          maxLength: 50
        }
      },
      {
        id: 'ncrNo',
        label: '3. NCR Number',
        type: 'text',
        required: true,
        placeholder: 'Enter NCR number',
        validation: {
          minLength: 3,
          maxLength: 50
        }
      },
      {
        id: 'auditee',
        label: '5. Auditee',
        type: 'text',
        required: true,
        placeholder: 'Enter auditee name or department',
        validation: {
          minLength: 2,
          maxLength: 100
        }
      },
      {
        id: 'location',
        label: '6. Location',
        type: 'text',
        required: true,
        placeholder: 'Enter location of non-conformance',
        validation: {
          minLength: 2,
          maxLength: 200
        }
      },
      {
        id: 'ncrDescription',
        label: '7. Description of the non-conformity',
        type: 'textarea',
        required: true,
        rows: 3,
        placeholder: 'Describe the non-conformity in detail',
        validation: {
          minLength: 20,
          maxLength: 1000
        }
      },
      {
        id: 'objectiveEvidence',
        label: '8. Objective evidence for the non-conformity',
        type: 'textarea',
        required: true,
        rows: 3,
        placeholder: 'Provide objective evidence supporting the non-conformity',
        validation: {
          minLength: 20,
          maxLength: 1000
        }
      },
      {
        id: 'standardRequirement',
        label: '9. Relevant ISO 9001 standard requirement',
        type: 'textarea',
        required: true,
        rows: 2,
        placeholder: 'Reference the relevant standard requirement',
        validation: {
          minLength: 10,
          maxLength: 500
        }
      }
    ],
    
    // Form settings
    settings: {
      allowEdit: true,
      allowDuplication: true,
      allowWithdrawal: true,
      saveDraft: true,
      maxSubmissionsPerDay: 5,
      requiresApproval: true,
      approvalLevel: 'level2',
      retentionPeriod: '5 years'
    },
    
    // Workflow configuration
    workflow: {
      steps: [
        {
          id: 'submission',
          name: 'Submitted',
          role: 'auditor',
          action: 'submit'
        },
        {
          id: 'auditee_review',
          name: 'Auditee Review',
          role: 'auditee',
          action: 'review'
        },
        {
          id: 'correction_plan',
          name: 'Correction Plan Submitted',
          role: 'auditee',
          action: 'submit_correction'
        },
        {
          id: 'verification',
          name: 'Verification',
          role: 'qa_manager',
          action: 'verify'
        },
        {
          id: 'closed',
          name: 'Closed',
          role: 'system',
          action: 'close'
        }
      ],
      transitions: [
        { from: 'submission', to: 'auditee_review', condition: 'auto' },
        { from: 'auditee_review', to: 'correction_plan', condition: 'acknowledged' },
        { from: 'correction_plan', to: 'verification', condition: 'submitted' },
        { from: 'verification', to: 'closed', condition: 'verified' }
      ]
    },
    
    // Metadata
    metadata: {
      createdDate: '2024-01-01',
      version: '1.0.0',
      lastUpdated: '2024-01-15',
      createdBy: 'Quality Assurance Department',
      basedOnStandard: 'ISO 9001:2008',
      complianceLevel: 'Mandatory',
      confidentiality: 'Internal Use Only',
      relatedForm: 'form-18'
    },
    
    // Audit specific properties
    auditProperties: {
      requiresAuditorSignatures: true,
      requiresAuditeeAgreement: true,
      correctiveActionsRequired: true,
      maxCorrectiveActions: 4,
      followUpRequired: true,
      followUpPeriod: '30 days'
    }
  },
  
  // Form 20 - Root Cause Analysis Form
  'form-20': {
    id: 'form-20',
    name: 'Form 20 - Root Cause Analysis Form',
    description: 'Perform 5 Whys analysis for non-conformities and issues',
    category: 'Quality Assurance',
    categoryGroup: 'general',
    icon: '🔍',
    priorityOptions: true,
    department: 'QA',
    comingSoon: false,
    formNumber: 'OF/QA/020',
    
    fields: [
      {
        id: 'nonConformity',
        label: 'Non-Conformity',
        type: 'textarea',
        required: true,
        rows: 4,
        placeholder: 'Describe the non-conformity or issue',
        validation: {
          minLength: 20,
          maxLength: 1000
        }
      },
      {
        id: 'whys',
        label: '5 Whys Analysis',
        type: 'array',
        fields: [
          {
            id: 'question',
            label: 'Why',
            type: 'text',
            required: false,
            placeholder: 'Enter the "Why" question'
          },
          {
            id: 'answer',
            label: 'Because',
            type: 'textarea',
            required: false,
            placeholder: 'Enter the answer',
            rows: 2
          }
        ]
      },
      {
        id: 'rootCause',
        label: 'Root Cause',
        type: 'textarea',
        required: false,
        rows: 4,
        placeholder: 'Describe the identified root cause'
      }
    ],
    
    workflow: {
      requiresApproval: true,
      approvalLevels: 2,
      autoAssign: true
    }
  },
  
  // Coming Soon Forms
  'qa-form-1': {
    id: 'qa-form-1',
    name: 'Quality Audit Form',
    description: 'Quality assurance audit and inspection form',
    category: 'Quality Assurance',
    categoryGroup: 'qa',
    icon: '✅',
    priorityOptions: true,
    department: 'QA',
    comingSoon: true,
    formNumber: 'OF-QA-001'
  },
  // Form 21 - Non-Conformity Clearance Report
'form-21': {
  id: 'form-21',
  name: 'Form 21 - Non-Conformity Clearance Report',
  description: 'Track and manage non-conformity clearance and root cause investigations with comprehensive tracking',
  category: 'Quality Assurance',
  categoryGroup: 'general',
  icon: '📋',
  priorityOptions: true,
  department: 'QA',
  comingSoon: false,
  formNumber: 'OF/DG/021',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Basic Information Section
    {
      id: 'reportDate',
      label: 'Report Date',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Basic Information',
      order: 1
    },
    {
      id: 'preparedBy',
      label: 'Prepared By',
      type: 'text',
      required: true,
      readonly: true, // Should be auto-populated from user
      section: 'Basic Information',
      order: 2
    },
    {
      id: 'department',
      label: 'Department',
      type: 'text',
      required: true,
      readonly: true, // Should be auto-populated from user
      section: 'Basic Information',
      order: 3
    },
    {
      id: 'status',
      label: 'Status',
      type: 'select',
      required: true,
      options: [
        { value: 'Draft', label: 'Draft' },
        { value: 'Submitted', label: 'Submitted' },
        { value: 'Under Review', label: 'Under Review' },
        { value: 'Approved', label: 'Approved' },
        { value: 'Closed', label: 'Closed' }
      ],
      defaultValue: 'Draft',
      section: 'Basic Information',
      order: 4
    },
    {
      id: 'priority',
      label: 'Priority',
      type: 'select',
      required: true,
      options: [
        { value: 'Low', label: 'Low' },
        { value: 'Medium', label: 'Medium' },
        { value: 'High', label: 'High' },
        { value: 'Critical', label: 'Critical' }
      ],
      defaultValue: 'Medium',
      section: 'Basic Information',
      order: 5
    },
    
    // Dynamic Clearance Rows
    {
      id: 'clearanceRows',
      label: 'Non-Conformity Clearance Entries',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 1,
      addButtonText: 'Add New NC Entry',
      removeButtonText: 'Remove Entry',
      fields: [
        {
          id: 'sn',
          label: 'S/N',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          order: 2
        },
        {
          id: 'ncNo',
          label: 'NC No.',
          type: 'text',
          required: true,
          placeholder: 'NC-YYYY-001',
          validation: {
            pattern: '^NC-[0-9]{4}-[0-9]{3}$'
          },
          order: 3
        },
        {
          id: 'dept',
          label: 'Dept/Service',
          type: 'text',
          required: true,
          placeholder: 'Enter department/service',
          validation: {
            minLength: 2,
            maxLength: 100
          },
          order: 4
        },
        {
          id: 'description',
          label: 'NC Description',
          type: 'textarea',
          required: true,
          placeholder: 'Describe the non-conformity',
          validation: {
            minLength: 20,
            maxLength: 500
          },
          rows: 2,
          order: 5
        },
        {
          id: 'startDate',
          label: 'Start Date',
          type: 'date',
          required: false,
          order: 6
        },
        {
          id: 'finishDate',
          label: 'Finish Date',
          type: 'date',
          required: false,
          order: 7
        },
        {
          id: 'decision',
          label: 'Management Decision/Recommendation',
          type: 'textarea',
          required: false,
          placeholder: 'Enter management decision',
          validation: {
            maxLength: 300
          },
          rows: 2,
          order: 8
        },
        {
          id: 'result',
          label: 'Result Of NC',
          type: 'select',
          required: true,
          options: [
            { value: '', label: 'Select Result' },
            { value: 'Closed', label: 'Closed' },
            { value: 'Pending', label: 'Pending' },
            { value: 'In Progress', label: 'In Progress' },
            { value: 'Rejected', label: 'Rejected' }
          ],
          order: 9
        },
        {
          id: 'dateClosed',
          label: 'Date NC Closed',
          type: 'date',
          required: false,
          order: 10
        }
      ],
      section: 'Clearance Details',
      order: 6
    },
    
    // Summary Fields
    {
      id: 'additionalNotes',
      label: 'Additional Notes',
      type: 'textarea',
      required: false,
      placeholder: 'Add any additional notes or observations...',
      validation: {
        maxLength: 1000
      },
      rows: 3,
      section: 'Additional Information',
      order: 7
    },
    
    // Summary Statistics (auto-calculated)
    {
      id: 'summary',
      label: 'Summary Statistics',
      type: 'object',
      fields: [
        {
          id: 'totalNCs',
          label: 'Total NCs',
          type: 'number',
          required: false,
          readonly: true
        },
        {
          id: 'closedNCs',
          label: 'Closed NCs',
          type: 'number',
          required: false,
          readonly: true
        },
        {
          id: 'pendingNCs',
          label: 'Pending NCs',
          type: 'number',
          required: false,
          readonly: true
        },
        {
          id: 'closureRate',
          label: 'Closure Rate',
          type: 'text',
          required: false,
          readonly: true
        }
      ],
      section: 'Summary',
      order: 8
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '5 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    requiresQualityManagerCopy: true,
    autoGenerateNCNumbers: true,
    ncrNumberPrefix: 'NC',
    defaultNumberOfRows: 1,
    maxNumberOfRows: 50,
    autoCalculateSummary: true,
    bilingualForm: false
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Assurance Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2015',
    complianceLevel: 'Mandatory',
    relatedForms: ['form-19', 'form-20', 'form-15'],
    qualityManagerCopyRequired: true,
    requiresPeriodicReview: true,
    reviewFrequency: 'Quarterly',
    supportsBulkOperations: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'quality_officer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'quality_officer',
        action: 'submit'
      },
      {
        id: 'quality_review',
        name: 'Quality Review',
        role: 'quality_manager',
        action: 'review'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'department_head',
        action: 'approve'
      },
      {
        id: 'implementation',
        name: 'Implementation',
        role: 'responsible_party',
        action: 'implement'
      },
      {
        id: 'verification',
        name: 'Verification',
        role: 'quality_auditor',
        action: 'verify'
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'system',
        action: 'close'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'quality_review', condition: 'auto' },
      { from: 'quality_review', to: 'management_approval', condition: 'approved' },
      { from: 'management_approval', to: 'implementation', condition: 'approved' },
      { from: 'implementation', to: 'verification', condition: 'implemented' },
      { from: 'verification', to: 'closed', condition: 'verified' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    requiresVerification: true,
    maxImplementationDays: 30,
    autoEscalationDays: 7
  },
  
  // Default values
  defaultValues: {
    reportDate: () => new Date().toISOString().split('T')[0],
    status: 'Draft',
    priority: 'Medium',
    clearanceRows: [
      {
        sn: 1,
        date: new Date().toISOString().split('T')[0],
        ncNo: '',
        dept: '',
        description: '',
        startDate: '',
        finishDate: '',
        decision: '',
        result: '',
        dateClosed: ''
      }
    ]
  },
  
  // Validation rules specific to Form21
  validationRules: {
    dateSequence: {
      rule: 'finishDate_after_startDate',
      message: 'Finish date must be after start date'
    },
    closureDateRequired: {
      rule: 'closure_date_required_if_closed',
      condition: 'result === "Closed"',
      message: 'Closure date is required when result is "Closed"'
    },
    ncNumberFormat: {
      rule: 'nc_number_format',
      pattern: '^NC-[0-9]{4}-[0-9]{3}$',
      message: 'NC number must be in format: NC-YYYY-NNN'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    dateClosed: {
      dependsOn: 'result',
      condition: (result) => result === 'Closed',
      required: true,
      message: 'Date NC Closed is required when result is "Closed"'
    },
    finishDate: {
      dependsOn: 'startDate',
      condition: (startDate) => startDate && startDate !== '',
      validation: 'date_must_be_after_startDate',
      message: 'Finish date must be after start date'
    }
  },
  
  // Auto-calculation rules
  autoCalculations: {
    summary: {
      totalNCs: 'count(clearanceRows)',
      closedNCs: 'count(clearanceRows.filter(row => row.result === "Closed"))',
      pendingNCs: 'count(clearanceRows.filter(row => row.result !== "Closed"))',
      closureRate: 'calculateClosureRate(closedNCs, totalNCs)'
    }
  },
  
  // Summary calculation function
  calculateClosureRate: (closed, total) => {
    if (total === 0) return '0%';
    return `${Math.round((closed / total) * 100)}%`;
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['clearanceRows', 'status', 'priority'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackClosureDates: true,
    trackResponsibility: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'clearance_summary',
      'department_performance',
      'timeline_analysis'
    ],
    includeMetrics: true,
    metrics: [
      'closure_rate',
      'average_resolution_time',
      'nc_by_department',
      'trend_analysis'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: ['monthly_summary', 'quarterly_review']
  },
  
  // Notifications configuration
  notifications: {
    onSubmission: ['quality_manager', 'department_head'],
    onApproval: ['submitter', 'quality_officer'],
    onVerification: ['submitter', 'quality_manager'],
    onClosure: ['all_stakeholders'],
    reminders: [
      { daysBefore: 3, target: 'pending_actions' },
      { daysAfter: 30, target: 'follow_up_review' }
    ]
  },
  
  // Integration with other forms
  integrations: {
    withForm19: {
      linkField: 'ncNo',
      importData: true,
      autoPopulate: true,
      bidirectional: true
    },
    withForm20: {
      linkField: 'ncNo',
      importRootCause: true,
      autoLink: true
    },
    withForm15: {
      linkField: 'ncNo',
      importCorrectiveActions: true,
      statusSync: true
    }
  }
},
// Form 22 - Disciplinary Case Witness Summons Form
'form-22': {
  id: 'form-22',
  name: 'Form 22 - Disciplinary Case Witness Summons Form',
  description: 'Summon witnesses for disciplinary cases with official witness summons format',
  category: 'Human Resources',
  categoryGroup: 'general',
  icon: '⚖️',
  priorityOptions: true,
  department: 'HR',
  comingSoon: false,
  formNumber: 'OF/DG/022',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Top Date Section
    {
      id: 'date',
      label: 'ቀን / Date',
      type: 'date',
      required: true,
      placeholder: 'የመጥሪያ ቀን / Summons Date',
      section: 'Letter Details',
      order: 1
    },
    {
      id: 'recipientName',
      label: 'ለአቶ / Recipient Name',
      type: 'text',
      required: true,
      placeholder: 'የምስክር ስም / Witness Name',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Recipient Information',
      order: 2
    },
    {
      id: 'officeName',
      label: 'የቢሮ ስም / Office Name',
      type: 'text',
      required: true,
      placeholder: 'የቢሮ ስም / Office/Organization Name',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Case Information',
      order: 3
    },
    {
      id: 'accuser',
      label: 'ክስ አቅራቢ / Accuser/Complainant',
      type: 'text',
      required: true,
      placeholder: 'የክስ አቅራቢ ስም / Name of Accuser',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Case Information',
      order: 4
    },
    {
      id: 'chargeDate',
      label: 'የክስ ቀን / Charge Date',
      type: 'date',
      required: true,
      placeholder: 'የክስ የቀረበበት ቀን / Date Charge was Filed',
      section: 'Case Information',
      order: 5
    },
    {
      id: 'witnessType',
      label: 'የምስክር አይነት / Witness Type',
      type: 'select',
      required: true,
      options: [
        { value: 'eyewitness', label: 'የዓይን ምስክር / Eyewitness' },
        { value: 'character', label: 'የባሕሪ ምስክር / Character Witness' },
        { value: 'expert', label: 'የባለሙያ ምስክር / Expert Witness' },
        { value: 'documentary', label: 'የሰነድ ምስክር / Documentary Witness' },
        { value: 'other', label: 'ሌላ / Other' }
      ],
      defaultValue: 'eyewitness',
      section: 'Witness Details',
      order: 6
    },
    {
      id: 'summonsDate',
      label: 'የመገናኛ ቀን / Summons Date',
      type: 'date',
      required: true,
      placeholder: 'የሚገናኙበት ቀን / Date to Appear',
      validation: {
        minDate: new Date().toISOString().split('T')[0]
      },
      section: 'Summons Details',
      order: 7
    },
    {
      id: 'summonsPlace',
      label: 'የመገናኛ ቦታ / Summons Place',
      type: 'text',
      required: true,
      placeholder: 'የሚገናኙበት ቦታ / Place to Appear',
      validation: {
        minLength: 5,
        maxLength: 200
      },
      section: 'Summons Details',
      order: 8
    },
    {
      id: 'summonsTime',
      label: 'የመገናኛ ሰዓት / Summons Time',
      type: 'time',
      required: true,
      placeholder: 'የሚገናኙበት ሰዓት / Time to Appear',
      section: 'Summons Details',
      order: 9
    },
    {
      id: 'caseReference',
      label: 'የክስ ማጣቀሻ / Case Reference Number',
      type: 'text',
      required: false,
      placeholder: 'የክስ ማጣቀሻ ቁጥር / Case Reference Number',
      validation: {
        pattern: '^DC-[0-9]{4}-[0-9]{3}$',
        maxLength: 20
      },
      section: 'Case Information',
      order: 10
    },
    {
      id: 'disciplinaryCommittee',
      label: 'የዲሲፕሊን ኮሚቴ / Disciplinary Committee',
      type: 'text',
      required: true,
      placeholder: 'የኮሚቴ ስም / Committee Name',
      defaultValue: 'የዲሲፕሊን ኮሚቴ',
      readonly: true,
      section: 'Letter Details',
      order: 11
    },
    {
      id: 'additionalNotes',
      label: 'ተጨማሪ ማስታወሻ / Additional Notes',
      type: 'textarea',
      required: false,
      placeholder: 'ማንኛውም ተጨማሪ መረጃ / Any additional information',
      validation: {
        maxLength: 500
      },
      rows: 3,
      section: 'Additional Information',
      order: 12
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '5 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx'],
    maxAttachmentSize: 5,
    requiresWitnessAcknowledgment: false,
    autoGenerateCaseReference: true,
    caseReferencePrefix: 'DC',
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    requiresHRApproval: true,
    requiresWitnessCopy: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Human Resources Department',
    confidentiality: 'Confidential',
    basedOnPolicy: 'Disciplinary Policy Section 5.3',
    requiresLegalReview: false,
    witnessProtection: true,
    formType: 'Legal Document',
    legalStatus: 'Official Summons',
    enforceability: 'Mandatory',
    relatedForms: ['form-11'],
    complianceLevel: 'High'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'hr_officer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'hr_officer',
        action: 'submit'
      },
      {
        id: 'hr_manager_review',
        name: 'HR Manager Review',
        role: 'hr_manager',
        action: 'review'
      },
      {
        id: 'legal_review',
        name: 'Legal Review',
        role: 'legal_officer',
        action: 'review_legal',
        optional: true
      },
      {
        id: 'committee_approval',
        name: 'Committee Approval',
        role: 'disciplinary_committee_chair',
        action: 'approve'
      },
      {
        id: 'issued',
        name: 'Issued',
        role: 'hr_department',
        action: 'issue'
      },
      {
        id: 'delivered',
        name: 'Delivered to Witness',
        role: 'messenger',
        action: 'deliver'
      },
      {
        id: 'acknowledged',
        name: 'Acknowledged by Witness',
        role: 'witness',
        action: 'acknowledge'
      },
      {
        id: 'executed',
        name: 'Executed',
        role: 'disciplinary_committee',
        action: 'execute'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'hr_manager_review', condition: 'auto' },
      { from: 'hr_manager_review', to: 'legal_review', condition: 'requires_legal' },
      { from: 'hr_manager_review', to: 'committee_approval', condition: 'approved' },
      { from: 'legal_review', to: 'committee_approval', condition: 'cleared' },
      { from: 'committee_approval', to: 'issued', condition: 'approved' },
      { from: 'issued', to: 'delivered', condition: 'assigned' },
      { from: 'delivered', to: 'acknowledged', condition: 'acknowledged' },
      { from: 'acknowledged', to: 'executed', condition: 'hearing_completed' },
      { from: 'executed', to: 'archived', condition: 'case_closed' }
    ],
    approvalRequired: true,
    requiresCommitteeApproval: true,
    legalReviewOptional: true,
    requiresWitnessAcknowledgment: true,
    acknowledgmentDeadline: '3 days',
    hearingDeadline: '14 days'
  },
  
  // Default values
  defaultValues: {
    date: () => new Date().toISOString().split('T')[0],
    disciplinaryCommittee: 'የዲሲፕሊን ኮሚቴ',
    witnessType: 'eyewitness',
    chargeDate: () => {
      const date = new Date();
      date.setDate(date.getDate() - 7); // Default to 7 days ago
      return date.toISOString().split('T')[0];
    },
    summonsDate: () => {
      const date = new Date();
      date.setDate(date.getDate() + 7); // Default to 7 days from now
      return date.toISOString().split('T')[0];
    },
    summonsTime: '09:00',
    summonsPlace: 'ዋና መ/ቤት ኮንፍሬንስ ክፍል / Main Office Conference Room'
  },
  
  // Validation rules specific to Form22
  validationRules: {
    summonsDateAfterToday: {
      rule: 'date_must_be_future',
      field: 'summonsDate',
      message: 'Summons date must be in the future'
    },
    chargeDateBeforeSummons: {
      rule: 'charge_date_before_summons',
      fields: ['chargeDate', 'summonsDate'],
      message: 'Charge date must be before summons date'
    },
    caseReferenceFormat: {
      rule: 'case_reference_format',
      field: 'caseReference',
      pattern: '^DC-[0-9]{4}-[0-9]{3}$',
      message: 'Case reference must be in format: DC-YYYY-NNN'
    }
  },
  
  // Legal requirements
  legalRequirements: {
    requiredElements: [
      'date',
      'recipientName',
      'accuser',
      'chargeDate',
      'summonsDate',
      'summonsPlace',
      'summonsTime'
    ],
    witnessRights: [
      'right_to_representation',
      'right_to_refuse',
      'right_to_privacy',
      'protection_from_retaliation'
    ],
    complianceStandards: [
      'labor_laws_compliance',
      'due_process',
      'fair_hearing',
      'confidentiality'
    ]
  },
  
  // Witness protection settings
  witnessProtection: {
    confidentiality: true,
    anonymityAllowed: false,
    separateEntrance: true,
    securityEscort: true,
    counselingAvailable: true,
    legalAssistance: true
  },
  
  // Notification settings
  notifications: {
    toWitness: {
      methods: ['official_letter', 'email', 'sms'],
      languagePreference: true,
      confirmationRequired: true,
      reminderDays: [3, 1]
    },
    toCommittee: {
      methods: ['email', 'system_notification'],
      includeWitnessDetails: true
    },
    toHR: {
      methods: ['email', 'system_notification'],
      includeCaseSummary: true
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['recipientName', 'summonsDate', 'summonsPlace'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackDelivery: true,
    trackAcknowledgment: true,
    trackAttendance: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'witness_summons_summary',
      'compliance_report',
      'attendance_report'
    ],
    includeMetrics: true,
    metrics: [
      'issuance_rate',
      'acknowledgment_rate',
      'attendance_rate',
      'response_time'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'timeline'],
    exportFormats: ['pdf', 'excel'],
    scheduledReports: ['monthly_witness_report', 'quarterly_compliance']
  },
  
  // Integration with other forms
  integrations: {
    withForm11: {
      linkField: 'caseReference',
      importData: true,
      autoPopulate: true,
      bidirectional: true,
      syncStatus: true
    },
    withHRSystem: {
      employeeData: true,
      departmentInfo: true,
      positionDetails: true
    },
    withDocumentManagement: {
      documentNumbering: true,
      versionControl: true,
      archivalSystem: true
    }
  }
},
// Form 23 - Customer Grievance Register
'form-23': {
  id: 'form-23',
  name: 'Form 23 - Customer Grievance Register',
  description: 'Register and track customer complaints with detailed information and follow-up actions',
  category: 'Customer Service',
  categoryGroup: 'general',
  icon: '📋',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/023',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Department Information
    {
      id: 'department',
      label: 'የስራ ክፍል / Department',
      type: 'select',
      required: true,
      options: [
        { value: 'customer_service', label: 'የደንበኛ አገልግሎት / Customer Service' },
        { value: 'technical_support', label: 'ቴክኒክ ድጋፍ / Technical Support' },
        { value: 'billing', label: 'ክፍያ ክፍል / Billing Department' },
        { value: 'sales', label: 'ሽያጭ / Sales' },
        { value: 'marketing', label: 'ግብይት / Marketing' },
        { value: 'operations', label: 'አሠራር / Operations' },
        { value: 'all', label: 'ሁሉም ክፍሎች / All Departments' }
      ],
      section: 'Department Information',
      order: 1
    },
    
    // Dynamic Grievance Entries
    {
      id: 'entries',
      label: 'የደንበኞች ቅሬታ ዝርዝር / Customer Grievance List',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 8,
      maxRows: 50,
      addButtonText: 'Add New Grievance Entry',
      removeButtonText: 'Remove Entry',
      fields: [
        {
          id: 'sn',
          label: 'ተ.ቁ / S.N',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1
        },
        {
          id: 'institution',
          label: 'የቅሬታ አቅራቢው ተቋም / Institution of Complainant',
          type: 'text',
          required: true,
          placeholder: 'የተቋሙ ስም / Institution Name',
          validation: {
            minLength: 2,
            maxLength: 200
          },
          order: 2
        },
        {
          id: 'complaintName',
          label: 'ቅሬታውን ያቀረበው ሰው ስም / Complainant Name',
          type: 'text',
          required: true,
          placeholder: 'የቅሬታ አቅራቢ ስም / Name of Complainant',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 3
        },
        {
          id: 'city',
          label: 'ከተማ / City',
          type: 'text',
          required: false,
          placeholder: 'ከተማ / City',
          validation: {
            maxLength: 50
          },
          order: 4
        },
        {
          id: 'phone',
          label: 'ስልክ ቁጥር / Phone Number',
          type: 'phone',
          required: true,
          placeholder: 'ስልክ ቁጥር / Phone Number',
          validation: {
            pattern: '^[0-9]{9,15}$'
          },
          order: 5
        },
        {
          id: 'email',
          label: 'ኢሜል / Email',
          type: 'email',
          required: false,
          placeholder: 'ኢሜል አድራሻ / Email Address',
          validation: {
            email: true,
            maxLength: 100
          },
          order: 6
        },
        {
          id: 'serviceType',
          label: 'ቅሬታ የቀረበበት አገልግሎት/ምርት / Service/Product Type',
          type: 'select',
          required: true,
          options: [
            { value: 'technical', label: 'ቴክኒካል አገልግሎት / Technical Service' },
            { value: 'billing', label: 'ክፍያ አገልግሎት / Billing Service' },
            { value: 'sales', label: 'ሽያጭ አገልግሎት / Sales Service' },
            { value: 'customer_service', label: 'ደንበኛ አገልግሎት / Customer Service' },
            { value: 'delivery', label: 'የምርት አቅራቢያ / Product Delivery' },
            { value: 'quality', label: 'ጥራት / Quality Issue' },
            { value: 'other', label: 'ሌላ / Other' }
          ],
          order: 7
        },
        {
          id: 'complaintNature',
          label: 'የቀረበው ቅሬታ / Nature of Complaint',
          type: 'textarea',
          required: true,
          placeholder: 'የቅሬታውን ዝርዝር ይግለጹ / Describe the complaint in detail',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 3,
          order: 8
        },
        {
          id: 'submissionDate',
          label: 'ቅሬታ የቀረበበት ቀን / Submission Date',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 9
        },
        {
          id: 'remark',
          label: 'መግለጫ / Remark/Action Taken',
          type: 'textarea',
          required: false,
          placeholder: 'የተወሰደ እርምጃ / Action taken on complaint',
          validation: {
            maxLength: 300
          },
          rows: 2,
          order: 10
        },
        {
          id: 'status',
          label: 'ሁኔታ / Status',
          type: 'select',
          required: false,
          options: [
            { value: 'pending', label: 'በመጠባበቅ ላይ / Pending' },
            { value: 'in_progress', label: 'በሂደት ላይ / In Progress' },
            { value: 'resolved', label: 'ተፈትቶ / Resolved' },
            { value: 'escalated', label: 'ወደ ከፍተኛ ማዕረግ ተወስዷል / Escalated' },
            { value: 'closed', label: 'ዝግ ብሏል / Closed' }
          ],
          defaultValue: 'pending',
          order: 11
        },
        {
          id: 'priority',
          label: 'ቅድሚያ / Priority',
          type: 'select',
          required: false,
          options: [
            { value: 'low', label: 'ዝቅተኛ / Low' },
            { value: 'medium', label: 'መካከለኛ / Medium' },
            { value: 'high', label: 'ከፍተኛ / High' },
            { value: 'urgent', label: 'አስቸኳይ / Urgent' }
          ],
          defaultValue: 'medium',
          order: 12
        }
      ],
      section: 'Grievance Details',
      order: 2
    },
    
    // Summary Statistics
    {
      id: 'summary',
      label: 'የቅሬታ ማጠቃለያ / Complaint Summary',
      type: 'object',
      fields: [
        {
          id: 'totalComplaints',
          label: 'ጠቅላላ ቅሬታዎች / Total Complaints',
          type: 'number',
          required: false,
          readonly: true
        },
        {
          id: 'pendingCount',
          label: 'በመጠባበቅ ላይ ያሉ / Pending',
          type: 'number',
          required: false,
          readonly: true
        },
        {
          id: 'resolvedCount',
          label: 'ተፈትተው / Resolved',
          type: 'number',
          required: false,
          readonly: true
        },
        {
          id: 'resolutionRate',
          label: 'የመፍትሄ መጠን / Resolution Rate',
          type: 'text',
          required: false,
          readonly: true
        }
      ],
      section: 'Summary',
      order: 3
    },
    
    // Common fields
    {
      id: 'preparedBy',
      label: 'የዝገቱን ያቀናበረው / Prepared By',
      type: 'text',
      required: false,
      readonly: true,
      section: 'Administration',
      order: 4
    },
    {
      id: 'preparationDate',
      label: 'የተዘጋጀበት ቀን / Preparation Date',
      type: 'date',
      required: false,
      readonly: true,
      section: 'Administration',
      order: 5
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: false,
    retentionPeriod: '3 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.jpg', '.png'],
    maxAttachmentSize: 5,
    requiresCustomerFeedback: false,
    autoGenerateComplaintNumbers: true,
    complaintNumberPrefix: 'GRV',
    defaultNumberOfRows: 8,
    maxNumberOfRows: 50,
    autoCalculateSummary: true,
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    requiresDepartmentHeadReview: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Customer Service Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 10002:2018',
    complianceLevel: 'Recommended',
    customerServiceStandard: true,
    requiresPeriodicReview: true,
    reviewFrequency: 'Monthly',
    dataRetention: 'Customer service records',
    privacyCompliance: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'customer_service_officer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'customer_service_officer',
        action: 'submit'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review',
        optional: true
      },
      {
        id: 'assigned',
        name: 'Assigned',
        role: 'customer_service_manager',
        action: 'assign'
      },
      {
        id: 'in_progress',
        name: 'In Progress',
        role: 'assigned_officer',
        action: 'work_on'
      },
      {
        id: 'resolved',
        name: 'Resolved',
        role: 'assigned_officer',
        action: 'resolve'
      },
      {
        id: 'customer_feedback',
        name: 'Customer Feedback',
        role: 'customer',
        action: 'provide_feedback',
        optional: true
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'customer_service_manager',
        action: 'close'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_review', condition: 'requires_review' },
      { from: 'department_review', to: 'assigned', condition: 'reviewed' },
      { from: 'submitted', to: 'assigned', condition: 'auto_assign' },
      { from: 'assigned', to: 'in_progress', condition: 'accepted' },
      { from: 'in_progress', to: 'resolved', condition: 'completed' },
      { from: 'resolved', to: 'customer_feedback', condition: 'requires_feedback' },
      { from: 'resolved', to: 'closed', condition: 'approved' },
      { from: 'customer_feedback', to: 'closed', condition: 'received_feedback' },
      { from: 'closed', to: 'archived', condition: '30_days_after_close' }
    ],
    approvalRequired: false,
    requiresAssignment: true,
    resolutionDeadline: '7 days',
    feedbackRequired: false,
    autoCloseDays: 30
  },
  
  // Default values
  defaultValues: {
    department: 'customer_service',
    entries: () => Array(8).fill(null).map((_, i) => ({
      sn: i + 1,
      institution: '',
      complaintName: '',
      city: '',
      phone: '',
      email: '',
      serviceType: 'technical',
      complaintNature: '',
      submissionDate: new Date().toISOString().split('T')[0],
      remark: '',
      status: 'pending',
      priority: 'medium'
    })),
    preparedBy: (user) => user?.name || '',
    preparationDate: () => new Date().toISOString().split('T')[0]
  },
  
  // Validation rules specific to Form23
  validationRules: {
    emailOrPhoneRequired: {
      rule: 'email_or_phone_required',
      fields: ['phone', 'email'],
      message: 'Either phone number or email must be provided'
    },
    submissionDateNotFuture: {
      rule: 'date_not_future',
      field: 'submissionDate',
      message: 'Submission date cannot be in the future'
    },
    resolutionWithinDeadline: {
      rule: 'resolution_within_deadline',
      field: 'remark',
      dependsOn: 'submissionDate',
      condition: 'status === "resolved"',
      message: 'Resolution must be within 7 days of submission'
    }
  },
  
  // Customer service specific properties
  customerServiceProperties: {
    complaintCategories: [
      'Service Quality',
      'Timeliness',
      'Staff Behavior',
      'Billing Issues',
      'Technical Problems',
      'Product Quality',
      'Delivery Issues',
      'Communication'
    ],
    responseTimeTargets: {
      urgent: '24 hours',
      high: '48 hours',
      medium: '72 hours',
      low: '5 days'
    },
    satisfactionLevels: [
      'Very Satisfied',
      'Satisfied',
      'Neutral',
      'Dissatisfied',
      'Very Dissatisfied'
    ],
    escalationLevels: [
      'Level 1 - Customer Service Officer',
      'Level 2 - Department Manager',
      'Level 3 - Senior Management',
      'Level 4 - Executive Committee'
    ]
  },
  
  // Quality metrics
  qualityMetrics: {
    trackMetrics: true,
    metrics: [
      'first_response_time',
      'resolution_time',
      'customer_satisfaction',
      'reopening_rate'
    ],
    targets: {
      firstResponseTime: '24 hours',
      resolutionTime: '7 days',
      satisfactionRate: '90%',
      reopeningRate: '5%'
    }
  },
  
  // Notification settings
  notifications: {
    toCustomer: {
      methods: ['email', 'sms'],
      when: ['submission_acknowledgment', 'resolution_notification'],
      languagePreference: true
    },
    toAssignedOfficer: {
      methods: ['email', 'system_notification'],
      when: ['assignment', 'deadline_approaching', 'escalation']
    },
    toManagement: {
      methods: ['email', 'report'],
      when: ['escalation', 'monthly_summary', 'target_missed']
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['entries', 'department', 'summary'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackResponseTimes: true,
    trackResolutionActions: true,
    customerFeedbackTracking: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'complaint_summary',
      'department_performance',
      'trend_analysis',
      'customer_satisfaction'
    ],
    includeMetrics: true,
    metrics: [
      'complaint_volume',
      'resolution_rate',
      'average_resolution_time',
      'customer_satisfaction_score',
      'escalation_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'heatmap'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'daily_complaint_summary',
      'weekly_performance',
      'monthly_quality_report'
    ],
    dashboardWidgets: [
      'complaint_trend',
      'top_complaint_types',
      'department_performance',
      'satisfaction_trend'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withCRMSystem: {
      customerData: true,
      complaintHistory: true,
      autoCustomerLookup: true
    },
    withServiceDesk: {
      ticketCreation: true,
      statusSync: true,
      assignmentSync: true
    },
    withQualityManagement: {
      qualityMetrics: true,
      improvementPlans: true,
      auditTrail: true
    }
  }
},
// Form 24 - Customer Complaint Form
'form-24': {
  id: 'form-24',
  name: 'Form 24 - Customer Complaint Form',
  description: 'Individual customer complaint submission form with detailed information and tracking',
  category: 'Customer Service',
  categoryGroup: 'general',
  icon: '📝',
  priorityOptions: true,
  department: 'Customer Service',
  comingSoon: false,
  formNumber: 'OF/DG/024',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Field 1: Organization/Department
    {
      id: 'dept',
      label: 'የስራ ክፍል / Organization/Department',
      type: 'select',
      required: true,
      options: [
        { value: 'customer_service', label: 'የደንበኛ አገልግሎት / Customer Service' },
        { value: 'technical_support', label: 'ቴክኒክ ድጋፍ / Technical Support' },
        { value: 'billing_department', label: 'ክፍያ ክፍል / Billing Department' },
        { value: 'sales_department', label: 'ሽያጭ ክፍል / Sales Department' },
        { value: 'marketing', label: 'ግብይት / Marketing' },
        { value: 'operations', label: 'አሠራር / Operations' },
        { value: 'human_resources', label: 'ሰው ሃብት / Human Resources' },
        { value: 'administration', label: 'አስተዳደር / Administration' },
        { value: 'other', label: 'ሌላ / Other' }
      ],
      section: 'Organization Information',
      order: 1
    },
    
    // Field 2: Complainant Name
    {
      id: 'submitterName',
      label: 'ቅሬታ አቅራቢ / The name of the person who submitted',
      type: 'text',
      required: true,
      placeholder: 'የቅሬታ አቅራቢ ስም / Name of Complainant',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Complainant Information',
      order: 2
    },
    
    // Field 3: Receiving Person
    {
      id: 'receiverName',
      label: 'ቅሬታ የቀረበበት ሰው / The name of the person who committed',
      type: 'text',
      required: true,
      placeholder: 'ቅሬታ የቀረበበት ሰው / Name of Person Committing the Issue',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Complaint Details',
      order: 3
    },
    
    // Field 4: Service/Product
    {
      id: 'serviceProduct',
      label: 'የቀረበው አገልግሎት / Complained Service/Product',
      type: 'select',
      required: true,
      options: [
        { value: 'technical_service', label: 'ቴክኒካል አገልግሎት / Technical Service' },
        { value: 'customer_service', label: 'ደንበኛ አገልግሎት / Customer Service' },
        { value: 'billing_service', label: 'ክፍያ አገልግሎት / Billing Service' },
        { value: 'sales_service', label: 'ሽያጭ አገልግሎት / Sales Service' },
        { value: 'delivery_service', label: 'የምርት አቅራቢያ / Product Delivery' },
        { value: 'quality_issue', label: 'ጥራት ጉድለት / Quality Issue' },
        { value: 'product_defect', label: 'የምርት ጉድለት / Product Defect' },
        { value: 'staff_behavior', label: 'የሰራተኛ ባሕሪ / Staff Behavior' },
        { value: 'delay', label: 'ዘግየት / Delay' },
        { value: 'other', label: 'ሌላ / Other' }
      ],
      section: 'Complaint Details',
      order: 4
    },
    
    // Contact Information (grouped fields)
    {
      id: 'contactInfo',
      label: 'አድራሻ / Contact Information',
      type: 'group',
      fields: [
        {
          id: 'city',
          label: 'ከተማ / City',
          type: 'text',
          required: true,
          placeholder: 'ከተማ / City',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 1
        },
        {
          id: 'phone',
          label: 'ስልክ / Phone',
          type: 'phone',
          required: true,
          placeholder: 'ስልክ ቁጥር / Phone Number',
          validation: {
            pattern: '^[0-9]{9,15}$'
          },
          order: 2
        },
        {
          id: 'email',
          label: 'ኢሜል / Email',
          type: 'email',
          required: false,
          placeholder: 'ኢሜል አድራሻ / Email Address',
          validation: {
            email: true,
            maxLength: 100
          },
          order: 3
        }
      ],
      section: 'Contact Information',
      order: 5
    },
    
    // Field 5: Complaint Details
    {
      id: 'complaint',
      label: 'የቅሬታው ዝርዝር / The complaint',
      type: 'textarea',
      required: true,
      placeholder: 'የቅሬታውን ዝርዝር ይግለጹ / Describe the complaint in detail',
      validation: {
        minLength: 20,
        maxLength: 1000
      },
      rows: 6,
      section: 'Complaint Details',
      order: 6
    },
    
    // Complaint ID (auto-generated)
    {
      id: 'complaintId',
      label: 'የቅሬታ መለያ ቁጥር / Complaint ID',
      type: 'text',
      required: false,
      readonly: true,
      placeholder: 'Auto-generated',
      validation: {
        pattern: '^CMP-[0-9]{4}-[0-9]{3}$'
      },
      section: 'Complaint Information',
      order: 7
    },
    
    // Priority Level
    {
      id: 'priority',
      label: 'ቅድሚያ / Priority Level',
      type: 'select',
      required: true,
      options: [
        { value: 'low', label: 'ዝቅተኛ / Low' },
        { value: 'medium', label: 'መካከለኛ / Medium' },
        { value: 'high', label: 'ከፍተኛ / High' },
        { value: 'urgent', label: 'አስቸኳይ / Urgent' }
      ],
      defaultValue: 'medium',
      section: 'Complaint Information',
      order: 8
    },
    
    // Date and Signature
    {
      id: 'date',
      label: 'ቀን / Date',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Submission',
      order: 9
    },
    {
      id: 'signature',
      label: 'ፊርማ / Signature',
      type: 'text',
      required: true,
      placeholder: 'ፊርማ / Signature',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Submission',
      order: 10
    },
    {
      id: 'customerType',
      label: 'የደንበኛ አይነት / Customer Type',
      type: 'select',
      required: true,
      options: [
        { value: 'individual', label: 'ግለሰብ / Individual' },
        { value: 'corporate', label: 'ኩባንያ / Corporate' },
        { value: 'government', label: 'መንግስት / Government' },
        { value: 'ngo', label: 'ኢ-መንግስታዊ ድርጅት / NGO' }
      ],
      defaultValue: 'individual',
      section: 'Complainant Information',
      order: 11
    },
    {
      id: 'expectedResolution',
      label: 'የሚፈለገው መፍትሄ / Expected Resolution',
      type: 'select',
      required: false,
      options: [
        { value: 'refund', label: 'ገንዘብ መመለስ / Refund' },
        { value: 'replacement', label: 'መተካት / Replacement' },
        { value: 'repair', label: 'ማረግ / Repair' },
        { value: 'apology', label: 'ይቅርታ / Apology' },
        { value: 'service_recovery', label: 'አገልግሎት ማረግ / Service Recovery' },
        { value: 'compensation', label: 'ካምፔንሴሽን / Compensation' },
        { value: 'other', label: 'ሌላ / Other' }
      ],
      section: 'Resolution Expectations',
      order: 12
    },
    {
      id: 'additionalNotes',
      label: 'ተጨማሪ ማስታወሻ / Additional Notes',
      type: 'textarea',
      required: false,
      placeholder: 'ማንኛውም ተጨማሪ መረጃ / Any additional information',
      validation: {
        maxLength: 500
      },
      rows: 3,
      section: 'Additional Information',
      order: 13
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 20,
    requiresApproval: false,
    retentionPeriod: '2 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'],
    maxAttachmentSize: 10,
    autoGenerateComplaintId: true,
    complaintIdPrefix: 'CMP',
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    requiresAcknowledgement: true,
    acknowledgementDeadline: '24 hours',
    resolutionDeadline: '7 days',
    customerFeedbackRequired: false
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Customer Service Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 10002:2018',
    complianceLevel: 'Mandatory',
    customerRightsProtection: true,
    privacyCompliance: true,
    dataProtection: true,
    formType: 'Customer Complaint',
    relatedForms: ['form-23'],
    customerServiceStandard: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'customer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'customer',
        action: 'submit'
      },
      {
        id: 'acknowledged',
        name: 'Acknowledged',
        role: 'customer_service_officer',
        action: 'acknowledge'
      },
      {
        id: 'assigned',
        name: 'Assigned',
        role: 'customer_service_manager',
        action: 'assign'
      },
      {
        id: 'investigation',
        name: 'Under Investigation',
        role: 'assigned_officer',
        action: 'investigate'
      },
      {
        id: 'resolution_proposed',
        name: 'Resolution Proposed',
        role: 'assigned_officer',
        action: 'propose_resolution'
      },
      {
        id: 'customer_response',
        name: 'Customer Response',
        role: 'customer',
        action: 'respond_to_proposal',
        optional: true
      },
      {
        id: 'implementation',
        name: 'Implementation',
        role: 'responsible_department',
        action: 'implement'
      },
      {
        id: 'verification',
        name: 'Verification',
        role: 'quality_officer',
        action: 'verify'
      },
      {
        id: 'customer_feedback',
        name: 'Customer Feedback',
        role: 'customer',
        action: 'provide_feedback',
        optional: true
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'customer_service_manager',
        action: 'close'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'acknowledged', condition: 'auto' },
      { from: 'acknowledged', to: 'assigned', condition: 'assigned' },
      { from: 'assigned', to: 'investigation', condition: 'accepted' },
      { from: 'investigation', to: 'resolution_proposed', condition: 'investigated' },
      { from: 'resolution_proposed', to: 'customer_response', condition: 'requires_response' },
      { from: 'resolution_proposed', to: 'implementation', condition: 'approved' },
      { from: 'customer_response', to: 'implementation', condition: 'accepted' },
      { from: 'implementation', to: 'verification', condition: 'implemented' },
      { from: 'verification', to: 'customer_feedback', condition: 'verified' },
      { from: 'verification', to: 'closed', condition: 'auto_close' },
      { from: 'customer_feedback', to: 'closed', condition: 'feedback_received' },
      { from: 'closed', to: 'archived', condition: '30_days_after_close' }
    ],
    approvalRequired: false,
    requiresAcknowledgement: true,
    acknowledgementDeadline: '24 hours',
    investigationDeadline: '3 days',
    resolutionDeadline: '7 days',
    requiresVerification: true,
    customerFeedbackOptional: true
  },
  
  // Default values
  defaultValues: {
    date: () => new Date().toISOString().split('T')[0],
    priority: 'medium',
    customerType: 'individual',
    dept: 'customer_service'
  },
  
  // Auto-generation functions
  autoGenerate: {
    complaintId: () => {
      const year = new Date().getFullYear();
      const randomNum = Math.floor(Math.random() * 900) + 100;
      return `CMP-${year}-${randomNum}`;
    }
  },
  
  // Validation rules specific to Form24
  validationRules: {
    emailOrPhoneRequired: {
      rule: 'email_or_phone_required',
      fields: ['phone', 'email'],
      message: 'Either phone number or email must be provided'
    },
    submissionDateNotFuture: {
      rule: 'date_not_future',
      field: 'date',
      message: 'Submission date cannot be in the future'
    },
    complaintDetailsMinimum: {
      rule: 'min_length',
      field: 'complaint',
      length: 20,
      message: 'Complaint details must be at least 20 characters'
    }
  },
  
  // Customer service specific properties
  customerServiceProperties: {
    serviceLevelAgreement: {
      acknowledgementTime: '24 hours',
      initialResponseTime: '48 hours',
      resolutionTime: '7 days',
      escalationTime: '72 hours'
    },
    escalationPaths: [
      { level: 1, role: 'customer_service_officer' },
      { level: 2, role: 'customer_service_manager' },
      { level: 3, role: 'department_head' },
      { level: 4, role: 'senior_management' }
    ],
    categories: {
      service: ['Technical', 'Billing', 'Sales', 'Delivery', 'Support'],
      product: ['Quality', 'Defect', 'Performance', 'Safety'],
      staff: ['Behavior', 'Competence', 'Professionalism'],
      process: ['Delay', 'Error', 'Communication']
    }
  },
  
  // Notification settings
  notifications: {
    toCustomer: {
      methods: ['email', 'sms'],
      events: [
        'submission_acknowledgement',
        'assignment_notification',
        'resolution_proposal',
        'closure_notification'
      ],
      templates: {
        acknowledgement: 'Your complaint has been received',
        resolution: 'A resolution has been proposed',
        closure: 'Your complaint has been closed'
      }
    },
    toStaff: {
      methods: ['email', 'system_notification'],
      events: [
        'new_complaint_assigned',
        'deadline_approaching',
        'escalation_notification',
        'customer_response'
      ]
    },
    toManagement: {
      methods: ['email', 'dashboard'],
      events: [
        'high_priority_complaint',
        'escalation',
        'sla_breach',
        'weekly_summary'
      ]
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['complaint', 'priority', 'status', 'assignedTo'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackResponseTimes: true,
    trackResolutionActions: true,
    trackCustomerFeedback: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'individual_complaint_report',
      'customer_satisfaction_report',
      'resolution_analysis',
      'trend_report'
    ],
    includeMetrics: true,
    metrics: [
      'complaint_volume',
      'resolution_rate',
      'average_resolution_time',
      'customer_satisfaction_score',
      'escalation_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'timeline'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'daily_complaint_summary',
      'weekly_performance',
      'monthly_quality_report'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm23: {
      linkField: 'complaintId',
      importData: true,
      summarySync: true,
      bidirectional: true
    },
    withCRMSystem: {
      customerData: true,
      complaintHistory: true,
      autoCustomerLookup: true
    },
    withServiceDesk: {
      ticketCreation: true,
      statusSync: true,
      assignmentSync: true
    },
    withFeedbackSystem: {
      satisfactionSurveys: true,
      netPromoterScore: true,
      customerRetention: true
    }
  }
},
  // Form 25 - Customer Complaint Resolution Form
'form-25': {
  id: 'form-25',
  name: 'Form 25 - Customer Complaint Resolution Form',
  description: 'Track and document resolution decisions for customer complaints with verification and approval',
  category: 'Customer Service',
  categoryGroup: 'general',
  icon: '✅',
  priorityOptions: true,
  department: 'Customer Service',
  comingSoon: false,
  formNumber: 'OF/DG/025',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Department Information
    {
      id: 'department',
      label: 'የስራ ክፍል / Department',
      type: 'select',
      required: true,
      options: [
        { value: 'customer_service', label: 'የደንበኛ አገልግሎት / Customer Service' },
        { value: 'quality_assurance', label: 'ጥራት ማረጋገጫ / Quality Assurance' },
        { value: 'technical_support', label: 'ቴክኒክ ድጋፍ / Technical Support' },
        { value: 'billing_department', label: 'ክፍያ ክፍል / Billing Department' },
        { value: 'sales_department', label: 'ሽያጭ ክፍል / Sales Department' },
        { value: 'operations', label: 'አሠራር / Operations' },
        { value: 'all', label: 'ሁሉም ክፍሎች / All Departments' }
      ],
      section: 'Department Information',
      order: 1
    },
    
    // Dynamic Complaint Resolution Entries
    {
      id: 'entries',
      label: 'የቅሬታ መፍትሄ ዝርዝር / Complaint Resolution List',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 5,
      maxRows: 50,
      addButtonText: 'Add New Resolution Entry',
      removeButtonText: 'Remove Entry',
      fields: [
        {
          id: 'sn',
          label: 'ተ.ቁ / S.N',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1
        },
        {
          id: 'orgDept',
          label: 'ተቋም/የስራ ክፍል / Institution/Department',
          type: 'text',
          required: true,
          placeholder: 'የተቋሙ ስም / Institution Name',
          validation: {
            minLength: 2,
            maxLength: 200
          },
          order: 2
        },
        {
          id: 'complainantName',
          label: 'የቅሬታ አቅራቢው ስም / Complainant Name',
          type: 'text',
          required: true,
          placeholder: 'የቅሬታ አቅራቢ ስም / Name of Complainant',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 3
        },
        {
          id: 'city',
          label: 'ከተማ / City',
          type: 'text',
          required: false,
          placeholder: 'ከተማ / City',
          validation: {
            maxLength: 50
          },
          order: 4
        },
        {
          id: 'phone',
          label: 'ስልክ ቁጥር / Phone Number',
          type: 'phone',
          required: true,
          placeholder: 'ስልክ ቁጥር / Phone Number',
          validation: {
            pattern: '^[0-9]{9,15}$'
          },
          order: 5
        },
        {
          id: 'serviceType',
          label: 'ቅሬታ የቀረበበት አገልግሎት/ምርት / Service/Product Type',
          type: 'select',
          required: true,
          options: [
            { value: 'technical', label: 'ቴክኒካል አገልግሎት / Technical Service' },
            { value: 'billing', label: 'ክፍያ አገልግሎት / Billing Service' },
            { value: 'sales', label: 'ሽያጭ አገልግሎት / Sales Service' },
            { value: 'customer_service', label: 'ደንበኛ አገልግሎት / Customer Service' },
            { value: 'delivery', label: 'የምርት አቅራቢያ / Product Delivery' },
            { value: 'quality', label: 'ጥራት / Quality Issue' },
            { value: 'other', label: 'ሌላ / Other' }
          ],
          order: 6
        },
        {
          id: 'complaintNature',
          label: 'የቀረበው ቅሬታ / Nature of Complaint',
          type: 'textarea',
          required: true,
          placeholder: 'የቅሬታውን ዝርዝር ይግለጹ / Describe the complaint',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 2,
          order: 7
        },
        {
          id: 'submissionDate',
          label: 'ቅሬታ የቀረበበት ቀን / Submission Date',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 8
        },
        {
          id: 'decisionMade',
          label: 'ቅሬታውን በማጣራት የተሰጠ ውሳኔ / Decision Made After Verification',
          type: 'textarea',
          required: true,
          placeholder: 'የተሰጠው ውሳኔ / Decision Made',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 3,
          order: 9
        },
        {
          id: 'decisionDate',
          label: 'ውሳኔ የተሰጠበት ቀን / Decision Date',
          type: 'date',
          required: true,
          validation: {
            minDateField: 'submissionDate',
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 10
        },
        {
          id: 'remark',
          label: 'ምርመራ / Remark/Investigation Notes',
          type: 'textarea',
          required: false,
          placeholder: 'የተወሰደው ምርመራ / Investigation notes',
          validation: {
            maxLength: 300
          },
          rows: 2,
          order: 11
        },
        {
          id: 'resolutionStatus',
          label: 'የመፍትሄ ሁኔታ / Resolution Status',
          type: 'select',
          required: true,
          options: [
            { value: 'pending', label: 'በመጠባበቅ ላይ / Pending' },
            { value: 'investigating', label: 'በምርመራ ላይ / Investigating' },
            { value: 'decision_made', label: 'ውሳኔ ተሰጥቷል / Decision Made' },
            { value: 'implemented', label: 'ተግባር ላይ ውሏል / Implemented' },
            { value: 'verified', label: 'ተረጋግጧል / Verified' },
            { value: 'closed', label: 'ዝግ ብሏል / Closed' }
          ],
          defaultValue: 'investigating',
          order: 12
        },
        {
          id: 'resolutionType',
          label: 'የመፍትሄ አይነት / Resolution Type',
          type: 'select',
          required: true,
          options: [
            { value: 'refund', label: 'ገንዘብ መመለስ / Refund' },
            { value: 'replacement', label: 'መተካት / Replacement' },
            { value: 'repair', label: 'ማረግ / Repair' },
            { value: 'compensation', label: 'ካምፔንሴሽን / Compensation' },
            { value: 'apology', label: 'ይቅርታ / Apology' },
            { value: 'service_recovery', label: 'አገልግሎት ማረግ / Service Recovery' },
            { value: 'policy_change', label: 'ፖሊሲ ማሻሻያ / Policy Change' },
            { value: 'training', label: 'ስልጠና / Training' },
            { value: 'other', label: 'ሌላ / Other' }
          ],
          order: 13
        },
        {
          id: 'assignedTo',
          label: 'የተመደበው / Assigned To',
          type: 'text',
          required: false,
          placeholder: 'የተመደበ ሰራተኛ / Assigned Employee',
          validation: {
            maxLength: 100
          },
          order: 14
        }
      ],
      section: 'Resolution Details',
      order: 2
    },
    
    // Verification and Approval Section
    {
      id: 'verification',
      label: 'ማረጋገጫ እና እምቡት / Verification and Approval',
      type: 'group',
      fields: [
        {
          id: 'verifierName',
          label: 'ያረጋገጠው ሃላፊ ስም / Name of Verifying Officer',
          type: 'text',
          required: true,
          placeholder: 'የማረጋገጫ ሃላፊ ስም / Verifying Officer Name',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 1
        },
        {
          id: 'signature',
          label: 'ፊርማ / Signature',
          type: 'text',
          required: true,
          placeholder: 'ፊርማ / Signature',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 2
        },
        {
          id: 'date',
          label: 'ቀን / Date',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 3
        },
        {
          id: 'verificationLevel',
          label: 'የማረጋገጫ ደረጃ / Verification Level',
          type: 'select',
          required: true,
          options: [
            { value: 'level1', label: 'ደረጃ 1 - የዲፓርትመንት ሃላፊ / Level 1 - Department Head' },
            { value: 'level2', label: 'ደረጃ 2 - የጥራት ኮሚቴ / Level 2 - Quality Committee' },
            { value: 'level3', label: 'ደረጃ 3 - ከፍተኛ አስተዳደር / Level 3 - Senior Management' },
            { value: 'level4', label: 'ደረጃ 4 - አመራር ኮሚቴ / Level 4 - Executive Committee' }
          ],
          defaultValue: 'level1',
          order: 4
        }
      ],
      section: 'Verification',
      order: 3
    },
    
    // Summary Statistics
    {
      id: 'summary',
      label: 'የመፍትሄ ማጠቃለያ / Resolution Summary',
      type: 'object',
      fields: [
        {
          id: 'totalComplaints',
          label: 'ጠቅላላ ቅሬታዎች / Total Complaints',
          type: 'number',
          required: false,
          readonly: true
        },
        {
          id: 'resolvedCount',
          label: 'ተፈትተው / Resolved',
          type: 'number',
          required: false,
          readonly: true
        },
        {
          id: 'pendingCount',
          label: 'በመጠባበቅ ላይ / Pending Resolution',
          type: 'number',
          required: false,
          readonly: true
        },
        {
          id: 'resolutionRate',
          label: 'የመፍትሄ መጠን / Resolution Rate',
          type: 'text',
          required: false,
          readonly: true
        },
        {
          id: 'averageResolutionDays',
          label: 'አማካይ የመፍትሄ ቀናት / Average Resolution Days',
          type: 'number',
          required: false,
          readonly: true
        }
      ],
      section: 'Summary',
      order: 4
    },
    
    // Common fields
    {
      id: 'preparedBy',
      label: 'የዝገቱን ያቀናበረው / Prepared By',
      type: 'text',
      required: false,
      readonly: true,
      section: 'Administration',
      order: 5
    },
    {
      id: 'preparationDate',
      label: 'የተዘጋጀበት ቀን / Preparation Date',
      type: 'date',
      required: false,
      readonly: true,
      section: 'Administration',
      order: 6
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '3 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.jpg', '.png'],
    maxAttachmentSize: 10,
    requiresVerification: true,
    autoCalculateSummary: true,
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    defaultNumberOfRows: 5,
    maxNumberOfRows: 50,
    requiresQualityManagerReview: true,
    customerNotificationRequired: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Customer Service Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 10002:2018',
    complianceLevel: 'Mandatory',
    customerServiceStandard: true,
    requiresPeriodicReview: true,
    reviewFrequency: 'Monthly',
    dataRetention: 'Customer service records',
    privacyCompliance: true,
    relatedForms: ['form-23', 'form-24'],
    resolutionTracking: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'customer_service_officer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'customer_service_officer',
        action: 'submit'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'investigation',
        name: 'Under Investigation',
        role: 'assigned_investigator',
        action: 'investigate'
      },
      {
        id: 'decision_proposed',
        name: 'Decision Proposed',
        role: 'investigator',
        action: 'propose_decision'
      },
      {
        id: 'quality_review',
        name: 'Quality Review',
        role: 'quality_manager',
        action: 'review_quality'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'senior_manager',
        action: 'approve'
      },
      {
        id: 'implementation',
        name: 'Implementation',
        role: 'implementation_team',
        action: 'implement'
      },
      {
        id: 'verification',
        name: 'Verification',
        role: 'verifying_officer',
        action: 'verify'
      },
      {
        id: 'customer_notification',
        name: 'Customer Notified',
        role: 'customer_service',
        action: 'notify_customer'
      },
      {
        id: 'customer_feedback',
        name: 'Customer Feedback',
        role: 'customer',
        action: 'provide_feedback',
        optional: true
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'customer_service_manager',
        action: 'close'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_review', condition: 'auto' },
      { from: 'department_review', to: 'investigation', condition: 'approved' },
      { from: 'investigation', to: 'decision_proposed', condition: 'completed' },
      { from: 'decision_proposed', to: 'quality_review', condition: 'submitted' },
      { from: 'quality_review', to: 'management_approval', condition: 'approved' },
      { from: 'management_approval', to: 'implementation', condition: 'approved' },
      { from: 'implementation', to: 'verification', condition: 'implemented' },
      { from: 'verification', to: 'customer_notification', condition: 'verified' },
      { from: 'customer_notification', to: 'customer_feedback', condition: 'requires_feedback' },
      { from: 'customer_notification', to: 'closed', condition: 'notification_sent' },
      { from: 'customer_feedback', to: 'closed', condition: 'feedback_received' },
      { from: 'closed', to: 'archived', condition: '30_days_after_close' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    investigationDeadline: '5 days',
    resolutionDeadline: '10 days',
    customerNotificationRequired: true,
    feedbackOptional: true
  },
  
  // Default values
  defaultValues: {
    department: 'customer_service',
    entries: () => Array(5).fill(null).map((_, i) => ({
      sn: i + 1,
      orgDept: '',
      complainantName: '',
      city: '',
      phone: '',
      serviceType: 'technical',
      complaintNature: '',
      submissionDate: new Date().toISOString().split('T')[0],
      decisionMade: '',
      decisionDate: new Date().toISOString().split('T')[0],
      remark: '',
      resolutionStatus: 'investigating',
      resolutionType: 'refund',
      assignedTo: ''
    })),
    date: () => new Date().toISOString().split('T')[0],
    verificationLevel: 'level1',
    preparedBy: (user) => user?.name || '',
    preparationDate: () => new Date().toISOString().split('T')[0]
  },
  
  // Validation rules specific to Form25
  validationRules: {
    decisionDateAfterSubmission: {
      rule: 'date_must_be_after',
      fields: ['decisionDate', 'submissionDate'],
      message: 'Decision date must be after submission date'
    },
    phoneRequiredForResolution: {
      rule: 'field_required_for_status',
      field: 'phone',
      condition: 'resolutionStatus !== "pending"',
      message: 'Phone number is required for resolved complaints'
    },
    decisionRequiredForClosed: {
      rule: 'field_required_for_status',
      field: 'decisionMade',
      condition: 'resolutionStatus === "closed"',
      message: 'Decision details are required for closed complaints'
    }
  },
  
  // Resolution tracking properties
  resolutionProperties: {
    statusOptions: ['Pending', 'Investigating', 'Decision Made', 'Implemented', 'Verified', 'Closed'],
    resolutionTypes: [
      'Refund',
      'Replacement',
      'Repair',
      'Compensation',
      'Apology',
      'Service Recovery',
      'Policy Change',
      'Training',
      'Other'
    ],
    verificationLevels: [
      'Department Head',
      'Quality Committee',
      'Senior Management',
      'Executive Committee'
    ],
    performanceMetrics: {
      targetResolutionTime: '7 days',
      targetVerificationTime: '2 days',
      targetCustomerNotification: '24 hours',
      targetClosureTime: '30 days'
    }
  },
  
  
  // Quality assurance metrics
  qualityMetrics: {
    trackMetrics: true,
    metrics: [
      'resolution_time',
      'verification_time',
      'customer_satisfaction',
      'reopening_rate',
      'compliance_rate'
    ],
    targets: {
      resolutionTime: '7 days',
      verificationTime: '2 days',
      satisfactionRate: '90%',
      reopeningRate: '5%',
      complianceRate: '95%'
    }
  },
  
  // Notification settings
  notifications: {
    toCustomer: {
      methods: ['email', 'sms', 'letter'],
      events: [
        'decision_made',
        'resolution_implemented',
        'closure_notification'
      ],
      templates: {
        decision: 'A decision has been made on your complaint',
        resolution: 'Your complaint resolution has been implemented',
        closure: 'Your complaint has been closed'
      }
    },
    toInvestigator: {
      methods: ['email', 'system_notification'],
      events: [
        'assignment',
        'deadline_approaching',
        'review_completed'
      ]
    },
    toManagement: {
      methods: ['email', 'report'],
      events: [
        'escalation',
        'sla_breach',
        'monthly_summary',
        'quality_review'
      ]
    },
    toQualityTeam: {
      methods: ['email', 'system_notification'],
      events: [
        'verification_required',
        'quality_issue',
        'compliance_alert'
      ]
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['entries', 'verification', 'summary'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackResolutionTimes: true,
    trackVerificationActions: true,
    trackCustomerCommunications: true,
    trackQualityReviews: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'resolution_summary',
      'performance_analysis',
      'quality_report',
      'customer_satisfaction',
      'compliance_report'
    ],
    includeMetrics: true,
    metrics: [
      'resolution_rate',
      'average_resolution_time',
      'verification_rate',
      'customer_satisfaction_score',
      'reopening_rate',
      'compliance_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'gauge', 'timeline'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'weekly_resolution_report',
      'monthly_performance',
      'quarterly_quality_review',
      'annual_compliance'
    ],
    dashboardWidgets: [
      'resolution_trend',
      'top_resolution_types',
      'department_performance',
      'sla_compliance',
      'customer_satisfaction_trend'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm23: {
      linkField: 'complaintId',
      importData: true,
      statusSync: true,
      summaryUpdate: true
    },
    withForm24: {
      linkField: 'complaintId',
      importComplaintData: true,
      resolutionSync: true,
      bidirectional: true
    },
    withQualityManagement: {
      qualityMetrics: true,
      auditTrail: true,
      improvementPlans: true
    },
    withCustomerFeedback: {
      satisfactionSurveys: true,
      netPromoterScore: true,
      retentionAnalysis: true
    },
    withHRSystem: {
      employeePerformance: true,
      trainingRecords: true,
      assignmentTracking: true
    }
  }
 },
 // Form 26 - Meeting Attendance Form
'form-26': {
  id: 'form-26',
  name: 'Form 26 - Meeting Attendance Form',
  description: 'Meeting attendance register with participant details and signatures',
  category: 'General Administration',
  categoryGroup: 'general',
  icon: '👥',
  priorityOptions: false,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/026',
  pages: 2,
  
  // Form fields configuration based on the React component
  fields: [
    // Meeting Information
    {
      id: 'participants',
      label: 'የስብሰባው ተሳታፊዎች / The participants of the meeting',
      type: 'text',
      required: true,
      placeholder: 'Enter participants names or departments',
      validation: {
        minLength: 5,
        maxLength: 300
      },
      section: 'Meeting Information',
      order: 1
    },
    {
      id: 'place',
      label: 'ቦታ / Place',
      type: 'text',
      required: true,
      placeholder: 'Enter meeting location',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Meeting Information',
      order: 2
    },
    {
      id: 'date',
      label: 'የስብሰባው ቀን / Date of meeting',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Meeting Information',
      order: 3
    },
    {
      id: 'time',
      label: 'ሰዓት / Time',
      type: 'time',
      required: true,
      placeholder: 'HH:MM',
      section: 'Meeting Information',
      order: 4
    },
    
    // Dynamic Participant Entries
    {
      id: 'attendees',
      label: 'የተሳታፊዎች ዝርዝር / List of Attendees',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 10,
      maxRows: 50,
      addButtonText: '+ Add Row',
      removeButtonText: 'Remove Row',
      fields: [
        {
          id: 'sn',
          label: 'ተ.ቁ. / S.N',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1
        },
        {
          id: 'name',
          label: 'ስም / Name',
          type: 'text',
          required: true,
          placeholder: 'Enter full name',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 2
        },
        {
          id: 'gender',
          label: 'ጾታ / Gender',
          type: 'select',
          required: true,
          options: [
            { value: 'male', label: 'ወንድ / Male' },
            { value: 'female', label: 'ሴት / Female' },
            { value: 'other', label: 'ሌላ / Other' }
          ],
          defaultValue: 'male',
          order: 3
        },
        {
          id: 'department',
          label: 'የስራ ክፍል / Department',
          type: 'text',
          required: true,
          placeholder: 'Enter department',
          validation: {
            minLength: 2,
            maxLength: 100
          },
          order: 4
        },
        {
          id: 'position',
          label: 'ሃላፊነት / Position',
          type: 'text',
          required: true,
          placeholder: 'Enter position/title',
          validation: {
            minLength: 2,
            maxLength: 100
          },
          order: 5
        },
        {
          id: 'phone',
          label: 'ስልክ ቁጥር / Phone No',
          type: 'phone',
          required: true,
          placeholder: 'Enter phone number',
          validation: {
            pattern: '^[0-9]{9,15}$'
          },
          order: 6
        },
        {
          id: 'email',
          label: 'ኢሜል / Email',
          type: 'email',
          required: false,
          placeholder: 'Enter email address',
          validation: {
            email: true,
            maxLength: 100
          },
          order: 7
        },
        {
          id: 'signature',
          label: 'ፊርማ / Signature',
          type: 'text',
          required: false,
          placeholder: 'Signature',
          readonly: true,
          defaultValue: '',
          order: 8
        }
      ],
      section: 'Attendees List',
      order: 5
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: false,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: false,
    retentionPeriod: '2 years',
    allowFileAttachment: false,
    autoNumberRows: true,
    defaultNumberOfRows: 10,
    maxNumberOfRows: 50,
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    requiresSignatures: false,
    canPrint: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Administration Department',
    confidentiality: 'Internal Use Only',
    formType: 'Meeting Attendance',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 2',
    bilingualSupport: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'meeting_organizer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'meeting_organizer',
        action: 'submit'
      },
      {
        id: 'verified',
        name: 'Verified by Secretary',
        role: 'secretary',
        action: 'verify',
        optional: true
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'verified', condition: 'requires_verification' },
      { from: 'submitted', to: 'archived', condition: 'auto_archive' },
      { from: 'verified', to: 'archived', condition: 'verified' }
    ],
    approvalRequired: false,
    autoArchive: true,
    archiveAfterDays: 30
  },
  
  // Default values
  defaultValues: {
    date: () => new Date().toISOString().split('T')[0],
    time: () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      return `${hours}:${minutes}`;
    },
    attendees: () => Array(10).fill(null).map((_, i) => ({
      sn: i + 1,
      name: '',
      gender: 'male',
      department: '',
      position: '',
      phone: '',
      email: '',
      signature: ''
    }))
  },
  
  // Validation rules specific to Form26
  validationRules: {
    minimumAttendees: {
      rule: 'minimum_items',
      field: 'attendees',
      min: 1,
      message: 'At least one attendee is required'
    },
    emailOrPhoneRequired: {
      rule: 'contact_info_required',
      fields: ['attendees.phone', 'attendees.email'],
      message: 'Either phone number or email is required for each attendee'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    verification: {
      dependsOn: 'participants',
      condition: (participants) => participants && participants.length > 10,
      action: 'require_verification',
      message: 'Meetings with more than 10 participants require secretary verification'
    }
  },
  
  // Auto-calculation rules
  autoCalculations: {
    summary: {
      totalAttendees: 'count(attendees)',
      maleCount: 'count(attendees.filter(a => a.gender === "male"))',
      femaleCount: 'count(attendees.filter(a => a.gender === "female"))'
    }
  },
  
  // Meeting specific properties
  meetingProperties: {
    meetingTypes: [
      'Staff Meeting',
      'Department Meeting',
      'Management Meeting',
      'Board Meeting',
      'Client Meeting',
      'Project Meeting',
      'Training Session',
      'Other'
    ],
    locations: [
      'Conference Room',
      'Meeting Room',
      'Virtual/Online',
      'Off-site Location',
      'Other'
    ],
    departments: [
      'Administration',
      'Finance',
      'Human Resources',
      'IT Department',
      'Operations',
      'Marketing',
      'Sales',
      'Quality Assurance',
      'All Departments'
    ]
  },
  
  // Notification settings
  notifications: {
    toOrganizer: {
      methods: ['email', 'system_notification'],
      events: ['submission_success', 'reminder_24h_before', 'follow_up']
    },
    toAttendees: {
      methods: ['email'],
      events: ['meeting_reminder', 'minutes_available', 'follow_up_actions'],
      optional: true
    },
    toSecretary: {
      methods: ['email', 'system_notification'],
      events: ['verification_required'],
      condition: 'requires_verification'
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['participants', 'date', 'time', 'attendees'],
    requireReasonForChange: false,
    logLevel: 'basic',
    trackAdditionsRemovals: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'attendance_summary',
      'meeting_minutes_template',
      'participant_list'
    ],
    includeMetrics: true,
    metrics: [
      'attendance_count',
      'department_participation',
      'gender_distribution'
    ],
    autoGenerateCharts: true,
    chartTypes: ['pie', 'bar'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'monthly_meeting_summary',
      'quarterly_attendance_trends'
    ],
    dashboardWidgets: [
      'meeting_frequency',
      'attendance_rates',
      'top_participants'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withCalendarSystem: {
      meetingScheduling: true,
      calendarSync: true,
      reminderIntegration: true
    },
    withEmailSystem: {
      invitationSending: true,
      minutesDistribution: true,
      followUpEmails: true
    },
    withHRSystem: {
      employeeDirectory: true,
      departmentHierarchy: true,
      positionValidation: true
    },
    withDocumentManagement: {
      documentNumbering: true,
      versionControl: true,
      archivalSystem: true
    }
  },
  
  // Template text for additional fields (not in form but useful for display)
  templateText: {
    footerNote: {
      amharic: 'ከመጠቀሙ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'የስብሰባ አቴንዳንስ / MEETING ATTENDANCE',
      documentNumber: 'OF/DG/026',
      issueNumber: '1'
    }
  }
},
// Form 27 - Document Distribution List Form
'form-27': {
  id: 'form-27',
  name: 'Form 27 - Document Distribution List Form',
  description: 'Track document distribution, issuance, and returns with detailed recipient information',
  category: 'Document Control',
  categoryGroup: 'general',
  icon: '📄',
  priorityOptions: false,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/027',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Directorate Name Field
    {
      id: 'directorateName',
      label: 'Directorate/Centre Name:',
      type: 'text',
      required: true,
      placeholder: 'Enter directorate or centre name',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Basic Information',
      order: 1
    },
    
    // Dynamic Distribution Entries
    {
      id: 'entries',
      label: 'Document Distribution List',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 5,
      maxRows: 100,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'S. N',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1
        },
        {
          id: 'docTitle',
          label: 'Document Title',
          type: 'text',
          required: true,
          placeholder: 'Enter document title',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          order: 2
        },
        {
          id: 'docNo',
          label: 'Doc. No',
          type: 'text',
          required: true,
          placeholder: 'Document number',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 3
        },
        {
          id: 'copyNo',
          label: 'Copy No',
          type: 'text',
          required: true,
          placeholder: 'Copy number',
          validation: {
            minLength: 1,
            maxLength: 20
          },
          order: 4
        },
        {
          id: 'issuedTo',
          label: 'Issued To',
          type: 'text',
          required: true,
          placeholder: 'Recipient name/department',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 5
        },
        {
          id: 'issuedDate',
          label: 'Issued date',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 6
        },
        {
          id: 'sign',
          label: 'Sign.',
          type: 'text',
          required: false,
          placeholder: 'Signature',
          readonly: true,
          defaultValue: '',
          order: 7
        },
        {
          id: 'returnedDate',
          label: 'Returned date',
          type: 'date',
          required: false,
          validation: {
            minDateField: 'issuedDate',
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 8
        },
        {
          id: 'remark',
          label: 'Remark',
          type: 'text',
          required: false,
          placeholder: 'Enter remarks',
          validation: {
            maxLength: 200
          },
          order: 9
        }
      ],
      section: 'Distribution Details',
      order: 2
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 20,
    requiresApproval: false,
    retentionPeriod: '5 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx'],
    maxAttachmentSize: 5,
    autoNumberRows: true,
    defaultNumberOfRows: 5,
    maxNumberOfRows: 100,
    showRemoveButtons: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresReceiptConfirmation: false
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Document Control Department',
    confidentiality: 'Internal Use Only',
    formType: 'Document Distribution',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    bilingualSupport: true,
    documentControlStandard: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'document_controller',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'document_controller',
        action: 'submit'
      },
      {
        id: 'distribution',
        name: 'In Distribution',
        role: 'distribution_officer',
        action: 'distribute'
      },
      {
        id: 'tracking',
        name: 'Under Tracking',
        role: 'tracking_officer',
        action: 'track'
      },
      {
        id: 'completed',
        name: 'Completed',
        role: 'document_controller',
        action: 'complete'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'distribution', condition: 'auto' },
      { from: 'distribution', to: 'tracking', condition: 'distributed' },
      { from: 'tracking', to: 'completed', condition: 'all_returned_or_expired' },
      { from: 'completed', to: 'archived', condition: '30_days_after_completion' }
    ],
    approvalRequired: false,
    requiresDistributionConfirmation: true,
    autoMoveToTracking: true,
    trackingPeriod: '30 days',
    autoCompleteAfterTracking: false
  },
  
  // Default values
  defaultValues: {
    entries: () => Array(5).fill(null).map((_, i) => ({
      sn: i + 1,
      docTitle: '',
      docNo: '',
      copyNo: '',
      issuedTo: '',
      issuedDate: new Date().toISOString().split('T')[0],
      sign: '',
      returnedDate: '',
      remark: ''
    }))
  },
  
  // Validation rules specific to Form27
  validationRules: {
    returnedDateAfterIssued: {
      rule: 'date_must_be_after_if_provided',
      fields: ['returnedDate', 'issuedDate'],
      message: 'Returned date must be after issued date'
    },
    copyNumberFormat: {
      rule: 'copy_number_format',
      field: 'copyNo',
      pattern: '^(COPY-)?[0-9]{1,4}(-[A-Z])?$',
      message: 'Copy number should be in format: COPY-001 or 001-A'
    },
    documentNumberFormat: {
      rule: 'document_number_format',
      field: 'docNo',
      pattern: '^[A-Z]{2,4}-[0-9]{4}-[0-9]{3}$',
      message: 'Document number should be in format: XX-YYYY-NNN'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    returnedDate: {
      dependsOn: 'issuedDate',
      condition: (issuedDate) => issuedDate && issuedDate !== '',
      validation: 'date_must_be_after_issued',
      message: 'Returned date must be after issued date'
    }
  },
  
  // Auto-calculation rules
  autoCalculations: {
    summary: {
      totalDocuments: 'count(entries)',
      distributedCount: 'count(entries.filter(e => e.issuedTo && e.issuedTo !== ""))',
      returnedCount: 'count(entries.filter(e => e.returnedDate && e.returnedDate !== ""))',
      pendingReturnCount: 'totalDocuments - returnedCount',
      returnRate: 'calculateReturnRate(returnedCount, totalDocuments)'
    }
  },
  
  // Helper function for calculations
  calculateReturnRate: (returned, total) => {
    if (total === 0) return '0%';
    return `${Math.round((returned / total) * 100)}%`;
  },
  
  // Document distribution specific properties
  distributionProperties: {
    documentTypes: [
      'Policy Document',
      'Procedure Manual',
      'Technical Specification',
      'Report',
      'Contract',
      'Minutes',
      'Circular',
      'Memo',
      'Form',
      'Guideline',
      'Standard',
      'Other'
    ],
    distributionMethods: [
      'Physical Copy',
      'Email',
      'Internal Mail',
      'Courier',
      'Digital Repository',
      'Shared Drive'
    ],
    recipientTypes: [
      'Internal Department',
      'External Organization',
      'Individual Employee',
      'Management',
      'Board Member',
      'Client',
      'Supplier',
      'Regulatory Body'
    ],
    distributionStatuses: [
      'Prepared',
      'Issued',
      'Received',
      'Acknowledged',
      'Returned',
      'Overdue',
      'Lost',
      'Archived'
    ]
  },
  
  // Notification settings
  notifications: {
    toRecipient: {
      methods: ['email', 'system_notification'],
      events: ['document_issued', 'return_reminder', 'overdue_notification'],
      templates: {
        issued: 'A document has been issued to you',
        reminder: 'Reminder: Document return is due',
        overdue: 'Document return is overdue'
      }
    },
    toDistributor: {
      methods: ['email', 'system_notification'],
      events: ['distribution_completed', 'return_received', 'overdue_alert']
    },
    toDocumentController: {
      methods: ['email', 'report'],
      events: ['summary_report', 'compliance_alert', 'audit_trail']
    },
    reminders: [
      { daysBefore: 7, target: 'return_due', action: 'send_reminder' },
      { daysAfter: 0, target: 'overdue', action: 'send_overdue_notice' },
      { daysAfter: 30, target: 'severely_overdue', action: 'escalate' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['entries', 'directorateName'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackIssuanceDates: true,
    trackReturnDates: true,
    trackRecipients: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'distribution_summary',
      'return_status_report',
      'compliance_report',
      'document_tracking_log'
    ],
    includeMetrics: true,
    metrics: [
      'distribution_rate',
      'return_rate',
      'average_return_time',
      'overdue_rate',
      'compliance_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'timeline'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'weekly_distribution_summary',
      'monthly_return_analysis',
      'quarterly_compliance_report'
    ],
    dashboardWidgets: [
      'distribution_trend',
      'top_documents',
      'return_status',
      'overdue_documents',
      'recipient_compliance'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withDocumentManagement: {
      documentLookup: true,
      versionControl: true,
      autoDocumentNumbering: true,
      archivalSystem: true
    },
    withHRSystem: {
      employeeDirectory: true,
      departmentValidation: true,
      roleBasedAccess: true
    },
    withEmailSystem: {
      notificationService: true,
      deliveryConfirmation: true,
      readReceipts: true
    },
    withForm26: {
      meetingDocumentLink: true,
      documentCrossReference: true
    },
    withForm12: {
      masterListIntegration: true,
      documentValidation: true
    }
  },
  
  // Template text for additional fields (not in form but useful for display)
  templateText: {
    footerNote: {
      amharic: 'ከመጠቀሙ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'DOCUMENT DISTRIBUTION LIST FORM',
      documentNumber: 'OF/DG/027',
      issueNumber: '1'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    pageContainer: 'f27-page-container',
    fixedLayout: 'f27-fixed-layout',
    headerBorder: 'f27-header-border',
    bodyBorder: 'f27-body-border',
    topInput: 'f27-top-input',
    underline: 'f27-underline',
    distributionTable: 'f27-distribution-table',
    xColumn: 'f27-x-column',
    xCell: 'f27-x-cell',
    removeBtn: 'f27-remove-btn',
    btnWrapper: 'f27-btn-wrapper',
    addBtn: 'f27-add-btn',
    footerNote: 'f27-footer-note',
    enSub: 'f27-en-sub',
    footerActions: 'f27-footer-actions'
  }
},
// Form 28 - File Coding Form
'form-28': {
  id: 'form-28',
  name: 'Form 28 - File Coding Form',
  description: 'Generate and manage file coding system with visual spine representation for document classification',
  category: 'Records Management',
  categoryGroup: 'general',
  icon: '🏷️',
  priorityOptions: false,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/028',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // First Level Category - Directorates/Centre/Service
    {
      id: 'firstLevel',
      label: 'The First Level Category',
      sublabel: 'Directorates/Centre/Service',
      type: 'select',
      required: true,
      defaultValue: 'INSA',
      options: [
        { value: 'INSA', label: 'INSA' },
        { value: 'admin', label: 'Administration' },
        { value: 'finance', label: 'Finance' },
        { value: 'hr', label: 'Human Resources' },
        { value: 'it', label: 'Information Technology' },
        { value: 'operations', label: 'Operations' },
        { value: 'qa', label: 'Quality Assurance' },
        { value: 'sales', label: 'Sales' },
        { value: 'marketing', label: 'Marketing' },
        { value: 'rd', label: 'Research & Development' }
      ],
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'File Coding Structure',
      order: 1,
      visualProperties: {
        fontSize: 28,
        segmentClass: 'segment-28',
        position: 'first'
      }
    },
    
    // Second Level Category - Records Classification Code
    {
      id: 'secondLevel',
      label: 'The Second Level Category',
      sublabel: 'Records Classification Code',
      type: 'text',
      required: true,
      placeholder: '01',
      defaultValue: '01',
      validation: {
        pattern: '^[0-9]{2}$',
        minLength: 2,
        maxLength: 2
      },
      section: 'File Coding Structure',
      order: 2,
      visualProperties: {
        fontSize: 28,
        segmentClass: 'segment-28',
        position: 'second'
      }
    },
    
    // File Serial Number
    {
      id: 'serialNumber',
      label: 'File Serial Number',
      sublabel: 'Unique Number for Each File within Each Third Category',
      type: 'text',
      required: true,
      placeholder: '001',
      defaultValue: '001',
      validation: {
        pattern: '^[0-9]{3}$',
        minLength: 3,
        maxLength: 3
      },
      section: 'File Coding Structure',
      order: 3,
      visualProperties: {
        fontSize: 28,
        segmentClass: 'segment-28',
        position: 'third'
      }
    },
    
    // Calendar Year
    {
      id: 'year',
      label: 'Calendar Year the File Created',
      type: 'text',
      required: true,
      placeholder: '2024',
      defaultValue: () => new Date().getFullYear().toString(),
      validation: {
        pattern: '^[0-9]{4}$',
        minLength: 4,
        maxLength: 4,
        min: 2000,
        max: 2100
      },
      section: 'File Coding Structure',
      order: 4,
      visualProperties: {
        fontSize: 20,
        segmentClass: 'segment-20',
        position: 'fourth'
      }
    },
    
    // Generated File Code (auto-generated)
    {
      id: 'fileCode',
      label: 'Generated File Code',
      type: 'text',
      required: false,
      readonly: true,
      section: 'Generated Code',
      order: 5,
      autoGenerate: {
        format: '{firstLevel}-{secondLevel}-{serialNumber}-{year}',
        dependsOn: ['firstLevel', 'secondLevel', 'serialNumber', 'year']
      }
    },
    
    // Additional File Information
    {
      id: 'fileDescription',
      label: 'File Description',
      type: 'textarea',
      required: false,
      placeholder: 'Enter brief description of the file contents',
      validation: {
        maxLength: 500
      },
      rows: 3,
      section: 'Additional Information',
      order: 6
    },
    {
      id: 'responsibleOfficer',
      label: 'Responsible Officer',
      type: 'text',
      required: false,
      placeholder: 'Name of officer responsible for the file',
      validation: {
        maxLength: 100
      },
      section: 'Additional Information',
      order: 7
    },
    {
      id: 'retentionPeriod',
      label: 'Retention Period',
      type: 'select',
      required: false,
      options: [
        { value: '1_year', label: '1 Year' },
        { value: '3_years', label: '3 Years' },
        { value: '5_years', label: '5 Years' },
        { value: '7_years', label: '7 Years' },
        { value: '10_years', label: '10 Years' },
        { value: 'permanent', label: 'Permanent' },
        { value: 'until_obsolete', label: 'Until Obsolete' }
      ],
      section: 'Additional Information',
      order: 8
    },
    {
      id: 'confidentialityLevel',
      label: 'Confidentiality Level',
      type: 'select',
      required: false,
      options: [
        { value: 'public', label: 'Public' },
        { value: 'internal', label: 'Internal Use Only' },
        { value: 'confidential', label: 'Confidential' },
        { value: 'restricted', label: 'Restricted' },
        { value: 'secret', label: 'Secret' }
      ],
      defaultValue: 'internal',
      section: 'Additional Information',
      order: 9
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: false,
    saveDraft: true,
    maxSubmissionsPerDay: 50,
    requiresApproval: false,
    retentionPeriod: '10 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.jpg', '.png'],
    maxAttachmentSize: 5,
    autoGenerateFileCode: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    visualRepresentation: true,
    generateQRCode: true,
    qrCodeData: 'fileCode'
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Records Management Department',
    confidentiality: 'Internal Use Only',
    formType: 'File Coding System',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    visualSpineDesign: true,
    fileCodingStandard: true,
    basedOnStandard: 'ISO 15489-1:2016',
    classificationSystem: 'Multi-level hierarchical'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'records_officer',
        action: 'save_draft'
      },
      {
        id: 'generated',
        name: 'Code Generated',
        role: 'records_officer',
        action: 'generate'
      },
      {
        id: 'verified',
        name: 'Verified',
        role: 'records_manager',
        action: 'verify',
        optional: true
      },
      {
        id: 'applied',
        name: 'Code Applied to File',
        role: 'filing_clerk',
        action: 'apply'
      },
      {
        id: 'registered',
        name: 'Registered in System',
        role: 'system',
        action: 'register'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'archivist',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'generated', condition: 'submitted' },
      { from: 'generated', to: 'verified', condition: 'requires_verification' },
      { from: 'generated', to: 'applied', condition: 'auto' },
      { from: 'verified', to: 'applied', condition: 'approved' },
      { from: 'applied', to: 'registered', condition: 'applied' },
      { from: 'registered', to: 'archived', condition: 'record_created' }
    ],
    approvalRequired: false,
    autoRegistration: true,
    requiresPhysicalApplication: true,
    verificationThreshold: 'complex_codes'
  },
  
  // Default values
  defaultValues: {
    firstLevel: 'INSA',
    secondLevel: '01',
    serialNumber: '001',
    year: () => new Date().getFullYear().toString(),
    confidentialityLevel: 'internal'
  },
  
  // Auto-generation rules
  autoGenerate: {
    fileCode: {
      format: '{firstLevel}-{secondLevel}-{serialNumber}-{year}',
      separator: '-',
      uppercase: true
    },
    serialNumber: {
      nextAvailable: true,
      pattern: '{secondLevel}-{year}-{increment}',
      incrementField: 'serialNumber',
      startFrom: 1,
      padding: 3
    }
  },
  
  // Validation rules specific to Form28
  validationRules: {
    secondLevelFormat: {
      rule: 'two_digits',
      field: 'secondLevel',
      pattern: '^[0-9]{2}$',
      message: 'Second level must be 2 digits'
    },
    serialNumberFormat: {
      rule: 'three_digits',
      field: 'serialNumber',
      pattern: '^[0-9]{3}$',
      message: 'Serial number must be 3 digits'
    },
    yearFormat: {
      rule: 'valid_year',
      field: 'year',
      pattern: '^[0-9]{4}$',
      message: 'Year must be 4 digits (2000-2100)'
    },
    uniqueFileCode: {
      rule: 'unique_in_system',
      field: 'fileCode',
      message: 'This file code already exists in the system'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    serialNumber: {
      dependsOn: ['secondLevel', 'year'],
      autoGenerate: true,
      logic: 'increment_based_on_secondlevel_year',
      message: 'Serial number will be auto-generated based on second level and year'
    }
  },
  
  // File coding hierarchy
  codingHierarchy: {
    levels: [
      {
        level: 1,
        name: 'First Level',
        description: 'Directorates/Centre/Service',
        examples: ['INSA', 'FINANCE', 'HR', 'IT'],
        format: 'Alphabetic (2-10 characters)',
        required: true
      },
      {
        level: 2,
        name: 'Second Level',
        description: 'Records Classification Code',
        examples: ['01', '02', '03', '04'],
        format: 'Numeric (2 digits)',
        required: true
      },
      {
        level: 3,
        name: 'Third Level',
        description: 'File Serial Number',
        examples: ['001', '002', '003'],
        format: 'Numeric (3 digits)',
        required: true
      },
      {
        level: 4,
        name: 'Fourth Level',
        description: 'Calendar Year',
        examples: ['2024', '2025', '2026'],
        format: 'Numeric (4 digits)',
        required: true
      }
    ],
    separator: '-',
    example: 'INSA-01-001-2024'
  },
  
  // Visual representation configuration
  visualRepresentation: {
    enabled: true,
    type: 'spine_design',
    segments: [
      {
        field: 'firstLevel',
        width: '28%',
        fontSize: 28,
        className: 'segment-28',
        label: 'First Level Category'
      },
      {
        field: 'secondLevel',
        width: '28%',
        fontSize: 28,
        className: 'segment-28',
        label: 'Second Level Category'
      },
      {
        field: 'serialNumber',
        width: '28%',
        fontSize: 28,
        className: 'segment-28',
        label: 'Serial Number'
      },
      {
        field: 'year',
        width: '20%',
        fontSize: 20,
        className: 'segment-20',
        label: 'Year'
      }
    ],
    spineGraphic: {
      showCircle: true,
      circleSize: 'large',
      orientation: 'horizontal',
      colors: ['#2E86AB', '#A23B72', '#F18F01', '#C73E1D']
    }
  },
  
  // Notification settings
  notifications: {
    toRecordsOfficer: {
      methods: ['email', 'system_notification'],
      events: ['code_generated', 'duplicate_detected', 'system_update']
    },
    toFilingClerk: {
      methods: ['email', 'print_notification'],
      events: ['code_ready_for_application', 'physical_label_required']
    },
    toRecordsManager: {
      methods: ['email', 'report'],
      events: ['monthly_summary', 'exception_report', 'system_audit']
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['firstLevel', 'secondLevel', 'serialNumber', 'year', 'fileCode'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackCodeUsage: true,
    trackPhysicalApplication: true,
    trackAccessHistory: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'file_code_summary',
      'coding_statistics',
      'hierarchy_report',
      'label_print_template'
    ],
    includeMetrics: true,
    metrics: [
      'codes_generated',
      'department_distribution',
      'yearly_trend',
      'duplicate_rate',
      'application_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'treemap', 'timeline'],
    exportFormats: ['pdf', 'excel', 'csv', 'label_print'],
    scheduledReports: [
      'weekly_code_summary',
      'monthly_usage_report',
      'quarterly_hierarchy_review'
    ],
    dashboardWidgets: [
      'code_generation_trend',
      'department_distribution',
      'top_codes',
      'year_over_year_comparison',
      'compliance_rate'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm8: {
      fileNumberLink: true,
      fileClosureIntegration: true,
      codeValidation: true
    },
    withForm12: {
      masterListIntegration: true,
      documentClassification: true
    },
    withForm23: {
      complaintTracking: true,
      fileReference: true
    },
    withBarcodeSystem: {
      barcodeGeneration: true,
      labelPrinting: true,
      scannerIntegration: true
    },
    withPhysicalFiling: {
      shelfLocation: true,
      boxNumbering: true,
      physicalTracking: true
    }
  },
  
  // Template text for display
  templateText: {
    footerWarning: {
      amharic: 'ከመጠቀሙ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'FILE CODING FORM',
      documentNumber: 'OF/DG/028',
      issueNumber: '1'
    },
    labels: {
      firstLevel: {
        title: 'The First Level Category',
        subtitle: 'Directorates/Centre/Service',
        fontInfo: 'Font size 28'
      },
      secondLevel: {
        title: 'The Second Level Category',
        subtitle: 'Records Classification Code'
      },
      serialNumber: {
        title: 'File Serial Number',
        subtitle: 'Unique Number for Each File within Each Third Category',
        fontInfo: 'Font size 28'
      },
      year: {
        title: 'Calendar Year the File Created',
        fontInfo: 'Font size 20'
      }
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    pageContainer: 'f28-page-container',
    fixedLayout: 'f28-fixed-layout',
    headerWrapper: 'f28-header-wrapper',
    bodyWrapper: 'f28-body-wrapper',
    spineContainer: 'f28-spine-container',
    spineGraphic: 'f28-spine-graphic',
    spineSegment: 'f28-spine-segment',
    segment28: 'segment-28',
    segment20: 'segment-20',
    spineCircle: 'f28-spine-circle',
    innerCircle: 'f28-inner-circle',
    labelsContainer: 'f28-labels-container',
    labelBox: 'f28-label-box',
    boxTop: 'box-top',
    boxMid1: 'box-mid-1',
    boxMid2: 'box-mid-2',
    boxBottom: 'box-bottom',
    labelTitle: 'f28-label-title',
    labelSub: 'f28-label-sub',
    fontInfo: 'f28-font-info',
    bottomWarning: 'f28-bottom-warning',
    enWarning: 'f28-en-warning'
  }
},
// Form 29 - Document Release Form
'form-29': {
  id: 'form-29',
  name: 'Form 29 - Document Release Form',
  description: 'Document release and tracking form with receipt acknowledgment and obsolete document management across two pages',
  category: 'Document Control',
  categoryGroup: 'general',
  icon: '📤',
  priorityOptions: false,
  department: 'Quality Assurance',
  comingSoon: false,
  formNumber: 'OF/DG/029',
  pages: 2,
  
  // Form fields configuration based on the React component
  fields: [
    // Page 1: Quality Representative Section
    {
      id: 'to',
      label: 'To:',
      type: 'text',
      required: true,
      placeholder: 'Enter recipient name/department',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Page 1 - Quality Representative Section',
      order: 1,
      page: 1
    },
    
    // Receipt Documents Table
    {
      id: 'receiptDocuments',
      label: 'DOCUMENTS RECEIVED',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 3,
      maxRows: 20,
      addButtonText: 'Add Document',
      removeButtonText: 'Remove',
      fields: [
        {
          id: 'title',
          label: 'Document Title',
          type: 'text',
          required: true,
          placeholder: 'Enter document title',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          order: 1
        },
        {
          id: 'number',
          label: 'Document Number',
          type: 'text',
          required: true,
          placeholder: 'Document number',
          validation: {
            pattern: '^[A-Z]{2,4}-[0-9]{4}-[0-9]{3}$',
            maxLength: 20
          },
          order: 2
        },
        {
          id: 'issue',
          label: 'Issue Number',
          type: 'text',
          required: true,
          placeholder: 'Issue number',
          validation: {
            pattern: '^[0-9]+(\.[0-9]+)?$',
            maxLength: 10
          },
          order: 3
        },
        {
          id: 'copies',
          label: 'Number of copies',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
          placeholder: 'Copies',
          order: 4
        }
      ],
      section: 'Page 1 - Documents to be Acknowledged',
      order: 2,
      page: 1,
      instructions: 'Please acknowledge the receipt of the following document(s) and return these Forms together with the obsolete documents listed below to the Quality Manager.'
    },
    
    // Obsolete Documents Table
    {
      id: 'obsoleteDocuments',
      label: 'OBSOLETE DOCUMENTS TO BE RETURNED TO THE QUALITY MANAGER',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 4,
      maxRows: 20,
      addButtonText: 'Add Obsolete Document',
      removeButtonText: 'Remove',
      fields: [
        {
          id: 'title',
          label: 'Document Title',
          type: 'text',
          required: true,
          placeholder: 'Enter document title',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          order: 1
        },
        {
          id: 'number',
          label: 'Document Number',
          type: 'text',
          required: true,
          placeholder: 'Document number',
          validation: {
            pattern: '^[A-Z]{2,4}-[0-9]{4}-[0-9]{3}$',
            maxLength: 20
          },
          order: 2
        },
        {
          id: 'issue',
          label: 'Issue Number',
          type: 'text',
          required: true,
          placeholder: 'Issue number',
          validation: {
            pattern: '^[0-9]+(\.[0-9]+)?$',
            maxLength: 10
          },
          order: 3
        },
        {
          id: 'copies',
          label: 'Number of copies',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
          placeholder: 'Copies',
          order: 4
        },
        {
          id: 'holder',
          label: 'Document Holder',
          type: 'text',
          required: true,
          placeholder: 'Current holder name',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 5
        }
      ],
      section: 'Page 1 - Obsolete Documents',
      order: 3,
      page: 1
    },
    
    // Quality Representative Signature
    {
      id: 'qualityRepresentative',
      label: 'QUALITY REPRESENTATIVE SIGNATURE',
      type: 'group',
      fields: [
        {
          id: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          placeholder: 'Quality representative name',
          validation: {
            minLength: 5,
            maxLength: 100
          },
          order: 1
        },
        {
          id: 'signature',
          label: 'Signature',
          type: 'text',
          required: true,
          placeholder: 'Signature',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 2
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 3
        }
      ],
      section: 'Page 1 - Quality Representative',
      order: 4,
      page: 1
    },
    
    // Document Recipient Section
    {
      id: 'recipientNotes',
      label: 'Acknowledgment Notes',
      type: 'textarea',
      required: true,
      placeholder: 'Enter acknowledgment notes from recipient...',
      validation: {
        minLength: 20,
        maxLength: 500
      },
      rows: 3,
      section: 'Page 1 - Document Recipient',
      order: 5,
      page: 1
    },
    
    // Document Recipient Signature
    {
      id: 'documentRecipient',
      label: 'DOCUMENT RECIPIENT SIGNATURE',
      type: 'group',
      fields: [
        {
          id: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          placeholder: 'Recipient name',
          validation: {
            minLength: 5,
            maxLength: 100
          },
          order: 1
        },
        {
          id: 'signature',
          label: 'Signature',
          type: 'text',
          required: true,
          placeholder: 'Signature',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 2
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          validation: {
            minDateField: 'qualityRepresentative.date',
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 3
        }
      ],
      section: 'Page 1 - Document Recipient',
      order: 6,
      page: 1
    },
    
    // Page 2: Document Release Log
    {
      id: 'releaseLog',
      label: 'DOCUMENT RELEASE LOG',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 10,
      maxRows: 50,
      addButtonText: 'Add Log Entry',
      removeButtonText: 'Remove',
      fields: [
        {
          id: 'sn',
          label: 'S/N',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1
        },
        {
          id: 'title',
          label: 'Document Title',
          type: 'text',
          required: true,
          placeholder: 'Document title',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          order: 2
        },
        {
          id: 'docNo',
          label: 'Document Number',
          type: 'text',
          required: true,
          placeholder: 'Doc. No.',
          validation: {
            pattern: '^[A-Z]{2,4}-[0-9]{4}-[0-9]{3}$',
            maxLength: 20
          },
          order: 3
        },
        {
          id: 'issueNo',
          label: 'Issue Number',
          type: 'text',
          required: true,
          placeholder: 'Issue No.',
          validation: {
            pattern: '^[0-9]+(\.[0-9]+)?$',
            maxLength: 10
          },
          order: 4
        },
        {
          id: 'copyNo',
          label: 'Copy Number',
          type: 'text',
          required: true,
          placeholder: 'Copy No.',
          validation: {
            pattern: '^COPY-[0-9]{1,3}$|^[0-9]{1,3}$',
            maxLength: 10
          },
          order: 5
        },
        {
          id: 'date',
          label: 'Date Issued',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 6
        },
        {
          id: 'recipient',
          label: 'Name of the Recipient',
          type: 'text',
          required: true,
          placeholder: 'Recipient name',
          validation: {
            minLength: 5,
            maxLength: 100
          },
          order: 7
        },
        {
          id: 'sign',
          label: 'Sign',
          type: 'text',
          required: true,
          placeholder: 'Signature',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 8
        }
      ],
      section: 'Page 2 - Release Log',
      order: 1,
      page: 2
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '7 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx'],
    maxAttachmentSize: 10,
    multiPageForm: true,
    defaultNumberOfRows: {
      receiptDocuments: 3,
      obsoleteDocuments: 4,
      releaseLog: 10
    },
    maxNumberOfRows: {
      receiptDocuments: 20,
      obsoleteDocuments: 20,
      releaseLog: 50
    },
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresSignatures: true,
    requiresQualityManagerCopy: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Assurance Department',
    confidentiality: 'Internal Use Only',
    formType: 'Document Release',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 2 and Page 2 of 2',
    bilingualSupport: true,
    qualityControlForm: true,
    basedOnStandard: 'ISO 9001:2015'
  },
  
  // Workflow configuration (two-part workflow for two pages)
  workflow: {
    steps: [
      {
        id: 'page1_draft',
        name: 'Page 1 - Draft',
        role: 'quality_representative',
        action: 'save_draft_page1',
        page: 1
      },
      {
        id: 'page1_submitted',
        name: 'Page 1 - Submitted',
        role: 'quality_representative',
        action: 'submit_page1',
        page: 1
      },
      {
        id: 'recipient_review',
        name: 'Recipient Review',
        role: 'document_recipient',
        action: 'review_and_acknowledge',
        page: 1
      },
      {
        id: 'page1_completed',
        name: 'Page 1 - Completed',
        role: 'quality_manager',
        action: 'verify_page1',
        page: 1
      },
      {
        id: 'page2_draft',
        name: 'Page 2 - Draft',
        role: 'document_controller',
        action: 'save_draft_page2',
        page: 2
      },
      {
        id: 'page2_submitted',
        name: 'Page 2 - Submitted',
        role: 'document_controller',
        action: 'submit_page2',
        page: 2
      },
      {
        id: 'log_verification',
        name: 'Log Verification',
        role: 'quality_manager',
        action: 'verify_log',
        page: 2
      },
      {
        id: 'release_executed',
        name: 'Release Executed',
        role: 'distribution_officer',
        action: 'execute_release',
        page: 2
      },
      {
        id: 'completed',
        name: 'Completed',
        role: 'system',
        action: 'complete',
        page: 2
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive',
        page: 2
      }
    ],
    transitions: [
      { from: 'page1_draft', to: 'page1_submitted', condition: 'submitted_page1' },
      { from: 'page1_submitted', to: 'recipient_review', condition: 'assigned_to_recipient' },
      { from: 'recipient_review', to: 'page1_completed', condition: 'acknowledged' },
      { from: 'page1_completed', to: 'page2_draft', condition: 'page1_verified' },
      { from: 'page2_draft', to: 'page2_submitted', condition: 'submitted_page2' },
      { from: 'page2_submitted', to: 'log_verification', condition: 'requires_verification' },
      { from: 'log_verification', to: 'release_executed', condition: 'verified' },
      { from: 'release_executed', to: 'completed', condition: 'released' },
      { from: 'completed', to: 'archived', condition: '30_days_after_completion' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    multiPageWorkflow: true,
    page1MustCompleteBeforePage2: true,
    requiresRecipientAcknowledgment: true,
    maxAcknowledgmentTime: '7 days',
    autoArchiveDays: 30
  },
  
  // Default values
  defaultValues: {
    qualityRepresentative: {
      date: () => new Date().toISOString().split('T')[0]
    },
    documentRecipient: {
      date: () => new Date().toISOString().split('T')[0]
    },
    receiptDocuments: () => Array(3).fill(null).map(() => ({
      title: '',
      number: '',
      issue: '',
      copies: 1
    })),
    obsoleteDocuments: () => Array(4).fill(null).map(() => ({
      title: '',
      number: '',
      issue: '',
      copies: 1,
      holder: ''
    })),
    releaseLog: () => Array(10).fill(null).map((_, i) => ({
      sn: i + 1,
      title: '',
      docNo: '',
      issueNo: '',
      copyNo: '',
      date: new Date().toISOString().split('T')[0],
      recipient: '',
      sign: ''
    }))
  },
  
  // Validation rules specific to Form29
  validationRules: {
    documentNumberFormat: {
      rule: 'document_number_format',
      fields: ['receiptDocuments.number', 'obsoleteDocuments.number', 'releaseLog.docNo'],
      pattern: '^[A-Z]{2,4}-[0-9]{4}-[0-9]{3}$',
      message: 'Document number must be in format: XX-YYYY-NNN'
    },
    issueNumberFormat: {
      rule: 'issue_number_format',
      fields: ['receiptDocuments.issue', 'obsoleteDocuments.issue', 'releaseLog.issueNo'],
      pattern: '^[0-9]+(\.[0-9]+)?$',
      message: 'Issue number must be numeric (e.g., 1, 2.1, 3.0)'
    },
    copyNumberFormat: {
      rule: 'copy_number_format',
      field: 'releaseLog.copyNo',
      pattern: '^COPY-[0-9]{1,3}$|^[0-9]{1,3}$',
      message: 'Copy number must be like: COPY-001 or 001'
    },
    dateSequence: {
      rule: 'recipient_date_after_quality_date',
      fields: ['documentRecipient.date', 'qualityRepresentative.date'],
      message: 'Recipient date must be on or after quality representative date'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    releaseLog: {
      dependsOn: 'page1_completed',
      condition: (page1Status) => page1Status === 'completed',
      message: 'Page 2 (Release Log) can only be started after Page 1 is completed'
    },
    documentRecipient: {
      dependsOn: 'qualityRepresentative',
      condition: (qualityRep) => qualityRep && qualityRep.name && qualityRep.date,
      validation: 'recipient_cannot_be_same_as_quality_rep',
      message: 'Document recipient cannot be the same as quality representative'
    }
  },
  
  // Auto-calculation rules
  autoCalculations: {
    summary: {
      totalDocumentsReleased: 'count(receiptDocuments)',
      totalObsoleteDocuments: 'count(obsoleteDocuments)',
      totalLogEntries: 'count(releaseLog)',
      documentsPendingReturn: 'count(obsoleteDocuments) - count(obsoleteDocuments.filter(d => d.returned))',
      releaseSuccessRate: 'calculateReleaseRate(releaseLog)'
    }
  },
  
  // Document release specific properties
  documentReleaseProperties: {
    documentTypes: [
      'Policy',
      'Procedure',
      'Work Instruction',
      'Standard',
      'Form',
      'Template',
      'Guideline',
      'Manual',
      'Report',
      'Specification'
    ],
    releaseMethods: [
      'Physical Copy',
      'Email',
      'Shared Drive',
      'Document Management System',
      'Printed Copy',
      'Digital Repository'
    ],
    recipientTypes: [
      'Internal Department',
      'External Organization',
      'Individual Employee',
      'Management',
      'Contractor',
      'Supplier',
      'Regulatory Body'
    ],
    acknowledgmentStatuses: [
      'Pending',
      'Acknowledged',
      'Partially Acknowledged',
      'Rejected',
      'Escalated'
    ],
    obsoleteHandlingMethods: [
      'Return to Quality',
      'Destroy with Witness',
      'Archive',
      'Retain for Reference',
      'Convert to Digital'
    ]
  },
  
  // Quality control checks
  qualityChecks: {
    versionControl: true,
    obsoleteDocumentTracking: true,
    recipientVerification: true,
    signatureValidation: true,
    completenessCheck: true,
    complianceCheck: true,
    crossReferenceValidation: true
  },
  
  // Notification settings
  notifications: {
    toQualityRepresentative: {
      methods: ['email', 'system_notification'],
      events: ['page1_submitted', 'recipient_acknowledged', 'page1_completed']
    },
    toDocumentRecipient: {
      methods: ['email', 'system_notification'],
      events: ['documents_assigned', 'acknowledgment_required', 'reminder_3_days']
    },
    toQualityManager: {
      methods: ['email', 'report'],
      events: ['page1_ready_for_verification', 'obsolete_documents_received', 'release_summary']
    },
    toDocumentController: {
      methods: ['email', 'system_notification'],
      events: ['page1_completed', 'release_log_ready', 'distribution_completed']
    },
    toDistributionOfficer: {
      methods: ['email', 'system_notification'],
      events: ['release_authorized', 'distribution_assigned', 'confirmation_required']
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['receiptDocuments', 'obsoleteDocuments', 'qualityRepresentative', 'documentRecipient', 'releaseLog'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackDocumentVersions: true,
    trackObsoleteDocumentReturns: true,
    trackReleaseHistory: true,
    trackRecipientAcknowledgments: true,
    versionHistory: true,
    pageNavigationTracking: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'release_summary_report',
      'obsolete_document_tracking',
      'recipient_acknowledgment_status',
      'distribution_log_analysis',
      'compliance_report'
    ],
    includeMetrics: true,
    metrics: [
      'release_volume',
      'acknowledgment_rate',
      'obsolete_return_rate',
      'average_release_time',
      'compliance_rate',
      'document_version_accuracy'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'timeline', 'heatmap'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'daily_release_summary',
      'weekly_acknowledgment_report',
      'monthly_compliance_analysis',
      'quarterly_obsolete_document_review'
    ],
    dashboardWidgets: [
      'release_trend',
      'acknowledgment_status',
      'top_documents_released',
      'obsolete_document_pending',
      'recipient_compliance'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm12: {
      masterListIntegration: true,
      documentValidation: true,
      versionControl: true
    },
    withForm27: {
      distributionListLink: true,
      documentCrossReference: true
    },
    withForm8: {
      fileClosureIntegration: true,
      documentLifecycleTracking: true
    },
    withForm28: {
      fileCodingIntegration: true,
      documentIdentification: true
    },
    withQualityManagement: {
      qualityMetrics: true,
      auditTrail: true,
      complianceMonitoring: true
    },
    withDocumentManagement: {
      documentRepository: true,
      versionHistory: true,
      accessControl: true
    }
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀሙ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'DOCUMENT RELEASE FORM',
      documentNumber: 'OF/DG/029',
      issueNumber: '1',
      page1: 'Page 1 of 2',
      page2: 'Page 2 of 2'
    },
    sectionTitles: {
      qualityRepSection: 'PART 1: TO BE COMPLETED BY THE QUALITY REPRESENTATIVE',
      obsoleteDocuments: 'OBSOLETE DOCUMENTS TO BE RETURNED TO THE QUALITY MANAGER',
      recipientSection: 'TO BE COMPLETED BY THE DOCUMENT RECIPIENT'
    },
    instructions: {
      receiptAcknowledgment: 'Please acknowledge the receipt of the following document(s) and return these Forms together with the obsolete documents listed below to the Quality Manager.'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    container: 'f29-container',
    fixedLayout: 'f29-fixed-layout',
    pageContent: 'f29-page-content',
    body: 'f29-body',
    sectionTitle: 'f29-section-title',
    toSection: 'f29-to-section',
    fullUnderline: 'f29-full-underline',
    instruction: 'f29-instruction',
    table: 'f29-table',
    logTable: 'f29-log-table',
    signatureGrid: 'f29-signature-grid',
    sigBox: 'f29-sig-box',
    notesArea: 'f29-notes-area',
    standardWarning: 'f29-standard-warning',
    navFooter: 'f29-nav-footer',
    navBtn: 'f29-nav-btn',
    nextBtn: 'f29-next-btn'
  }
},
// Form 30 - Document/Record Disposal Form
'form-30': {
  id: 'form-30',
  name: 'Form 30 - Document/Record Disposal Form',
  description: 'Document and record disposal request form with detailed justification, disposal methods, and approval workflow across two pages',
  category: 'Records Management',
  categoryGroup: 'general',
  icon: '🗑️',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/030',
  pages: 2,
  
  // Form fields configuration based on the React component
  fields: [
    // Disposal List Table
    {
      id: 'disposalList',
      label: 'DOCUMENTS/RECORDS FOR DISPOSAL',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 7,
      maxRows: 50,
      addButtonText: 'Add Document for Disposal',
      removeButtonText: 'Remove',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'S/N',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1,
          width: '50px'
        },
        {
          id: 'title',
          label: 'Title of the Document/Record',
          type: 'text',
          required: true,
          placeholder: 'Enter document/record title',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          order: 2,
          width: '30%'
        },
        {
          id: 'id',
          label: 'Document/Records ID',
          type: 'text',
          required: true,
          placeholder: 'Document/Record ID',
          validation: {
            minLength: 3,
            maxLength: 50
          },
          order: 3,
          width: '15%'
        },
        {
          id: 'volume',
          label: 'File Volume No.',
          type: 'text',
          required: true,
          placeholder: 'Volume number',
          validation: {
            pattern: '^VOL-[0-9]{1,3}$|^[0-9]{1,3}$',
            maxLength: 10
          },
          order: 4,
          width: '10%'
        },
        {
          id: 'pages',
          label: 'No. of Pages',
          type: 'number',
          required: true,
          min: 1,
          max: 9999,
          placeholder: 'Number of pages',
          order: 5,
          width: '10%'
        },
        {
          id: 'method',
          label: 'Method of Disposal',
          type: 'select',
          required: true,
          options: [
            { value: 'shredding', label: 'Shredding' },
            { value: 'incineration', label: 'Incineration' },
            { value: 'recycling', label: 'Recycling' },
            { value: 'secure_delete', label: 'Secure Digital Deletion' },
            { value: 'archival', label: 'Archival (Temporary)' },
            { value: 'return_to_owner', label: 'Return to Owner' },
            { value: 'confidential_destruction', label: 'Confidential Destruction' },
            { value: 'other', label: 'Other' }
          ],
          order: 6,
          width: '15%'
        }
      ],
      section: 'Page 1 - Disposal Items',
      order: 1,
      page: 1,
      instructions: 'List all documents and records to be disposed'
    },
    
    // Disposal Justification
    {
      id: 'justification',
      label: 'Disposal Justification',
      type: 'textarea',
      required: true,
      placeholder: 'Provide detailed justification for disposal...',
      validation: {
        minLength: 50,
        maxLength: 1000
      },
      rows: 6,
      section: 'Page 1 - Justification',
      order: 2,
      page: 1,
      helpText: 'Explain why these documents need to be disposed (e.g., retention period expired, obsolete, duplicate, etc.)'
    },
    
    // Requester Information
    {
      id: 'requester',
      label: 'REQUESTER INFORMATION',
      type: 'group',
      fields: [
        {
          id: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          placeholder: 'Requester full name',
          validation: {
            minLength: 5,
            maxLength: 100
          },
          order: 1
        },
        {
          id: 'designation',
          label: 'Designation',
          type: 'text',
          required: true,
          placeholder: 'Position/Title',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 2
        },
        {
          id: 'signature',
          label: 'Signature',
          type: 'text',
          required: true,
          placeholder: 'Signature',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 3
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 4
        }
      ],
      section: 'Page 1 - Requester Details',
      order: 3,
      page: 1
    },
    
    // Page 2: Approval Section
    {
      id: 'departmentHeadApproval',
      label: 'DEPARTMENT HEAD APPROVAL',
      type: 'group',
      fields: [
        {
          id: 'recommendation',
          label: 'Recommendation',
          type: 'select',
          required: true,
          options: [
            { value: 'approved', label: 'Approve for Disposal' },
            { value: 'approved_with_conditions', label: 'Approve with Conditions' },
            { value: 'rejected', label: 'Reject' },
            { value: 'return_for_revision', label: 'Return for Revision' }
          ],
          order: 1
        },
        {
          id: 'comments',
          label: 'Comments',
          type: 'textarea',
          required: false,
          placeholder: 'Enter comments or conditions...',
          validation: {
            maxLength: 500
          },
          rows: 3,
          order: 2
        },
        {
          id: 'name',
          label: 'Department Head Name',
          type: 'text',
          required: true,
          placeholder: 'Department head name',
          validation: {
            minLength: 5,
            maxLength: 100
          },
          order: 3
        },
        {
          id: 'signature',
          label: 'Signature',
          type: 'text',
          required: true,
          placeholder: 'Signature',
          order: 4
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          validation: {
            minDateField: 'requester.date',
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 5
        }
      ],
      section: 'Page 2 - Department Head',
      order: 1,
      page: 2
    },
    
    // Records Manager Approval
    {
      id: 'recordsManagerApproval',
      label: 'RECORDS MANAGER APPROVAL',
      type: 'group',
      fields: [
        {
          id: 'review',
          label: 'Records Review',
          type: 'select',
          required: true,
          options: [
            { value: 'retention_compliant', label: 'Retention Period Compliant' },
            { value: 'legal_clearance_obtained', label: 'Legal Clearance Obtained' },
            { value: 'requires_legal_review', label: 'Requires Legal Review' },
            { value: 'not_for_disposal', label: 'Not for Disposal' }
          ],
          order: 1
        },
        {
          id: 'legalClearance',
          label: 'Legal Clearance Reference',
          type: 'text',
          required: false,
          placeholder: 'Legal clearance reference number',
          validation: {
            pattern: '^LC-[0-9]{4}-[0-9]{3}$',
            maxLength: 20
          },
          order: 2
        },
        {
          id: 'name',
          label: 'Records Manager Name',
          type: 'text',
          required: true,
          placeholder: 'Records manager name',
          order: 3
        },
        {
          id: 'signature',
          label: 'Signature',
          type: 'text',
          required: true,
          placeholder: 'Signature',
          order: 4
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          validation: {
            minDateField: 'departmentHeadApproval.date',
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 5
        }
      ],
      section: 'Page 2 - Records Manager',
      order: 2,
      page: 2
    },
    
    // Quality Manager Final Approval
    {
      id: 'qualityManagerApproval',
      label: 'QUALITY MANAGER FINAL APPROVAL',
      type: 'group',
      fields: [
        {
          id: 'disposalAuthorization',
          label: 'Disposal Authorization',
          type: 'select',
          required: true,
          options: [
            { value: 'authorized', label: 'Authorized for Disposal' },
            { value: 'authorized_with_supervision', label: 'Authorized with Supervision' },
            { value: 'not_authorized', label: 'Not Authorized' },
            { value: 'hold_for_audit', label: 'Hold for Audit' }
          ],
          order: 1
        },
        {
          id: 'disposalInstructions',
          label: 'Disposal Instructions',
          type: 'textarea',
          required: false,
          placeholder: 'Specific disposal instructions...',
          validation: {
            maxLength: 300
          },
          rows: 2,
          order: 2
        },
        {
          id: 'name',
          label: 'Quality Manager Name',
          type: 'text',
          required: true,
          placeholder: 'Quality manager name',
          order: 3
        },
        {
          id: 'signature',
          label: 'Signature',
          type: 'text',
          required: true,
          placeholder: 'Signature',
          order: 4
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          validation: {
            minDateField: 'recordsManagerApproval.date',
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 5
        }
      ],
      section: 'Page 2 - Quality Manager',
      order: 3,
      page: 2
    },
    
    // Disposal Execution (for tracking after approval)
    {
      id: 'disposalExecution',
      label: 'DISPOSAL EXECUTION',
      type: 'group',
      fields: [
        {
          id: 'executionDate',
          label: 'Execution Date',
          type: 'date',
          required: false,
          validation: {
            minDateField: 'qualityManagerApproval.date',
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 1
        },
        {
          id: 'executedBy',
          label: 'Executed By',
          type: 'text',
          required: false,
          placeholder: 'Person who executed disposal',
          order: 2
        },
        {
          id: 'witness',
          label: 'Witness',
          type: 'text',
          required: false,
          placeholder: 'Witness name',
          order: 3
        },
        {
          id: 'certificateNumber',
          label: 'Disposal Certificate Number',
          type: 'text',
          required: false,
          placeholder: 'Disposal certificate number',
          validation: {
            pattern: '^DC-[0-9]{4}-[0-9]{3}$'
          },
          order: 4
        }
      ],
      section: 'Page 2 - Disposal Execution',
      order: 4,
      page: 2,
      readOnlyUntil: 'qualityManagerApproval.date'
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level3',
    retentionPeriod: '10 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.jpg', '.png'],
    maxAttachmentSize: 10,
    multiPageForm: true,
    defaultNumberOfRows: 7,
    maxNumberOfRows: 50,
    requiresMultipleApprovals: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresLegalClearance: true,
    requiresWitness: true,
    generateDisposalCertificate: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Records Management Department',
    confidentiality: 'Confidential',
    formType: 'Document Disposal',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 2 and Page 2 of 2',
    bilingualSupport: true,
    basedOnStandard: 'ISO 15489-1:2016',
    legalCompliance: 'Required',
    auditTrail: 'Mandatory',
    disposalTracking: 'Comprehensive'
  },
  
  // Workflow configuration (two-part approval workflow)
  workflow: {
    steps: [
      {
        id: 'page1_draft',
        name: 'Page 1 - Draft',
        role: 'requester',
        action: 'save_draft_page1',
        page: 1
      },
      {
        id: 'page1_submitted',
        name: 'Page 1 - Submitted',
        role: 'requester',
        action: 'submit_page1',
        page: 1
      },
      {
        id: 'department_head_review',
        name: 'Department Head Review',
        role: 'department_head',
        action: 'review',
        page: 1
      },
      {
        id: 'records_manager_review',
        name: 'Records Manager Review',
        role: 'records_manager',
        action: 'review_compliance',
        page: 2
      },
      {
        id: 'legal_review',
        name: 'Legal Review',
        role: 'legal_officer',
        action: 'legal_clearance',
        optional: true,
        page: 2
      },
      {
        id: 'quality_manager_approval',
        name: 'Quality Manager Approval',
        role: 'quality_manager',
        action: 'final_approval',
        page: 2
      },
      {
        id: 'disposal_scheduled',
        name: 'Disposal Scheduled',
        role: 'disposal_coordinator',
        action: 'schedule',
        page: 2
      },
      {
        id: 'disposal_executed',
        name: 'Disposal Executed',
        role: 'disposal_team',
        action: 'execute',
        page: 2
      },
      {
        id: 'certificate_issued',
        name: 'Certificate Issued',
        role: 'quality_manager',
        action: 'issue_certificate',
        page: 2
      },
      {
        id: 'audit_trail_completed',
        name: 'Audit Trail Completed',
        role: 'auditor',
        action: 'complete_audit',
        page: 2
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'archivist',
        action: 'archive',
        page: 2
      }
    ],
    transitions: [
      { from: 'page1_draft', to: 'page1_submitted', condition: 'submitted_page1' },
      { from: 'page1_submitted', to: 'department_head_review', condition: 'auto' },
      { from: 'department_head_review', to: 'records_manager_review', condition: 'approved' },
      { from: 'records_manager_review', to: 'legal_review', condition: 'requires_legal' },
      { from: 'records_manager_review', to: 'quality_manager_approval', condition: 'compliant' },
      { from: 'legal_review', to: 'quality_manager_approval', condition: 'cleared' },
      { from: 'quality_manager_approval', to: 'disposal_scheduled', condition: 'authorized' },
      { from: 'disposal_scheduled', to: 'disposal_executed', condition: 'scheduled' },
      { from: 'disposal_executed', to: 'certificate_issued', condition: 'completed' },
      { from: 'certificate_issued', to: 'audit_trail_completed', condition: 'verified' },
      { from: 'audit_trail_completed', to: 'archived', condition: 'audit_completed' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    multiPageWorkflow: true,
    legalClearanceRequired: false, // Conditionally required
    requiresWitness: true,
    requiresCertificate: true,
    retentionPeriodCheck: true,
    autoArchiveDays: 365
  },
  
  // Default values
  defaultValues: {
    disposalList: () => Array(7).fill(null).map((_, i) => ({
      sn: i + 1,
      title: '',
      id: '',
      volume: '',
      pages: 1,
      method: 'shredding'
    })),
    requester: {
      date: () => new Date().toISOString().split('T')[0]
    },
    justification: ''
  },
  
  // Validation rules specific to Form30
  validationRules: {
    volumeNumberFormat: {
      rule: 'volume_number_format',
      field: 'disposalList.volume',
      pattern: '^VOL-[0-9]{1,3}$|^[0-9]{1,3}$',
      message: 'Volume number should be like: VOL-001 or 001'
    },
    documentIdFormat: {
      rule: 'document_id_format',
      field: 'disposalList.id',
      pattern: '^[A-Z]{2,4}-[0-9]{4,6}-[A-Z0-9]{1,3}$',
      message: 'Document ID should be in format: XX-YYYY-NN'
    },
    justificationMinimum: {
      rule: 'minimum_length',
      field: 'justification',
      length: 50,
      message: 'Justification must be at least 50 characters'
    },
    dateSequence: {
      rule: 'approval_date_sequence',
      fields: ['departmentHeadApproval.date', 'recordsManagerApproval.date', 'qualityManagerApproval.date'],
      message: 'Approval dates must be in chronological order'
    },
    retentionPeriodCheck: {
      rule: 'retention_period_compliance',
      dependsOn: 'disposalList',
      message: 'Documents must have completed their retention period before disposal'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    legalClearance: {
      dependsOn: 'recordsManagerApproval.review',
      condition: (review) => review === 'requires_legal_review',
      required: true,
      message: 'Legal clearance is required when records manager indicates legal review needed'
    },
    disposalExecution: {
      dependsOn: 'qualityManagerApproval.disposalAuthorization',
      condition: (authorization) => authorization === 'authorized' || authorization === 'authorized_with_supervision',
      required: true,
      message: 'Disposal execution details required when authorized'
    }
  },
  
  // Disposal methods and categories
  disposalProperties: {
    methods: {
      shredding: {
        description: 'Physical shredding of paper documents',
        securityLevel: 'High',
        environmentalImpact: 'Low',
        cost: 'Medium',
        certificateRequired: true
      },
      incineration: {
        description: 'Complete destruction by burning',
        securityLevel: 'Very High',
        environmentalImpact: 'High',
        cost: 'High',
        certificateRequired: true
      },
      recycling: {
        description: 'Secure recycling of materials',
        securityLevel: 'Medium',
        environmentalImpact: 'Very Low',
        cost: 'Low',
        certificateRequired: false
      },
      secure_delete: {
        description: 'Secure digital file deletion',
        securityLevel: 'High',
        environmentalImpact: 'Very Low',
        cost: 'Low',
        certificateRequired: true
      }
    },
    categories: [
      'Confidential Documents',
      'Financial Records',
      'Personnel Files',
      'Legal Documents',
      'Technical Documents',
      'Administrative Records',
      'Project Files',
      'Quality Records',
      'Obsolete Documents',
      'Duplicate Copies'
    ],
    retentionPeriods: [
      '1 Year',
      '3 Years',
      '5 Years',
      '7 Years',
      '10 Years',
      'Permanent',
      'Until Obsolete',
      'Project Duration + 2 Years'
    ]
  },
  
  // Legal and compliance requirements
  complianceRequirements: {
    legalClearance: true,
    dataProtectionCompliance: true,
    privacyLawCompliance: true,
    environmentalRegulations: true,
    auditTrailRequirements: true,
    witnessRequirements: true,
    certificateIssuance: true,
    archivalBackup: true
  },
  
  // Notification settings
  notifications: {
    toRequester: {
      methods: ['email', 'system_notification'],
      events: ['submission_confirmation', 'approval_status_update', 'disposal_scheduled', 'certificate_issued']
    },
    toDepartmentHead: {
      methods: ['email', 'system_notification'],
      events: ['review_assigned', 'reminder_3_days', 'approved']
    },
    toRecordsManager: {
      methods: ['email', 'system_notification'],
      events: ['compliance_review_assigned', 'legal_review_required', 'retention_check_completed']
    },
    toLegalOfficer: {
      methods: ['email'],
      events: ['legal_review_requested', 'clearance_required']
    },
    toQualityManager: {
      methods: ['email', 'report'],
      events: ['final_approval_required', 'disposal_authorized', 'certificate_ready']
    },
    toDisposalTeam: {
      methods: ['email', 'work_order'],
      events: ['disposal_scheduled', 'execution_instructions', 'completion_confirmation']
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['disposalList', 'justification', 'allApprovals', 'disposalExecution'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackDocumentHistory: true,
    trackApprovalChain: true,
    trackDisposalExecution: true,
    trackCertificateIssuance: true,
    versionHistory: true,
    complianceLog: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'disposal_request_summary',
      'approval_chain_report',
      'disposal_certificate',
      'compliance_audit_report',
      'environmental_impact_report'
    ],
    includeMetrics: true,
    metrics: [
      'disposal_volume',
      'approval_timeline',
      'compliance_rate',
      'certificate_issuance_rate',
      'environmental_impact_score',
      'cost_analysis'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'timeline', 'gauge'],
    exportFormats: ['pdf', 'excel', 'csv', 'certificate_pdf'],
    scheduledReports: [
      'weekly_disposal_summary',
      'monthly_compliance_report',
      'quarterly_environmental_report',
      'annual_audit_summary'
    ],
    dashboardWidgets: [
      'disposal_trend',
      'approval_pending',
      'compliance_status',
      'method_distribution',
      'department_breakdown'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm8: {
      fileClosureIntegration: true,
      lifecycleTracking: true
    },
    withForm12: {
      masterListReference: true,
      documentValidation: true
    },
    withForm23: {
      recordManagementLink: true,
      classificationReference: true
    },
    withForm28: {
      fileCodingSystem: true,
      identificationValidation: true
    },
    withLegalSystem: {
      complianceCheck: true,
      clearanceValidation: true
    },
    withEnvironmentalSystem: {
      impactAssessment: true,
      sustainabilityTracking: true
    }
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀሙ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'DOCUMENT/RECORD DISPOSAL FORM',
      documentNumber: 'OF/DG/030',
      issueNumber: '1',
      page1: 'Page 1 of 2',
      page2: 'Page 2 of 2'
    },
    sectionHeadings: {
      part1: 'Part 1: To be Completed by the Requester'
    },
    tableHeaders: {
      sn: 'S/N',
      title: 'Title of the Document/Record',
      id: 'Document/Records ID',
      volume: 'File Volume No.',
      pages: 'No. of Pages',
      method: 'Method of Disposal'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    documentContainer: 'f30-document-container',
    masterLayout: 'f30-master-layout',
    documentBody: 'f30-document-body',
    sectionHeading: 'f30-section-heading',
    mainTable: 'f30-main-table',
    justificationBox: 'f30-justification-box',
    signatureSection: 'f30-signature-section',
    sigLabel: 'f30-sig-label',
    sigDetails: 'f30-sig-details',
    sigRow: 'f30-sig-row',
    inputGroup: 'f30-input-group',
    borderLeft: 'border-left',
    borderTop: 'border-top',
    standardWarning: 'f30-standard-warning',
    footerWrapper: 'f30-footer-wrapper'
  }
},
// Form 31 - Internal and External Communication Work Plan
'form-31': {
  id: 'form-31',
  name: 'Form 31 - Internal and External Communication Work Plan',
  description: 'Comprehensive communication planning form for both internal and external stakeholders with detailed audience targeting and communication methods',
  category: 'Communication',
  categoryGroup: 'general',
  icon: '📢',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/031',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Communication Plan Entries Table
    {
      id: 'planEntries',
      label: 'COMMUNICATION WORK PLAN ENTRIES',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 25,
      maxRows: 100,
      addButtonText: 'Add Communication Plan Entry',
      removeButtonText: 'Remove Entry',
      showRemoveButton: true,
      fields: [
        {
          id: 'targetAudience',
          label: 'Target Audience',
          type: 'textarea',
          required: true,
          placeholder: 'Describe target audience (e.g., Management Team, Department Heads, Customers, Suppliers)',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 1,
          width: '20%'
        },
        {
          id: 'whatToCommunicate',
          label: 'What to Communicate',
          type: 'textarea',
          required: true,
          placeholder: 'Content/message to communicate (e.g., Policy changes, Updates, Announcements, Reports)',
          validation: {
            minLength: 5,
            maxLength: 300
          },
          rows: 2,
          order: 2,
          width: '25%'
        },
        {
          id: 'modeOfCommunication',
          label: 'Mode of Communication',
          type: 'textarea',
          required: true,
          placeholder: 'Communication method (e.g., Email, Meeting, Newsletter, Social Media, Report)',
          validation: {
            minLength: 3,
            maxLength: 150
          },
          rows: 2,
          order: 3,
          width: '20%'
        },
        {
          id: 'when',
          label: 'When',
          type: 'textarea',
          required: true,
          placeholder: 'Timeline/frequency (e.g., Weekly, Monthly, Q1 2024, Before Project Start)',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          rows: 2,
          order: 4,
          width: '15%'
        },
        {
          id: 'responsibility',
          label: 'Responsibility',
          type: 'textarea',
          required: true,
          placeholder: 'Person/team responsible (e.g., Communication Officer, Department Head, Project Manager)',
          validation: {
            minLength: 3,
            maxLength: 150
          },
          rows: 2,
          order: 5,
          width: '20%'
        }
      ],
      section: 'Communication Plan',
      order: 1,
      page: 1,
      instructions: 'Complete the communication work plan with target audience, message, method, timeline, and responsible parties'
    },
    
    // Additional Plan Information
    {
      id: 'planOverview',
      label: 'Communication Plan Overview',
      type: 'textarea',
      required: false,
      placeholder: 'Provide overall objectives and strategy for this communication plan...',
      validation: {
        maxLength: 500
      },
      rows: 4,
      section: 'Plan Overview',
      order: 2,
      page: 1
    },
    {
      id: 'communicationObjectives',
      label: 'Primary Communication Objectives',
      type: 'textarea',
      required: false,
      placeholder: 'List key communication objectives...',
      validation: {
        maxLength: 400
      },
      rows: 3,
      section: 'Plan Overview',
      order: 3,
      page: 1
    },
    {
      id: 'successMetrics',
      label: 'Success Metrics/KPIs',
      type: 'textarea',
      required: false,
      placeholder: 'How will success be measured? (e.g., Response rate, Engagement metrics, Feedback scores)',
      validation: {
        maxLength: 300
      },
      rows: 2,
      section: 'Plan Overview',
      order: 4,
      page: 1
    },
    {
      id: 'budget',
      label: 'Communication Budget',
      type: 'text',
      required: false,
      placeholder: 'Estimated budget for communication activities',
      validation: {
        pattern: '^[0-9,]+$',
        maxLength: 50
      },
      section: 'Plan Overview',
      order: 5,
      page: 1
    },
    {
      id: 'approvalRequired',
      label: 'Approval Required From',
      type: 'select',
      required: false,
      options: [
        { value: 'department_head', label: 'Department Head' },
        { value: 'communication_manager', label: 'Communication Manager' },
        { value: 'senior_management', label: 'Senior Management' },
        { value: 'quality_manager', label: 'Quality Manager' },
        { value: 'multiple', label: 'Multiple Approvers' },
        { value: 'none', label: 'No Approval Required' }
      ],
      section: 'Plan Overview',
      order: 6,
      page: 1
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '3 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 25,
    maxNumberOfRows: 100,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresCommunicationManagerReview: true,
    autoNumberRows: false,
    canExportToCalendar: true,
    canGenerateReport: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Communication Department',
    confidentiality: 'Internal Use Only',
    formType: 'Communication Plan',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    bilingualSupport: true,
    communicationStandard: true,
    basedOnStandard: 'ISO 9001:2015 (Clause 7.4)',
    strategicPlanningTool: true,
    stakeholderManagement: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'communication_officer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'communication_officer',
        action: 'submit'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'communication_manager_review',
        name: 'Communication Manager Review',
        role: 'communication_manager',
        action: 'review_strategy'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'senior_manager',
        action: 'approve'
      },
      {
        id: 'execution',
        name: 'In Execution',
        role: 'communication_team',
        action: 'execute'
      },
      {
        id: 'monitoring',
        name: 'Monitoring',
        role: 'communication_coordinator',
        action: 'monitor'
      },
      {
        id: 'review',
        name: 'Periodic Review',
        role: 'communication_manager',
        action: 'review_performance'
      },
      {
        id: 'completed',
        name: 'Completed',
        role: 'system',
        action: 'close'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_review', condition: 'auto' },
      { from: 'department_review', to: 'communication_manager_review', condition: 'approved' },
      { from: 'communication_manager_review', to: 'management_approval', condition: 'strategy_approved' },
      { from: 'management_approval', to: 'execution', condition: 'approved' },
      { from: 'execution', to: 'monitoring', condition: 'execution_started' },
      { from: 'monitoring', to: 'review', condition: 'periodic_review_due' },
      { from: 'review', to: 'completed', condition: 'plan_completed' },
      { from: 'completed', to: 'archived', condition: '90_days_after_completion' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    executionPeriod: 'Variable',
    reviewFrequency: 'Quarterly',
    performanceTracking: true,
    stakeholderFeedback: true
  },
  
  // Default values
  defaultValues: {
    planEntries: () => Array(25).fill(null).map(() => ({
      targetAudience: '',
      whatToCommunicate: '',
      modeOfCommunication: '',
      when: '',
      responsibility: ''
    })),
    approvalRequired: 'department_head'
  },
  
  // Predefined options for dropdown suggestions
  predefinedOptions: {
    targetAudience: [
      'Senior Management',
      'Department Heads',
      'All Employees',
      'Project Teams',
      'Quality Team',
      'IT Department',
      'Finance Department',
      'HR Department',
      'Customers',
      'Suppliers/Vendors',
      'Regulatory Bodies',
      'Board of Directors',
      'Stakeholders',
      'Public/Community',
      'Media'
    ],
    whatToCommunicate: [
      'Policy Changes',
      'Procedure Updates',
      'Management Decisions',
      'Meeting Minutes',
      'Performance Reports',
      'Quality Metrics',
      'Project Updates',
      'Safety Alerts',
      'Training Opportunities',
      'Organizational Changes',
      'New Initiatives',
      'Emergency Procedures',
      'Compliance Requirements',
      'Customer Feedback',
      'Industry Updates'
    ],
    modeOfCommunication: [
      'Email',
      'Newsletter',
      'Intranet',
      'Team Meeting',
      'Department Meeting',
      'Company-wide Meeting',
      'Video Conference',
      'Phone Call',
      'Official Memo',
      'Report',
      'Presentation',
      'Training Session',
      'Social Media',
      'Press Release',
      'Notice Board',
      'SMS/Text Message'
    ],
    when: [
      'Immediately',
      'Weekly',
      'Bi-weekly',
      'Monthly',
      'Quarterly',
      'Annually',
      'Before Project Start',
      'During Project',
      'After Project Completion',
      'As Needed',
      'On Specific Date',
      'During Training',
      'Upon Completion',
      'When Available'
    ],
    responsibility: [
      'Communication Officer',
      'Department Head',
      'Project Manager',
      'Quality Manager',
      'HR Manager',
      'IT Manager',
      'Marketing Manager',
      'Operations Manager',
      'Safety Officer',
      'Team Lead',
      'Supervisor',
      'Coordinator',
      'Administrator',
      'Executive Assistant'
    ]
  },
  
  // Validation rules specific to Form31
  validationRules: {
    minimumEntries: {
      rule: 'minimum_items',
      field: 'planEntries',
      min: 5,
      message: 'At least 5 communication plan entries are required'
    },
    audienceSpecificity: {
      rule: 'audience_specificity',
      field: 'planEntries.targetAudience',
      message: 'Target audience must be specific and clearly defined'
    },
    timelineClarity: {
      rule: 'timeline_clarity',
      field: 'planEntries.when',
      message: 'Timeline/When field must include specific dates or frequencies'
    },
    responsibilityClarity: {
      rule: 'responsibility_clarity',
      field: 'planEntries.responsibility',
      message: 'Responsibility must specify a person, team, or role'
    }
  },
  
  // Communication plan specific properties
  communicationProperties: {
    planTypes: [
      'Annual Communication Plan',
      'Project Communication Plan',
      'Crisis Communication Plan',
      'Change Management Communication',
      'Stakeholder Engagement Plan',
      'Internal Communication Plan',
      'External Communication Plan',
      'Digital Communication Strategy',
      'Employee Engagement Plan',
      'Customer Communication Plan'
    ],
    communicationChannels: {
      internal: ['Email', 'Intranet', 'Meetings', 'Newsletters', 'Notice Boards', 'Internal Social Media'],
      external: ['Email', 'Website', 'Social Media', 'Press Releases', 'Reports', 'Presentations', 'News Media'],
      digital: ['Email', 'Social Media', 'Website', 'Mobile App', 'Video Conferencing', 'Webinars'],
      traditional: ['Meetings', 'Phone Calls', 'Letters', 'Printed Materials', 'Face-to-Face']
    },
    measurementMetrics: [
      'Open Rate',
      'Response Rate',
      'Engagement Rate',
      'Feedback Score',
      'Attendance Rate',
      'Understanding Level',
      'Action Completion',
      'Satisfaction Score',
      'Reach/Impressions',
      'Conversion Rate'
    ],
    frequencyOptions: [
      'Daily',
      'Weekly',
      'Bi-weekly',
      'Monthly',
      'Quarterly',
      'Semi-annually',
      'Annually',
      'Event-based',
      'As Needed',
      'Continuous'
    ]
  },
  
  // Strategic communication framework
  strategicFramework: {
    objectives: [
      'Inform',
      'Educate',
      'Engage',
      'Motivate',
      'Align',
      'Support Change',
      'Build Trust',
      'Enhance Collaboration',
      'Improve Performance',
      'Ensure Compliance'
    ],
    targetGroups: [
      'Leadership',
      'Management',
      'Employees',
      'Customers',
      'Suppliers',
      'Regulators',
      'Investors',
      'Community',
      'Media'
    ],
    successFactors: [
      'Clarity of Message',
      'Timeliness',
      'Relevance to Audience',
      'Appropriate Channel',
      'Consistency',
      'Feedback Mechanism',
      'Measurement System',
      'Continuous Improvement'
    ]
  },
  
  // Notification and reminder system
  notifications: {
    toCommunicationTeam: {
      methods: ['email', 'system_notification'],
      events: ['new_plan_created', 'approval_required', 'execution_reminder', 'review_due']
    },
    toResponsibleParties: {
      methods: ['email', 'calendar_invite'],
      events: ['task_assigned', 'deadline_approaching', 'completion_required', 'feedback_requested']
    },
    toManagement: {
      methods: ['email', 'report'],
      events: ['plan_approved', 'periodic_report', 'performance_update', 'exception_alert']
    },
    toStakeholders: {
      methods: ['email', 'newsletter'],
      events: ['communication_scheduled', 'important_update', 'feedback_opportunity'],
      optional: true
    },
    reminders: [
      { daysBefore: 7, target: 'upcoming_communications', action: 'prepare_materials' },
      { daysBefore: 1, target: 'communication_due', action: 'send_reminder' },
      { daysAfter: 1, target: 'feedback_collection', action: 'request_feedback' },
      { daysAfter: 7, target: 'effectiveness_review', action: 'review_impact' }
    ]
  },
  
  // Performance tracking
  performanceTracking: {
    enabled: true,
    trackMetrics: true,
    metrics: [
      'communication_completion_rate',
      'audience_reach',
      'engagement_level',
      'feedback_response_rate',
      'goal_achievement_rate'
    ],
    feedbackCollection: true,
    feedbackMethods: ['surveys', 'interviews', 'focus_groups', 'analytics'],
    improvementCycle: 'Plan-Do-Check-Act'
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['planEntries', 'planOverview', 'communicationObjectives'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackExecutionStatus: true,
    trackPerformanceMetrics: true,
    trackFeedbackResults: true,
    trackBudgetUtilization: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'communication_plan_summary',
      'execution_status_report',
      'performance_metrics_report',
      'stakeholder_engagement_report',
      'budget_utilization_report'
    ],
    includeMetrics: true,
    metrics: [
      'plan_coverage',
      'execution_rate',
      'audience_reach',
      'engagement_score',
      'feedback_response_rate',
      'budget_variance',
      'objective_achievement'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'gantt', 'heatmap'],
    exportFormats: ['pdf', 'excel', 'csv', 'calendar_ics'],
    scheduledReports: [
      'weekly_execution_summary',
      'monthly_performance_report',
      'quarterly_review_report',
      'annual_effectiveness_report'
    ],
    dashboardWidgets: [
      'communication_timeline',
      'audience_coverage',
      'channel_effectiveness',
      'performance_trends',
      'budget_vs_actual'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withCalendarSystem: {
      scheduleIntegration: true,
      automaticReminders: true,
      calendarExport: true
    },
    withEmailSystem: {
      bulkEmailIntegration: true,
      templateManagement: true,
      trackingIntegration: true
    },
    withProjectManagement: {
      projectCommunicationLink: true,
      milestoneIntegration: true,
      stakeholderUpdates: true
    },
    withForm26: {
      meetingCommunicationLink: true,
      attendanceIntegration: true
    },
    withForm29: {
      documentReleaseCommunication: true,
      notificationIntegration: true
    },
    withSocialMedia: {
      postScheduling: true,
      engagementTracking: true,
      analyticsIntegration: true
    }
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀሙ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'INTERNAL AND EXTERNAL COMMUNICATION WORK PLAN',
      documentNumber: 'OF/DG/031',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      targetAudience: 'Target Audience',
      whatToCommunicate: 'What to Communicate',
      modeOfCommunication: 'Mode of Communication',
      when: 'When',
      responsibility: 'Responsibility'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    documentContainer: 'f31-document-container',
    masterLayout: 'f31-master-layout',
    documentBody: 'f31-document-body',
    planTable: 'f31-plan-table',
    standardWarning: 'f31-standard-warning',
    footerWrapper: 'f31-footer-wrapper'
  }
},

// Form 32 - Senior Leadership Decision Tracking Form
'form-32': {
  id: 'form-32',
  name: 'Form 32 - Senior Leadership Decision Tracking Form',
  description: 'Track and monitor decisions from senior leadership meetings with responsibility assignment and performance evaluation',
  category: 'Management',
  categoryGroup: 'general',
  icon: '📊',
  priorityOptions: true,
  department: 'Management',
  comingSoon: false,
  formNumber: 'OF/DG/032',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Meeting Title/Number
    {
      id: 'meetingTitle',
      label: 'Meeting Number/Title',
      amharicLabel: 'ኛው የአመራር ስብሰባ',
      type: 'text',
      required: true,
      placeholder: 'Enter meeting number or title (e.g., 15th Leadership Meeting)',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Meeting Information',
      order: 1,
      page: 1
    },
    
    // Decision Tracking Table
    {
      id: 'rows',
      label: 'Decision Tracking Entries',
      amharicLabel: 'የውሳኔ መከታተያ ዝርዝር',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 5,
      maxRows: 50,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'ተ.ቁ',
          englishLabel: 'S/N',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1,
          width: '50px'
        },
        {
          id: 'minutesNo',
          label: 'የስብሰባው ቃለ ጉባኤ ቁጥር',
          englishLabel: 'Meeting Minutes Number',
          type: 'text',
          required: true,
          placeholder: 'Minutes reference number',
          validation: {
            pattern: '^MIN-[0-9]{4}-[0-9]{3}$',
            maxLength: 20
          },
          order: 2,
          width: '150px'
        },
        {
          id: 'decisions',
          label: 'በስብሰባው ወቅት የተላለፉ ውሳኔዎች',
          englishLabel: 'Decisions Made During the Meeting',
          type: 'textarea',
          required: true,
          placeholder: 'Describe the decisions made...',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 2,
          order: 3
        },
        {
          id: 'responsibility',
          label: 'ሃላፊነት',
          englishLabel: 'Responsibility',
          type: 'textarea',
          required: true,
          placeholder: 'Person/team responsible',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 4,
          width: '150px'
        },
        {
          id: 'performance',
          label: 'አፈጻጸም',
          englishLabel: 'Performance',
          type: 'textarea',
          required: true,
          placeholder: 'Performance status/comments',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 5,
          width: '150px'
        }
      ],
      section: 'Decision Tracking',
      order: 2,
      page: 1
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level3',
    retentionPeriod: '7 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 5,
    maxNumberOfRows: 50,
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    canPrint: true,
    requiresExecutiveApproval: true,
    autoNumberRows: true,
    performanceTrackingEnabled: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Executive Office',
    confidentiality: 'Confidential',
    formType: 'Decision Tracking',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    bilingualSupport: true,
    executiveLevelForm: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'executive_secretary',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'executive_secretary',
        action: 'submit'
      },
      {
        id: 'department_head_review',
        name: 'Department Head Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'executive_approval',
        name: 'Executive Approval',
        role: 'executive_director',
        action: 'approve'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'executive_records',
        action: 'archive'
      }
    ],
    approvalRequired: true,
    requiresExecutiveApproval: true
  },
  
  // Default values
  defaultValues: {
    rows: () => Array(5).fill(null).map((_, i) => ({
      sn: i + 1,
      minutesNo: '',
      decisions: '',
      responsibility: '',
      performance: ''
    }))
  }
},
// Form 33 - QMS Measuring, Monitoring and Analysis Table
'form-33': {
  id: 'form-33',
  name: 'Form 33 - QMS Measuring, Monitoring and Analysis Table',
  description: 'Comprehensive measuring, monitoring and analysis table for quality management system processes',
  category: 'Quality Assurance',
  categoryGroup: 'general',
  icon: '📊',
  priorityOptions: true,
  department: 'QA',
  comingSoon: false,
  formNumber: 'OF/DG/033',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Dynamic rows for process measurement table
    {
      id: 'measurementRows',
      label: 'QMS Measuring, Monitoring and Analysis Table',
      type: 'array',
      required: true,
      minItems: 10,
      defaultRows: 10,
      maxRows: 100,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'processPoint',
          label: 'Process Point',
          type: 'textarea',
          required: true,
          placeholder: 'Enter process point',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 1,
          width: '120px'
        },
        {
          id: 'plannedMeasurement',
          label: 'Planned Measurement',
          type: 'textarea',
          required: true,
          placeholder: 'Enter planned measurement',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 2,
          width: '130px'
        },
        {
          id: 'frequency',
          label: 'Frequency',
          type: 'textarea',
          required: true,
          placeholder: 'Enter frequency',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          rows: 2,
          order: 3,
          width: '100px'
        },
        {
          id: 'performedBy',
          label: 'Performed by',
          type: 'textarea',
          required: true,
          placeholder: 'Person/team performing',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          rows: 2,
          order: 4,
          width: '110px'
        },
        {
          id: 'analyzedBy',
          label: 'Analyzed by',
          type: 'textarea',
          required: true,
          placeholder: 'Person/team analyzing',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          rows: 2,
          order: 5,
          width: '110px'
        },
        {
          id: 'analysisMethodology',
          label: 'Analysis Methodology',
          type: 'textarea',
          required: true,
          placeholder: 'Analysis method used',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 6,
          width: '140px'
        },
        {
          id: 'documentation',
          label: 'Documentation',
          type: 'textarea',
          required: true,
          placeholder: 'Documentation reference',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 7,
          width: '130px'
        },
        {
          id: 'qualityObjectives',
          label: 'Quality Objectives',
          type: 'textarea',
          required: true,
          placeholder: 'Related quality objectives',
          validation: {
            minLength: 3,
            maxLength: 300
          },
          rows: 2,
          order: 8
        }
      ],
      section: 'Measurement Table',
      order: 1,
      page: 1
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '3 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 10,
    maxNumberOfRows: 100,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresQualityManagerReview: true,
    autoNumberRows: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Assurance Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2015',
    complianceLevel: 'Mandatory',
    qmsDocument: true,
    requiresPeriodicReview: true,
    reviewFrequency: 'Annual',
    processMeasurement: true,
    qualityObjectivesLink: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'quality_officer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'quality_officer',
        action: 'submit'
      },
      {
        id: 'quality_review',
        name: 'Quality Review',
        role: 'quality_supervisor',
        action: 'review'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'department_head',
        action: 'approve'
      },
      {
        id: 'published',
        name: 'Published',
        role: 'quality_manager',
        action: 'publish'
      },
      {
        id: 'implementation',
        name: 'In Implementation',
        role: 'process_owner',
        action: 'implement'
      },
      {
        id: 'monitoring',
        name: 'Monitoring',
        role: 'quality_auditor',
        action: 'monitor'
      },
      {
        id: 'reviewed',
        name: 'Periodically Reviewed',
        role: 'quality_committee',
        action: 'review'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'quality_review', condition: 'auto' },
      { from: 'quality_review', to: 'management_approval', condition: 'approved' },
      { from: 'management_approval', to: 'published', condition: 'approved' },
      { from: 'published', to: 'implementation', condition: 'published' },
      { from: 'implementation', to: 'monitoring', condition: 'implemented' },
      { from: 'monitoring', to: 'reviewed', condition: 'annual_review' },
      { from: 'reviewed', to: 'archived', condition: 'retention_completed' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    monitoringRequired: true,
    reviewFrequency: 'Annual',
    retentionPeriod: '3 years'
  },
  
  // Default values
  defaultValues: {
    measurementRows: () => Array(10).fill(null).map(() => ({
      processPoint: '',
      plannedMeasurement: '',
      frequency: '',
      performedBy: '',
      analyzedBy: '',
      analysisMethodology: '',
      documentation: '',
      qualityObjectives: ''
    }))
  },
  
  // Validation rules specific to Form33
  validationRules: {
    minimumRows: {
      rule: 'minimum_items',
      field: 'measurementRows',
      min: 5,
      message: 'At least 5 measurement entries are required'
    },
    processPointRequired: {
      rule: 'field_required',
      field: 'measurementRows.processPoint',
      message: 'Process point is required for all entries'
    },
    measurementRequired: {
      rule: 'field_required',
      field: 'measurementRows.plannedMeasurement',
      message: 'Planned measurement is required for all entries'
    }
  },
  
  // QMS measurement specific properties
  qmsProperties: {
    processCategories: [
      'Core Processes',
      'Support Processes',
      'Management Processes',
      'Customer-oriented Processes'
    ],
    measurementTypes: [
      'Quantitative',
      'Qualitative',
      'Efficiency',
      'Effectiveness',
      'Customer Satisfaction',
      'Process Performance',
      'Compliance',
      'Risk-based'
    ],
    frequencyOptions: [
      'Daily',
      'Weekly',
      'Monthly',
      'Quarterly',
      'Semi-annually',
      'Annually',
      'Continuous',
      'Event-based'
    ],
    analysisMethods: [
      'Statistical Analysis',
      'Trend Analysis',
      'Root Cause Analysis',
      'Comparative Analysis',
      'Benchmarking',
      'SWOT Analysis',
      'Risk Analysis',
      'Cost-Benefit Analysis'
    ]
  },
  
  // Quality objectives linkage
  qualityObjectives: {
    linkToQualityPolicy: true,
    measurableObjectives: true,
    timeBound: true,
    categories: [
      'Customer Satisfaction',
      'Process Efficiency',
      'Product Quality',
      'Compliance',
      'Continual Improvement',
      'Risk Management',
      'Resource Management',
      'Innovation'
    ]
  },
  
  // Notification settings
  notifications: {
    toProcessOwners: {
      methods: ['email', 'system_notification'],
      events: ['measurement_assigned', 'due_date_approaching', 'review_required']
    },
    toQualityTeam: {
      methods: ['email', 'report'],
      events: ['submission_received', 'approval_required', 'monitoring_results']
    },
    toManagement: {
      methods: ['email', 'dashboard'],
      events: ['approval_requested', 'quarterly_report', 'performance_alerts']
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['measurementRows'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackMeasurementData: true,
    trackReviewHistory: true,
    trackPerformanceTrends: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'measurement_summary',
      'performance_trends',
      'compliance_report',
      'effectiveness_analysis'
    ],
    includeMetrics: true,
    metrics: [
      'measurement_coverage',
      'performance_rate',
      'compliance_rate',
      'improvement_trends',
      'objective_achievement'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'trend', 'radar'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'monthly_measurement_report',
      'quarterly_performance_analysis',
      'annual_effectiveness_review'
    ],
    dashboardWidgets: [
      'measurement_coverage',
      'performance_trends',
      'process_comparison',
      'objective_achievement',
      'compliance_status'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm15: {
      correctiveActionLink: true,
      measurementToActionFlow: true
    },
    withForm18: {
      auditMeasurementLink: true,
      complianceVerification: true
    },
    withForm31: {
      communicationIntegration: true,
      performanceReporting: true
    },
    withQualityManagement: {
      objectiveTracking: true,
      performanceDashboard: true,
      continualImprovement: true
    }
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀሙ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'QMS MEASURING MONITORING AND ANALYSIS TABLE',
      documentNumber: 'OF/DG/033',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      processPoint: 'Process Point',
      plannedMeasurement: 'Planned Measurement',
      frequency: 'Frequency',
      performedBy: 'Performed by',
      analyzedBy: 'Analyzed by',
      analysisMethodology: 'Analysis Methodology',
      documentation: 'Documentation',
      qualityObjectives: 'Quality Objectives',
      action: 'Action'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    documentContainer: 'f33-document-container',
    masterLayout: 'f33-master-layout',
    documentBody: 'f33-document-body',
    mainTable: 'f33-main-table',
    actionHeader: 'f33-action-header',
    actionCell: 'f33-action-cell',
    removeBtn: 'f33-remove-btn',
    addBtn: 'f33-add-btn',
    standardWarning: 'f33-standard-warning',
    footerWrapper: 'f33-footer-wrapper'
  }
},
// Add this to your form-config.js file in the formConfigurations object
'form-34': {
  id: 'form-34',
  name: 'Form 34 - Risk Evaluation Form',
  description: 'Risk evaluation and treatment form with two-page layout for risk analysis and treatment options',
  category: 'Risk Management',
  categoryGroup: 'general', // or 'qa' if you prefer
  icon: '⚠️',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  fields: [
    // Page 1 Fields
    { name: 'decision', label: 'Decision', type: 'text', required: true, section: 'Page 1' },
    { name: 'compiledBy', label: 'Compiled By', type: 'text', required: true, section: 'Page 1' },
    { name: 'identifiedRisk', label: 'Identified Risk', type: 'textarea', required: true, section: 'Page 1' },
    { name: 'date', label: 'Date', type: 'date', required: true, section: 'Page 1' },
    
    // Analysis Without Controls
    { name: 'analysisWithout.likelihood', label: 'Likelihood (Without Controls)', type: 'text', required: true, section: 'Risk Analysis' },
    { name: 'analysisWithout.consequence', label: 'Consequence (Without Controls)', type: 'text', required: true, section: 'Risk Analysis' },
    { name: 'analysisWithout.riskLevel', label: 'Risk Level (Without Controls)', type: 'text', required: true, section: 'Risk Analysis' },
    
    // Existing Controls
    { name: 'existingControls', label: 'Description of Existing Controls', type: 'textarea', required: false, section: 'Risk Analysis' },
    
    // Analysis With Controls
    { name: 'analysisWith.likelihood', label: 'Likelihood (With Controls)', type: 'text', required: true, section: 'Risk Analysis' },
    { name: 'analysisWith.consequence', label: 'Consequence (With Controls)', type: 'text', required: true, section: 'Risk Analysis' },
    { name: 'analysisWith.riskLevel', label: 'Risk Level (With Controls)', type: 'text', required: true, section: 'Risk Analysis' },
    
    // Page 2 Fields
    { name: 'possibleTreatment', label: 'Possible Treatment Options', type: 'textarea', required: true, section: 'Page 2' },
    
    // Preferred Treatment Option
    { name: 'preferredOption.option', label: 'Preferred Treatment Option', type: 'text', required: true, section: 'Treatment Options' },
    { name: 'preferredOption.description', label: 'Description', type: 'textarea', required: true, section: 'Treatment Options' },
    { name: 'preferredOption.reasons', label: 'Reasons', type: 'textarea', required: true, section: 'Treatment Options' },
    
    // Analysis for Preferred Option
    { name: 'analysisPreferred.likelihood', label: 'Likelihood (Preferred)', type: 'text', required: true, section: 'Treatment Analysis' },
    { name: 'analysisPreferred.consequence', label: 'Consequence (Preferred)', type: 'text', required: true, section: 'Treatment Analysis' },
    { name: 'analysisPreferred.riskLevel', label: 'Risk Level (Preferred)', type: 'text', required: true, section: 'Treatment Analysis' },
    
    // Risk Acceptance
    { name: 'riskAcceptanceB', label: 'Risk Acceptance', type: 'text', required: true, section: 'Approval' },
    { name: 'acceptanceReasonsB', label: 'Acceptance Reasons', type: 'textarea', required: false, section: 'Approval' },
    
    // Implementation Details
    { name: 'implementationPerson', label: 'Implementation Person', type: 'text', required: true, section: 'Implementation' },
    { name: 'timeFrame', label: 'Time Frame', type: 'text', required: true, section: 'Implementation' },
    { name: 'monitorTreatment', label: 'Monitor Treatment', type: 'textarea', required: true, section: 'Implementation' },
    { name: 'reviewTimeFrame', label: 'Review Time Frame', type: 'text', required: true, section: 'Implementation' },
    
    // Approver Details
    { name: 'approverName', label: 'Approver Name', type: 'text', required: true, section: 'Approval' },
    { name: 'approverDate', label: 'Approver Date', type: 'date', required: true, section: 'Approval' },
    { name: 'approverSignature', label: 'Approver Signature', type: 'text', required: true, section: 'Approval' }
  ],
  // Additional metadata specific to Form34
  metadata: {
    hasMultiPage: true,
    totalPages: 2,
    documentNumber: 'OF/DG/034',
    issueNumber: '1'
  }
},
// Form 35 - Risk Identification Form
'form-35': {
  id: 'form-35',
  name: 'Form 35 - Risk Identification Form',
  description: 'Risk identification form with objectives, risks, and categories for comprehensive risk assessment',
  category: 'Risk Management',
  categoryGroup: 'general',
  icon: '⚠️',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/035',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Top Metadata Fields
    {
      id: 'department',
      label: 'Department',
      type: 'text',
      required: true,
      placeholder: 'Enter department name',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Basic Information',
      order: 1,
      cssClass: 'f35-underline-input'
    },
    {
      id: 'date',
      label: 'Date:',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Basic Information',
      order: 2,
      cssClass: 'f35-underline-input'
    },
    
    // Dynamic Risk Identification Table
    {
      id: 'riskRows',
      label: 'Risk Identification Table',
      type: 'array',
      required: true,
      minItems: 15,
      defaultRows: 15,
      maxRows: 50,
      addButtonText: 'Add Risk Entry',
      removeButtonText: 'Remove Entry',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'S. N.',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1,
          width: '8%',
          cssClass: 'f35-sn-cell'
        },
        {
          id: 'objectives',
          label: 'Objectives',
          type: 'textarea',
          required: true,
          placeholder: 'Enter objective description...',
          validation: {
            minLength: 5,
            maxLength: 300
          },
          rows: 2,
          order: 2,
          width: '30%'
        },
        {
          id: 'risk',
          label: 'Risk',
          type: 'textarea',
          required: true,
          placeholder: 'Describe the identified risk...',
          validation: {
            minLength: 5,
            maxLength: 400
          },
          rows: 2,
          order: 3,
          width: '32%'
        },
        {
          id: 'riskCategory',
          label: 'Risk Category',
          type: 'textarea',
          required: true,
          placeholder: 'Specify risk category...',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 4,
          width: '30%'
        }
      ],
      section: 'Risk Identification',
      order: 3,
      instructions: 'Identify risks associated with each objective and categorize them appropriately'
    }
  ],
  
  // Predefined risk categories for suggestions
  predefinedOptions: {
    riskCategories: [
      'Strategic Risk',
      'Operational Risk',
      'Financial Risk',
      'Compliance Risk',
      'Reputational Risk',
      'Security Risk',
      'Technological Risk',
      'Environmental Risk',
      'Health & Safety Risk',
      'Project Risk',
      'Supply Chain Risk',
      'Human Resource Risk',
      'Market Risk',
      'Credit Risk',
      'Legal Risk'
    ],
    commonObjectives: [
      'Achieve financial targets',
      'Maintain compliance',
      'Ensure operational efficiency',
      'Deliver quality products/services',
      'Enhance customer satisfaction',
      'Implement new technology',
      'Expand market share',
      'Reduce operational costs',
      'Improve employee engagement',
      'Ensure data security',
      'Manage supply chain',
      'Maintain business continuity',
      'Achieve sustainability goals',
      'Manage organizational change',
      'Develop new products/services'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '5 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 15,
    maxNumberOfRows: 50,
    requiresRiskManagerReview: true,
    bilingualForm: false,
    languages: ['English'],
    canPrint: true,
    autoNumberRows: true,
    riskAssessmentIntegration: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Risk Management Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 31000:2018',
    complianceLevel: 'Mandatory',
    formType: 'Risk Identification',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    relatedForms: ['form-9', 'form-34'],
    riskManagementProcess: 'Step 1: Risk Identification',
    reviewFrequency: 'Quarterly',
    strategicImportance: 'High'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'department_head',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'department_head',
        action: 'submit'
      },
      {
        id: 'risk_manager_review',
        name: 'Risk Manager Review',
        role: 'risk_manager',
        action: 'review'
      },
      {
        id: 'risk_assessment',
        name: 'Risk Assessment',
        role: 'risk_assessment_team',
        action: 'assess'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'senior_manager',
        action: 'approve'
      },
      {
        id: 'risk_register_update',
        name: 'Risk Register Updated',
        role: 'risk_register_keeper',
        action: 'update_register'
      },
      {
        id: 'monitoring',
        name: 'Under Monitoring',
        role: 'risk_monitor',
        action: 'monitor'
      },
      {
        id: 'reviewed',
        name: 'Quarterly Reviewed',
        role: 'risk_committee',
        action: 'review'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'risk_manager_review', condition: 'auto' },
      { from: 'risk_manager_review', to: 'risk_assessment', condition: 'approved' },
      { from: 'risk_assessment', to: 'management_approval', condition: 'assessed' },
      { from: 'management_approval', to: 'risk_register_update', condition: 'approved' },
      { from: 'risk_register_update', to: 'monitoring', condition: 'registered' },
      { from: 'monitoring', to: 'reviewed', condition: 'quarterly_review' },
      { from: 'reviewed', to: 'archived', condition: 'retention_completed' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    riskAssessmentRequired: true,
    requiresRiskRegisterUpdate: true,
    monitoringPeriod: 'Ongoing',
    reviewFrequency: 'Quarterly',
    retentionPeriod: '5 years'
  },
  
  // Default values
  defaultValues: {
    date: () => new Date().toISOString().split('T')[0],
    riskRows: () => Array.from({ length: 15 }, (_, i) => ({
      sn: i + 1,
      objectives: '',
      risk: '',
      riskCategory: ''
    }))
  },
  
  // Validation rules specific to Form35
  validationRules: {
    minimumRiskEntries: {
      rule: 'minimum_items',
      field: 'riskRows',
      min: 5,
      message: 'At least 5 risk entries are required'
    },
    objectiveRequired: {
      rule: 'field_required',
      field: 'riskRows.objectives',
      message: 'Objectives field is required for all entries'
    },
    riskDescriptionRequired: {
      rule: 'field_required',
      field: 'riskRows.risk',
      message: 'Risk description is required for all entries'
    },
    categoryValidation: {
      rule: 'risk_category_validation',
      field: 'riskRows.riskCategory',
      message: 'Risk category must be selected from predefined categories or approved by risk manager'
    }
  },
  
  // Risk management specific properties
  riskManagementProperties: {
    riskIdentificationMethods: [
      'Brainstorming',
      'Checklists',
      'SWOT Analysis',
      'Scenario Analysis',
      'Interviews',
      'Surveys',
      'Historical Data Analysis',
      'Process Analysis'
    ],
    riskAssessmentCriteria: {
      likelihoodScale: ['Rare', 'Unlikely', 'Possible', 'Likely', 'Almost Certain'],
      impactScale: ['Negligible', 'Minor', 'Moderate', 'Major', 'Catastrophic'],
      riskRatingMatrix: true
    },
    riskTreatmentOptions: [
      'Avoid',
      'Reduce',
      'Transfer',
      'Accept',
      'Exploit',
      'Share',
      'Enhance'
    ],
    monitoringMethods: [
      'Key Risk Indicators',
      'Risk Registers',
      'Regular Reviews',
      'Audits',
      'Incident Reports',
      'Performance Metrics'
    ]
  },
  
  // Integration with other risk forms
  riskFormIntegration: {
    withForm9: {
      description: 'Links to comprehensive risk assessment',
      integrationType: 'upstream',
      dataFlow: 'risk_identification → risk_assessment',
      fieldsMapped: ['riskRows → identifiedRisks']
    },
    withForm34: {
      description: 'Links to risk evaluation and treatment',
      integrationType: 'downstream',
      dataFlow: 'risk_identification → risk_evaluation',
      fieldsMapped: ['riskRows → identifiedRisk']
    }
  },
  
  // Notification settings
  notifications: {
    toDepartmentHead: {
      methods: ['email', 'system_notification'],
      events: ['draft_saved', 'submission_confirmation', 'review_assigned', 'approval_status']
    },
    toRiskManager: {
      methods: ['email', 'system_notification'],
      events: ['review_assigned', 'approval_required', 'escalation_needed', 'assessment_completed']
    },
    toRiskAssessmentTeam: {
      methods: ['email', 'work_order'],
      events: ['assessment_assigned', 'deadline_approaching', 'completion_required']
    },
    toManagement: {
      methods: ['email', 'report'],
      events: ['approval_requested', 'high_risk_identified', 'quarterly_report', 'exception_alerts']
    },
    toRiskRegisterKeeper: {
      methods: ['email', 'system_notification'],
      events: ['register_update_required', 'update_completed', 'verification_needed']
    }
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['department', 'date', 'riskRows'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackRiskHistory: true,
    trackAssessmentChanges: true,
    trackTreatmentDecisions: true,
    trackMonitoringUpdates: true,
    versionHistory: true,
    complianceLog: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'risk_identification_summary',
      'risk_category_analysis',
      'department_risk_profile',
      'risk_treatment_plan',
      'compliance_report'
    ],
    includeMetrics: true,
    metrics: [
      'total_risks_identified',
      'risk_by_category',
      'high_risk_count',
      'treatment_coverage',
      'identification_completeness',
      'risk_owner_assignment'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'heatmap', 'treemap', 'radar'],
    exportFormats: ['pdf', 'excel', 'csv', 'risk_register_template'],
    scheduledReports: [
      'weekly_risk_summary',
      'monthly_risk_profile',
      'quarterly_risk_assessment',
      'annual_risk_review'
    ],
    dashboardWidgets: [
      'risk_distribution',
      'top_risk_categories',
      'risk_trends',
      'department_comparison',
      'treatment_status'
    ]
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'RISK IDENTIFICATION FORM',
      documentNumber: 'OF/DG/035',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    sectionHeadings: {
      basicInfo: 'BASIC INFORMATION',
      riskIdentification: 'RISK IDENTIFICATION TABLE'
    },
    tableHeaders: {
      sn: 'S. N.',
      objectives: 'Objectives',
      risk: 'Risk',
      riskCategory: 'Risk Category'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    container: 'f35-container',
    masterLayout: 'f35-master-layout',
    bodyContent: 'f35-body-content',
    topMeta: 'f35-top-meta',
    inputGroup: 'f35-input-group',
    underlineInput: 'f35-underline-input',
    idTable: 'f35-id-table',
    snCell: 'f35-sn-cell',
    footerWrapper: 'f35-footer-wrapper'
  },
  
  // Helper functions for risk management
  riskHelpers: {
    calculateRiskScore: (likelihood, impact) => {
      const likelihoodScore = { 'Rare': 1, 'Unlikely': 2, 'Possible': 3, 'Likely': 4, 'Almost Certain': 5 };
      const impactScore = { 'Negligible': 1, 'Minor': 2, 'Moderate': 3, 'Major': 4, 'Catastrophic': 5 };
      
      return likelihoodScore[likelihood] * impactScore[impact];
    },
    
    determineRiskLevel: (score) => {
      if (score >= 16) return 'Extreme';
      if (score >= 9) return 'High';
      if (score >= 4) return 'Medium';
      return 'Low';
    },
    
    suggestRiskCategory: (riskDescription) => {
      const keywords = {
        'Strategic Risk': ['strategy', 'planning', 'competition', 'market', 'reputation'],
        'Operational Risk': ['process', 'operations', 'efficiency', 'productivity', 'supply chain'],
        'Financial Risk': ['financial', 'cost', 'budget', 'revenue', 'cash flow'],
        'Compliance Risk': ['compliance', 'regulation', 'legal', 'standard', 'requirement'],
        'Security Risk': ['security', 'cyber', 'data breach', 'hacking', 'access control']
      };
      
      const description = riskDescription.toLowerCase();
      for (const [category, words] of Object.entries(keywords)) {
        if (words.some(word => description.includes(word))) {
          return category;
        }
      }
      return 'Other Risk';
    }
  }
},
// Form 36 - Risk Registration Form (MINIMAL WORKING VERSION)
'form-36': {
  id: 'form-36',
  name: 'Form 36 - Risk Registration Form',
  description: 'Comprehensive risk registration form',
  category: 'Risk Management',
  categoryGroup: 'general',
  icon: '📝',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/036',
  pages: 2,
  
  // Basic fields array
  fields: [
    {
      id: 'riskBlocks',
      label: 'Risk Registration Blocks',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 1,
      maxRows: 20,
      addButtonText: '+ Add Another Risk Entry',
      removeButtonText: 'Remove Entry ×',
      fields: [
        {
          id: 'description',
          label: 'Description of the risk',
          type: 'textarea',
          required: true,
          placeholder: 'Provide detailed description...',
          rows: 4
        }
      ]
    }
  ],
  
  // Basic settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '7 years'
  },
  
  // Basic metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Risk Management Department'
  },
  
  // Default values matching your component
  defaultValues: {
    riskBlocks: () => [
      {
        id: Date.now(),
        dateIdentified: '',
        targetCompletion: '',
        description: '',
        riskType: '',
        likelihood: '',
        severity: '',
        countermeasures: '',
        owner: '',
        statusBefore: '',
        statusAfterExisting: '',
        statusAfterFuture: ''
      }
    ],
    compiledBy: '',
    compiledSignature: ''
  }
},
// Form 37 - Risk Summary Form
'form-37': {
  id: 'form-37',
  name: 'Form 37 - Risk Summary Form',
  description: 'Comprehensive risk summary form with trend analysis and mitigation status tracking across multiple risk categories',
  category: 'Risk Management',
  categoryGroup: 'general',
  icon: '📊',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/037',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Dynamic Risk Summary Table
    {
      id: 'riskSummaryRows',
      label: 'Risk Summary Table',
      type: 'array',
      required: true,
      minItems: 5,
      defaultRows: 5,
      maxRows: 50,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'currentRisk',
          label: 'Current Risks (Summary)',
          type: 'textarea',
          required: true,
          placeholder: 'Summarize current risk...',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 3,
          order: 1,
          width: '25%',
          cssClass: 'f37-textarea',
          helpText: 'Brief summary of the identified risk'
        },
        {
          id: 'beforeMitigation',
          label: 'Before existing mitigation',
          type: 'textarea',
          required: true,
          placeholder: 'Risk status before any mitigation...',
          validation: {
            minLength: 5,
            maxLength: 300
          },
          rows: 2,
          order: 2,
          width: '20%',
          cssClass: 'f37-textarea',
          helpText: 'Initial risk assessment before controls'
        },
        {
          id: 'afterExisting',
          label: 'After existing mitigation',
          type: 'textarea',
          required: true,
          placeholder: 'Risk status after current controls...',
          validation: {
            minLength: 5,
            maxLength: 300
          },
          rows: 2,
          order: 3,
          width: '20%',
          cssClass: 'f37-textarea',
          helpText: 'Current risk level with existing controls'
        },
        {
          id: 'afterFuture',
          label: 'After future mitigation actions',
          type: 'textarea',
          required: true,
          placeholder: 'Projected risk after future actions...',
          validation: {
            minLength: 5,
            maxLength: 300
          },
          rows: 2,
          order: 4,
          width: '20%',
          cssClass: 'f37-textarea',
          helpText: 'Target risk level after planned improvements'
        },
        {
          id: 'trend',
          label: 'Trend',
          type: 'textarea',
          required: true,
          placeholder: 'Describe risk trend...',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 5,
          width: '15%',
          cssClass: 'f37-textarea',
          helpText: 'Risk direction: Improving, Stable, or Deteriorating'
        }
      ],
      section: 'Risk Summary',
      order: 1,
      instructions: 'Complete risk summary with status before, during, and after mitigation, plus trend analysis'
    },
    
    // Compiled By Section
    {
      id: 'compiledBy',
      label: 'Compiled by',
      type: 'text',
      required: true,
      placeholder: 'Enter compiler name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Compilation',
      order: 2,
      cssClass: 'f37-input'
    },
    {
      id: 'compiledSignature',
      label: 'Signature',
      type: 'text',
      required: true,
      placeholder: 'Signature/initials',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Compilation',
      order: 3,
      cssClass: 'f37-input'
    }
  ],
  
  // Predefined options for risk management
  predefinedOptions: {
    riskTrends: [
      'Improving - Risk is decreasing over time',
      'Stable - Risk remains at consistent level',
      'Deteriorating - Risk is increasing over time',
      'Volatile - Risk level fluctuates frequently',
      'Emerging - New risk becoming apparent',
      'Controlled - Risk effectively managed',
      'Escalating - Requires immediate attention'
    ],
    riskStatusLevels: [
      'Critical - Immediate action required',
      'High - Action within 7 days',
      'Medium - Action within 30 days',
      'Low - Monitor and review quarterly',
      'Negligible - Acceptable level'
    ],
    mitigationEffectiveness: [
      'Highly Effective - Controls work very well',
      'Effective - Controls work as intended',
      'Partially Effective - Some gaps remain',
      'Ineffective - Controls not working',
      'No Controls - No mitigation in place'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '5 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 5,
    maxNumberOfRows: 50,
    requiresRiskManagerReview: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    multiPageForm: false,
    requiresCompilationSignature: true,
    trendAnalysisEnabled: true,
    riskMatrixIntegration: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Risk Management Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 31000:2018',
    complianceLevel: 'Mandatory',
    formType: 'Risk Summary',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    relatedForms: ['form-35', 'form-36', 'form-34'],
    riskManagementProcess: 'Step 3: Risk Summary & Reporting',
    reviewFrequency: 'Monthly',
    strategicImportance: 'High',
    reportingTool: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'risk_analyst',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'risk_analyst',
        action: 'submit'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'risk_manager_review',
        name: 'Risk Manager Review',
        role: 'risk_manager',
        action: 'review_summary'
      },
      {
        id: 'trend_analysis',
        name: 'Trend Analysis',
        role: 'risk_analyst',
        action: 'analyze_trends'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'senior_manager',
        action: 'approve'
      },
      {
        id: 'published',
        name: 'Published to Stakeholders',
        role: 'communication_officer',
        action: 'publish'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_review', condition: 'auto' },
      { from: 'department_review', to: 'risk_manager_review', condition: 'approved' },
      { from: 'risk_manager_review', to: 'trend_analysis', condition: 'summary_approved' },
      { from: 'trend_analysis', to: 'management_approval', condition: 'analysis_completed' },
      { from: 'management_approval', to: 'published', condition: 'approved' },
      { from: 'published', to: 'archived', condition: '30_days_after_publication' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    trendAnalysisRequired: true,
    stakeholderCommunicationRequired: true,
    reviewFrequency: 'Monthly',
    retentionPeriod: '5 years'
  },
  
  // Default values
  defaultValues: {
    riskSummaryRows: () => Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      currentRisk: '',
      beforeMitigation: '',
      afterExisting: '',
      afterFuture: '',
      trend: ''
    })),
    compiledBy: '',
    compiledSignature: ''
  },
  
  // Auto-calculation functions for risk metrics
  autoCalculations: {
    overallRiskTrend: {
      calculateFrom: ['riskSummaryRows.trend'],
      function: 'calculateOverallTrend',
      targetField: 'overallTrend'
    },
    riskReductionRate: {
      calculateFrom: ['riskSummaryRows.beforeMitigation', 'riskSummaryRows.afterFuture'],
      function: 'calculateRiskReduction',
      targetField: 'riskReductionRate'
    },
    summaryMetrics: {
      calculateFrom: ['riskSummaryRows'],
      function: 'calculateSummaryMetrics',
      targetField: 'summaryMetrics'
    }
  },
  
  // Risk calculation functions
  riskCalculationFunctions: {
    calculateOverallTrend: (trends) => {
      const trendScores = {
        'improving': 1,
        'stable': 2,
        'deteriorating': 3,
        'volatile': 4,
        'emerging': 3,
        'controlled': 1,
        'escalating': 5
      };
      
      const averageScore = trends.reduce((sum, trend) => {
        const score = trendScores[trend?.toLowerCase()] || 2;
        return sum + score;
      }, 0) / trends.length;
      
      if (averageScore <= 1.5) return 'Overall Improving';
      if (averageScore <= 2.5) return 'Overall Stable';
      if (averageScore <= 3.5) return 'Overall Deteriorating';
      return 'Overall Critical';
    },
    
    calculateRiskReduction: (beforeArray, afterArray) => {
      let totalReduction = 0;
      let count = 0;
      
      for (let i = 0; i < Math.min(beforeArray.length, afterArray.length); i++) {
        const before = beforeArray[i]?.toLowerCase();
        const after = afterArray[i]?.toLowerCase();
        
        const riskLevels = {
          'critical': 5, 'high': 4, 'medium': 3, 'low': 2, 'negligible': 1
        };
        
        const beforeScore = riskLevels[before] || 3;
        const afterScore = riskLevels[after] || 3;
        
        if (afterScore < beforeScore) {
          totalReduction += (beforeScore - afterScore) / beforeScore;
          count++;
        }
      }
      
      return count > 0 ? Math.round((totalReduction / count) * 100) : 0;
    },
    
    calculateSummaryMetrics: (rows) => {
      const metrics = {
        totalRisks: rows.length,
        criticalRisks: 0,
        improvingTrends: 0,
        deterioratingTrends: 0,
        fullyMitigated: 0
      };
      
      rows.forEach(row => {
        const before = row.beforeMitigation?.toLowerCase();
        const afterFuture = row.afterFuture?.toLowerCase();
        const trend = row.trend?.toLowerCase();
        
        if (before?.includes('critical') || before?.includes('high')) {
          metrics.criticalRisks++;
        }
        
        if (trend?.includes('improving') || trend?.includes('controlled')) {
          metrics.improvingTrends++;
        } else if (trend?.includes('deteriorating') || trend?.includes('escalating')) {
          metrics.deterioratingTrends++;
        }
        
        if (afterFuture?.includes('low') || afterFuture?.includes('negligible')) {
          metrics.fullyMitigated++;
        }
      });
      
      return metrics;
    }
  },
  
  // Validation rules specific to Form37
  validationRules: {
    minimumRows: {
      rule: 'minimum_items',
      field: 'riskSummaryRows',
      min: 3,
      message: 'At least 3 risk summary entries are required'
    },
    riskDescriptionMinimum: {
      rule: 'minimum_length',
      field: 'riskSummaryRows.currentRisk',
      length: 10,
      message: 'Risk description must be at least 10 characters'
    },
    statusProgression: {
      rule: 'risk_progression',
      fields: ['riskSummaryRows.beforeMitigation', 'riskSummaryRows.afterExisting', 'riskSummaryRows.afterFuture'],
      message: 'Risk should show improvement from before → after existing → after future'
    },
    trendConsistency: {
      rule: 'trend_consistency',
      fields: ['riskSummaryRows.trend', 'riskSummaryRows.afterFuture'],
      message: 'Trend direction should be consistent with future mitigation plans'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    afterFuture: {
      dependsOn: ['afterExisting', 'trend'],
      condition: (afterExisting, trend) => {
        const isImproving = trend?.toLowerCase().includes('improving');
        const isControlled = trend?.toLowerCase().includes('controlled');
        return isImproving || isControlled;
      },
      validation: 'should_show_improvement',
      message: 'Future mitigation should show improvement for improving/controlled trends'
    }
  },
  
  // Risk management specific properties
  riskManagementProperties: {
    summaryCategories: [
      'Strategic Risks',
      'Operational Risks',
      'Financial Risks',
      'Compliance Risks',
      'Reputational Risks',
      'Security Risks',
      'Project Risks',
      'Supply Chain Risks'
    ],
    trendIndicators: {
      improving: ['Decreasing frequency', 'Reducing impact', 'Better controls', 'Lower scores'],
      stable: ['Consistent levels', 'No significant change', 'Maintained controls'],
      deteriorating: ['Increasing frequency', 'Growing impact', 'Control failures', 'Higher scores']
    },
    reportingPeriods: [
      'Weekly',
      'Monthly',
      'Quarterly',
      'Semi-Annually',
      'Annually',
      'Event-Driven'
    ]
  },
  
  // Integration with other risk forms
  riskFormIntegration: {
    withForm35: {
      description: 'Summarizes identified risks from Form 35',
      integrationType: 'upstream',
      dataFlow: 'form35_risk_identification → form37_risk_summary',
      autoImport: true,
      fieldsMapped: [
        'risk → currentRisk',
        'riskCategory → riskCategory'
      ]
    },
    withForm36: {
      description: 'Uses registered risk data from Form 36',
      integrationType: 'upstream',
      dataFlow: 'form36_risk_registration → form37_risk_summary',
      autoImport: true,
      fieldsMapped: [
        'description → currentRisk',
        'statusBefore → beforeMitigation',
        'statusAfterExisting → afterExisting',
        'statusAfterFuture → afterFuture'
      ]
    },
    withForm34: {
      description: 'Feeds into risk evaluation and treatment',
      integrationType: 'downstream',
      dataFlow: 'form37_risk_summary → form34_risk_evaluation',
      fieldsMapped: [
        'currentRisk → identifiedRisk',
        'trend → riskTrend'
      ]
    }
  },
  
  // Notification settings
  notifications: {
    toRiskAnalyst: {
      methods: ['email', 'system_notification'],
      events: [
        'summary_due',
        'review_assigned',
        'trend_analysis_required',
        'approval_status'
      ],
      templates: {
        due: 'Risk summary report is due',
        review: 'Your risk summary requires review',
        approved: 'Risk summary approved by management'
      }
    },
    toRiskManager: {
      methods: ['email', 'system_notification'],
      events: [
        'summary_submitted',
        'critical_trend_identified',
        'approval_required',
        'monthly_report_ready'
      ]
    },
    toManagement: {
      methods: ['email', 'report'],
      events: [
        'summary_approved',
        'critical_risks_summary',
        'quarterly_trend_report',
        'escalation_required'
      ]
    },
    toStakeholders: {
      methods: ['email', 'newsletter'],
      events: [
        'summary_published',
        'significant_improvements',
        'periodic_updates'
      ],
      optional: true
    },
    reminders: [
      { daysBefore: 7, target: 'summary_due', action: 'send_preparation_reminder' },
      { daysBefore: 3, target: 'review_due', action: 'send_review_reminder' },
      { daysAfter: 1, target: 'summary_published', action: 'send_acknowledgement' },
      { daysAfter: 30, target: 'next_summary_due', action: 'send_follow_up' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['riskSummaryRows', 'compiledBy', 'compiledSignature'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackTrendChanges: true,
    trackStatusUpdates: true,
    trackMitigationProgress: true,
    trackReviewHistory: true,
    versionHistory: true,
    complianceLog: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'risk_summary_report',
      'trend_analysis_report',
      'mitigation_progress_report',
      'executive_summary',
      'dashboard_report',
      'compliance_report'
    ],
    includeMetrics: true,
    metrics: [
      'total_risks_summarized',
      'risk_distribution_by_category',
      'trend_analysis',
      'mitigation_progress_rate',
      'critical_risks_count',
      'improvement_rate',
      'risk_reduction_percentage'
    ],
    autoGenerateCharts: true,
    chartTypes: ['line', 'bar', 'pie', 'radar', 'heatmap', 'gauge'],
    exportFormats: ['pdf', 'excel', 'csv', 'powerpoint', 'dashboard_export'],
    scheduledReports: [
      'weekly_risk_summary',
      'monthly_trend_analysis',
      'quarterly_executive_summary',
      'annual_risk_portfolio'
    ],
    dashboardWidgets: [
      'risk_trend_chart',
      'mitigation_progress',
      'top_risks_summary',
      'category_distribution',
      'improvement_timeline',
      'compliance_status'
    ]
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'RISK SUMMARY FORM',
      documentNumber: 'OF/DG/037',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      currentRisk: 'Current Risks (Summary)',
      beforeMitigation: 'Before existing mitigation',
      afterExisting: 'After existing mitigation',
      afterFuture: 'After future mitigation actions',
      trend: 'Trend'
    },
    signatureLabels: {
      compiledBy: 'Compiled by:',
      signature: 'Signature:'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f37-wrapper',
    containerFixed: 'f37-container-fixed',
    bodyContent: 'f37-body-content',
    mainTable: 'f37-main-table',
    textarea: 'f37-textarea',
    actionCell: 'f37-action-cell',
    removeBtn: 'f37-remove-btn',
    addBtn: 'f37-add-btn',
    signatureSection: 'f37-signature-section',
    sigLine: 'f37-sig-line',
    input: 'f37-input',
    footerNote: 'f37-footer-note',
    noPrint: 'no-print'
  }
},
// Form 37 - Risk Summary Form
'form-37': {
  id: 'form-37',
  name: 'Form 37 - Risk Summary Form',
  description: 'Comprehensive risk summary form with trend analysis and mitigation status tracking across multiple risk categories',
  category: 'Risk Management',
  categoryGroup: 'general',
  icon: '📊',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/037',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Dynamic Risk Summary Table
    {
      id: 'riskSummaryRows',
      label: 'Risk Summary Table',
      type: 'array',
      required: true,
      minItems: 5,
      defaultRows: 5,
      maxRows: 50,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'currentRisk',
          label: 'Current Risks (Summary)',
          type: 'textarea',
          required: true,
          placeholder: 'Summarize current risk...',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 3,
          order: 1,
          width: '25%',
          cssClass: 'f37-textarea',
          helpText: 'Brief summary of the identified risk'
        },
        {
          id: 'beforeMitigation',
          label: 'Before existing mitigation',
          type: 'textarea',
          required: true,
          placeholder: 'Risk status before any mitigation...',
          validation: {
            minLength: 5,
            maxLength: 300
          },
          rows: 2,
          order: 2,
          width: '20%',
          cssClass: 'f37-textarea',
          helpText: 'Initial risk assessment before controls'
        },
        {
          id: 'afterExisting',
          label: 'After existing mitigation',
          type: 'textarea',
          required: true,
          placeholder: 'Risk status after current controls...',
          validation: {
            minLength: 5,
            maxLength: 300
          },
          rows: 2,
          order: 3,
          width: '20%',
          cssClass: 'f37-textarea',
          helpText: 'Current risk level with existing controls'
        },
        {
          id: 'afterFuture',
          label: 'After future mitigation actions',
          type: 'textarea',
          required: true,
          placeholder: 'Projected risk after future actions...',
          validation: {
            minLength: 5,
            maxLength: 300
          },
          rows: 2,
          order: 4,
          width: '20%',
          cssClass: 'f37-textarea',
          helpText: 'Target risk level after planned improvements'
        },
        {
          id: 'trend',
          label: 'Trend',
          type: 'textarea',
          required: true,
          placeholder: 'Describe risk trend...',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          rows: 2,
          order: 5,
          width: '15%',
          cssClass: 'f37-textarea',
          helpText: 'Risk direction: Improving, Stable, or Deteriorating'
        }
      ],
      section: 'Risk Summary',
      order: 1,
      instructions: 'Complete risk summary with status before, during, and after mitigation, plus trend analysis'
    },
    
    // Compiled By Section
    {
      id: 'compiledBy',
      label: 'Compiled by',
      type: 'text',
      required: true,
      placeholder: 'Enter compiler name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Compilation',
      order: 2,
      cssClass: 'f37-input'
    },
    {
      id: 'compiledSignature',
      label: 'Signature',
      type: 'text',
      required: true,
      placeholder: 'Signature/initials',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Compilation',
      order: 3,
      cssClass: 'f37-input'
    }
  ],
  
  // Predefined options for risk management
  predefinedOptions: {
    riskTrends: [
      'Improving - Risk is decreasing over time',
      'Stable - Risk remains at consistent level',
      'Deteriorating - Risk is increasing over time',
      'Volatile - Risk level fluctuates frequently',
      'Emerging - New risk becoming apparent',
      'Controlled - Risk effectively managed',
      'Escalating - Requires immediate attention'
    ],
    riskStatusLevels: [
      'Critical - Immediate action required',
      'High - Action within 7 days',
      'Medium - Action within 30 days',
      'Low - Monitor and review quarterly',
      'Negligible - Acceptable level'
    ],
    mitigationEffectiveness: [
      'Highly Effective - Controls work very well',
      'Effective - Controls work as intended',
      'Partially Effective - Some gaps remain',
      'Ineffective - Controls not working',
      'No Controls - No mitigation in place'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '5 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 5,
    maxNumberOfRows: 50,
    requiresRiskManagerReview: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    multiPageForm: false,
    requiresCompilationSignature: true,
    trendAnalysisEnabled: true,
    riskMatrixIntegration: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Risk Management Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 31000:2018',
    complianceLevel: 'Mandatory',
    formType: 'Risk Summary',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    relatedForms: ['form-35', 'form-36', 'form-34'],
    riskManagementProcess: 'Step 3: Risk Summary & Reporting',
    reviewFrequency: 'Monthly',
    strategicImportance: 'High',
    reportingTool: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'risk_analyst',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'risk_analyst',
        action: 'submit'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'risk_manager_review',
        name: 'Risk Manager Review',
        role: 'risk_manager',
        action: 'review_summary'
      },
      {
        id: 'trend_analysis',
        name: 'Trend Analysis',
        role: 'risk_analyst',
        action: 'analyze_trends'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'senior_manager',
        action: 'approve'
      },
      {
        id: 'published',
        name: 'Published to Stakeholders',
        role: 'communication_officer',
        action: 'publish'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_review', condition: 'auto' },
      { from: 'department_review', to: 'risk_manager_review', condition: 'approved' },
      { from: 'risk_manager_review', to: 'trend_analysis', condition: 'summary_approved' },
      { from: 'trend_analysis', to: 'management_approval', condition: 'analysis_completed' },
      { from: 'management_approval', to: 'published', condition: 'approved' },
      { from: 'published', to: 'archived', condition: '30_days_after_publication' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    trendAnalysisRequired: true,
    stakeholderCommunicationRequired: true,
    reviewFrequency: 'Monthly',
    retentionPeriod: '5 years'
  },
  
  // Default values
  defaultValues: {
    riskSummaryRows: () => Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      currentRisk: '',
      beforeMitigation: '',
      afterExisting: '',
      afterFuture: '',
      trend: ''
    })),
    compiledBy: '',
    compiledSignature: ''
  },
  
  // Auto-calculation functions for risk metrics
  autoCalculations: {
    overallRiskTrend: {
      calculateFrom: ['riskSummaryRows.trend'],
      function: 'calculateOverallTrend',
      targetField: 'overallTrend'
    },
    riskReductionRate: {
      calculateFrom: ['riskSummaryRows.beforeMitigation', 'riskSummaryRows.afterFuture'],
      function: 'calculateRiskReduction',
      targetField: 'riskReductionRate'
    },
    summaryMetrics: {
      calculateFrom: ['riskSummaryRows'],
      function: 'calculateSummaryMetrics',
      targetField: 'summaryMetrics'
    }
  },
  
  // Risk calculation functions
  riskCalculationFunctions: {
    calculateOverallTrend: (trends) => {
      const trendScores = {
        'improving': 1,
        'stable': 2,
        'deteriorating': 3,
        'volatile': 4,
        'emerging': 3,
        'controlled': 1,
        'escalating': 5
      };
      
      const averageScore = trends.reduce((sum, trend) => {
        const score = trendScores[trend?.toLowerCase()] || 2;
        return sum + score;
      }, 0) / trends.length;
      
      if (averageScore <= 1.5) return 'Overall Improving';
      if (averageScore <= 2.5) return 'Overall Stable';
      if (averageScore <= 3.5) return 'Overall Deteriorating';
      return 'Overall Critical';
    },
    
    calculateRiskReduction: (beforeArray, afterArray) => {
      let totalReduction = 0;
      let count = 0;
      
      for (let i = 0; i < Math.min(beforeArray.length, afterArray.length); i++) {
        const before = beforeArray[i]?.toLowerCase();
        const after = afterArray[i]?.toLowerCase();
        
        const riskLevels = {
          'critical': 5, 'high': 4, 'medium': 3, 'low': 2, 'negligible': 1
        };
        
        const beforeScore = riskLevels[before] || 3;
        const afterScore = riskLevels[after] || 3;
        
        if (afterScore < beforeScore) {
          totalReduction += (beforeScore - afterScore) / beforeScore;
          count++;
        }
      }
      
      return count > 0 ? Math.round((totalReduction / count) * 100) : 0;
    },
    
    calculateSummaryMetrics: (rows) => {
      const metrics = {
        totalRisks: rows.length,
        criticalRisks: 0,
        improvingTrends: 0,
        deterioratingTrends: 0,
        fullyMitigated: 0
      };
      
      rows.forEach(row => {
        const before = row.beforeMitigation?.toLowerCase();
        const afterFuture = row.afterFuture?.toLowerCase();
        const trend = row.trend?.toLowerCase();
        
        if (before?.includes('critical') || before?.includes('high')) {
          metrics.criticalRisks++;
        }
        
        if (trend?.includes('improving') || trend?.includes('controlled')) {
          metrics.improvingTrends++;
        } else if (trend?.includes('deteriorating') || trend?.includes('escalating')) {
          metrics.deterioratingTrends++;
        }
        
        if (afterFuture?.includes('low') || afterFuture?.includes('negligible')) {
          metrics.fullyMitigated++;
        }
      });
      
      return metrics;
    }
  },
  
  // Validation rules specific to Form37
  validationRules: {
    minimumRows: {
      rule: 'minimum_items',
      field: 'riskSummaryRows',
      min: 3,
      message: 'At least 3 risk summary entries are required'
    },
    riskDescriptionMinimum: {
      rule: 'minimum_length',
      field: 'riskSummaryRows.currentRisk',
      length: 10,
      message: 'Risk description must be at least 10 characters'
    },
    statusProgression: {
      rule: 'risk_progression',
      fields: ['riskSummaryRows.beforeMitigation', 'riskSummaryRows.afterExisting', 'riskSummaryRows.afterFuture'],
      message: 'Risk should show improvement from before → after existing → after future'
    },
    trendConsistency: {
      rule: 'trend_consistency',
      fields: ['riskSummaryRows.trend', 'riskSummaryRows.afterFuture'],
      message: 'Trend direction should be consistent with future mitigation plans'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    afterFuture: {
      dependsOn: ['afterExisting', 'trend'],
      condition: (afterExisting, trend) => {
        const isImproving = trend?.toLowerCase().includes('improving');
        const isControlled = trend?.toLowerCase().includes('controlled');
        return isImproving || isControlled;
      },
      validation: 'should_show_improvement',
      message: 'Future mitigation should show improvement for improving/controlled trends'
    }
  },
  
  // Risk management specific properties
  riskManagementProperties: {
    summaryCategories: [
      'Strategic Risks',
      'Operational Risks',
      'Financial Risks',
      'Compliance Risks',
      'Reputational Risks',
      'Security Risks',
      'Project Risks',
      'Supply Chain Risks'
    ],
    trendIndicators: {
      improving: ['Decreasing frequency', 'Reducing impact', 'Better controls', 'Lower scores'],
      stable: ['Consistent levels', 'No significant change', 'Maintained controls'],
      deteriorating: ['Increasing frequency', 'Growing impact', 'Control failures', 'Higher scores']
    },
    reportingPeriods: [
      'Weekly',
      'Monthly',
      'Quarterly',
      'Semi-Annually',
      'Annually',
      'Event-Driven'
    ]
  },
  
  // Integration with other risk forms
  riskFormIntegration: {
    withForm35: {
      description: 'Summarizes identified risks from Form 35',
      integrationType: 'upstream',
      dataFlow: 'form35_risk_identification → form37_risk_summary',
      autoImport: true,
      fieldsMapped: [
        'risk → currentRisk',
        'riskCategory → riskCategory'
      ]
    },
    withForm36: {
      description: 'Uses registered risk data from Form 36',
      integrationType: 'upstream',
      dataFlow: 'form36_risk_registration → form37_risk_summary',
      autoImport: true,
      fieldsMapped: [
        'description → currentRisk',
        'statusBefore → beforeMitigation',
        'statusAfterExisting → afterExisting',
        'statusAfterFuture → afterFuture'
      ]
    },
    withForm34: {
      description: 'Feeds into risk evaluation and treatment',
      integrationType: 'downstream',
      dataFlow: 'form37_risk_summary → form34_risk_evaluation',
      fieldsMapped: [
        'currentRisk → identifiedRisk',
        'trend → riskTrend'
      ]
    }
  },
  
  // Notification settings
  notifications: {
    toRiskAnalyst: {
      methods: ['email', 'system_notification'],
      events: [
        'summary_due',
        'review_assigned',
        'trend_analysis_required',
        'approval_status'
      ],
      templates: {
        due: 'Risk summary report is due',
        review: 'Your risk summary requires review',
        approved: 'Risk summary approved by management'
      }
    },
    toRiskManager: {
      methods: ['email', 'system_notification'],
      events: [
        'summary_submitted',
        'critical_trend_identified',
        'approval_required',
        'monthly_report_ready'
      ]
    },
    toManagement: {
      methods: ['email', 'report'],
      events: [
        'summary_approved',
        'critical_risks_summary',
        'quarterly_trend_report',
        'escalation_required'
      ]
    },
    toStakeholders: {
      methods: ['email', 'newsletter'],
      events: [
        'summary_published',
        'significant_improvements',
        'periodic_updates'
      ],
      optional: true
    },
    reminders: [
      { daysBefore: 7, target: 'summary_due', action: 'send_preparation_reminder' },
      { daysBefore: 3, target: 'review_due', action: 'send_review_reminder' },
      { daysAfter: 1, target: 'summary_published', action: 'send_acknowledgement' },
      { daysAfter: 30, target: 'next_summary_due', action: 'send_follow_up' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['riskSummaryRows', 'compiledBy', 'compiledSignature'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackTrendChanges: true,
    trackStatusUpdates: true,
    trackMitigationProgress: true,
    trackReviewHistory: true,
    versionHistory: true,
    complianceLog: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'risk_summary_report',
      'trend_analysis_report',
      'mitigation_progress_report',
      'executive_summary',
      'dashboard_report',
      'compliance_report'
    ],
    includeMetrics: true,
    metrics: [
      'total_risks_summarized',
      'risk_distribution_by_category',
      'trend_analysis',
      'mitigation_progress_rate',
      'critical_risks_count',
      'improvement_rate',
      'risk_reduction_percentage'
    ],
    autoGenerateCharts: true,
    chartTypes: ['line', 'bar', 'pie', 'radar', 'heatmap', 'gauge'],
    exportFormats: ['pdf', 'excel', 'csv', 'powerpoint', 'dashboard_export'],
    scheduledReports: [
      'weekly_risk_summary',
      'monthly_trend_analysis',
      'quarterly_executive_summary',
      'annual_risk_portfolio'
    ],
    dashboardWidgets: [
      'risk_trend_chart',
      'mitigation_progress',
      'top_risks_summary',
      'category_distribution',
      'improvement_timeline',
      'compliance_status'
    ]
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'RISK SUMMARY FORM',
      documentNumber: 'OF/DG/037',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      currentRisk: 'Current Risks (Summary)',
      beforeMitigation: 'Before existing mitigation',
      afterExisting: 'After existing mitigation',
      afterFuture: 'After future mitigation actions',
      trend: 'Trend'
    },
    signatureLabels: {
      compiledBy: 'Compiled by:',
      signature: 'Signature:'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f37-wrapper',
    containerFixed: 'f37-container-fixed',
    bodyContent: 'f37-body-content',
    mainTable: 'f37-main-table',
    textarea: 'f37-textarea',
    actionCell: 'f37-action-cell',
    removeBtn: 'f37-remove-btn',
    addBtn: 'f37-add-btn',
    signatureSection: 'f37-signature-section',
    sigLine: 'f37-sig-line',
    input: 'f37-input',
    footerNote: 'f37-footer-note',
    noPrint: 'no-print'
  }
},
// Add this to the formsDatabase object after form-37:

// Form 38 - Service Request Follow-up Form
'form-38': {
  id: 'form-38',
  name: 'Form 38 - Service Request Follow-up Form',
  description: 'Track service request delivery, completion, and follow-up with detailed status tracking',
  category: 'Service Management',
  categoryGroup: 'general',
  icon: '📋',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/038',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Department/Service Field
    {
      id: 'deptService',
      label: 'Department/Service',
      type: 'text',
      required: true,
      placeholder: 'Enter department or service name',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Basic Information',
      order: 1,
      cssClass: 'f38-underline-input'
    },
    
    // Dynamic Follow-up Table
    {
      id: 'followUpRows',
      label: 'Service Request Follow-up Table',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 5,
      maxRows: 50,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'S.N.',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1,
          width: '45px',
          cssClass: 'f38-sn-cell'
        },
        {
          id: 'requestNo',
          label: 'Service Request No',
          type: 'text',
          required: true,
          placeholder: 'Enter service request number',
          validation: {
            pattern: '^SR-[0-9]{4}-[0-9]{3}$',
            minLength: 5,
            maxLength: 20
          },
          order: 2,
          width: '80px',
          helpText: 'Format: SR-YYYY-NNN'
        },
        {
          id: 'description',
          label: 'Brief Description of the Requested Service',
          type: 'textarea',
          required: true,
          placeholder: 'Describe the service requested...',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 3,
          helpText: 'Brief description of what service was requested'
        },
        {
          id: 'deliveredTo',
          label: 'Service requests delivered to',
          type: 'text',
          required: true,
          placeholder: 'Recipient name/department',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 4,
          helpText: 'Person or department that received the request'
        },
        {
          id: 'dateDelivered',
          label: 'Date Delivered',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 5,
          width: '90px'
        },
        {
          id: 'signature',
          label: 'Signature of Recipient',
          type: 'text',
          required: true,
          placeholder: 'Recipient signature/initials',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 6,
          helpText: 'Signature of person receiving the request'
        },
        {
          id: 'issuedBy',
          label: 'Issued By',
          type: 'text',
          required: true,
          placeholder: 'Issuer name',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 7,
          width: '80px',
          helpText: 'Person who issued the service request'
        },
        {
          id: 'completedDate',
          label: 'Service completed Date',
          type: 'date',
          required: false,
          validation: {
            minDateField: 'dateDelivered',
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 8,
          width: '90px'
        },
        {
          id: 'remarks',
          label: 'Remarks',
          type: 'textarea',
          required: false,
          placeholder: 'Any additional remarks...',
          validation: {
            maxLength: 200
          },
          rows: 2,
          order: 9,
          helpText: 'Additional notes or comments'
        }
      ],
      section: 'Follow-up Details',
      order: 2,
      instructions: 'Track service request delivery, completion, and follow-up status'
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 20,
    requiresApproval: false,
    retentionPeriod: '2 years',
    allowFileAttachment: false,
    defaultNumberOfRows: 5,
    maxNumberOfRows: 50,
    autoNumberRows: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresServiceManagerReview: false,
    followUpTrackingEnabled: true,
    autoCalculateMetrics: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Service Management Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 20000-1:2018',
    complianceLevel: 'Recommended',
    formType: 'Service Request Follow-up',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    bilingualSupport: true,
    serviceManagementStandard: true,
    relatedForms: ['form-14'],
    serviceLevelAgreement: 'Standard',
    reviewFrequency: 'Weekly'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'service_coordinator',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'service_coordinator',
        action: 'submit'
      },
      {
        id: 'delivery_tracking',
        name: 'Delivery Tracking',
        role: 'delivery_officer',
        action: 'track_delivery'
      },
      {
        id: 'completion_tracking',
        name: 'Completion Tracking',
        role: 'service_provider',
        action: 'track_completion'
      },
      {
        id: 'follow_up',
        name: 'Follow-up Required',
        role: 'service_coordinator',
        action: 'follow_up'
      },
      {
        id: 'completed',
        name: 'Completed',
        role: 'service_manager',
        action: 'close'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'delivery_tracking', condition: 'auto' },
      { from: 'delivery_tracking', to: 'completion_tracking', condition: 'delivered' },
      { from: 'completion_tracking', to: 'follow_up', condition: 'requires_follow_up' },
      { from: 'completion_tracking', to: 'completed', condition: 'all_completed' },
      { from: 'follow_up', to: 'completed', condition: 'follow_up_done' },
      { from: 'completed', to: 'archived', condition: '30_days_after_completion' }
    ],
    approvalRequired: false,
    requiresDeliveryConfirmation: true,
    requiresCompletionTracking: true,
    followUpThreshold: '7 days',
    autoCompletion: true
  },
  
  // Default values
  defaultValues: {
    followUpRows: () => Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      sn: i + 1,
      requestNo: '',
      description: '',
      deliveredTo: '',
      dateDelivered: new Date().toISOString().split('T')[0],
      signature: '',
      issuedBy: '',
      completedDate: '',
      remarks: ''
    }))
  },
  
  // Auto-calculation functions for service metrics
  autoCalculations: {
    deliveryRate: {
      calculateFrom: ['followUpRows'],
      function: 'calculateDeliveryRate',
      targetField: 'deliveryRate'
    },
    completionRate: {
      calculateFrom: ['followUpRows'],
      function: 'calculateCompletionRate',
      targetField: 'completionRate'
    },
    averageCompletionTime: {
      calculateFrom: ['followUpRows'],
      function: 'calculateAverageCompletionTime',
      targetField: 'averageCompletionTime'
    }
  },
  
  // Service metrics calculation functions
  serviceMetricsFunctions: {
    calculateDeliveryRate: (rows) => {
      const deliveredCount = rows.filter(row => 
        row.dateDelivered && row.dateDelivered !== '' && 
        row.signature && row.signature !== ''
      ).length;
      return rows.length > 0 ? Math.round((deliveredCount / rows.length) * 100) : 0;
    },
    
    calculateCompletionRate: (rows) => {
      const completedCount = rows.filter(row => 
        row.completedDate && row.completedDate !== ''
      ).length;
      return rows.length > 0 ? Math.round((completedCount / rows.length) * 100) : 0;
    },
    
    calculateAverageCompletionTime: (rows) => {
      let totalDays = 0;
      let completedCount = 0;
      
      rows.forEach(row => {
        if (row.dateDelivered && row.completedDate && 
            row.dateDelivered !== '' && row.completedDate !== '') {
          const deliveredDate = new Date(row.dateDelivered);
          const completedDate = new Date(row.completedDate);
          const timeDiff = completedDate - deliveredDate;
          const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
          
          if (daysDiff >= 0) {
            totalDays += daysDiff;
            completedCount++;
          }
        }
      });
      
      return completedCount > 0 ? Math.round(totalDays / completedCount) : 0;
    }
  },
  
  // Validation rules specific to Form38
  validationRules: {
    minimumRows: {
      rule: 'minimum_items',
      field: 'followUpRows',
      min: 1,
      message: 'At least one service request entry is required'
    },
    requestNumberFormat: {
      rule: 'service_request_format',
      field: 'followUpRows.requestNo',
      pattern: '^SR-[0-9]{4}-[0-9]{3}$',
      message: 'Service request number must be in format: SR-YYYY-NNN'
    },
    dateSequence: {
      rule: 'completion_date_after_delivery',
      fields: ['followUpRows.completedDate', 'followUpRows.dateDelivered'],
      message: 'Completion date must be on or after delivery date'
    },
    deliveryConfirmation: {
      rule: 'delivery_confirmation_required',
      field: 'followUpRows.signature',
      condition: 'followUpRows.dateDelivered && followUpRows.dateDelivered !== ""',
      message: 'Signature is required when delivery date is provided'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    completedDate: {
      dependsOn: 'dateDelivered',
      condition: (dateDelivered) => dateDelivered && dateDelivered !== '',
      validation: 'date_must_be_after_delivery',
      message: 'Completion date must be after delivery date'
    },
    signature: {
      dependsOn: 'dateDelivered',
      condition: (dateDelivered) => dateDelivered && dateDelivered !== '',
      required: true,
      message: 'Signature is required when delivery date is provided'
    }
  },
  
  // Service management specific properties
  serviceManagementProperties: {
    serviceCategories: [
      'IT Support',
      'Facilities Maintenance',
      'Administrative Support',
      'Technical Support',
      'Customer Service',
      'Document Processing',
      'Training Support',
      'Equipment Maintenance',
      'Other'
    ],
    priorityLevels: [
      { value: 'urgent', label: 'Urgent (4 hours)', color: '#dc2626' },
      { value: 'high', label: 'High (24 hours)', color: '#ea580c' },
      { value: 'medium', label: 'Medium (48 hours)', color: '#ca8a04' },
      { value: 'low', label: 'Low (5 days)', color: '#16a34a' }
    ],
    statuses: [
      'New',
      'Assigned',
      'In Progress',
      'Delivered',
      'In Review',
      'Completed',
      'Pending Follow-up',
      'Escalated',
      'Closed'
    ],
    serviceLevelAgreements: {
      urgent: '4 hours',
      high: '24 hours',
      medium: '48 hours',
      low: '5 days'
    }
  },
  
  // Integration with Form 14
  formIntegration: {
    withForm14: {
      description: 'Follow-up for service requests created in Form 14',
      integrationType: 'downstream',
      dataFlow: 'form14_service_request → form38_service_follow_up',
      autoImport: true,
      fieldsMapped: [
        'requestNo → requestNo',
        'serviceRequested → description',
        'requestedBy → issuedBy'
      ]
    }
  },
  
  // Notification settings
  notifications: {
    toServiceCoordinator: {
      methods: ['email', 'system_notification'],
      events: [
        'follow_up_created',
        'delivery_confirmed',
        'completion_overdue',
        'metrics_ready'
      ],
      templates: {
        created: 'New service follow-up created',
        delivered: 'Service request delivered',
        overdue: 'Service completion overdue'
      }
    },
    toServiceProvider: {
      methods: ['email', 'work_order'],
      events: [
        'service_assigned',
        'delivery_required',
        'completion_reminder',
        'follow_up_required'
      ]
    },
    toRecipient: {
      methods: ['email', 'sms'],
      events: [
        'service_delivered',
        'signature_required',
        'completion_confirmation'
      ],
      optional: true
    },
    toManagement: {
      methods: ['email', 'report'],
      events: [
        'weekly_summary',
        'sla_violation',
        'performance_report',
        'escalation_needed'
      ]
    },
    reminders: [
      { daysAfter: 1, target: 'delivery_confirmation', action: 'confirm_delivery' },
      { daysAfter: 3, target: 'completion_reminder', action: 'complete_service' },
      { daysAfter: 7, target: 'follow_up_required', action: 'follow_up_required' },
      { daysAfter: 30, target: 'closure_reminder', action: 'close_follow_up' }
    ]
  },
  
  // Performance tracking
  performanceTracking: {
    enabled: true,
    trackMetrics: true,
    metrics: [
      'delivery_rate',
      'completion_rate',
      'average_completion_time',
      'sla_compliance_rate',
      'customer_satisfaction'
    ],
    targets: {
      deliveryRate: '100% within 24 hours',
      completionRate: '95% within SLA',
      averageCompletionTime: '3 days',
      slaCompliance: '90%'
    },
    improvementCycle: 'Plan-Do-Check-Act'
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['deptService', 'followUpRows'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackDeliveryTimes: true,
    trackCompletionTimes: true,
    trackServiceQuality: true,
    trackFollowUpActions: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'service_follow_up_summary',
      'delivery_compliance_report',
      'completion_performance_report',
      'sla_compliance_report',
      'service_quality_report'
    ],
    includeMetrics: true,
    metrics: [
      'total_services_tracked',
      'delivery_rate',
      'completion_rate',
      'average_completion_time',
      'sla_compliance_rate',
      'pending_follow_ups'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'gauge', 'timeline'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'daily_follow_up_summary',
      'weekly_performance_report',
      'monthly_service_report',
      'quarterly_sla_report'
    ],
    dashboardWidgets: [
      'service_tracking_timeline',
      'delivery_compliance',
      'completion_performance',
      'sla_compliance_status',
      'service_category_distribution'
    ]
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'SERVICE REQUEST FOLLOW-UP FORM',
      documentNumber: 'OF/DG/038',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      sn: 'S.N.',
      requestNo: 'Service Request No',
      description: 'Brief Description of the Requested Service',
      deliveredTo: 'Service requests delivered to',
      dateDelivered: 'Date Delivered',
      signature: 'Signature of Recipient',
      issuedBy: 'Issued By',
      completedDate: 'Service completed Date',
      remarks: 'Remarks'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f38-wrapper',
    containerFixed: 'f38-container-fixed',
    bodyContent: 'f38-body-content',
    metaSection: 'f38-meta-section',
    label: 'f38-label',
    underlineInput: 'f38-underline-input',
    table: 'f38-table',
    snCell: 'f38-sn-cell',
    actionCell: 'f38-action-cell',
    removeBtn: 'f38-remove-btn',
    addBtn: 'f38-add-btn',
    footerMsg: 'f38-footer-msg',
    noPrint: 'no-print'
  }
},
// Add this to the formsDatabase object after form-38:

// Form 39 - Customer Order Acceptance Notification Form
'form-39': {
  id: 'form-39',
  name: 'Form 39 - Customer Order Acceptance Notification Form',
  description: 'Formal customer order acceptance notification with requirement matching and acceptance justification',
  category: 'Sales & Customer Service',
  categoryGroup: 'general',
  icon: '📋',
  priorityOptions: true,
  department: 'Sales',
  comingSoon: false,
  formNumber: 'OF/DG/039',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Top Metadata Fields
    {
      id: 'to',
      label: 'To',
      type: 'text',
      required: true,
      placeholder: 'Customer/Company name',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Notification Header',
      order: 1,
      cssClass: 'f39-line-input'
    },
    {
      id: 'date',
      label: 'Date',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Notification Header',
      order: 2,
      cssClass: 'f39-line-input'
    },
    
    // Dynamic Order Acceptance Table
    {
      id: 'orderRows',
      label: 'Order Acceptance Details',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 15,
      maxRows: 100,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'S. No',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1,
          width: '50px',
          cssClass: 'f39-center-text'
        },
        {
          id: 'productType',
          label: 'Product/Service type',
          type: 'text',
          required: true,
          placeholder: 'Enter product or service type',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 2,
          helpText: 'Type of product or service being ordered'
        },
        {
          id: 'companyReq',
          label: "Company's requirement",
          type: 'textarea',
          required: true,
          placeholder: 'Company specifications/standards...',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 3,
          helpText: 'Company standards or specifications for the product/service'
        },
        {
          id: 'customerReq',
          label: "Customer's Requirement",
          type: 'textarea',
          required: true,
          placeholder: 'Customer specifications/requirements...',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 4,
          helpText: 'Customer-specific requirements or specifications'
        },
        {
          id: 'reason',
          label: 'Reason for Acceptance',
          type: 'textarea',
          required: true,
          placeholder: 'Justification for accepting the order...',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 5,
          helpText: 'Why the company can accept and fulfill this order'
        },
        {
          id: 'remark',
          label: 'Remark',
          type: 'text',
          required: false,
          placeholder: 'Additional remarks',
          validation: {
            maxLength: 200
          },
          order: 6,
          helpText: 'Additional notes or comments'
        }
      ],
      section: 'Order Details',
      order: 3,
      instructions: 'List all products/services, match company and customer requirements, and provide acceptance reasons'
    },
    
    // Order Reference Section
    {
      id: 'orderNo',
      label: 'Order Number',
      type: 'text',
      required: true,
      placeholder: 'Customer order number',
      validation: {
        pattern: '^ORD-[0-9]{4}-[0-9]{3}$',
        minLength: 5,
        maxLength: 20
      },
      section: 'Order Reference',
      order: 4,
      cssClass: 'f39-inline-input'
    },
    {
      id: 'orderDate',
      label: 'Order Date',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Order Reference',
      order: 5,
      cssClass: 'f39-inline-input'
    },
    
    // Acceptance Message (auto-generated)
    {
      id: 'acceptanceMessage',
      label: 'Acceptance Message',
      type: 'textarea',
      required: false,
      readonly: true,
      section: 'Acceptance Notification',
      order: 6,
      autoGenerate: {
        template: 'According to your Order No {orderNo} date {orderDate} we are happy to notify you that we have accepted your requirements and can provide the service mentioned above.',
        dependsOn: ['orderNo', 'orderDate']
      }
    },
    
    // Approval Signature
    {
      id: 'directorateDirector',
      label: 'DIRECTORATE DIRECTOR',
      type: 'text',
      required: true,
      placeholder: 'Director name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Approval',
      order: 7,
      cssClass: 'f39-sig-line'
    },
    {
      id: 'directorSignature',
      label: 'Signature',
      type: 'text',
      required: true,
      placeholder: 'Director signature',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Approval',
      order: 8
    },
    {
      id: 'approvalDate',
      label: 'Approval Date',
      type: 'date',
      required: true,
      validation: {
        minDateField: 'date',
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Approval',
      order: 9
    }
  ],
  
  // Predefined options for product/service types
  predefinedOptions: {
    productTypes: [
      'Software Development',
      'IT Consulting',
      'Technical Support',
      'System Integration',
      'Cloud Services',
      'Data Analytics',
      'AI/ML Solutions',
      'Cybersecurity Services',
      'Hardware Supply',
      'Training Services',
      'Maintenance Services',
      'Custom Development',
      'Managed Services',
      'Professional Services',
      'Other'
    ],
    acceptanceReasons: [
      'Meets company standards',
      'Within technical capabilities',
      'Available resources',
      'Profitable margin',
      'Strategic alignment',
      'Capacity available',
      'Technical expertise present',
      'Quality standards met',
      'Delivery timeline achievable',
      'Customer requirements clear',
      'Legal compliance verified',
      'Risk assessment favorable',
      'Resource allocation possible'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level3',
    retentionPeriod: '7 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 15,
    maxNumberOfRows: 100,
    autoNumberRows: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresDirectorApproval: true,
    autoGenerateAcceptanceMessage: true,
    orderTrackingIntegration: true,
    customerPortalNotification: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Sales Department',
    confidentiality: 'Customer Confidential',
    basedOnStandard: 'ISO 9001:2015 (Clause 8.2)',
    complianceLevel: 'Mandatory',
    formType: 'Order Acceptance',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    bilingualSupport: true,
    salesProcessStandard: true,
    contractualDocument: true,
    legalStatus: 'Binding Acceptance',
    relatedForms: ['form-24', 'form-25'],
    reviewFrequency: 'Per Order',
    customerCommunication: 'Formal Notification'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'sales_engineer',
        action: 'save_draft'
      },
      {
        id: 'technical_review',
        name: 'Technical Review',
        role: 'technical_manager',
        action: 'review_technical'
      },
      {
        id: 'commercial_review',
        name: 'Commercial Review',
        role: 'commercial_manager',
        action: 'review_commercial'
      },
      {
        id: 'legal_review',
        name: 'Legal Review',
        role: 'legal_officer',
        action: 'review_legal',
        optional: true
      },
      {
        id: 'directorate_approval',
        name: 'Directorate Approval',
        role: 'directorate_director',
        action: 'approve'
      },
      {
        id: 'notification_sent',
        name: 'Notification Sent',
        role: 'customer_service',
        action: 'send_notification'
      },
      {
        id: 'customer_acknowledged',
        name: 'Customer Acknowledged',
        role: 'customer',
        action: 'acknowledge',
        optional: true
      },
      {
        id: 'order_activated',
        name: 'Order Activated',
        role: 'operations_manager',
        action: 'activate_order'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'technical_review', condition: 'submitted' },
      { from: 'technical_review', to: 'commercial_review', condition: 'approved' },
      { from: 'commercial_review', to: 'legal_review', condition: 'requires_legal' },
      { from: 'commercial_review', to: 'directorate_approval', condition: 'approved' },
      { from: 'legal_review', to: 'directorate_approval', condition: 'cleared' },
      { from: 'directorate_approval', to: 'notification_sent', condition: 'approved' },
      { from: 'notification_sent', to: 'customer_acknowledged', condition: 'acknowledged' },
      { from: 'notification_sent', to: 'order_activated', condition: 'auto_activate' },
      { from: 'customer_acknowledged', to: 'order_activated', condition: 'acknowledged' },
      { from: 'order_activated', to: 'archived', condition: 'order_completed' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    requiresDirectorApproval: true,
    legalReviewOptional: true,
    notificationRequired: true,
    orderActivationDelay: '2 days'
  },
  
  // Default values
  defaultValues: {
    date: () => new Date().toISOString().split('T')[0],
    orderRows: () => Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      sn: i + 1,
      productType: '',
      companyReq: '',
      customerReq: '',
      reason: '',
      remark: ''
    })),
    orderDate: () => {
      const date = new Date();
      date.setDate(date.getDate() - 7); // Default to 7 days ago for order date
      return date.toISOString().split('T')[0];
    },
    approvalDate: () => new Date().toISOString().split('T')[0]
  },
  
  // Auto-calculation functions for order analysis
  autoCalculations: {
    requirementMatchRate: {
      calculateFrom: ['orderRows'],
      function: 'calculateRequirementMatch',
      targetField: 'requirementMatchRate'
    },
    acceptanceScore: {
      calculateFrom: ['orderRows'],
      function: 'calculateAcceptanceScore',
      targetField: 'acceptanceScore'
    },
    orderSummary: {
      calculateFrom: ['orderRows'],
      function: 'generateOrderSummary',
      targetField: 'orderSummary'
    }
  },
  
  // Order analysis functions
  orderAnalysisFunctions: {
    calculateRequirementMatch: (rows) => {
      let matchCount = 0;
      rows.forEach(row => {
        if (row.companyReq && row.customerReq && 
            row.companyReq !== '' && row.customerReq !== '') {
          // Simple matching logic (can be enhanced)
          const companyWords = row.companyReq.toLowerCase().split(' ');
          const customerWords = row.customerReq.toLowerCase().split(' ');
          const matches = companyWords.filter(word => 
            customerWords.includes(word) && word.length > 3
          );
          if (matches.length >= Math.min(companyWords.length, customerWords.length) * 0.5) {
            matchCount++;
          }
        }
      });
      return rows.length > 0 ? Math.round((matchCount / rows.length) * 100) : 0;
    },
    
    calculateAcceptanceScore: (rows) => {
      let totalScore = 0;
      let scoredRows = 0;
      
      rows.forEach(row => {
        if (row.reason && row.reason !== '') {
          const reason = row.reason.toLowerCase();
          let score = 50; // Base score
          
          // Score based on reason keywords
          if (reason.includes('standard') || reason.includes('compliance')) score += 10;
          if (reason.includes('capability') || reason.includes('expertise')) score += 10;
          if (reason.includes('profitable') || reason.includes('margin')) score += 10;
          if (reason.includes('strategic') || reason.includes('alignment')) score += 10;
          if (reason.includes('available') || reason.includes('capacity')) score += 10;
          if (reason.includes('timeline') || reason.includes('delivery')) score += 10;
          if (reason.includes('quality') || reason.includes('assurance')) score += 10;
          
          totalScore += Math.min(score, 100);
          scoredRows++;
        }
      });
      
      return scoredRows > 0 ? Math.round(totalScore / scoredRows) : 0;
    },
    
    generateOrderSummary: (rows) => {
      const summary = {
        totalItems: rows.length,
        productTypes: {},
        acceptanceReasons: [],
        estimatedValue: 0
      };
      
      rows.forEach(row => {
        // Count product types
        if (row.productType && row.productType !== '') {
          summary.productTypes[row.productType] = (summary.productTypes[row.productType] || 0) + 1;
        }
        
        // Extract key reasons
        if (row.reason && row.reason !== '') {
          const reasons = row.reason.split(/[.,;]/).map(r => r.trim()).filter(r => r.length > 10);
          summary.acceptanceReasons.push(...reasons);
        }
        
        // Simple value estimation (placeholder logic)
        summary.estimatedValue += 1000; // Base value per item
      });
      
      return summary;
    }
  },
  
  // Validation rules specific to Form39
  validationRules: {
    minimumOrderItems: {
      rule: 'minimum_items',
      field: 'orderRows',
      min: 1,
      message: 'At least one order item is required'
    },
    orderNumberFormat: {
      rule: 'order_number_format',
      field: 'orderNo',
      pattern: '^ORD-[0-9]{4}-[0-9]{3}$',
      message: 'Order number must be in format: ORD-YYYY-NNN'
    },
    requirementMatch: {
      rule: 'requirement_compatibility',
      fields: ['orderRows.companyReq', 'orderRows.customerReq'],
      message: 'Company and customer requirements should be compatible'
    },
    justificationRequired: {
      rule: 'justification_required',
      field: 'orderRows.reason',
      condition: 'orderRows.productType && orderRows.productType !== ""',
      message: 'Acceptance reason is required for all order items'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    directorateDirector: {
      dependsOn: 'orderRows',
      condition: (rows) => rows && rows.length > 0,
      required: true,
      message: 'Director approval is required for order acceptance'
    },
    acceptanceMessage: {
      dependsOn: ['orderNo', 'orderDate'],
      condition: (orderNo, orderDate) => orderNo && orderNo !== '' && orderDate && orderDate !== '',
      autoGenerate: true,
      message: 'Acceptance message will be auto-generated'
    }
  },
  
  // Order management specific properties
  orderManagementProperties: {
    orderTypes: [
      'New Business',
      'Renewal',
      'Amendment',
      'Emergency',
      'Trial',
      'Pilot',
      'Strategic',
      'Standard'
    ],
    priorityLevels: [
      { value: 'critical', label: 'Critical (Immediate)', sla: '24 hours' },
      { value: 'high', label: 'High (Urgent)', sla: '48 hours' },
      { value: 'medium', label: 'Medium (Standard)', sla: '5 days' },
      { value: 'low', label: 'Low (Routine)', sla: '10 days' }
    ],
    acceptanceCriteria: [
      'Technical Feasibility',
      'Commercial Viability',
      'Resource Availability',
      'Quality Standards',
      'Legal Compliance',
      'Risk Assessment',
      'Customer Credit',
      'Strategic Alignment'
    ],
    notificationMethods: [
      'Official Letter',
      'Email',
      'Customer Portal',
      'Registered Post',
      'Courier',
      'Electronic Signature'
    ]
  },
  
  // Integration with customer service forms
  formIntegration: {
    withForm24: {
      description: 'Links to customer complaints for quality reference',
      integrationType: 'reference',
      dataFlow: 'form24_customer_complaint → form39_order_acceptance',
      qualityCheck: true
    },
    withForm25: {
      description: 'References complaint resolutions for customer satisfaction',
      integrationType: 'reference',
      dataFlow: 'form25_complaint_resolution → form39_order_acceptance',
      customerHistory: true
    }
  },
  
  // Legal and compliance requirements
  legalRequirements: {
    requiredElements: [
      'customer_identification',
      'order_reference',
      'product_specification',
      'acceptance_statement',
      'director_approval',
      'date_stamp'
    ],
    complianceChecks: [
      'contractual_validity',
      'terms_and_conditions',
      'pricing_accuracy',
      'delivery_commitments',
      'warranty_terms',
      'liability_limitations'
    ],
    retentionRequirements: {
      duration: '7 years',
      format: 'Electronic + Physical',
      accessibility: 'Authorized personnel only',
      backup: 'Daily + Monthly'
    }
  },
  
  // Notification settings
  notifications: {
    toCustomer: {
      methods: ['official_letter', 'email', 'customer_portal'],
      events: ['acceptance_notification', 'order_confirmation', 'status_update'],
      templates: {
        acceptance: 'Your order has been officially accepted',
        confirmation: 'Order confirmation details',
        update: 'Order status update'
      },
      languagePreference: true
    },
    toSalesTeam: {
      methods: ['email', 'system_notification'],
      events: ['draft_created', 'review_required', 'approval_completed', 'notification_sent']
    },
    toTechnicalTeam: {
      methods: ['email', 'work_order'],
      events: ['technical_review_assigned', 'requirements_verified', 'resource_allocation']
    },
    toCommercialTeam: {
      methods: ['email', 'system_notification'],
      events: ['commercial_review_assigned', 'pricing_approved', 'contract_terms_verified']
    },
    toDirector: {
      methods: ['email', 'priority_notification'],
      events: ['approval_required', 'high_value_order', 'strategic_customer']
    },
    reminders: [
      { daysBefore: 1, target: 'review_deadline', action: 'review_reminder' },
      { daysBefore: 0, target: 'approval_deadline', action: 'approval_reminder' },
      { daysAfter: 1, target: 'notification_confirmation', action: 'confirm_notification' },
      { daysAfter: 7, target: 'customer_follow_up', action: 'follow_up_customer' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['to', 'orderNo', 'orderRows', 'directorateDirector', 'acceptanceMessage'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackApprovalChain: true,
    trackNotificationHistory: true,
    trackCustomerCommunications: true,
    trackOrderModifications: true,
    versionHistory: true,
    complianceLog: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'order_acceptance_summary',
      'customer_order_analysis',
      'acceptance_metrics_report',
      'directorate_approval_log',
      'compliance_certificate'
    ],
    includeMetrics: true,
    metrics: [
      'order_acceptance_rate',
      'average_approval_time',
      'requirement_match_rate',
      'customer_satisfaction_score',
      'order_value_summary',
      'product_type_distribution'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'line', 'radar', 'timeline'],
    exportFormats: ['pdf', 'excel', 'csv', 'customer_portal'],
    scheduledReports: [
      'weekly_order_acceptance_summary',
      'monthly_customer_analysis',
      'quarterly_acceptance_metrics',
      'annual_directorate_report'
    ],
    dashboardWidgets: [
      'order_acceptance_trend',
      'customer_order_distribution',
      'approval_timeline',
      'product_type_breakdown',
      'acceptance_score_distribution'
    ]
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'CUSTOMER ORDER ACCEPTANCE NOTIFICATION FORM',
      documentNumber: 'OF/DG/039',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      sn: 'S. No',
      productType: 'Product/Service type',
      companyReq: "Company's requirement",
      customerReq: "Customer's Requirement",
      reason: 'Reason for Acceptance',
      remark: 'Remark'
    },
    acceptanceMessage: {
      template: 'According to your Order No {orderNo} date {orderDate} we are happy to notify you that we have accepted your requirements and can provide the service mentioned above.'
    },
    signatureLabel: {
      director: 'DIRECTORATE DIRECTOR'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f39-wrapper',
    containerFixed: 'f39-container-fixed',
    bodyContent: 'f39-body-content',
    topMeta: 'f39-top-meta',
    metaField: 'f39-meta-field',
    lineInput: 'f39-line-input',
    mainTable: 'f39-main-table',
    centerText: 'f39-center-text',
    actionCell: 'f39-action-cell',
    removeBtn: 'f39-remove-btn',
    addBtn: 'f39-add-btn',
    messageSection: 'f39-message-section',
    inlineInput: 'f39-inline-input',
    signatureBlock: 'f39-signature-block',
    sigLine: 'f39-sig-line',
    footerDisclaimer: 'f39-footer-disclaimer',
    noPrint: 'no-print'
  }
},
// Add this to the formsDatabase object after form-39:

// Form 40 - Customer Order Modification Notification Form
'form-40': {
  id: 'form-40',
  name: 'Form 40 - Customer Order Modification Notification Form',
  description: 'Formal notification of customer order modifications, amendments, and revised requirements with detailed change tracking',
  category: 'Sales & Customer Service',
  categoryGroup: 'general',
  icon: '📝',
  priorityOptions: true,
  department: 'Sales',
  comingSoon: false,
  formNumber: 'OF/DG/040',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Top Metadata Fields
    {
      id: 'to',
      label: 'To',
      type: 'text',
      required: true,
      placeholder: 'Customer/Company name',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Notification Header',
      order: 1,
      cssClass: 'f40-dash-input'
    },
    {
      id: 'date',
      label: 'Date',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Notification Header',
      order: 2,
      cssClass: 'f40-dash-input'
    },
    
    // Dynamic Order Modification Table
    {
      id: 'modificationRows',
      label: 'Order Modification Details',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 10,
      maxRows: 100,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'S. No',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1,
          width: '50px',
          cssClass: 'f40-sn-cell'
        },
        {
          id: 'productType',
          label: 'Product/Service type',
          type: 'text',
          required: true,
          placeholder: 'Enter product or service type',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 2,
          helpText: 'Type of product or service being modified'
        },
        {
          id: 'companyReq',
          label: "Company's requirement",
          type: 'textarea',
          required: true,
          placeholder: 'Original company specifications...',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 3,
          helpText: 'Original company standards or specifications'
        },
        {
          id: 'customerReq',
          label: "Customer's Requirement",
          type: 'textarea',
          required: true,
          placeholder: 'Original customer requirements...',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 4,
          helpText: 'Original customer-specific requirements'
        },
        {
          id: 'amendment',
          label: 'Amendment/change/revised Requirement',
          type: 'textarea',
          required: true,
          placeholder: 'Modified requirements or changes...',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 5,
          helpText: 'Details of the required amendments or changes'
        },
        {
          id: 'remark',
          label: 'Remark',
          type: 'text',
          required: false,
          placeholder: 'Additional remarks',
          validation: {
            maxLength: 200
          },
          order: 6,
          helpText: 'Additional notes or comments about the modification'
        }
      ],
      section: 'Modification Details',
      order: 3,
      instructions: 'List all products/services with original requirements and proposed amendments'
    },
    
    // Order Reference and Condition
    {
      id: 'orderNo',
      label: 'Order Number',
      type: 'text',
      required: true,
      placeholder: 'Customer order number',
      validation: {
        pattern: '^ORD-[0-9]{4}-[0-9]{3}$',
        minLength: 5,
        maxLength: 20
      },
      section: 'Order Reference',
      order: 4,
      cssClass: 'f40-inline-dash',
      width: '300px'
    },
    {
      id: 'condition',
      label: 'Condition/Reason',
      type: 'text',
      required: true,
      placeholder: 'Reason for modification',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Order Reference',
      order: 5,
      cssClass: 'f40-inline-dash',
      width: '150px'
    },
    
    // Modification Notification Message (auto-generated)
    {
      id: 'modificationMessage',
      label: 'Modification Notification',
      type: 'textarea',
      required: false,
      readonly: true,
      section: 'Notification Message',
      order: 6,
      autoGenerate: {
        template: 'According to your order {orderNo} we regret that we are unable to provide the above-mentioned items according {condition} inline we can provide the same item with the above amended/changed/requirement if there is still a need.',
        dependsOn: ['orderNo', 'condition']
      }
    },
    
    // Approval Signature
    {
      id: 'directorateDirector',
      label: 'Directorate Director',
      type: 'text',
      required: true,
      placeholder: 'Director name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Approval',
      order: 7,
      cssClass: 'f40-sig-title'
    },
    {
      id: 'directorSignature',
      label: 'Signature',
      type: 'text',
      required: true,
      placeholder: 'Director signature',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Approval',
      order: 8
    },
    {
      id: 'approvalDate',
      label: 'Approval Date',
      type: 'date',
      required: true,
      validation: {
        minDateField: 'date',
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Approval',
      order: 9
    }
  ],
  
  // Predefined options for modification types
  predefinedOptions: {
    amendmentTypes: [
      'Specification Change',
      'Quantity Adjustment',
      'Delivery Schedule',
      'Technical Modification',
      'Pricing Adjustment',
      'Scope Change',
      'Feature Addition',
      'Feature Removal',
      'Quality Requirement',
      'Compliance Update',
      'Packaging Change',
      'Documentation Update',
      'Testing Requirement',
      'Support Terms',
      'Other'
    ],
    modificationReasons: [
      'Technical Limitation',
      'Resource Constraint',
      'Quality Standards',
      'Cost Consideration',
      'Schedule Conflict',
      'Supplier Issue',
      'Regulatory Change',
      'Market Condition',
      'Customer Request',
      'Risk Mitigation',
      'Compliance Issue',
      'Technical Feasibility',
      'Production Capacity',
      'Material Availability'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level3',
    retentionPeriod: '7 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 10,
    maxNumberOfRows: 100,
    autoNumberRows: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresDirectorApproval: true,
    autoGenerateNotification: true,
    orderTrackingIntegration: true,
    requiresCustomerResponse: true,
    changeManagementEnabled: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Sales Department',
    confidentiality: 'Customer Confidential',
    basedOnStandard: 'ISO 9001:2015 (Clause 8.3)',
    complianceLevel: 'Mandatory',
    formType: 'Order Modification',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    bilingualSupport: true,
    salesProcessStandard: true,
    contractualDocument: true,
    legalStatus: 'Formal Modification',
    relatedForms: ['form-39', 'form-24', 'form-25'],
    reviewFrequency: 'Per Modification',
    customerCommunication: 'Formal Notification',
    changeControlProcess: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'sales_engineer',
        action: 'save_draft'
      },
      {
        id: 'technical_assessment',
        name: 'Technical Assessment',
        role: 'technical_manager',
        action: 'assess_modification'
      },
      {
        id: 'commercial_assessment',
        name: 'Commercial Assessment',
        role: 'commercial_manager',
        action: 'assess_commercial_impact'
      },
      {
        id: 'risk_assessment',
        name: 'Risk Assessment',
        role: 'risk_manager',
        action: 'assess_risks'
      },
      {
        id: 'legal_review',
        name: 'Legal Review',
        role: 'legal_officer',
        action: 'review_legal_implications',
        optional: true
      },
      {
        id: 'directorate_approval',
        name: 'Directorate Approval',
        role: 'directorate_director',
        action: 'approve_modification'
      },
      {
        id: 'customer_notification',
        name: 'Customer Notified',
        role: 'customer_service',
        action: 'send_modification_notice'
      },
      {
        id: 'customer_response',
        name: 'Customer Response Received',
        role: 'customer',
        action: 'respond_to_modification'
      },
      {
        id: 'order_update',
        name: 'Order Updated',
        role: 'operations_manager',
        action: 'update_order_system'
      },
      {
        id: 'implementation',
        name: 'Implementation',
        role: 'project_manager',
        action: 'implement_changes'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'technical_assessment', condition: 'submitted' },
      { from: 'technical_assessment', to: 'commercial_assessment', condition: 'technically_feasible' },
      { from: 'commercial_assessment', to: 'risk_assessment', condition: 'commercially_viable' },
      { from: 'risk_assessment', to: 'legal_review', condition: 'requires_legal' },
      { from: 'risk_assessment', to: 'directorate_approval', condition: 'risks_assessed' },
      { from: 'legal_review', to: 'directorate_approval', condition: 'legally_cleared' },
      { from: 'directorate_approval', to: 'customer_notification', condition: 'approved' },
      { from: 'customer_notification', to: 'customer_response', condition: 'notification_sent' },
      { from: 'customer_response', to: 'order_update', condition: 'customer_accepted' },
      { from: 'customer_response', to: 'draft', condition: 'customer_rejected', action: 'revise_modification' },
      { from: 'order_update', to: 'implementation', condition: 'system_updated' },
      { from: 'implementation', to: 'archived', condition: 'changes_implemented' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    requiresCustomerAcceptance: true,
    riskAssessmentRequired: true,
    legalReviewOptional: true,
    revisionCycles: 3,
    responseDeadline: '7 days'
  },
  
  // Default values
  defaultValues: {
    date: () => new Date().toISOString().split('T')[0],
    modificationRows: () => Array.from({ length: 10 }, (_, i) => ({
      id: Date.now() + i,
      sn: i + 1,
      productType: '',
      companyReq: '',
      customerReq: '',
      amendment: '',
      remark: ''
    })),
    condition: 'to the original specifications',
    approvalDate: () => new Date().toISOString().split('T')[0]
  },
  
  // Auto-calculation functions for change analysis
  autoCalculations: {
    changeImpactScore: {
      calculateFrom: ['modificationRows'],
      function: 'calculateChangeImpact',
      targetField: 'changeImpactScore'
    },
    complianceCheck: {
      calculateFrom: ['modificationRows'],
      function: 'checkCompliance',
      targetField: 'complianceStatus'
    },
    costImpact: {
      calculateFrom: ['modificationRows'],
      function: 'estimateCostImpact',
      targetField: 'estimatedCostImpact'
    }
  },
  
  // Change analysis functions
  changeAnalysisFunctions: {
    calculateChangeImpact: (rows) => {
      let totalImpact = 0;
      let assessedRows = 0;
      
      rows.forEach(row => {
        if (row.amendment && row.amendment !== '' && row.customerReq && row.customerReq !== '') {
          const originalLength = row.customerReq.length;
          const amendmentLength = row.amendment.length;
          const similarity = this.calculateTextSimilarity(row.customerReq, row.amendment);
          const impactScore = 100 - (similarity * 100); // Higher score = bigger change
          
          totalImpact += impactScore;
          assessedRows++;
        }
      });
      
      return assessedRows > 0 ? Math.round(totalImpact / assessedRows) : 0;
    },
    
    calculateTextSimilarity: (text1, text2) => {
      // Simple similarity calculation (can be enhanced)
      const words1 = text1.toLowerCase().split(/\s+/);
      const words2 = text2.toLowerCase().split(/\s+/);
      const commonWords = words1.filter(word => 
        words2.includes(word) && word.length > 3
      );
      const uniqueWords = new Set([...words1, ...words2]);
      return uniqueWords.size > 0 ? commonWords.length / uniqueWords.size : 0;
    },
    
    checkCompliance: (rows) => {
      const complianceChecks = {
        compliant: 0,
        requiresReview: 0,
        nonCompliant: 0
      };
      
      rows.forEach(row => {
        const text = (row.companyReq + ' ' + row.amendment).toLowerCase();
        
        if (text.includes('compliance') || text.includes('standard') || text.includes('regulation')) {
          if (text.includes('meets') || text.includes('complies') || text.includes('satisfies')) {
            complianceChecks.compliant++;
          } else if (text.includes('review') || text.includes('verify') || text.includes('check')) {
            complianceChecks.requiresReview++;
          } else {
            complianceChecks.nonCompliant++;
          }
        }
      });
      
      return complianceChecks;
    },
    
    estimateCostImpact: (rows) => {
      let estimatedImpact = 0;
      rows.forEach(row => {
        const amendment = row.amendment?.toLowerCase() || '';
        
        // Simple impact estimation based on keywords
        if (amendment.includes('increase') || amendment.includes('additional') || amendment.includes('enhance')) {
          estimatedImpact += 1000;
        } else if (amendment.includes('reduce') || amendment.includes('simplify') || amendment.includes('remove')) {
          estimatedImpact -= 500;
        } else if (amendment.includes('change') || amendment.includes('modify') || amendment.includes('update')) {
          estimatedImpact += 500;
        } else {
          estimatedImpact += 200; // Base change impact
        }
      });
      
      return estimatedImpact;
    }
  },
  
  // Validation rules specific to Form40
  validationRules: {
    minimumModifications: {
      rule: 'minimum_items',
      field: 'modificationRows',
      min: 1,
      message: 'At least one modification entry is required'
    },
    amendmentRequired: {
      rule: 'field_required_with_original',
      field: 'modificationRows.amendment',
      dependsOn: 'modificationRows.customerReq',
      message: 'Amendment details are required when customer requirements are specified'
    },
    justificationRequired: {
      rule: 'justification_required',
      field: 'condition',
      condition: 'modificationRows.length > 0',
      message: 'Reason/condition for modification is required'
    },
    directorApprovalRequired: {
      rule: 'director_approval_required',
      field: 'directorateDirector',
      condition: 'modificationRows.length > 0',
      message: 'Director approval is required for order modifications'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    modificationMessage: {
      dependsOn: ['orderNo', 'condition'],
      condition: (orderNo, condition) => orderNo && orderNo !== '' && condition && condition !== '',
      autoGenerate: true,
      message: 'Modification notification will be auto-generated'
    },
    riskAssessment: {
      dependsOn: 'modificationRows',
      condition: (rows) => rows && rows.length > 2,
      action: 'require_risk_assessment',
      message: 'Risk assessment required for modifications affecting 3+ items'
    }
  },
  
  // Change management specific properties
  changeManagementProperties: {
    changeTypes: [
      'Minor Change',
      'Major Change',
      'Critical Change',
      'Emergency Change',
      'Standard Change',
      'Normal Change'
    ],
    impactLevels: [
      { level: 'Low', description: 'Minimal impact, no schedule change', approval: 'Manager' },
      { level: 'Medium', description: 'Moderate impact, minor schedule change', approval: 'Department Head' },
      { level: 'High', description: 'Significant impact, schedule changes', approval: 'Director' },
      { level: 'Critical', description: 'Major impact, contract changes', approval: 'Executive' }
    ],
    approvalMatrix: {
      costThresholds: [
        { threshold: 1000, approver: 'Manager' },
        { threshold: 10000, approver: 'Department Head' },
        { threshold: 50000, approver: 'Director' },
        { threshold: 100000, approver: 'Executive Committee' }
      ],
      scheduleImpact: [
        { days: 1, approver: 'Manager' },
        { days: 3, approver: 'Department Head' },
        { days: 7, approver: 'Director' },
        { days: 14, approver: 'Executive Committee' }
      ]
    }
  },
  
  // Integration with other order forms
  formIntegration: {
    withForm39: {
      description: 'Links to original order acceptance for reference',
      integrationType: 'upstream',
      dataFlow: 'form39_order_acceptance → form40_order_modification',
      autoImport: true,
      fieldsMapped: [
        'orderNo → orderNo',
        'productType → productType',
        'companyReq → companyReq',
        'customerReq → customerReq',
        'to → to'
      ],
      versionControl: true
    },
    withForm24: {
      description: 'References customer complaints that may trigger modifications',
      integrationType: 'reference',
      dataFlow: 'form24_customer_complaint → form40_order_modification',
      qualityLink: true
    },
    withForm25: {
      description: 'References complaint resolutions that may require order modifications',
      integrationType: 'reference',
      dataFlow: 'form25_complaint_resolution → form40_order_modification',
      customerSatisfaction: true
    }
  },
  
  // Customer relationship management
  customerManagement: {
    communicationProtocol: {
      notificationMethods: ['Official Letter', 'Email', 'Customer Portal', 'Phone Call'],
      escalationPath: ['Account Manager', 'Sales Director', 'Customer Success Manager'],
      responseTracking: ['Acknowledgement', 'Acceptance', 'Rejection', 'Counter-proposal']
    },
    relationshipImpact: {
      monitoring: ['Customer Satisfaction', 'Trust Level', 'Future Business', 'Reference Value'],
      riskFactors: ['Frequent Changes', 'Unrealistic Expectations', 'Communication Gaps', 'Resource Constraints']
    }
  },
  
  // Notification settings
  notifications: {
    toCustomer: {
      methods: ['official_letter', 'email', 'customer_portal'],
      events: ['modification_proposed', 'modification_approved', 'response_required', 'modification_implemented'],
      templates: {
        proposed: 'Proposed modifications to your order',
        approved: 'Modifications approved and ready for implementation',
        response: 'Your response required for order modifications',
        implemented: 'Order modifications have been implemented'
      },
      urgencyLevel: 'High'
    },
    toInternalTeams: {
      salesTeam: {
        methods: ['email', 'system_notification'],
        events: ['modification_initiated', 'approval_required', 'customer_response', 'implementation_scheduled']
      },
      technicalTeam: {
        methods: ['email', 'change_request'],
        events: ['technical_assessment_required', 'feasibility_check', 'implementation_plan']
      },
      commercialTeam: {
        methods: ['email', 'system_notification'],
        events: ['commercial_assessment', 'pricing_update', 'contract_amendment']
      },
      management: {
        methods: ['email', 'dashboard'],
        events: ['approval_requested', 'high_impact_change', 'customer_escalation', 'summary_report']
      }
    },
    reminders: [
      { daysAfter: 1, target: 'customer_response', action: 'follow_up_customer' },
      { daysAfter: 3, target: 'internal_approval', action: 'escalate_approval' },
      { daysAfter: 7, target: 'implementation_deadline', action: 'schedule_implementation' },
      { daysAfter: 14, target: 'customer_follow_up', action: 'customer_satisfaction_check' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['to', 'orderNo', 'modificationRows', 'condition', 'directorateDirector'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackApprovalChain: true,
    trackCustomerCommunications: true,
    trackChangeHistory: true,
    trackCostImpact: true,
    trackComplianceChecks: true,
    versionHistory: true,
    complianceLog: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'modification_summary_report',
      'change_impact_analysis',
      'customer_response_report',
      'approval_process_report',
      'compliance_verification_report',
      'cost_impact_analysis'
    ],
    includeMetrics: true,
    metrics: [
      'modification_frequency',
      'average_approval_time',
      'customer_response_rate',
      'change_impact_score',
      'compliance_status',
      'cost_impact_total',
      'implementation_success_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'radar', 'waterfall', 'timeline'],
    exportFormats: ['pdf', 'excel', 'csv', 'change_log'],
    scheduledReports: [
      'weekly_modification_summary',
      'monthly_change_analysis',
      'quarterly_customer_modification_report',
      'annual_change_management_review'
    ],
    dashboardWidgets: [
      'modification_trend',
      'change_impact_distribution',
      'approval_timeline',
      'customer_response_status',
      'cost_impact_summary'
    ]
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'CUSTOMER ORDER MODIFICATION NOTIFICATION FORM',
      documentNumber: 'OF/DG/040',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      sn: 'S. No',
      productType: 'Product/Service type',
      companyReq: "Company's requirement",
      customerReq: "Customer's Requirement",
      amendment: 'Amendment/change/revised Requirement',
      remark: 'Remark'
    },
    notificationMessage: {
      template: 'According to your order {orderNo} we regret that we are unable to provide the above-mentioned items according {condition} inline we can provide the same item with the above amended/changed/requirement if there is still a need.'
    },
    signatureLabel: {
      director: 'Directorate Director'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f40-wrapper',
    containerFixed: 'f40-container-fixed',
    bodyContent: 'f40-body-content',
    metaHeader: 'f40-meta-header',
    metaLeft: 'f40-meta-left',
    metaRight: 'f40-meta-right',
    dashInput: 'f40-dash-input',
    table: 'f40-table',
    snCell: 'f40-sn-cell',
    actionCell: 'f40-action-cell',
    removeBtn: 'f40-remove-btn',
    addBtn: 'f40-add-btn',
    notificationPara: 'f40-notification-para',
    inlineDash: 'f40-inline-dash',
    footerSig: 'f40-footer-sig',
    sigLine: 'f40-sig-line',
    sigTitle: 'f40-sig-title',
    bottomNote: 'f40-bottom-note',
    noPrint: 'no-print'
  }
},
// Add this to the formsDatabase object after form-40:

// Form 41 - Customer Order Rejection Notification Form
'form-41': {
  id: 'form-41',
  name: 'Form 41 - Customer Order Rejection Notification Form',
  description: 'Formal notification of customer order rejection with detailed reasons, compliance tracking, and customer relationship management',
  category: 'Sales & Customer Service',
  categoryGroup: 'general',
  icon: '🚫',
  priorityOptions: true,
  department: 'Sales',
  comingSoon: false,
  formNumber: 'OF/DG/041',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Top Metadata Fields
    {
      id: 'to',
      label: 'To',
      type: 'text',
      required: true,
      placeholder: 'Customer/Company name',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Notification Header',
      order: 1,
      cssClass: 'f41-header-input'
    },
    {
      id: 'date',
      label: 'Date',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Notification Header',
      order: 2,
      cssClass: 'f41-header-input'
    },
    
    // Dynamic Order Rejection Table
    {
      id: 'rejectionRows',
      label: 'Order Rejection Details',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 5,
      maxRows: 50,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'S.No',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1,
          width: '50px',
          cssClass: 'f41-sn-cell'
        },
        {
          id: 'productType',
          label: 'Product Service/type',
          type: 'text',
          required: true,
          placeholder: 'Enter product or service type',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 2,
          helpText: 'Type of product or service being rejected'
        },
        {
          id: 'companyReq',
          label: "Company's requirement",
          type: 'textarea',
          required: true,
          placeholder: 'Company standards/specifications...',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 3,
          helpText: 'Company standards or specifications'
        },
        {
          id: 'customerReq',
          label: "Customers' Requirement",
          type: 'textarea',
          required: true,
          placeholder: 'Customer specifications/requirements...',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 4,
          helpText: 'Customer-specific requirements'
        },
        {
          id: 'rejectionReason',
          label: 'Reasons for rejection',
          type: 'textarea',
          required: true,
          placeholder: 'Detailed reasons for rejection...',
          validation: {
            minLength: 20,
            maxLength: 500
          },
          rows: 3,
          order: 5,
          helpText: 'Clear, professional explanation for rejection'
        },
        {
          id: 'remark',
          label: 'Remark',
          type: 'text',
          required: false,
          placeholder: 'Additional remarks',
          validation: {
            maxLength: 200
          },
          order: 6,
          helpText: 'Additional notes or comments'
        }
      ],
      section: 'Rejection Details',
      order: 3,
      instructions: 'Document all rejected items with clear reasons and supporting details'
    },
    
    // Order Reference Section
    {
      id: 'orderNo',
      label: 'Order Number',
      type: 'text',
      required: true,
      placeholder: 'Customer order number',
      validation: {
        pattern: '^ORD-[0-9]{4}-[0-9]{3}$',
        minLength: 5,
        maxLength: 20
      },
      section: 'Order Reference',
      order: 4,
      cssClass: 'f41-inline-dash',
      width: '320px'
    },
    {
      id: 'orderDate',
      label: 'Order Date',
      type: 'date',
      required: true,
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Order Reference',
      order: 5,
      cssClass: 'f41-inline-dash',
      width: '200px'
    },
    
    // Rejection Notification Message (auto-generated)
    {
      id: 'rejectionMessage',
      label: 'Rejection Notification',
      type: 'textarea',
      required: false,
      readonly: true,
      section: 'Notification Message',
      order: 6,
      autoGenerate: {
        template: 'According to your order No {orderNo} date {orderDate} we kindly notify you that we are unable to provide the service due to the reasons mentioned above.',
        dependsOn: ['orderNo', 'orderDate']
      }
    },
    
    // Approval Signature
    {
      id: 'directorateDirector',
      label: 'Directorate/Centre Director',
      type: 'text',
      required: true,
      placeholder: 'Director name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Approval',
      order: 7,
      cssClass: 'f41-sig-title'
    },
    {
      id: 'directorSignature',
      label: 'Signature',
      type: 'text',
      required: true,
      placeholder: 'Director signature',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Approval',
      order: 8
    },
    {
      id: 'approvalDate',
      label: 'Approval Date',
      type: 'date',
      required: true,
      validation: {
        minDateField: 'date',
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Approval',
      order: 9
    },
    
    // Alternative Solution (optional)
    {
      id: 'alternativeSolution',
      label: 'Alternative Solution',
      type: 'textarea',
      required: false,
      placeholder: 'Suggest alternative solutions or recommendations...',
      validation: {
        maxLength: 300
      },
      rows: 3,
      section: 'Customer Relationship Management',
      order: 10,
      helpText: 'Optional: Suggest alternatives to maintain customer relationship'
    },
    {
      id: 'followUpDate',
      label: 'Suggested Follow-up Date',
      type: 'date',
      required: false,
      validation: {
        minDate: new Date().toISOString().split('T')[0]
      },
      section: 'Customer Relationship Management',
      order: 11
    }
  ],
  
  // Predefined options for rejection reasons
  predefinedOptions: {
    rejectionCategories: [
      'Technical Infeasibility',
      'Resource Unavailability',
      'Quality Standards',
      'Cost Constraints',
      'Schedule Conflicts',
      'Capacity Limitations',
      'Regulatory Compliance',
      'Risk Assessment',
      'Strategic Misalignment',
      'Contractual Issues',
      'Market Conditions',
      'Supplier Constraints',
      'Technical Specifications',
      'Safety Requirements',
      'Environmental Regulations'
    ],
    rejectionSeverity: [
      'Critical - Cannot be fulfilled under any circumstances',
      'High - Significant barriers prevent fulfillment',
      'Medium - Major changes required for fulfillment',
      'Low - Minor issues prevent current fulfillment'
    ],
    alternativeActions: [
      'Recommend alternative supplier',
      'Suggest modified requirements',
      'Propose phased delivery',
      'Offer different product/service',
      'Recommend future timeline',
      'Suggest value engineering',
      'Propose trial/prototype',
      'Offer consulting services'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level3',
    retentionPeriod: '10 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 5,
    maxNumberOfRows: 50,
    autoNumberRows: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresDirectorApproval: true,
    requiresLegalReview: true,
    autoGenerateRejectionMessage: true,
    customerRelationshipProtection: true,
    requiresAlternativeConsideration: false
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Sales Department',
    confidentiality: 'Customer Confidential',
    basedOnStandard: 'ISO 9001:2015 (Clause 8.2)',
    complianceLevel: 'Mandatory',
    formType: 'Order Rejection',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    bilingualSupport: true,
    salesProcessStandard: true,
    contractualDocument: true,
    legalStatus: 'Formal Rejection',
    relatedForms: ['form-39', 'form-40', 'form-24'],
    reviewFrequency: 'Per Rejection',
    customerCommunication: 'Sensitive Notification',
    riskLevel: 'High'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'sales_engineer',
        action: 'save_draft'
      },
      {
        id: 'technical_validation',
        name: 'Technical Validation',
        role: 'technical_manager',
        action: 'validate_rejection_reasons'
      },
      {
        id: 'commercial_validation',
        name: 'Commercial Validation',
        role: 'commercial_manager',
        action: 'validate_commercial_aspects'
      },
      {
        id: 'legal_review',
        name: 'Legal Review',
        role: 'legal_officer',
        action: 'review_legal_implications'
      },
      {
        id: 'risk_assessment',
        name: 'Risk Assessment',
        role: 'risk_manager',
        action: 'assess_customer_relationship_risk'
      },
      {
        id: 'directorate_approval',
        name: 'Directorate Approval',
        role: 'directorate_director',
        action: 'approve_rejection'
      },
      {
        id: 'executive_escalation',
        name: 'Executive Escalation',
        role: 'executive_director',
        action: 'review_high_value_rejection',
        optional: true
      },
      {
        id: 'customer_notification',
        name: 'Customer Notification',
        role: 'customer_service_manager',
        action: 'send_rejection_notice'
      },
      {
        id: 'customer_response',
        name: 'Customer Response Management',
        role: 'customer_success_manager',
        action: 'manage_customer_response'
      },
      {
        id: 'relationship_recovery',
        name: 'Relationship Recovery',
        role: 'account_manager',
        action: 'implement_recovery_plan'
      },
      {
        id: 'lessons_learned',
        name: 'Lessons Learned',
        role: 'quality_manager',
        action: 'document_lessons_learned'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'technical_validation', condition: 'submitted' },
      { from: 'technical_validation', to: 'commercial_validation', condition: 'technically_valid' },
      { from: 'commercial_validation', to: 'legal_review', condition: 'commercially_valid' },
      { from: 'legal_review', to: 'risk_assessment', condition: 'legally_cleared' },
      { from: 'risk_assessment', to: 'directorate_approval', condition: 'risks_assessed' },
      { from: 'directorate_approval', to: 'executive_escalation', condition: 'high_value_order' },
      { from: 'directorate_approval', to: 'customer_notification', condition: 'approved' },
      { from: 'executive_escalation', to: 'customer_notification', condition: 'executive_approved' },
      { from: 'customer_notification', to: 'customer_response', condition: 'notification_sent' },
      { from: 'customer_response', to: 'relationship_recovery', condition: 'negative_response' },
      { from: 'customer_response', to: 'lessons_learned', condition: 'response_managed' },
      { from: 'relationship_recovery', to: 'lessons_learned', condition: 'recovery_completed' },
      { from: 'lessons_learned', to: 'archived', condition: 'review_completed' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    requiresLegalReview: true,
    requiresRiskAssessment: true,
    executiveEscalationThreshold: 'Order value > $100,000',
    customerResponseManagement: true,
    relationshipRecovery: true,
    lessonsLearned: true
  },
  
  // Default values
  defaultValues: {
    date: () => new Date().toISOString().split('T')[0],
    rejectionRows: () => Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      sn: i + 1,
      productType: '',
      companyReq: '',
      customerReq: '',
      rejectionReason: '',
      remark: ''
    })),
    orderDate: () => {
      const date = new Date();
      date.setDate(date.getDate() - 7); // Default to 7 days ago for order date
      return date.toISOString().split('T')[0];
    },
    approvalDate: () => new Date().toISOString().split('T')[0]
  },
  
  // Auto-calculation functions for rejection analysis
  autoCalculations: {
    rejectionRiskScore: {
      calculateFrom: ['rejectionRows'],
      function: 'calculateRejectionRisk',
      targetField: 'rejectionRiskScore'
    },
    customerImpactAssessment: {
      calculateFrom: ['rejectionRows', 'orderNo'],
      function: 'assessCustomerImpact',
      targetField: 'customerImpactLevel'
    },
    complianceCheck: {
      calculateFrom: ['rejectionRows'],
      function: 'checkRejectionCompliance',
      targetField: 'complianceStatus'
    }
  },
  
  // Rejection analysis functions
  rejectionAnalysisFunctions: {
    calculateRejectionRisk: (rows) => {
      let totalRisk = 0;
      let assessedRows = 0;
      
      rows.forEach(row => {
        if (row.rejectionReason && row.rejectionReason !== '') {
          const reason = row.rejectionReason.toLowerCase();
          let riskScore = 50; // Base risk score
          
          // Adjust risk based on reason keywords
          if (reason.includes('cannot') || reason.includes('impossible') || reason.includes('unable')) riskScore += 20;
          if (reason.includes('legal') || reason.includes('regulatory') || reason.includes('compliance')) riskScore += 15;
          if (reason.includes('safety') || reason.includes('hazard') || reason.includes('danger')) riskScore += 25;
          if (reason.includes('quality') || reason.includes('standard') || reason.includes('specification')) riskScore += 10;
          if (reason.includes('cost') || reason.includes('price') || reason.includes('budget')) riskScore += 5;
          if (reason.includes('schedule') || reason.includes('time') || reason.includes('deadline')) riskScore += 8;
          
          if (reason.includes('temporary') || reason.includes('currently') || reason.includes('short-term')) riskScore -= 10;
          if (reason.includes('alternative') || reason.includes('suggest') || reason.includes('recommend')) riskScore -= 15;
          
          totalRisk += Math.max(0, Math.min(riskScore, 100));
          assessedRows++;
        }
      });
      
      return assessedRows > 0 ? Math.round(totalRisk / assessedRows) : 0;
    },
    
    assessCustomerImpact: (rows, orderNo) => {
      const impactAssessment = {
        severity: 'Low',
        relationshipRisk: 'Low',
        financialImpact: 'Low',
        reputationRisk: 'Low'
      };
      
      const rejectionCount = rows.length;
      let highSeverityReasons = 0;
      let legalComplianceReasons = 0;
      
      rows.forEach(row => {
        const reason = row.rejectionReason?.toLowerCase() || '';
        
        if (reason.includes('legal') || reason.includes('regulatory') || reason.includes('compliance')) {
          legalComplianceReasons++;
        }
        if (reason.includes('cannot') || reason.includes('impossible') || reason.includes('unable')) {
          highSeverityReasons++;
        }
      });
      
      // Determine overall severity
      if (rejectionCount >= 3 || legalComplianceReasons > 0) {
        impactAssessment.severity = 'High';
      } else if (rejectionCount >= 2 || highSeverityReasons > 0) {
        impactAssessment.severity = 'Medium';
      }
      
      // Determine relationship risk
      if (impactAssessment.severity === 'High' || legalComplianceReasons > 0) {
        impactAssessment.relationshipRisk = 'High';
        impactAssessment.reputationRisk = 'Medium';
      } else if (impactAssessment.severity === 'Medium') {
        impactAssessment.relationshipRisk = 'Medium';
        impactAssessment.reputationRisk = 'Low';
      }
      
      // Check if this is a repeat customer (would need customer data integration)
      const isRepeatCustomer = false; // Placeholder for customer data check
      if (isRepeatCustomer && impactAssessment.severity === 'High') {
        impactAssessment.relationshipRisk = 'Very High';
      }
      
      return impactAssessment;
    },
    
    checkRejectionCompliance: (rows) => {
      const complianceChecks = {
        documentationComplete: true,
        reasonsJustified: true,
        alternativesConsidered: false,
        legalCompliance: true,
        communicationAppropriate: true
      };
      
      rows.forEach(row => {
        // Check documentation
        if (!row.productType || !row.companyReq || !row.customerReq || !row.rejectionReason) {
          complianceChecks.documentationComplete = false;
        }
        
        // Check reason justification
        const reason = row.rejectionReason?.toLowerCase() || '';
        if (reason.length < 20 || reason.includes('not sure') || reason.includes('maybe')) {
          complianceChecks.reasonsJustified = false;
        }
        
        // Check for alternative consideration
        if (row.remark?.toLowerCase().includes('alternative') || 
            row.remark?.toLowerCase().includes('suggest') ||
            row.remark?.toLowerCase().includes('recommend')) {
          complianceChecks.alternativesConsidered = true;
        }
        
        // Check legal compliance
        const combinedText = (row.companyReq + ' ' + row.rejectionReason).toLowerCase();
        if (combinedText.includes('illegal') || combinedText.includes('prohibited') || 
            combinedText.includes('violation') || combinedText.includes('non-compliant')) {
          complianceChecks.legalCompliance = false;
        }
      });
      
      return complianceChecks;
    }
  },
  
  // Validation rules specific to Form41
  validationRules: {
    minimumRejectionItems: {
      rule: 'minimum_items',
      field: 'rejectionRows',
      min: 1,
      message: 'At least one rejection entry is required'
    },
    rejectionReasonDetail: {
      rule: 'minimum_length',
      field: 'rejectionRows.rejectionReason',
      length: 20,
      message: 'Rejection reasons must be at least 20 characters for proper justification'
    },
    orderNumberFormat: {
      rule: 'order_number_format',
      field: 'orderNo',
      pattern: '^ORD-[0-9]{4}-[0-9]{3}$',
      message: 'Order number must be in format: ORD-YYYY-NNN'
    },
    directorApprovalRequired: {
      rule: 'director_approval_required',
      field: 'directorateDirector',
      condition: 'rejectionRows.length > 0',
      message: 'Director approval is required for order rejections'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    rejectionMessage: {
      dependsOn: ['orderNo', 'orderDate'],
      condition: (orderNo, orderDate) => orderNo && orderNo !== '' && orderDate && orderDate !== '',
      autoGenerate: true,
      message: 'Rejection notification will be auto-generated'
    },
    legalReview: {
      dependsOn: 'rejectionRows',
      condition: (rows) => rows && rows.some(row => 
        row.rejectionReason?.toLowerCase().includes('legal') || 
        row.rejectionReason?.toLowerCase().includes('compliance') ||
        row.rejectionReason?.toLowerCase().includes('regulatory')
      ),
      action: 'require_legal_review',
      message: 'Legal review required when rejection involves legal/compliance issues'
    },
    executiveEscalation: {
      dependsOn: ['orderNo', 'rejectionRows'],
      condition: (orderNo, rows) => {
        // Check if high-value order (placeholder logic)
        const orderValue = this.estimateOrderValue(rows);
        return orderValue > 100000; // $100,000 threshold
      },
      action: 'require_executive_escalation',
      message: 'Executive escalation required for high-value order rejections'
    }
  },
  
  // Helper function to estimate order value
  estimateOrderValue: (rows) => {
    let estimatedValue = 0;
    rows.forEach(row => {
      // Simple estimation based on product type (placeholder logic)
      const productType = row.productType?.toLowerCase() || '';
      if (productType.includes('software') || productType.includes('system')) {
        estimatedValue += 50000;
      } else if (productType.includes('consulting') || productType.includes('service')) {
        estimatedValue += 25000;
      } else if (productType.includes('hardware') || productType.includes('equipment')) {
        estimatedValue += 15000;
      } else {
        estimatedValue += 10000; // Default value
      }
    });
    return estimatedValue;
  },
  
  // Customer relationship management properties
  customerRelationshipProperties: {
    rejectionCategories: [
      'Technical Capability',
      'Resource Availability',
      'Quality Standards',
      'Cost Constraints',
      'Schedule Limitations',
      'Compliance Issues',
      'Risk Factors',
      'Strategic Alignment'
    ],
    recoveryStrategies: [
      'Alternative Recommendations',
      'Future Opportunity Planning',
      'Relationship Building Activities',
      'Compensation Offers',
      'Service Credits',
      'Future Discounts',
      'Enhanced Support',
      'Partnership Development'
    ],
    impactMitigation: [
      'Proactive Communication',
      'Executive Involvement',
      'Compensation Planning',
      'Relationship Recovery Plan',
      'Customer Success Follow-up',
      'Feedback Collection',
      'Process Improvement',
      'Training & Development'
    ]
  },
  
  // Integration with customer order lifecycle
  orderLifecycleIntegration: {
    withForm39: {
      description: 'Original order acceptance reference',
      integrationType: 'upstream',
      dataFlow: 'form39_order_acceptance → form41_order_rejection',
      autoImport: true,
      fieldsMapped: [
        'orderNo → orderNo',
        'orderDate → orderDate',
        'to → to',
        'productType → productType',
        'companyReq → companyReq',
        'customerReq → customerReq'
      ],
      statusUpdate: 'Accepted → Rejected'
    },
    withForm40: {
      description: 'Alternative to modification process',
      integrationType: 'alternative',
      dataFlow: 'form40_order_modification → form41_order_rejection',
      decisionPoint: 'When modifications not feasible'
    },
    withForm24: {
      description: 'Customer complaint history reference',
      integrationType: 'reference',
      dataFlow: 'form24_customer_complaint → form41_order_rejection',
      riskAssessment: true
    },
    withCustomerDatabase: {
      description: 'Customer relationship history',
      integrationType: 'external',
      dataFlow: 'customer_profile → rejection_decision',
      factors: ['Previous rejections', 'Order history', 'Relationship status', 'Strategic value']
    }
  },
  
  // Legal and compliance requirements
  legalRequirements: {
    requiredElements: [
      'clear_identification',
      'detailed_justification',
      'order_reference',
      'director_approval',
      'professional_tone',
      'compliance_verification'
    ],
    prohibitedElements: [
      'discriminatory_language',
      'unprofessional_tone',
      'incomplete_justification',
      'false_statements',
      'contract_violations'
    ],
    retentionRequirements: {
      duration: '10 years minimum',
      reason: 'Legal protection and compliance',
      format: 'Electronic + Signed copy',
      accessibility: 'Restricted access'
    }
  },
  
  // Notification and communication settings
  notifications: {
    toCustomer: {
      methods: ['official_letter', 'registered_email', 'phone_call_followup'],
      events: ['rejection_notification', 'alternative_suggestions', 'follow_up_schedule'],
      templates: {
        notification: 'Formal order rejection notification',
        alternatives: 'Alternative solutions and recommendations',
        followup: 'Follow-up and relationship maintenance'
      },
      sensitivityLevel: 'High',
      approvalRequired: true
    },
    toInternalTeams: {
      salesTeam: {
        methods: ['email', 'system_notification'],
        events: ['rejection_initiated', 'approval_required', 'customer_response', 'recovery_plan']
      },
      legalTeam: {
        methods: ['email', 'legal_notice'],
        events: ['legal_review_required', 'compliance_issue', 'contract_implication']
      },
      managementTeam: {
        methods: ['email', 'escalation_notice'],
        events: ['high_value_rejection', 'strategic_customer', 'escalation_required']
      },
      customerSuccessTeam: {
        methods: ['email', 'crm_update'],
        events: ['relationship_risk', 'recovery_planning', 'customer_feedback']
      }
    },
    reminders: [
      { daysBefore: 1, target: 'notification_deadline', action: 'final_review' },
      { daysAfter: 1, target: 'customer_confirmation', action: 'confirm_receipt' },
      { daysAfter: 3, target: 'follow_up_call', action: 'schedule_follow_up' },
      { daysAfter: 7, target: 'relationship_check', action: 'assess_relationship_impact' },
      { daysAfter: 30, target: 'recovery_assessment', action: 'evaluate_recovery_success' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['to', 'orderNo', 'rejectionRows', 'directorateDirector', 'rejectionMessage'],
    requireReasonForChange: true,
    logLevel: 'comprehensive',
    trackApprovalChain: true,
    trackCustomerCommunications: true,
    trackLegalReviews: true,
    trackRiskAssessments: true,
    trackRelationshipImpact: true,
    versionHistory: true,
    complianceLog: true,
    securityLevel: 'High'
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'order_rejection_summary',
      'rejection_reason_analysis',
      'customer_impact_assessment',
      'compliance_verification_report',
      'relationship_risk_report',
      'lessons_learned_report'
    ],
    includeMetrics: true,
    metrics: [
      'rejection_rate',
      'average_rejection_time',
      'rejection_reason_distribution',
      'customer_impact_levels',
      'legal_compliance_status',
      'relationship_recovery_rate',
      'alternative_success_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'line', 'radar', 'heatmap', 'timeline'],
    exportFormats: ['pdf', 'excel', 'csv', 'crm_export'],
    scheduledReports: [
      'weekly_rejection_summary',
      'monthly_rejection_analysis',
      'quarterly_customer_impact_report',
      'annual_rejection_trends'
    ],
    dashboardWidgets: [
      'rejection_trend_chart',
      'reason_category_distribution',
      'customer_risk_levels',
      'approval_timeline',
      'recovery_success_rate'
    ]
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'CUSTOMER ORDER REJECTION NOTIFICATION FORM',
      documentNumber: 'OF/DG/041',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      sn: 'S.No',
      productType: 'Product Service/type',
      companyReq: "Company's requirement",
      customerReq: "Customers' Requirement",
      rejectionReason: 'Reasons for rejection',
      remark: 'Remark'
    },
    notificationMessage: {
      template: 'According to your order No {orderNo} date {orderDate} we kindly notify you that we are unable to provide the service due to the reasons mentioned above.'
    },
    signatureLabel: {
      director: 'Directorate/Centre Director'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f41-wrapper',
    containerFixed: 'f41-container-fixed',
    bodyContent: 'f41-body-content',
    topMetaRow: 'f41-top-meta-row',
    metaField: 'f41-meta-field',
    toContainer: 'f41-to-container',
    dateContainer: 'f41-date-container',
    label: 'f41-label',
    dashWrapper: 'f41-dash-wrapper',
    headerInput: 'f41-header-input',
    lineOverlay: 'f41-line-overlay',
    table: 'f41-table',
    snCell: 'f41-sn-cell',
    actionCell: 'f41-action-cell',
    removeBtn: 'f41-remove-btn',
    addBtn: 'f41-add-btn',
    notificationPara: 'f41-notification-para',
    inlineDash: 'f41-inline-dash',
    signatureFooter: 'f41-signature-footer',
    sigLine: 'f41-sig-line',
    sigTitle: 'f41-sig-title',
    bottomDisclaimer: 'f41-bottom-disclaimer',
    noPrint: 'no-print'
  }
},
// Add this to the formsDatabase object after form-41:

// Form 42 - Customer Requirement Registration Form
'form-42': {
  id: 'form-42',
  name: 'Form 42 - Customer Requirement Registration Form',
  description: 'Register and track customer requirements with detailed service type, company standards, and customer specifications',
  category: 'Customer Service',
  categoryGroup: 'general',
  icon: '📝',
  priorityOptions: false,
  department: 'Sales & Customer Service',
  comingSoon: false,
  formNumber: 'OF/DG/042',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Top Right Meta Section
    {
      id: 'meta',
      label: 'Form Metadata',
      type: 'group',
      fields: [
        {
          id: 'no',
          label: 'No',
          type: 'text',
          required: true,
          placeholder: 'Form number',
          validation: {
            pattern: '^[0-9]{1,5}$',
            minLength: 1,
            maxLength: 5
          },
          order: 1,
          cssClass: 'f42-header-input'
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 2,
          cssClass: 'f42-header-input'
        }
      ],
      section: 'Form Metadata',
      order: 1
    },
    
    // Dynamic Customer Requirement Table
    {
      id: 'requirementRows',
      label: 'Customer Requirement Registration',
      type: 'array',
      required: true,
      minItems: 10,
      defaultRows: 10,
      maxRows: 100,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'S. No',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1,
          width: '50px',
          cssClass: 'f42-sn-cell'
        },
        {
          id: 'serviceType',
          label: 'Service type',
          type: 'text',
          required: true,
          placeholder: 'Enter service type',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 2,
          helpText: 'Type of service requested'
        },
        {
          id: 'customersName',
          label: "Customers' Name",
          type: 'text',
          required: true,
          placeholder: 'Customer/Company name',
          validation: {
            minLength: 3,
            maxLength: 200
          },
          order: 3,
          helpText: 'Name of customer or company'
        },
        {
          id: 'companyReq',
          label: "Company's Requirement",
          type: 'text',
          required: true,
          placeholder: 'Company standards/specifications',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          order: 4,
          helpText: 'Company standards or specifications for this service'
        },
        {
          id: 'customerReq',
          label: "Customer's Requirement",
          type: 'text',
          required: true,
          placeholder: 'Customer specific requirements',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          order: 5,
          helpText: 'Customer-specific requirements or specifications'
        },
        {
          id: 'remark',
          label: 'Remark',
          type: 'text',
          required: false,
          placeholder: 'Additional remarks',
          validation: {
            maxLength: 200
          },
          order: 6,
          helpText: 'Additional notes or comments'
        }
      ],
      section: 'Requirement Details',
      order: 2,
      instructions: 'Register customer requirements with service type, company standards, and customer specifications'
    },
    
    // Footer Registration Section
    {
      id: 'registeredBy',
      label: 'Registered by',
      type: 'text',
      required: true,
      placeholder: 'Registration officer name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Registration',
      order: 3,
      cssClass: 'f42-header-input'
    }
  ],
  
  // Predefined options for service types
  predefinedOptions: {
    serviceTypes: [
      'IT Consulting',
      'Software Development',
      'Technical Support',
      'System Integration',
      'Cloud Services',
      'Data Analytics',
      'AI/ML Solutions',
      'Cybersecurity Services',
      'Training Services',
      'Maintenance Services',
      'Custom Development',
      'Managed Services',
      'Professional Services',
      'Hardware Supply',
      'Network Services',
      'Database Services',
      'Web Development',
      'Mobile App Development',
      'Quality Assurance',
      'Project Management'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 20,
    requiresApproval: false,
    retentionPeriod: '5 years',
    allowFileAttachment: false,
    defaultNumberOfRows: 10,
    maxNumberOfRows: 100,
    autoNumberRows: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresRegistrationSignature: true,
    customerTrackingEnabled: true,
    requirementAnalysisEnabled: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Customer Service Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2015 (Clause 8.2)',
    complianceLevel: 'Recommended',
    formType: 'Requirement Registration',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    bilingualSupport: true,
    customerManagementStandard: true,
    relatedForms: ['form-39', 'form-40', 'form-41'],
    requirementTracking: true,
    reviewFrequency: 'Monthly'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'customer_service_officer',
        action: 'save_draft'
      },
      {
        id: 'registered',
        name: 'Registered',
        role: 'customer_service_officer',
        action: 'register'
      },
      {
        id: 'review',
        name: 'Technical Review',
        role: 'technical_manager',
        action: 'review',
        optional: true
      },
      {
        id: 'analysis',
        name: 'Requirement Analysis',
        role: 'business_analyst',
        action: 'analyze'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'registered', condition: 'submitted' },
      { from: 'registered', to: 'review', condition: 'requires_review' },
      { from: 'registered', to: 'analysis', condition: 'auto' },
      { from: 'review', to: 'analysis', condition: 'approved' },
      { from: 'analysis', to: 'archived', condition: 'analysis_completed' }
    ],
    approvalRequired: false,
    analysisRequired: true,
    autoArchiveDays: 365
  },
  
  // Default values
  defaultValues: {
    meta: {
      date: () => new Date().toISOString().split('T')[0],
      no: () => {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        return `${year}${month}-001`;
      }
    },
    requirementRows: () => Array.from({ length: 10 }, (_, i) => ({
      id: Date.now() + i,
      sn: i + 1,
      serviceType: '',
      customersName: '',
      companyReq: '',
      customerReq: '',
      remark: ''
    })),
    registeredBy: (user) => user?.name || ''
  },
  
  // Auto-calculation functions for requirement analysis
  autoCalculations: {
    requirementMatchRate: {
      calculateFrom: ['requirementRows'],
      function: 'calculateRequirementMatch',
      targetField: 'requirementMatchRate'
    },
    customerDistribution: {
      calculateFrom: ['requirementRows'],
      function: 'calculateCustomerDistribution',
      targetField: 'customerDistribution'
    },
    serviceTypeAnalysis: {
      calculateFrom: ['requirementRows'],
      function: 'analyzeServiceTypes',
      targetField: 'serviceTypeAnalysis'
    }
  },
  
  // Requirement analysis functions
  requirementAnalysisFunctions: {
    calculateRequirementMatch: (rows) => {
      let matchCount = 0;
      let totalComparisons = 0;
      
      rows.forEach(row => {
        if (row.companyReq && row.customerReq && 
            row.companyReq !== '' && row.customerReq !== '') {
          totalComparisons++;
          
          // Simple matching logic (can be enhanced)
          const companyWords = row.companyReq.toLowerCase().split(/\s+/);
          const customerWords = row.customerReq.toLowerCase().split(/\s+/);
          const commonWords = companyWords.filter(word => 
            customerWords.includes(word) && word.length > 3
          );
          
          if (commonWords.length >= Math.min(companyWords.length, customerWords.length) * 0.3) {
            matchCount++;
          }
        }
      });
      
      return totalComparisons > 0 ? Math.round((matchCount / totalComparisons) * 100) : 0;
    },
    
    calculateCustomerDistribution: (rows) => {
      const distribution = {};
      let uniqueCustomers = new Set();
      
      rows.forEach(row => {
        if (row.customersName && row.customersName !== '') {
          const customer = row.customersName.trim();
          uniqueCustomers.add(customer);
          distribution[customer] = (distribution[customer] || 0) + 1;
        }
      });
      
      return {
        totalCustomers: uniqueCustomers.size,
        distribution: distribution,
        topCustomers: Object.entries(distribution)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([customer, count]) => ({ customer, count }))
      };
    },
    
    analyzeServiceTypes: (rows) => {
      const serviceAnalysis = {
        byType: {},
        totalRequirements: rows.length,
        uniqueServiceTypes: new Set()
      };
      
      rows.forEach(row => {
        if (row.serviceType && row.serviceType !== '') {
          const service = row.serviceType.trim();
          serviceAnalysis.uniqueServiceTypes.add(service);
          serviceAnalysis.byType[service] = (serviceAnalysis.byType[service] || 0) + 1;
        }
      });
      
      serviceAnalysis.uniqueServiceTypesCount = serviceAnalysis.uniqueServiceTypes.size;
      serviceAnalysis.topServiceTypes = Object.entries(serviceAnalysis.byType)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([service, count]) => ({ service, count }));
      
      return serviceAnalysis;
    }
  },
  
  // Validation rules specific to Form42
  validationRules: {
    minimumRows: {
      rule: 'minimum_items',
      field: 'requirementRows',
      min: 1,
      message: 'At least one requirement entry is required'
    },
    formNumberFormat: {
      rule: 'form_number_format',
      field: 'meta.no',
      pattern: '^[0-9]{4,6}-[0-9]{3}$',
      message: 'Form number should be in format: YYYYMM-NNN'
    },
    customerNameRequired: {
      rule: 'field_required',
      field: 'requirementRows.customersName',
      message: 'Customer name is required for all entries'
    },
    requirementClarity: {
      rule: 'requirement_clarity',
      fields: ['requirementRows.companyReq', 'requirementRows.customerReq'],
      message: 'Both company and customer requirements should be clearly specified'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    remark: {
      dependsOn: ['companyReq', 'customerReq'],
      condition: (companyReq, customerReq) => {
        // Require remark when requirements differ significantly
        if (companyReq && customerReq && companyReq !== '' && customerReq !== '') {
          const similarity = this.calculateTextSimilarity(companyReq, customerReq);
          return similarity < 0.5; // Require remark when less than 50% similarity
        }
        return false;
      },
      message: 'Remark is recommended when company and customer requirements differ significantly'
    }
  },
  
  // Helper function for text similarity
  calculateTextSimilarity: (text1, text2) => {
    const words1 = text1.toLowerCase().split(/\s+/);
    const words2 = text2.toLowerCase().split(/\s+/);
    const commonWords = words1.filter(word => 
      words2.includes(word) && word.length > 3
    );
    const uniqueWords = new Set([...words1, ...words2]);
    return uniqueWords.size > 0 ? commonWords.length / uniqueWords.size : 0;
  },
  
  // Requirement management specific properties
  requirementManagementProperties: {
    requirementCategories: [
      'Functional Requirements',
      'Technical Requirements',
      'Quality Requirements',
      'Performance Requirements',
      'Security Requirements',
      'Compliance Requirements',
      'Usability Requirements',
      'Reliability Requirements'
    ],
    priorityLevels: [
      { level: 'Critical', description: 'Must be fulfilled for success' },
      { level: 'High', description: 'Important for success' },
      { level: 'Medium', description: 'Should be fulfilled if possible' },
      { level: 'Low', description: 'Nice to have if resources allow' }
    ],
    statuses: [
      'New',
      'Under Review',
      'Approved',
      'In Development',
      'Implemented',
      'Rejected',
      'Deferred'
    ]
  },
  
  // Integration with other customer forms
  formIntegration: {
    withForm39: {
      description: 'Feeds into order acceptance process',
      integrationType: 'upstream',
      dataFlow: 'form42_requirement_registration → form39_order_acceptance',
      fieldsMapped: [
        'customersName → to',
        'serviceType → productType',
        'companyReq → companyReq',
        'customerReq → customerReq'
      ]
    },
    withForm40: {
      description: 'Provides requirement baseline for modifications',
      integrationType: 'reference',
      dataFlow: 'form42_requirement_registration → form40_order_modification',
      versionControl: true
    },
    withForm41: {
      description: 'Helps analyze requirements for rejection decisions',
      integrationType: 'reference',
      dataFlow: 'form42_requirement_registration → form41_order_rejection',
      riskAssessment: true
    }
  },
  
  // Notification settings
  notifications: {
    toRegistrationOfficer: {
      methods: ['email', 'system_notification'],
      events: [
        'registration_completed',
        'review_required',
        'analysis_assigned',
        'follow_up_reminder'
      ]
    },
    toTechnicalTeam: {
      methods: ['email', 'work_order'],
      events: [
        'technical_review_assigned',
        'requirement_clarification_needed',
        'analysis_completed'
      ]
    },
    toManagement: {
      methods: ['email', 'report'],
      events: [
        'monthly_requirement_summary',
        'customer_trend_analysis',
        'service_type_report',
        'compliance_check'
      ]
    },
    reminders: [
      { daysAfter: 1, target: 'review_completion', action: 'send_review_reminder' },
      { daysAfter: 3, target: 'analysis_completion', action: 'send_analysis_reminder' },
      { daysAfter: 7, target: 'customer_follow_up', action: 'schedule_customer_follow_up' },
      { daysAfter: 30, target: 'requirement_status_update', action: 'update_requirement_status' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['meta', 'requirementRows', 'registeredBy'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackRequirementHistory: true,
    trackCustomerInteractions: true,
    trackServiceTypeChanges: true,
    trackRegistrationUpdates: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'requirement_registration_summary',
      'customer_requirement_analysis',
      'service_type_distribution',
      'requirement_compliance_report',
      'customer_trend_report'
    ],
    includeMetrics: true,
    metrics: [
      'total_requirements_registered',
      'customer_distribution',
      'service_type_distribution',
      'requirement_match_rate',
      'average_processing_time',
      'completion_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'line', 'treemap', 'heatmap'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'daily_registration_summary',
      'weekly_requirement_analysis',
      'monthly_customer_trends',
      'quarterly_service_analysis'
    ],
    dashboardWidgets: [
      'requirement_trend_chart',
      'customer_distribution',
      'service_type_breakdown',
      'requirement_match_analysis',
      'processing_timeline'
    ]
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'CUSTOMER REQUIREMENT REGISTRATION FORM',
      documentNumber: 'OF/DG/042',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      sn: 'S. No',
      serviceType: 'Service type',
      customersName: "Customers' Name",
      companyReq: "Company's Requirement",
      customerReq: "Customer's Requirement",
      remark: 'Remark'
    },
    registrationLabel: {
      registeredBy: 'Registered by'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f42-wrapper',
    containerFixed: 'f42-container-fixed',
    bodyContent: 'f42-body-content',
    metaTopRight: 'f42-meta-top-right',
    metaField: 'f42-meta-field',
    label: 'f42-label',
    dashWrapper: 'f42-dash-wrapper',
    headerInput: 'f42-header-input',
    lineOverlay: 'f42-line-overlay',
    table: 'f42-table',
    snCell: 'f42-sn-cell',
    actionCell: 'f42-action-cell',
    removeBtn: 'f42-remove-btn',
    addBtn: 'f42-add-btn',
    footerRegistration: 'f42-footer-registration',
    bottomDisclaimer: 'f42-bottom-disclaimer',
    noPrint: 'no-print'
  }
},
// Add this to the formsDatabase object after form-37:

// Form 43 - Customer Satisfaction Report Form
'form-43': {
  id: 'form-43',
  name: 'Form 43 - Customer Satisfaction Report Form',
  description: 'Customer satisfaction survey report with analysis of ratings, complaints, and conclusions',
  category: 'Customer Service',
  categoryGroup: 'general',
  icon: '😊',
  priorityOptions: true,
  department: 'Customer Service',
  comingSoon: false,
  formNumber: 'OF/DG/043',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Report Number
    {
      id: 'reportNo',
      label: 'Report No.',
      type: 'text',
      required: true,
      placeholder: 'Enter report number',
      validation: {
        pattern: '^REP-[0-9]{4}-[0-9]{3}$',
        minLength: 3,
        maxLength: 20
      },
      section: 'Survey Details',
      order: 1,
      cssClass: 'f43-input'
    },
    
    // Survey Period
    {
      id: 'surveyPeriod',
      label: 'Survey conducting period:',
      type: 'group',
      fields: [
        {
          id: 'from',
          label: 'From',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 1
        },
        {
          id: 'to',
          label: 'To',
          type: 'date',
          required: true,
          validation: {
            minDateField: 'surveyPeriod.from',
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 2
        }
      ],
      section: 'Survey Details',
      order: 2,
      helpText: 'Select the survey period start and end dates'
    },
    
    // Total Questionnaires
    {
      id: 'totalQuestionnaires',
      label: 'Total number of questionnaires sent:',
      type: 'number',
      required: true,
      min: 0,
      max: 99999,
      placeholder: 'Enter total number',
      section: 'Survey Details',
      order: 3,
      cssClass: 'f43-input'
    },
    
    // Characteristics Rated Lower
    {
      id: 'characteristicsRatedLower',
      label: 'Characteristics rated lower than the aimed value',
      type: 'textarea',
      required: true,
      placeholder: 'List characteristics that scored below target values...',
      validation: {
        minLength: 10,
        maxLength: 1000
      },
      rows: 4,
      section: 'Survey Analysis',
      order: 4,
      cssClass: 'f43-textarea'
    },
    
    // Number of Reasonable Complaints
    {
      id: 'numReasonableComplaints',
      label: 'The number of reasonable complaints:',
      type: 'number',
      required: true,
      min: 0,
      max: 9999,
      placeholder: 'Enter number of complaints',
      section: 'Customer Complaints',
      order: 5,
      cssClass: 'f43-input'
    },
    
    // Most Common Complaints
    {
      id: 'mostCommonComplaints',
      label: 'Most common complaints',
      type: 'textarea',
      required: true,
      placeholder: 'Describe the most frequently reported complaints...',
      validation: {
        minLength: 10,
        maxLength: 1500
      },
      rows: 4,
      section: 'Customer Complaints',
      order: 6,
      cssClass: 'f43-textarea'
    },
    
    // Conclusion
    {
      id: 'conclusion',
      label: 'Conclusion about customer satisfaction:',
      type: 'textarea',
      required: true,
      placeholder: 'Provide overall conclusion about customer satisfaction...',
      validation: {
        minLength: 20,
        maxLength: 2000
      },
      rows: 4,
      section: 'Conclusion',
      order: 7,
      cssClass: 'f43-textarea',
      helpText: 'Note: If the number of complaints exceeds the targeted value, include improvement recommendations'
    },
    
    // Task Force Team Leader
    {
      id: 'taskForceLeader',
      label: 'Task force team leader',
      type: 'group',
      fields: [
        {
          id: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          placeholder: 'Enter team leader name',
          validation: {
            minLength: 5,
            maxLength: 100
          },
          order: 1,
          cssClass: 'f43-sig-dash'
        },
        {
          id: 'sig',
          label: 'Sig.',
          type: 'text',
          required: true,
          placeholder: 'Signature/initials',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 2,
          cssClass: 'f43-sig-dash'
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 3,
          cssClass: 'f43-sig-dash'
        }
      ],
      section: 'Signatures',
      order: 8
    },
    
    // Process Owner
    {
      id: 'processOwner',
      label: 'Process Owner',
      type: 'group',
      fields: [
        {
          id: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          placeholder: 'Enter process owner name',
          validation: {
            minLength: 5,
            maxLength: 100
          },
          order: 1,
          cssClass: 'f43-sig-dash'
        },
        {
          id: 'sig',
          label: 'Sig.',
          type: 'text',
          required: true,
          placeholder: 'Signature/initials',
          validation: {
            minLength: 2,
            maxLength: 50
          },
          order: 2,
          cssClass: 'f43-sig-dash'
        },
        {
          id: 'date',
          label: 'Date',
          type: 'date',
          required: true,
          validation: {
            maxDate: new Date().toISOString().split('T')[0]
          },
          order: 3,
          cssClass: 'f43-sig-dash'
        }
      ],
      section: 'Signatures',
      order: 9
    },
    
    // Auto-calculated fields (for reporting)
    {
      id: 'summaryMetrics',
      label: 'Summary Metrics',
      type: 'object',
      fields: [
        {
          id: 'responseRate',
          label: 'Response Rate',
          type: 'text',
          required: false,
          readonly: true,
          autoCalculate: true
        },
        {
          id: 'satisfactionScore',
          label: 'Overall Satisfaction Score',
          type: 'number',
          required: false,
          readonly: true,
          autoCalculate: true
        },
        {
          id: 'complaintRate',
          label: 'Complaint Rate (%)',
          type: 'text',
          required: false,
          readonly: true,
          autoCalculate: true
        }
      ],
      section: 'Summary Metrics',
      order: 10,
      readOnly: true
    }
  ],
  
  // Predefined options for survey analysis
  predefinedOptions: {
    characteristicTypes: [
      'Product Quality',
      'Service Delivery',
      'Response Time',
      'Staff Professionalism',
      'Communication',
      'Value for Money',
      'Technical Support',
      'Documentation',
      'Training',
      'After-sales Service'
    ],
    satisfactionLevels: [
      'Very Dissatisfied',
      'Dissatisfied',
      'Neutral',
      'Satisfied',
      'Very Satisfied'
    ],
    complaintCategories: [
      'Quality Issues',
      'Delay in Service',
      'Communication Problems',
      'Billing Errors',
      'Staff Behavior',
      'Technical Problems',
      'Documentation Issues',
      'Other'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '3 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 1,
    maxNumberOfRows: 1,
    requiresProcessOwnerApproval: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresTaskForceReview: true,
    autoCalculateMetrics: true,
    requiresSurveyData: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Customer Service Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 10004:2018',
    complianceLevel: 'Recommended',
    formType: 'Customer Satisfaction Report',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    relatedForms: ['form-23', 'form-24', 'form-25'],
    surveyAnalysis: true,
    requiresPeriodicReporting: true,
    reportFrequency: 'Quarterly',
    customerFeedbackIntegration: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'survey_analyst',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'survey_analyst',
        action: 'submit'
      },
      {
        id: 'taskforce_review',
        name: 'Task Force Review',
        role: 'taskforce_leader',
        action: 'review'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review_analysis'
      },
      {
        id: 'process_owner_approval',
        name: 'Process Owner Approval',
        role: 'process_owner',
        action: 'approve'
      },
      {
        id: 'quality_review',
        name: 'Quality Review',
        role: 'quality_manager',
        action: 'review_quality',
        optional: true
      },
      {
        id: 'management_reporting',
        name: 'Reported to Management',
        role: 'senior_manager',
        action: 'acknowledge'
      },
      {
        id: 'improvement_plan',
        name: 'Improvement Plan Created',
        role: 'quality_officer',
        action: 'create_plan',
        optional: true
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'taskforce_review', condition: 'auto' },
      { from: 'taskforce_review', to: 'department_review', condition: 'approved' },
      { from: 'department_review', to: 'process_owner_approval', condition: 'reviewed' },
      { from: 'process_owner_approval', to: 'quality_review', condition: 'requires_quality' },
      { from: 'process_owner_approval', to: 'management_reporting', condition: 'approved' },
      { from: 'quality_review', to: 'management_reporting', condition: 'cleared' },
      { from: 'management_reporting', to: 'improvement_plan', condition: 'requires_improvement' },
      { from: 'management_reporting', to: 'archived', condition: 'acknowledged' },
      { from: 'improvement_plan', to: 'archived', condition: 'plan_created' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    requiresProcessOwnerApproval: true,
    qualityReviewOptional: true,
    improvementPlanOptional: true,
    reportToManagement: true,
    retentionPeriod: '3 years'
  },
  
  // Default values
  defaultValues: {
    reportNo: () => {
      const year = new Date().getFullYear();
      const month = String(new Date().getMonth() + 1).padStart(2, '0');
      return `REP-${year}-${month}`;
    },
    surveyPeriod: {
      from: () => {
        const date = new Date();
        date.setMonth(date.getMonth() - 1); // Default to last month start
        return date.toISOString().split('T')[0];
      },
      to: () => new Date().toISOString().split('T')[0]
    },
    taskForceLeader: {
      date: () => new Date().toISOString().split('T')[0]
    },
    processOwner: {
      date: () => new Date().toISOString().split('T')[0]
    }
  },
  
  // Auto-calculation rules for metrics
  autoCalculations: {
    responseRate: {
      dependsOn: ['totalQuestionnaires', 'additionalData.responseCount'],
      calculate: (questionnaires, responses) => {
        if (!questionnaires || questionnaires === 0) return '0%';
        const responseCount = responses || Math.floor(questionnaires * 0.7); // Default 70% response rate
        const rate = (responseCount / questionnaires) * 100;
        return `${Math.round(rate)}%`;
      }
    },
    satisfactionScore: {
      dependsOn: ['additionalData.scores'],
      calculate: (scores) => {
        if (!scores || !Array.isArray(scores) || scores.length === 0) return 0;
        const sum = scores.reduce((acc, score) => acc + score, 0);
        return Math.round(sum / scores.length);
      }
    },
    complaintRate: {
      dependsOn: ['totalQuestionnaires', 'numReasonableComplaints'],
      calculate: (questionnaires, complaints) => {
        if (!questionnaires || questionnaires === 0) return '0%';
        const rate = (complaints / questionnaires) * 100;
        return `${Math.round(rate * 100) / 100}%`; // 2 decimal places
      }
    }
  },
  
  // Validation rules specific to Form43
  validationRules: {
    surveyPeriodSequence: {
      rule: 'date_must_be_before',
      fields: ['surveyPeriod.from', 'surveyPeriod.to'],
      message: 'Survey start date must be before end date'
    },
    totalQuestionnairesMinimum: {
      rule: 'minimum_value',
      field: 'totalQuestionnaires',
      value: 10,
      message: 'Minimum 10 questionnaires required for valid survey'
    },
    conclusionLength: {
      rule: 'minimum_length',
      field: 'conclusion',
      length: 50,
      message: 'Conclusion must be at least 50 characters'
    },
    complaintsAnalysis: {
      rule: 'complaints_require_analysis',
      fields: ['numReasonableComplaints', 'mostCommonComplaints'],
      condition: 'numReasonableComplaints > 5',
      message: 'For more than 5 complaints, detailed analysis is required'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    improvementPlan: {
      dependsOn: 'conclusion',
      condition: (conclusion) => conclusion && conclusion.toLowerCase().includes('improve'),
      action: 'require_improvement_plan',
      message: 'Conclusions mentioning improvement require an improvement plan'
    },
    qualityReview: {
      dependsOn: 'numReasonableComplaints',
      condition: (complaints) => complaints > 10,
      action: 'require_quality_review',
      message: 'More than 10 complaints require quality department review'
    }
  },
  
  // Customer satisfaction specific properties
  customerSatisfactionProperties: {
    surveyMethods: [
      'Online Survey',
      'Email Survey',
      'Phone Interview',
      'In-person Interview',
      'Focus Group',
      'Feedback Forms',
      'Social Media',
      'Customer Portal'
    ],
    ratingScales: [
      '5-point Likert Scale',
      '7-point Likert Scale',
      '10-point Scale',
      'NPS (Net Promoter Score)',
      'CSAT (Customer Satisfaction Score)',
      'CES (Customer Effort Score)'
    ],
    analysisMethods: [
      'Trend Analysis',
      'Comparative Analysis',
      'Root Cause Analysis',
      'Gap Analysis',
      'Sentiment Analysis',
      'Statistical Analysis'
    ],
    targetThresholds: {
      satisfactionScore: 80,
      responseRate: 70,
      complaintRate: 5
    }
  },
  
  // Notification settings
  notifications: {
    toSurveyAnalyst: {
      methods: ['email', 'system_notification'],
      events: [
        'survey_data_ready',
        'analysis_completed',
        'review_requested',
        'approval_status'
      ],
      templates: {
        data_ready: 'Survey data is ready for analysis',
        approval: 'Your satisfaction report has been approved'
      }
    },
    toTaskForceLeader: {
      methods: ['email', 'system_notification'],
      events: [
        'review_assigned',
        'deadline_approaching',
        'analysis_completed'
      ]
    },
    toProcessOwner: {
      methods: ['email', 'system_notification'],
      events: [
        'approval_required',
        'report_ready',
        'improvement_needed'
      ]
    },
    toManagement: {
      methods: ['email', 'report'],
      events: [
        'quarterly_report',
        'critical_findings',
        'improvement_plan_created',
        'trend_alert'
      ]
    },
    reminders: [
      { daysBefore: 7, target: 'survey_period_end', action: 'prepare_analysis' },
      { daysBefore: 3, target: 'review_deadline', action: 'send_reminder' },
      { daysAfter: 1, target: 'approval_due', action: 'follow_up' },
      { daysAfter: 30, target: 'next_survey', action: 'plan_next_survey' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: [
      'reportNo',
      'surveyPeriod',
      'totalQuestionnaires',
      'characteristicsRatedLower',
      'numReasonableComplaints',
      'mostCommonComplaints',
      'conclusion'
    ],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackSurveyData: true,
    trackAnalysisChanges: true,
    trackApprovalHistory: true,
    trackImprovementActions: true,
    versionHistory: true,
    complianceLog: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'customer_satisfaction_summary',
      'survey_analysis_report',
      'complaint_trends_report',
      'executive_summary',
      'improvement_recommendations',
      'dashboard_report'
    ],
    includeMetrics: true,
    metrics: [
      'overall_satisfaction_score',
      'response_rate',
      'complaint_rate',
      'improvement_trends',
      'department_performance',
      'key_issues_identified',
      'recommendation_implementation_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'radar', 'trend', 'gauge'],
    exportFormats: ['pdf', 'excel', 'powerpoint', 'dashboard_export'],
    scheduledReports: [
      'weekly_survey_summary',
      'monthly_satisfaction_report',
      'quarterly_trend_analysis',
      'annual_customer_feedback_report'
    ],
    dashboardWidgets: [
      'satisfaction_trend',
      'complaint_categories',
      'response_rate_tracker',
      'improvement_progress',
      'department_comparison',
      'nps_scorecard'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm24: {
      description: 'Links to customer complaint data',
      integrationType: 'upstream',
      dataFlow: 'form24_complaint_data → form43_analysis',
      autoImport: true,
      fieldsMapped: [
        'complaint → mostCommonComplaints',
        'complaintCount → numReasonableComplaints'
      ]
    },
    withForm25: {
      description: 'Links to complaint resolution data',
      integrationType: 'upstream',
      dataFlow: 'form25_resolution_data → form43_improvement_analysis',
      autoImport: true
    },
    withSurveySystem: {
      description: 'Survey data integration',
      integrationType: 'data_source',
      dataFlow: 'survey_system → form43_analysis',
      autoPopulate: true,
      fields: ['characteristicsRatedLower', 'totalQuestionnaires']
    },
    withCRM: {
      description: 'Customer relationship management integration',
      integrationType: 'bidirectional',
      dataFlow: 'crm_feedback → form43 ← crm_improvements',
      customerData: true,
      feedbackLoop: true
    }
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'CUSTOMER SATISFACTION REPORT FORM',
      documentNumber: 'OF/DG/043',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    sectionHeaders: {
      surveyDetails: 'Survey Details',
      customerComplaints: 'Customer Complaints',
      conclusion: 'Conclusion about customer satisfaction:',
      note: 'Note: If the number of complaints exceeds the targeted value, include improvement recommendations'
    },
    signatureTitles: {
      taskForceLeader: 'Task force team leader',
      processOwner: 'Process Owner'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f43-wrapper',
    containerFixed: 'f43-container-fixed',
    bodyContent: 'f43-body-content',
    mainTable: 'f43-main-table',
    labelCell: 'f43-label-cell',
    input: 'f43-input',
    textarea: 'f43-textarea',
    periodBox: 'f43-period-box',
    periodInput: 'f43-period-input',
    sectionHeader: 'f43-section-header',
    notePrefix: 'f43-note-prefix',
    textareaCell: 'f43-textarea-cell',
    sigSection: 'f43-sig-section',
    sigColumn: 'f43-sig-column',
    sigTitle: 'f43-sig-title',
    sigRow: 'f43-sig-row',
    sigDash: 'f43-sig-dash',
    bottomDisclaimer: 'f43-bottom-disclaimer'
  },
  
  // Helper functions for survey analysis
  surveyHelpers: {
    calculateSatisfactionScore: (ratings) => {
      // Convert ratings to scores (1-5 scale)
      const scoreMap = {
        'Very Dissatisfied': 1,
        'Dissatisfied': 2,
        'Neutral': 3,
        'Satisfied': 4,
        'Very Satisfied': 5
      };
      
      if (!ratings || ratings.length === 0) return 0;
      
      const total = ratings.reduce((sum, rating) => {
        const score = scoreMap[rating] || 3;
        return sum + score;
      }, 0);
      
      return Math.round((total / ratings.length) * 20); // Convert to percentage
    },
    
    identifyLowRatedCharacteristics: (characteristics, threshold = 3) => {
      if (!characteristics || characteristics.length === 0) return [];
      
      return characteristics.filter(char => {
        const rating = char.rating || 3;
        return rating < threshold;
      }).map(char => char.name);
    },
    
    generateRecommendations: (lowRatedChars, commonComplaints) => {
      const recommendations = [];
      
      if (lowRatedChars && lowRatedChars.length > 0) {
        recommendations.push(`Improve the following characteristics: ${lowRatedChars.join(', ')}`);
      }
      
      if (commonComplaints && commonComplaints.length > 0) {
        recommendations.push(`Address frequently reported complaints: ${commonComplaints.join(', ')}`);
      }
      
      return recommendations;
    }
  }
},
// Add this to the formsDatabase object after form-43:

// Form 44 - Customer Satisfaction Survey Plan Form
'form-44': {
  id: 'form-44',
  name: 'Form 44 - Customer Satisfaction Survey Plan Form',
  description: 'Quarterly survey planning form with timeline tracking for customer satisfaction activities',
  category: 'Customer Service',
  categoryGroup: 'general',
  icon: '📅',
  priorityOptions: true,
  department: 'Customer Service',
  comingSoon: false,
  formNumber: 'OF/DG/044',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Ethiopian Fiscal Year
    {
      id: 'ethiopianFiscalYear',
      label: 'Ethiopian Fiscal Year (EFY)',
      type: 'text',
      required: true,
      placeholder: 'e.g., 2016 E.F.Y.',
      validation: {
        pattern: '^[0-9]{4}\\s*E\\.F\\.Y\\.?$',
        minLength: 4,
        maxLength: 15
      },
      section: 'Survey Plan Header',
      order: 1,
      cssClass: 'f44-header-input',
      helpText: 'Format: YYYY E.F.Y. (e.g., 2016 E.F.Y.)'
    },
    
    // Dynamic Survey Plan Table
    {
      id: 'surveyPlanRows',
      label: 'Customer Satisfaction Survey Plan Activities',
      type: 'array',
      required: true,
      minItems: 8,
      defaultRows: 8,
      maxRows: 50,
      addButtonText: '+ Add Activity',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'sn',
          label: 'S.N º',
          type: 'number',
          required: true,
          min: 1,
          readonly: true,
          order: 1,
          width: '40px',
          cssClass: 'f44-center'
        },
        {
          id: 'activity',
          label: 'Activity',
          type: 'textarea',
          required: true,
          placeholder: 'Describe survey activity...',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          rows: 2,
          order: 2,
          width: '150px',
          helpText: 'Survey activity description'
        },
        {
          id: 'input',
          label: 'Input',
          type: 'textarea',
          required: true,
          placeholder: 'Required resources/inputs...',
          validation: {
            minLength: 3,
            maxLength: 150
          },
          rows: 2,
          order: 3,
          width: '120px',
          helpText: 'Resources needed for this activity'
        },
        // Quarter 1 Duration
        {
          id: 'q1Duration',
          label: '1st Quarter Duration',
          type: 'group',
          fields: [
            {
              id: 'm1',
              label: 'Month 1',
              type: 'text',
              required: false,
              placeholder: 'M1',
              validation: {
                maxLength: 10
              },
              order: 1,
              width: '50px',
              cssClass: 'f44-small-input'
            },
            {
              id: 'm2',
              label: 'Month 2',
              type: 'text',
              required: false,
              placeholder: 'M2',
              validation: {
                maxLength: 10
              },
              order: 2,
              width: '50px',
              cssClass: 'f44-small-input'
            },
            {
              id: 'm3',
              label: 'Month 3',
              type: 'text',
              required: false,
              placeholder: 'M3',
              validation: {
                maxLength: 10
              },
              order: 3,
              width: '50px',
              cssClass: 'f44-small-input'
            }
          ],
          order: 4,
          helpText: 'Quarter 1 timeline markers'
        },
        // Quarter 2 Duration
        {
          id: 'q2Duration',
          label: '2nd Quarter Duration',
          type: 'group',
          fields: [
            {
              id: 'm1',
              label: 'Month 1',
              type: 'text',
              required: false,
              placeholder: 'M1',
              validation: {
                maxLength: 10
              },
              order: 1,
              width: '50px',
              cssClass: 'f44-small-input'
            },
            {
              id: 'm2',
              label: 'Month 2',
              type: 'text',
              required: false,
              placeholder: 'M2',
              validation: {
                maxLength: 10
              },
              order: 2,
              width: '50px',
              cssClass: 'f44-small-input'
            },
            {
              id: 'm3',
              label: 'Month 3',
              type: 'text',
              required: false,
              placeholder: 'M3',
              validation: {
                maxLength: 10
              },
              order: 3,
              width: '50px',
              cssClass: 'f44-small-input'
            }
          ],
          order: 5,
          helpText: 'Quarter 2 timeline markers'
        },
        // Quarter 3 Duration
        {
          id: 'q3Duration',
          label: '3rd Quarter Duration',
          type: 'group',
          fields: [
            {
              id: 'm1',
              label: 'Month 1',
              type: 'text',
              required: false,
              placeholder: 'M1',
              validation: {
                maxLength: 10
              },
              order: 1,
              width: '50px',
              cssClass: 'f44-small-input'
            },
            {
              id: 'm2',
              label: 'Month 2',
              type: 'text',
              required: false,
              placeholder: 'M2',
              validation: {
                maxLength: 10
              },
              order: 2,
              width: '50px',
              cssClass: 'f44-small-input'
            },
            {
              id: 'm3',
              label: 'Month 3',
              type: 'text',
              required: false,
              placeholder: 'M3',
              validation: {
                maxLength: 10
              },
              order: 3,
              width: '50px',
              cssClass: 'f44-small-input'
            }
          ],
          order: 6,
          helpText: 'Quarter 3 timeline markers'
        },
        // Quarter 4 Duration
        {
          id: 'q4Duration',
          label: '4th Quarter Duration',
          type: 'group',
          fields: [
            {
              id: 'm1',
              label: 'Month 1',
              type: 'text',
              required: false,
              placeholder: 'M1',
              validation: {
                maxLength: 10
              },
              order: 1,
              width: '50px',
              cssClass: 'f44-small-input'
            },
            {
              id: 'm2',
              label: 'Month 2',
              type: 'text',
              required: false,
              placeholder: 'M2',
              validation: {
                maxLength: 10
              },
              order: 2,
              width: '50px',
              cssClass: 'f44-small-input'
            },
            {
              id: 'm3',
              label: 'Month 3',
              type: 'text',
              required: false,
              placeholder: 'M3',
              validation: {
                maxLength: 10
              },
              order: 3,
              width: '50px',
              cssClass: 'f44-small-input'
            }
          ],
          order: 7,
          helpText: 'Quarter 4 timeline markers'
        },
        {
          id: 'output',
          label: 'Output',
          type: 'textarea',
          required: true,
          placeholder: 'Expected output/deliverable...',
          validation: {
            minLength: 5,
            maxLength: 150
          },
          rows: 2,
          order: 8,
          width: '120px',
          helpText: 'Expected deliverable from this activity'
        }
      ],
      section: 'Survey Plan Table',
      order: 2,
      instructions: 'Plan customer satisfaction survey activities with quarterly timelines and resource requirements'
    },
    
    // Auto-calculated summary
    {
      id: 'planSummary',
      label: 'Plan Summary',
      type: 'object',
      fields: [
        {
          id: 'totalActivities',
          label: 'Total Activities',
          type: 'number',
          required: false,
          readonly: true,
          autoCalculate: true,
          order: 1
        },
        {
          id: 'quarterlyDistribution',
          label: 'Quarterly Distribution',
          type: 'text',
          required: false,
          readonly: true,
          autoCalculate: true,
          order: 2
        },
        {
          id: 'estimatedCost',
          label: 'Estimated Total Cost',
          type: 'text',
          required: false,
          readonly: true,
          autoCalculate: true,
          order: 3
        }
      ],
      section: 'Summary',
      order: 3,
      readOnly: true
    }
  ],
  
  // Predefined options for survey planning
  predefinedOptions: {
    surveyActivities: [
      'Survey Design & Development',
      'Survey Pilot Testing',
      'Survey Distribution',
      'Data Collection',
      'Data Analysis',
      'Report Preparation',
      'Stakeholder Presentation',
      'Improvement Planning',
      'Follow-up Surveys',
      'Training & Capacity Building'
    ],
    timelineMarkers: [
      'P', // Planning
      'I', // Implementation
      'R', // Review
      'C', // Completion
      'X', // Not Applicable
      '✓', // Completed
      '→', // In Progress
      '●'  // Milestone
    ],
    quarterMonths: {
      q1: ['Meskerem', 'Tikimt', 'Hidar'],
      q2: ['Tahesas', 'Tir', 'Yekatit'],
      q3: ['Megabit', 'Miazia', 'Ginbot'],
      q4: ['Sene', 'Hamle', 'Nehasse']
    },
    resourceTypes: [
      'Budget Allocation',
      'Survey Software',
      'Staff Time',
      'External Consultants',
      'Printing Materials',
      'Training Resources',
      'Technology Equipment',
      'Venue Rental'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '2 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.xls', '.xlsx'],
    maxAttachmentSize: 5,
    defaultNumberOfRows: 8,
    maxNumberOfRows: 50,
    requiresProcessOwnerApproval: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    requiresBudgetApproval: false,
    autoNumberRows: true,
    timelinePlanning: true,
    quarterlyTracking: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Customer Service Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 10004:2018',
    complianceLevel: 'Recommended',
    formType: 'Survey Plan',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    relatedForms: ['form-43', 'form-31'],
    surveyPlanning: true,
    quarterlyPlanning: true,
    timelineManagement: true,
    fiscalYearBased: true,
    fiscalYearSystem: 'Ethiopian Calendar'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'survey_planner',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'survey_planner',
        action: 'submit'
      },
      {
        id: 'team_review',
        name: 'Team Review',
        role: 'survey_team',
        action: 'review'
      },
      {
        id: 'budget_approval',
        name: 'Budget Approval',
        role: 'finance_officer',
        action: 'approve_budget',
        optional: true
      },
      {
        id: 'process_owner_approval',
        name: 'Process Owner Approval',
        role: 'process_owner',
        action: 'approve'
      },
      {
        id: 'quality_assurance',
        name: 'Quality Assurance',
        role: 'quality_manager',
        action: 'review_quality'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'senior_manager',
        action: 'final_approval'
      },
      {
        id: 'published',
        name: 'Published Plan',
        role: 'communication_officer',
        action: 'publish'
      },
      {
        id: 'execution',
        name: 'In Execution',
        role: 'survey_coordinator',
        action: 'execute'
      },
      {
        id: 'quarterly_review',
        name: 'Quarterly Review',
        role: 'survey_analyst',
        action: 'review_progress'
      },
      {
        id: 'completed',
        name: 'Completed',
        role: 'system',
        action: 'close'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'team_review', condition: 'auto' },
      { from: 'team_review', to: 'budget_approval', condition: 'requires_budget' },
      { from: 'team_review', to: 'process_owner_approval', condition: 'approved' },
      { from: 'budget_approval', to: 'process_owner_approval', condition: 'approved' },
      { from: 'process_owner_approval', to: 'quality_assurance', condition: 'approved' },
      { from: 'quality_assurance', to: 'management_approval', condition: 'quality_approved' },
      { from: 'management_approval', to: 'published', condition: 'approved' },
      { from: 'published', to: 'execution', condition: 'quarter_start' },
      { from: 'execution', to: 'quarterly_review', condition: 'quarter_end' },
      { from: 'quarterly_review', to: 'execution', condition: 'next_quarter' },
      { from: 'execution', to: 'completed', condition: 'year_end' },
      { from: 'completed', to: 'archived', condition: '30_days_after_completion' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    budgetApprovalOptional: true,
    quarterlyReviewCycle: true,
    executionPeriod: 'Annual',
    retentionPeriod: '2 years'
  },
  
  // Default values
  defaultValues: {
    ethiopianFiscalYear: () => {
      // Ethiopian calendar year starts on September 11
      const now = new Date();
      const ethiopianYear = now.getFullYear() - 8; // Gregorian to Ethiopian conversion
      return `${ethiopianYear} E.F.Y.`;
    },
    surveyPlanRows: () => Array.from({ length: 8 }, (_, i) => ({
      sn: i + 1,
      activity: '',
      input: '',
      q1Duration: { m1: '', m2: '', m3: '' },
      q2Duration: { m1: '', m2: '', m3: '' },
      q3Duration: { m1: '', m2: '', m3: '' },
      q4Duration: { m1: '', m2: '', m3: '' },
      output: ''
    }))
  },
  
  // Auto-calculation rules
  autoCalculations: {
    planSummary: {
      totalActivities: {
        dependsOn: ['surveyPlanRows'],
        calculate: (rows) => rows ? rows.length : 0
      },
      quarterlyDistribution: {
        dependsOn: ['surveyPlanRows'],
        calculate: (rows) => {
          if (!rows || rows.length === 0) return 'No activities';
          
          const quarterCounts = { q1: 0, q2: 0, q3: 0, q4: 0 };
          
          rows.forEach(row => {
            // Count activities in each quarter
            ['q1Duration', 'q2Duration', 'q3Duration', 'q4Duration'].forEach((q, index) => {
              const quarter = row[q];
              if (quarter && (quarter.m1 || quarter.m2 || quarter.m3)) {
                quarterCounts[`q${index + 1}`]++;
              }
            });
          });
          
          return `Q1:${quarterCounts.q1} Q2:${quarterCounts.q2} Q3:${quarterCounts.q3} Q4:${quarterCounts.q4}`;
        }
      },
      estimatedCost: {
        dependsOn: ['surveyPlanRows'],
        calculate: (rows) => {
          if (!rows || rows.length === 0) return 'Not estimated';
          // Simplified cost estimation
          const estimated = rows.length * 5000; // Example: 5000 per activity
          return `ETB ${estimated.toLocaleString()}`;
        }
      }
    }
  },
  
  // Validation rules specific to Form44
  validationRules: {
    fiscalYearFormat: {
      rule: 'fiscal_year_format',
      field: 'ethiopianFiscalYear',
      pattern: '^[0-9]{4}\\s*E\\.F\\.Y\\.?$',
      message: 'Ethiopian Fiscal Year must be in format: YYYY E.F.Y.'
    },
    minimumActivities: {
      rule: 'minimum_items',
      field: 'surveyPlanRows',
      min: 4,
      message: 'At least 4 survey activities are required'
    },
    activityDescription: {
      rule: 'minimum_length',
      field: 'surveyPlanRows.activity',
      length: 5,
      message: 'Activity description must be at least 5 characters'
    },
    timelineConsistency: {
      rule: 'timeline_consistency',
      fields: ['surveyPlanRows'],
      message: 'Quarterly timelines should follow logical sequence'
    },
    outputRequired: {
      rule: 'field_required_with_activity',
      fields: ['surveyPlanRows.activity', 'surveyPlanRows.output'],
      message: 'Output is required when activity is specified'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    budgetApproval: {
      dependsOn: 'planSummary.estimatedCost',
      condition: (estimatedCost) => {
        const amount = parseInt(estimatedCost.replace(/[^0-9]/g, ''));
        return amount > 100000; // Require budget approval for > 100,000 ETB
      },
      action: 'require_budget_approval',
      message: 'Budget approval required for plans exceeding 100,000 ETB'
    },
    timelineMarkers: {
      dependsOn: 'surveyPlanRows.activity',
      condition: (activity) => activity && activity.length > 0,
      suggestions: 'predefinedOptions.timelineMarkers',
      helpText: 'Use standard timeline markers: P=Planning, I=Implementation, R=Review, C=Completion'
    }
  },
  
  // Survey planning specific properties
  surveyPlanningProperties: {
    planningHorizon: 'Annual',
    reviewFrequency: 'Quarterly',
    trackingMethods: [
      'Gantt Chart',
      'Quarterly Milestones',
      'Monthly Checkpoints',
      'Progress Reports',
      'Dashboard Tracking'
    ],
    resourceCategories: [
      'Human Resources',
      'Financial Resources',
      'Technological Resources',
      'Material Resources',
      'Time Resources'
    ],
    deliverableTypes: [
      'Survey Report',
      'Data Analysis',
      'Presentation',
      'Recommendations',
      'Action Plan',
      'Training Materials',
      'Policy Document'
    ]
  },
  
  // Ethiopian calendar helpers
  ethiopianCalendar: {
    fiscalYearStart: 'Meskerem 1 (September 11)',
    fiscalYearEnd: 'Nehasse 30 (September 10)',
    quarters: {
      q1: ['Meskerem', 'Tikimt', 'Hidar'],
      q2: ['Tahesas', 'Tir', 'Yekatit'],
      q3: ['Megabit', 'Miazia', 'Ginbot'],
      q4: ['Sene', 'Hamle', 'Nehasse']
    },
    convertGregorianToEthiopian: (date) => {
      // Simplified conversion
      const gregorian = new Date(date);
      const ethiopianYear = gregorian.getFullYear() - 8;
      const ethiopianMonth = (gregorian.getMonth() + 3) % 12;
      const ethiopianDay = gregorian.getDate();
      return { year: ethiopianYear, month: ethiopianMonth, day: ethiopianDay };
    }
  },
  
  // Notification settings
  notifications: {
    toSurveyPlanner: {
      methods: ['email', 'system_notification'],
      events: [
        'plan_created',
        'review_assigned',
        'approval_status',
        'quarterly_reminder'
      ],
      templates: {
        created: 'Survey plan created successfully',
        review: 'Your survey plan requires review',
        approved: 'Survey plan approved for execution'
      }
    },
    toSurveyTeam: {
      methods: ['email', 'system_notification'],
      events: [
        'plan_ready_for_review',
        'deadline_approaching',
        'progress_update_required'
      ]
    },
    toFinance: {
      methods: ['email', 'system_notification'],
      events: [
        'budget_approval_required',
        'cost_estimation_ready',
        'expenditure_report'
      ]
    },
    toManagement: {
      methods: ['email', 'report'],
      events: [
        'plan_approval_requested',
        'quarterly_progress_report',
        'annual_summary',
        'exception_alerts'
      ]
    },
    reminders: [
      { daysBefore: 30, target: 'quarter_end', action: 'prepare_quarterly_report' },
      { daysBefore: 7, target: 'milestone_due', action: 'send_reminder' },
      { daysAfter: 1, target: 'quarter_start', action: 'start_quarter_activities' },
      { daysAfter: 90, target: 'mid_year_review', action: 'conduct_review' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['ethiopianFiscalYear', 'surveyPlanRows'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackTimelineChanges: true,
    trackResourceUpdates: true,
    trackApprovalHistory: true,
    trackProgressUpdates: true,
    versionHistory: true,
    quarterlyTracking: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'survey_plan_summary',
      'quarterly_timeline_report',
      'resource_allocation_report',
      'progress_tracking_report',
      'gantt_chart_export',
      'budget_utilization_report'
    ],
    includeMetrics: true,
    metrics: [
      'total_activities_planned',
      'quarterly_distribution',
      'resource_requirements',
      'timeline_compliance',
      'budget_variance',
      'progress_percentage'
    ],
    autoGenerateCharts: true,
    chartTypes: ['gantt', 'bar', 'pie', 'timeline', 'radar'],
    exportFormats: ['pdf', 'excel', 'csv', 'gantt_chart', 'calendar'],
    scheduledReports: [
      'monthly_progress_report',
      'quarterly_performance_report',
      'mid_year_review',
      'annual_survey_plan_summary'
    ],
    dashboardWidgets: [
      'timeline_gantt_chart',
      'quarterly_activity_distribution',
      'resource_allocation',
      'progress_tracker',
      'milestone_calendar',
      'budget_vs_actual'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm43: {
      description: 'Links survey plan to satisfaction reports',
      integrationType: 'downstream',
      dataFlow: 'form44_survey_plan → form43_satisfaction_report',
      fieldsMapped: [
        'activity → surveyActivities',
        'output → reportComponents'
      ]
    },
    withForm31: {
      description: 'Integrates with communication work plan',
      integrationType: 'parallel',
      dataFlow: 'form44_survey_plan ↔ form31_communication_plan',
      coordinationRequired: true
    },
    withCalendarSystem: {
      description: 'Timeline integration',
      integrationType: 'synchronization',
      dataFlow: 'form44_timelines → calendar_system',
      autoSchedule: true,
      reminders: true
    },
    withBudgetSystem: {
      description: 'Budget integration',
      integrationType: 'synchronization',
      dataFlow: 'form44_resource_requirements → budget_system',
      costTracking: true
    }
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'CUSTOMER SATISFACTION SURVEY PLAN FORM',
      documentNumber: 'OF/DG/044',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      level1: {
        sn: 'S.N º',
        activity: 'Activity',
        input: 'Input',
        duration: 'Duration',
        output: 'Output'
      },
      level2: {
        q1: '1st Quarter',
        q2: '2nd Quarter',
        q3: '3rd Quarter',
        q4: '4th Quarter'
      },
      level3: {
        months: ['1', '2', '3', '1', '2', '3', '1', '2', '3', '1', '2', '3']
      }
    },
    signatureLabels: {
      compiledBy: 'Compiled by:',
      signature: 'Signature:'
    }
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f44-wrapper',
    containerFixed: 'f44-container-fixed',
    bodyContent: 'f44-body-content',
    efyRow: 'f44-efy-row',
    label: 'f44-label',
    dashWrapper: 'f44-dash-wrapper',
    lineOverlay: 'f44-line-overlay',
    headerInput: 'f44-header-input',
    planTable: 'f44-plan-table',
    monthRow: 'f44-month-row',
    center: 'f44-center',
    smallInput: 'f44-small-input',
    removeBtn: 'f44-remove-btn',
    addBtn: 'f44-add-btn',
    bottomDisclaimer: 'f44-bottom-disclaimer',
    noPrint: 'no-print'
  },
  
  // Helper functions for survey planning
  surveyPlanningHelpers: {
    validateTimelineSequence: (quarters) => {
      const quarterOrder = ['q1', 'q2', 'q3', 'q4'];
      let lastActiveQuarter = -1;
      
      for (let i = 0; i < quarterOrder.length; i++) {
        const quarter = quarters[quarterOrder[i]];
        const hasActivity = quarter && (quarter.m1 || quarter.m2 || quarter.m3);
        
        if (hasActivity) {
          if (i < lastActiveQuarter) {
            return false; // Out of sequence
          }
          lastActiveQuarter = i;
        }
      }
      return true;
    },
    
    calculateQuarterlyWorkload: (rows) => {
      const workload = { q1: 0, q2: 0, q3: 0, q4: 0 };
      
      rows.forEach(row => {
        ['q1', 'q2', 'q3', 'q4'].forEach(q => {
          const quarter = row[`${q}Duration`];
          if (quarter) {
            const monthCount = [quarter.m1, quarter.m2, quarter.m3].filter(m => m).length;
            workload[q] += monthCount;
          }
        });
      });
      
      return workload;
    },
    
    generateGanttData: (rows) => {
      return rows.map((row, index) => {
        const tasks = [];
        
        ['q1', 'q2', 'q3', 'q4'].forEach((q, qIndex) => {
          const quarter = row[`${q}Duration`];
          if (quarter) {
            [1, 2, 3].forEach((month, mIndex) => {
              if (quarter[`m${month}`]) {
                tasks.push({
                  id: `${index}-${q}-${month}`,
                  name: `Q${qIndex + 1} M${month}`,
                  start: `2024-${(qIndex * 3 + month)}-01`,
                  end: `2024-${(qIndex * 3 + month)}-30`,
                  progress: 0,
                  dependencies: ''
                });
              }
            });
          }
        });
        
        return {
          id: index,
          text: row.activity,
          start_date: null,
          duration: null,
          progress: 0,
          tasks: tasks
        };
      });
    }
  }
},
// Add this to the formsDatabase object after form-44:

// Form 45 - Service Realization Measuring Monitoring Form
'form-45': {
  id: 'form-45',
  name: 'Form 45 - Service Realization Measuring Monitoring Form',
  description: 'Service realization monitoring with process points, measurements, acceptance criteria and quality objectives',
  category: 'Quality Assurance',
  categoryGroup: 'general',
  icon: '📊',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/045',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Dynamic Monitoring Table
    {
      id: 'monitoringRows',
      label: 'Service Realization Measuring Monitoring Table',
      type: 'array',
      required: true,
      minItems: 15,
      defaultRows: 15,
      maxRows: 100,
      addButtonText: '+ Add Row',
      removeButtonText: '×',
      showRemoveButton: true,
      fields: [
        {
          id: 'processPoint',
          label: 'Process Point',
          type: 'textarea',
          required: true,
          placeholder: 'Enter process/service point...',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          rows: 2,
          order: 1,
          width: '12%',
          columnWidth: '12%',
          cssClass: 'f45-input',
          helpText: 'Specific process or service point being monitored'
        },
        {
          id: 'plannedMeasurement',
          label: 'Planned Measurement',
          type: 'textarea',
          required: true,
          placeholder: 'Describe planned measurement...',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          rows: 2,
          order: 2,
          width: '12%',
          columnWidth: '12%',
          cssClass: 'f45-input',
          helpText: 'Measurement method or metric to be used'
        },
        {
          id: 'frequency',
          label: 'Frequency',
          type: 'text',
          required: true,
          placeholder: 'e.g., Daily, Weekly, Monthly',
          validation: {
            minLength: 3,
            maxLength: 50
          },
          order: 3,
          width: '10%',
          columnWidth: '10%',
          cssClass: 'f45-input',
          helpText: 'How often measurement should be performed'
        },
        {
          id: 'performedBy',
          label: 'Performed by',
          type: 'text',
          required: true,
          placeholder: 'Role/Person responsible',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 4,
          width: '10%',
          columnWidth: '10%',
          cssClass: 'f45-input',
          helpText: 'Person or role responsible for measurement'
        },
        {
          id: 'acceptanceCriteria',
          label: 'Acceptance Criteria',
          type: 'textarea',
          required: true,
          placeholder: 'Define acceptance criteria...',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          rows: 2,
          order: 5,
          width: '12%',
          columnWidth: '12%',
          cssClass: 'f45-input',
          helpText: 'Criteria for acceptable performance'
        },
        {
          id: 'workInstruction',
          label: 'Work Instruction',
          type: 'text',
          required: true,
          placeholder: 'Instruction reference/document',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 6,
          width: '10%',
          columnWidth: '10%',
          cssClass: 'f45-input',
          helpText: 'Reference to work instruction or procedure'
        },
        {
          id: 'recordOfResults',
          label: 'Record of Results',
          type: 'text',
          required: true,
          placeholder: 'Result recording method',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 7,
          width: '10%',
          columnWidth: '10%',
          cssClass: 'f45-input',
          helpText: 'How results will be recorded and stored'
        },
        {
          id: 'qualityObjectives',
          label: 'Quality Objectives',
          type: 'textarea',
          required: true,
          placeholder: 'Related quality objectives...',
          validation: {
            minLength: 5,
            maxLength: 300
          },
          rows: 3,
          order: 8,
          width: '20%',
          columnWidth: '20%',
          cssClass: 'f45-table-textarea',
          helpText: 'Quality objectives linked to this measurement'
        }
      ],
      section: 'Monitoring Table',
      order: 1,
      instructions: 'Define service realization monitoring points with measurements, criteria, and quality objectives',
      note: '*You can divide this table into sections, for different work areas. Each work area can refer to its table to determine measuring and monitoring requirements and acceptance criteria.'
    },
    
    // Work Area Sections (for dividing the table)
    {
      id: 'workAreas',
      label: 'Work Area Sections',
      type: 'array',
      required: false,
      minItems: 1,
      maxItems: 10,
      addButtonText: '+ Add Work Area',
      removeButtonText: 'Remove Work Area',
      fields: [
        {
          id: 'areaName',
          label: 'Work Area Name',
          type: 'text',
          required: true,
          placeholder: 'Enter work area/department name',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 1
        },
        {
          id: 'areaManager',
          label: 'Area Manager',
          type: 'text',
          required: false,
          placeholder: 'Manager responsible',
          validation: {
            maxLength: 100
          },
          order: 2
        },
        {
          id: 'monitoringPeriod',
          label: 'Monitoring Period',
          type: 'text',
          required: false,
          placeholder: 'e.g., Q1 2024, Monthly',
          validation: {
            maxLength: 50
          },
          order: 3
        }
      ],
      section: 'Work Area Configuration',
      order: 2,
      helpText: 'Optional: Divide monitoring table into work area sections'
    },
    
    // Summary and Analysis
    {
      id: 'monitoringSummary',
      label: 'Monitoring Summary',
      type: 'object',
      fields: [
        {
          id: 'totalProcessPoints',
          label: 'Total Process Points',
          type: 'number',
          required: false,
          readonly: true,
          autoCalculate: true,
          order: 1
        },
        {
          id: 'complianceRate',
          label: 'Compliance Rate Target',
          type: 'text',
          required: false,
          placeholder: 'e.g., 95%',
          validation: {
            pattern: '^[0-9]{1,3}%$'
          },
          order: 2
        },
        {
          id: 'reviewFrequency',
          label: 'Review Frequency',
          type: 'select',
          required: false,
          options: [
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
            { value: 'quarterly', label: 'Quarterly' },
            { value: 'semi_annual', label: 'Semi-Annual' },
            { value: 'annual', label: 'Annual' }
          ],
          order: 3
        }
      ],
      section: 'Summary',
      order: 3,
      helpText: 'Overall monitoring plan summary'
    }
  ],
  
  // Predefined options for service realization monitoring
  predefinedOptions: {
    processPoints: [
      'Service Delivery Process',
      'Customer Interaction Point',
      'Quality Control Checkpoint',
      'Service Completion Stage',
      'Customer Feedback Collection',
      'Service Improvement Process',
      'Resource Allocation Point',
      'Service Documentation',
      'Training & Competency Verification',
      'Equipment Maintenance Check'
    ],
    measurementTypes: [
      'Service Delivery Time',
      'Customer Satisfaction Score',
      'Error Rate/Defect Count',
      'Resource Utilization',
      'Response Time',
      'Completion Rate',
      'Compliance Percentage',
      'Training Effectiveness',
      'Equipment Downtime',
      'Cost Efficiency'
    ],
    frequencies: [
      'Real-time/Continuous',
      'Daily',
      'Weekly',
      'Monthly',
      'Quarterly',
      'Semi-Annually',
      'Annually',
      'Event-based',
      'On-demand',
      'Periodic Sampling'
    ],
    acceptanceCriteriaTypes: [
      'Percentage Target (e.g., ≥95%)',
      'Numerical Range (e.g., 10-15 minutes)',
      'Binary Yes/No',
      'Rating Scale (e.g., 1-5 scale)',
      'Compliance Checklist',
      'Statistical Control Limits',
      'Benchmark Comparison',
      'Regulatory Requirement'
    ],
    qualityObjectives: [
      'Improve customer satisfaction by 5%',
      'Reduce service delivery time by 10%',
      'Achieve 99% service availability',
      'Maintain error rate below 1%',
      'Complete 95% of services on time',
      'Achieve 100% regulatory compliance',
      'Reduce customer complaints by 20%',
      'Improve first-time resolution rate',
      'Maintain staff competency at 100%',
      'Achieve cost efficiency targets'
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '3 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    defaultNumberOfRows: 15,
    maxNumberOfRows: 100,
    requiresQualityManagerReview: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    canPrint: true,
    autoNumberRows: false,
    workAreaSegmentation: true,
    monitoringDashboardIntegration: true,
    complianceTracking: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Assurance Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2015 (Clause 8.5.1)',
    complianceLevel: 'Mandatory',
    formType: 'Service Realization Monitoring',
    requiresDocumentHeader: true,
    pageInfo: 'Page 1 of 1',
    relatedForms: ['form-33', 'form-18'],
    serviceRealization: true,
    measurementMonitoring: true,
    qualityObjectivesAlignment: true,
    processBasedMonitoring: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'process_owner',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'process_owner',
        action: 'submit'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'quality_review',
        name: 'Quality Review',
        role: 'quality_manager',
        action: 'review_quality'
      },
      {
        id: 'implementation',
        name: 'Implementation',
        role: 'process_team',
        action: 'implement'
      },
      {
        id: 'monitoring',
        name: 'Active Monitoring',
        role: 'monitoring_officer',
        action: 'monitor'
      },
      {
        id: 'performance_review',
        name: 'Performance Review',
        role: 'quality_analyst',
        action: 'review_performance'
      },
      {
        id: 'management_report',
        name: 'Management Report',
        role: 'senior_manager',
        action: 'review_report'
      },
      {
        id: 'improvement_cycle',
        name: 'Improvement Cycle',
        role: 'improvement_team',
        action: 'implement_improvements'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_review', condition: 'auto' },
      { from: 'department_review', to: 'quality_review', condition: 'approved' },
      { from: 'quality_review', to: 'implementation', condition: 'quality_approved' },
      { from: 'implementation', to: 'monitoring', condition: 'implemented' },
      { from: 'monitoring', to: 'performance_review', condition: 'review_period' },
      { from: 'performance_review', to: 'management_report', condition: 'reviewed' },
      { from: 'management_report', to: 'improvement_cycle', condition: 'improvements_needed' },
      { from: 'management_report', to: 'archived', condition: 'satisfactory' },
      { from: 'improvement_cycle', to: 'archived', condition: 'improvements_completed' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    continuousMonitoring: true,
    reviewCycles: true,
    improvementProcess: true,
    retentionPeriod: '3 years'
  },
  
  // Default values
  defaultValues: {
    monitoringRows: () => Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      processPoint: '',
      plannedMeasurement: '',
      frequency: 'Monthly',
      performedBy: '',
      acceptanceCriteria: '',
      workInstruction: '',
      recordOfResults: '',
      qualityObjectives: ''
    })),
    workAreas: () => [
      {
        id: 1,
        areaName: 'Main Service Department',
        areaManager: '',
        monitoringPeriod: 'Quarterly'
      }
    ],
    monitoringSummary: {
      complianceRate: '95%',
      reviewFrequency: 'quarterly'
    }
  },
  
  // Auto-calculation rules
  autoCalculations: {
    monitoringSummary: {
      totalProcessPoints: {
        dependsOn: ['monitoringRows'],
        calculate: (rows) => rows ? rows.length : 0
      },
      measurementCoverage: {
        dependsOn: ['monitoringRows'],
        calculate: (rows) => {
          if (!rows || rows.length === 0) return '0%';
          const definedRows = rows.filter(row => 
            row.processPoint && row.plannedMeasurement
          ).length;
          return `${Math.round((definedRows / rows.length) * 100)}% defined`;
        }
      },
      frequencyDistribution: {
        dependsOn: ['monitoringRows.frequency'],
        calculate: (frequencies) => {
          if (!frequencies || frequencies.length === 0) return 'No data';
          const freqMap = {};
          frequencies.forEach(freq => {
            if (freq) {
              freqMap[freq] = (freqMap[freq] || 0) + 1;
            }
          });
          return Object.entries(freqMap)
            .map(([freq, count]) => `${freq}:${count}`)
            .join(', ');
        }
      }
    }
  },
  
  // Validation rules specific to Form45
  validationRules: {
    minimumRows: {
      rule: 'minimum_items',
      field: 'monitoringRows',
      min: 10,
      message: 'At least 10 monitoring points are required'
    },
    processPointRequired: {
      rule: 'field_required',
      field: 'monitoringRows.processPoint',
      message: 'Process point is required for all monitoring entries'
    },
    measurementRequired: {
      rule: 'field_required',
      field: 'monitoringRows.plannedMeasurement',
      message: 'Planned measurement is required for all monitoring entries'
    },
    acceptanceCriteriaFormat: {
      rule: 'criteria_format',
      field: 'monitoringRows.acceptanceCriteria',
      message: 'Acceptance criteria should include measurable targets'
    },
    qualityObjectivesAlignment: {
      rule: 'objectives_alignment',
      field: 'monitoringRows.qualityObjectives',
      message: 'Quality objectives should align with organizational goals'
    }
  },
  
  // Dependencies between fields
  dependencies: {
    workInstruction: {
      dependsOn: ['plannedMeasurement', 'acceptanceCriteria'],
      condition: (measurement, criteria) => measurement && criteria,
      suggestion: 'Refer to relevant SOP or work instruction document',
      helpText: 'Work instruction should reference measurement method and criteria'
    },
    recordOfResults: {
      dependsOn: 'plannedMeasurement',
      condition: (measurement) => measurement && measurement.length > 0,
      suggestion: 'Specify recording method (logbook, spreadsheet, system)',
      helpText: 'Define how measurement results will be recorded'
    }
  },
  
  // Service realization monitoring properties
  monitoringProperties: {
    monitoringTypes: [
      'Preventive Monitoring',
      'Concurrent Monitoring',
      'Post-Service Monitoring',
      'Predictive Monitoring',
      'Statistical Process Control',
      'Audit-based Monitoring',
      'Customer-driven Monitoring',
      'Automated Monitoring'
    ],
    measurementTools: [
      'Checklists',
      'Surveys',
      'Observation',
      'Interviews',
      'Document Review',
      'Statistical Analysis',
      'Automated Systems',
      'Performance Metrics'
    ],
    resultRecordingMethods: [
      'Logbook/Register',
      'Electronic Spreadsheet',
      'Database System',
      'Specialized Software',
      'Mobile Application',
      'Paper Forms',
      'Dashboard',
      'Report Templates'
    ],
    analysisMethods: [
      'Trend Analysis',
      'Root Cause Analysis',
      'Comparative Analysis',
      'Statistical Analysis',
      'Gap Analysis',
      'Benchmarking',
      'SWOT Analysis',
      'Cost-Benefit Analysis'
    ]
  },
  
  // Notification settings
  notifications: {
    toProcessOwner: {
      methods: ['email', 'system_notification'],
      events: [
        'monitoring_plan_created',
        'review_required',
        'implementation_started',
        'performance_report'
      ],
      templates: {
        created: 'Monitoring plan created successfully',
        review: 'Your monitoring plan requires review',
        approved: 'Monitoring plan approved for implementation'
      }
    },
    toMonitoringOfficer: {
      methods: ['email', 'system_notification'],
      events: [
        'monitoring_assigned',
        'measurement_due',
        'exception_detected',
        'report_completed'
      ]
    },
    toQualityManager: {
      methods: ['email', 'report'],
      events: [
        'quality_review_required',
        'compliance_alert',
        'performance_trend',
        'quarterly_review'
      ]
    },
    toManagement: {
      methods: ['email', 'dashboard'],
      events: [
        'performance_summary',
        'exception_report',
        'improvement_needed',
        'annual_review'
      ]
    },
    reminders: [
      { daysBefore: 7, target: 'review_due', action: 'send_review_reminder' },
      { daysBefore: 1, target: 'measurement_due', action: 'send_measurement_reminder' },
      { daysAfter: 1, target: 'results_recorded', action: 'verify_recording' },
      { daysAfter: 30, target: 'periodic_review', action: 'schedule_review' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['monitoringRows', 'workAreas', 'monitoringSummary'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackMeasurementData: true,
    trackComplianceStatus: true,
    trackPerformanceTrends: true,
    trackImprovementActions: true,
    versionHistory: true,
    complianceLog: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'monitoring_plan_summary',
      'performance_compliance_report',
      'quality_objectives_report',
      'process_effectiveness_report',
      'improvement_opportunities_report',
      'dashboard_summary_report'
    ],
    includeMetrics: true,
    metrics: [
      'total_monitoring_points',
      'compliance_rate',
      'performance_trends',
      'objective_achievement',
      'exception_rate',
      'improvement_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'radar', 'gauge', 'heatmap', 'trend'],
    exportFormats: ['pdf', 'excel', 'csv', 'dashboard_export'],
    scheduledReports: [
      'weekly_monitoring_summary',
      'monthly_performance_report',
      'quarterly_compliance_report',
      'annual_effectiveness_review'
    ],
    dashboardWidgets: [
      'compliance_status',
      'performance_trends',
      'exception_heatmap',
      'objective_achievement',
      'process_coverage',
      'improvement_timeline'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm33: {
      description: 'Links to QMS measuring and monitoring',
      integrationType: 'related',
      dataFlow: 'form45_service_monitoring → form33_qms_monitoring',
      fieldsMapped: [
        'processPoint → processPoint',
        'plannedMeasurement → plannedMeasurement',
        'qualityObjectives → qualityObjectives'
      ]
    },
    withForm18: {
      description: 'Links to internal audit findings',
      integrationType: 'feedback_loop',
      dataFlow: 'form18_audit_findings → form45_monitoring_improvements',
      correctiveActions: true
    },
    withQualityManagement: {
      description: 'Quality system integration',
      integrationType: 'system_integration',
      dataFlow: 'form45_monitoring_data → quality_system',
      realTimeUpdates: true,
      dashboardIntegration: true
    },
    withProcessManagement: {
      description: 'Process management integration',
      integrationType: 'bidirectional',
      dataFlow: 'process_system → form45 ← process_improvements',
      continuousImprovement: true
    }
  },
  
  // Template text for display
  templateText: {
    standardWarning: {
      amharic: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ ::',
      english: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    header: {
      title: 'SERVICE REALIZATION MEASURING MONITORING',
      documentNumber: 'OF/DG/045',
      issueNumber: '1',
      pageInfo: 'Page 1 of 1'
    },
    tableHeaders: {
      processPoint: 'Process Point',
      plannedMeasurement: 'Planned Measurement',
      frequency: 'Frequency',
      performedBy: 'Performed by',
      acceptanceCriteria: 'Acceptance Criteria',
      workInstruction: 'Work Instruction',
      recordOfResults: 'Record of Results',
      qualityObjectives: 'Quality Objectives'
    },
    instructionNote: '*You can divide this table into sections, for different work areas. Each work area can refer to its table to determine measuring and monitoring requirements and acceptance criteria.'
  },
  
  // CSS classes mapping (for React component reference)
  cssClasses: {
    wrapper: 'f45-wrapper',
    containerFixed: 'f45-container-fixed',
    bodyContent: 'f45-body-content',
    monitorTable: 'f45-monitor-table',
    tableTextarea: 'f45-table-textarea',
    actionCell: 'f45-action-cell',
    removeBtn: 'f45-remove-btn',
    addBtn: 'f45-add-btn',
    instructionNote: 'f45-instruction-note',
    bottomDisclaimer: 'f45-bottom-disclaimer',
    input: 'f45-input',
    noPrint: 'no-print'
  },
  
  // Column width configuration
  columnConfig: {
    widths: {
      processPoint: '12%',
      plannedMeasurement: '12%',
      frequency: '10%',
      performedBy: '10%',
      acceptanceCriteria: '12%',
      workInstruction: '10%',
      recordOfResults: '10%',
      qualityObjectives: '20%',
      actions: '4%'
    },
    minWidths: {
      processPoint: '120px',
      plannedMeasurement: '120px',
      frequency: '80px',
      performedBy: '80px',
      acceptanceCriteria: '120px',
      workInstruction: '80px',
      recordOfResults: '80px',
      qualityObjectives: '150px',
      actions: '40px'
    },
    responsive: {
      desktop: 'full',
      tablet: 'stacked',
      mobile: 'vertical'
    }
  },
  
  // Helper functions for monitoring analysis
  monitoringHelpers: {
    calculateComplianceRate: (monitoringData, targetCriteria) => {
      if (!monitoringData || monitoringData.length === 0) return 0;
      
      const compliantPoints = monitoringData.filter(point => {
        // Simplified compliance check
        return point.performance && point.performance >= targetCriteria;
      }).length;
      
      return Math.round((compliantPoints / monitoringData.length) * 100);
    },
    
    identifyTrends: (historicalData, currentData) => {
      const trends = {
        improving: [],
        declining: [],
        stable: []
      };
      
      // Simplified trend analysis
      historicalData.forEach((point, index) => {
        if (currentData[index]) {
          const change = currentData[index].performance - point.performance;
          if (change > 0.05) trends.improving.push(point.processPoint);
          else if (change < -0.05) trends.declining.push(point.processPoint);
          else trends.stable.push(point.processPoint);
        }
      });
      
      return trends;
    },
    
    generateImprovementRecommendations: (lowPerformingPoints, commonIssues) => {
      const recommendations = [];
      
      if (lowPerformingPoints && lowPerformingPoints.length > 0) {
        recommendations.push(`Focus improvement efforts on: ${lowPerformingPoints.join(', ')}`);
      }
      
      if (commonIssues && commonIssues.length > 0) {
        recommendations.push(`Address common issues: ${commonIssues.join(', ')}`);
      }
      
      return recommendations;
    }
  }
},
// ==================== FORM 46 - QUALITY OBJECTIVE AND PLANNING ====================
// Add this to your formsDatabase object, after form-17

// Form 46 - Quality Objective and Planning Form
'form-46': {
  id: 'form-46',
  name: 'Form 46 - Quality Objective and Planning Form',
  description: 'Define quality objectives and detailed planning matrix for achievement',
  category: 'Quality Management',
  categoryGroup: 'quality',
  icon: '🎯',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/046',
  pages: 2,
  
  // Form fields configuration based on the React component
  fields: [
    // Page 1: Department and Objectives
    {
      id: 'departmentName',
      label: 'Department Name',
      type: 'text',
      required: true,
      placeholder: 'Enter department name',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      page: 1,
      section: 'Department Information'
    },
    
    // Page 1: Objectives List (Dynamic array of objectives)
    {
      id: 'objectivesList',
      label: 'Quality Objectives',
      type: 'array',
      required: true,
      minItems: 5,
      maxItems: 10,
      defaultItems: 5,
      addButtonText: 'Add Objective',
      removeButtonText: 'Remove Objective',
      fields: [
        {
          id: 'id',
          type: 'hidden',
          value: 'auto'
        },
        {
          id: 'text',
          label: 'Objective',
          type: 'textarea',
          required: true,
          placeholder: 'Enter quality objective...',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 2
        }
      ],
      page: 1,
      section: 'Quality Objectives'
    },
    
    // Page 2: Planning Matrix Table (Dynamic table)
    {
      id: 'planningMatrix',
      label: 'Quality Objective Planning Matrix',
      type: 'array',
      required: true,
      minItems: 1,
      maxItems: 50,
      defaultRows: 6,
      addButtonText: 'Add Planning Row',
      removeButtonText: 'Remove Row',
      fields: [
        {
          id: 'qualityObjective',
          label: 'Quality Objectives',
          type: 'textarea',
          required: true,
          placeholder: 'Enter quality objective',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          rows: 2
        },
        {
          id: 'activity',
          label: 'Activity',
          type: 'textarea',
          required: true,
          placeholder: 'Describe activity to achieve objective',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          rows: 2
        },
        {
          id: 'resourceNeeded',
          label: 'Resource Needed',
          type: 'textarea',
          required: false,
          placeholder: 'List required resources',
          validation: {
            maxLength: 150
          },
          rows: 2
        },
        {
          id: 'dateOfRealization',
          label: 'Date of Realization',
          type: 'date',
          required: true,
          validation: {
            minDate: new Date().toISOString().split('T')[0]
          }
        },
        {
          id: 'monitoringEvaluation',
          label: 'Monitoring & Evaluation',
          type: 'textarea',
          required: true,
          placeholder: 'Describe monitoring and evaluation process',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          rows: 2
        },
        {
          id: 'responsibility',
          label: 'Responsibility',
          type: 'text',
          required: true,
          placeholder: 'Enter responsible person/team',
          validation: {
            minLength: 3,
            maxLength: 100
          }
        }
      ],
      page: 2,
      section: 'Planning Matrix'
    },
    
    // Common fields (hidden/auto-filled)
    {
      id: 'formId',
      label: 'Form ID',
      type: 'hidden',
      value: 'OF/DG/046'
    },
    {
      id: 'issueNo',
      label: 'Issue No.',
      type: 'hidden',
      value: '1'
    },
    {
      id: 'createdBy',
      label: 'Created By',
      type: 'text',
      required: false,
      readonly: true
    },
    {
      id: 'createdDate',
      label: 'Created Date',
      type: 'date',
      required: false,
      readonly: true
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 3,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '3 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    requiresQualityManagerReview: true,
    autoNumberObjectives: true,
    defaultNumberOfObjectives: 5,
    maxNumberOfPlanningRows: 50,
    bilingualForm: true,
    languages: ['English', 'Amharic']
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Management Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2015 Clause 6.2',
    complianceLevel: 'Mandatory',
    relatedForms: ['form-15', 'form-17', 'form-18'],
    requiresPeriodicReview: true,
    reviewFrequency: 'Annual',
    qualityManagerCopyRequired: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'department_manager',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'department_manager',
        action: 'submit'
      },
      {
        id: 'quality_review',
        name: 'Quality Review',
        role: 'quality_manager',
        action: 'review'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'senior_management',
        action: 'approve'
      },
      {
        id: 'implementation',
        name: 'Implementation',
        role: 'responsible_party',
        action: 'implement'
      },
      {
        id: 'monitoring',
        name: 'Monitoring',
        role: 'quality_auditor',
        action: 'monitor'
      },
      {
        id: 'completed',
        name: 'Completed',
        role: 'system',
        action: 'close'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'quality_review', condition: 'auto' },
      { from: 'quality_review', to: 'management_approval', condition: 'reviewed' },
      { from: 'management_approval', to: 'implementation', condition: 'approved' },
      { from: 'implementation', to: 'monitoring', condition: 'implemented' },
      { from: 'monitoring', to: 'completed', condition: 'verified' }
    ],
    approvalRequired: true,
    requiresQualityManagerApproval: true,
    monitoringRequired: true,
    defaultMonitoringFrequency: 'Quarterly'
  },
  
  // Default values
  defaultValues: {
    departmentName: '',
    objectivesList: () => Array(5).fill().map((_, index) => ({
      id: index + 1,
      text: ''
    })),
    planningMatrix: () => Array(6).fill().map((_, index) => ({
      id: Date.now() + index,
      qualityObjective: '',
      activity: '',
      resourceNeeded: '',
      dateOfRealization: '',
      monitoringEvaluation: '',
      responsibility: ''
    })),
    createdDate: () => new Date().toISOString().split('T')[0],
    issueNo: '1'
  },
  
  // Validation rules specific to Form46
  validationRules: {
    objectivesMinimum: {
      field: 'objectivesList',
      minItems: 3,
      message: 'At least 3 quality objectives must be defined'
    },
    planningMatrixRequired: {
      field: 'planningMatrix',
      minItems: 1,
      message: 'At least one planning row must be completed'
    },
    dateRealistic: {
      field: 'dateOfRealization',
      rule: 'reasonable_timeframe',
      message: 'Date of realization should be within reasonable timeframe (max 2 years)'
    }
  },
  
  // Quality objective specific properties
  qualityObjectiveProperties: {
    categories: [
      'Customer Satisfaction',
      'Process Improvement',
      'Product Quality',
      'Cost Reduction',
      'Employee Development',
      'Compliance',
      'Safety',
      'Environmental',
      'Other'
    ],
    priorityLevels: ['High', 'Medium', 'Low'],
    measurementUnits: [
      'Percentage',
      'Count',
      'Score (1-5)',
      'Days',
      'Months',
      'Years',
      'Currency',
      'Other'
    ],
    targetTypes: [
      'Increase by X%',
      'Decrease by X%',
      'Achieve X',
      'Maintain X',
      'Reduce to X',
      'Other'
    ]
  },
  
  // Planning matrix specific properties
  planningMatrixProperties: {
    resourceTypes: [
      'Financial',
      'Human Resources',
      'Equipment',
      'Training',
      'Technology',
      'External Services',
      'Other'
    ],
    responsibilityTypes: [
      'Department Head',
      'Team Leader',
      'Individual',
      'Cross-functional Team',
      'External Vendor',
      'Management'
    ],
    monitoringMethods: [
      'Regular Reports',
      'Monthly Review',
      'Quarterly Audit',
      'Performance Metrics',
      'Management Review',
      'Customer Feedback',
      'Other'
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['objectivesList', 'planningMatrix', 'departmentName'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackProgressUpdates: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: ['quality_objectives_summary', 'planning_matrix', 'progress_tracking'],
    includeMetrics: true,
    metrics: ['objectives_completion_rate', 'timeline_adherence', 'resource_utilization'],
    autoGenerateCharts: true,
    exportFormats: ['pdf', 'excel', 'dashboard'],
    dashboardIntegration: true
  },
  
  // Integration with other forms
  integrations: {
    relatedForms: {
      correctiveActions: 'form-15',
      internalAudits: 'form-17',
      managementReview: 'form-18'
    },
    dataMapping: {
      objectivesToAudit: 'qualityObjective -> auditScope',
      actionsToCorrective: 'activity -> correctiveAction'
    }
  }
},
// Form 46 - Quality Objectives and Planning Form (Add this after Form 25)
'form-46': {
  id: 'form-46',
  name: 'Form 46 - Quality Objective and Planning to Achieve Them',
  description: 'Document quality objectives with detailed planning matrix for achievement tracking',
  category: 'Quality Assurance',
  categoryGroup: 'general',
  icon: '🎯',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/046',
  pages: 2,
  
  // Form fields configuration based on the React component
  fields: [
    // Page 1 Fields
    {
      id: 'departmentName',
      label: 'Department Name',
      type: 'text',
      required: true,
      placeholder: 'Enter department name',
      validation: {
        minLength: 2,
        maxLength: 100
      },
      page: 1,
      section: 'Department Information',
      order: 1
    },
    
    // Dynamic Objectives List (Page 1)
    {
      id: 'qualityObjectives',
      label: 'List of Quality Objectives',
      type: 'array',
      required: true,
      minItems: 5,
      maxItems: 20,
      defaultRows: 5,
      addButtonText: 'Add Objective',
      removeButtonText: 'Remove Objective',
      fields: [
        {
          id: 'objective',
          label: 'Objective',
          type: 'textarea',
          required: true,
          placeholder: 'Enter quality objective',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 2,
          prefix: '➤'
        }
      ],
      page: 1,
      section: 'Quality Objectives',
      order: 2,
      configuration: {
        showNumbers: true,
        numberPrefix: 'Objective -',
        layout: 'vertical'
      }
    },
    
    // Page 2 - Planning Matrix
    {
      id: 'planningMatrix',
      label: 'Quality Objectives Planning Matrix',
      type: 'array',
      required: true,
      minItems: 6,
      maxItems: 30,
      defaultRows: 6,
      addButtonText: 'Add Planning Row',
      removeButtonText: 'Remove Row',
      fields: [
        {
          id: 'qualityObjective',
          label: 'Quality Objectives',
          type: 'textarea',
          required: true,
          placeholder: 'Enter quality objective',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 1
        },
        {
          id: 'activity',
          label: 'Activity',
          type: 'textarea',
          required: true,
          placeholder: 'Describe activity to achieve objective',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 2
        },
        {
          id: 'resourceNeeded',
          label: 'Resource needed',
          type: 'textarea',
          required: false,
          placeholder: 'List required resources',
          validation: {
            maxLength: 200
          },
          rows: 2,
          order: 3
        },
        {
          id: 'dateOfRealization',
          label: 'Date Of realization',
          type: 'date',
          required: true,
          placeholder: 'Select realization date',
          order: 4
        },
        {
          id: 'monitoringEvaluation',
          label: 'Monitoring & Evaluation',
          type: 'textarea',
          required: true,
          placeholder: 'Describe monitoring and evaluation process',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 2,
          order: 5
        },
        {
          id: 'responsibility',
          label: 'Responsibility',
          type: 'text',
          required: true,
          placeholder: 'Enter responsible person/team',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 6
        }
      ],
      page: 2,
      section: 'Planning Matrix',
      order: 3,
      configuration: {
        tableLayout: true,
        columns: [
          { id: 'qualityObjective', label: 'Quality Objectives', width: '20%' },
          { id: 'activity', label: 'Activity', width: '20%' },
          { id: 'resourceNeeded', label: 'Resource needed', width: '15%' },
          { id: 'dateOfRealization', label: 'Date Of realization', width: '12%' },
          { id: 'monitoringEvaluation', label: 'Monitoring & Evaluation', width: '18%' },
          { id: 'responsibility', label: 'Responsibility', width: '15%' }
        ],
        allowSorting: false
      }
    },
    
    // Common fields
    {
      id: 'preparedBy',
      label: 'Prepared By',
      type: 'text',
      required: false,
      readonly: true,
      page: 1,
      section: 'Administration',
      order: 7
    },
    {
      id: 'preparationDate',
      label: 'Preparation Date',
      type: 'date',
      required: false,
      readonly: true,
      page: 1,
      section: 'Administration',
      order: 8
    }
  ],
  
  // Page configurations
  pagesConfig: {
    1: {
      title: 'QUALITY OBJECTIVE AND PLANNING TO ACHIEVE THEM',
      subtitle: 'Page 1 of 2 - List of Objectives',
      footerDisclaimer: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ :: PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    },
    2: {
      title: 'QUALITY OBJECTIVE AND PLANNING TO ACHIEVE THEM',
      subtitle: 'Page 2 of 2 - Planning Matrix',
      footerDisclaimer: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ :: PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    }
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '3 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 10,
    requiresDepartmentHeadReview: true,
    defaultObjectivesCount: 5,
    defaultPlanningRows: 6,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    showPageNumbers: true,
    autoNumberObjectives: true,
    allowObjectiveLinking: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Assurance Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2015',
    complianceLevel: 'Mandatory',
    relatedForms: ['form-15', 'form-16', 'form-17'],
    qualityPlanningStandard: true,
    requiresAnnualReview: true,
    reviewFrequency: 'Annual',
    strategicAlignment: true,
    performanceTracking: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'department_manager',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'department_manager',
        action: 'submit'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'quality_review',
        name: 'Quality Review',
        role: 'quality_manager',
        action: 'review_quality'
      },
      {
        id: 'management_approval',
        name: 'Management Approval',
        role: 'senior_management',
        action: 'approve'
      },
      {
        id: 'published',
        name: 'Published',
        role: 'system',
        action: 'publish'
      },
      {
        id: 'implementation',
        name: 'Implementation',
        role: 'implementation_team',
        action: 'implement'
      },
      {
        id: 'monitoring',
        name: 'Monitoring',
        role: 'quality_officer',
        action: 'monitor'
      },
      {
        id: 'review',
        name: 'Periodic Review',
        role: 'review_committee',
        action: 'review_periodic'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_review', condition: 'auto' },
      { from: 'department_review', to: 'quality_review', condition: 'approved' },
      { from: 'quality_review', to: 'management_approval', condition: 'recommended' },
      { from: 'management_approval', to: 'published', condition: 'approved' },
      { from: 'published', to: 'implementation', condition: 'effective_date' },
      { from: 'implementation', to: 'monitoring', condition: 'implementation_started' },
      { from: 'monitoring', to: 'review', condition: 'monitoring_completed' },
      { from: 'review', to: 'archived', condition: 'review_cycle_completed' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    implementationPeriod: '1 year',
    monitoringFrequency: 'Quarterly',
    reviewSchedule: 'Annual'
  },
  
  // Default values
  defaultValues: {
    departmentName: (user) => user?.department || '',
    qualityObjectives: () => Array(5).fill(null).map((_, i) => ({
      id: i + 1,
      objective: ''
    })),
    planningMatrix: () => Array(6).fill(null).map((_, i) => ({
      id: i + 1,
      qualityObjective: '',
      activity: '',
      resourceNeeded: '',
      dateOfRealization: '',
      monitoringEvaluation: '',
      responsibility: ''
    })),
    preparedBy: (user) => user?.name || '',
    preparationDate: () => new Date().toISOString().split('T')[0]
  },
  
  // Validation rules specific to Form46
  validationRules: {
    objectiveUniqueness: {
      rule: 'no_duplicate_objectives',
      fields: ['qualityObjectives.objective'],
      message: 'Quality objectives must be unique'
    },
    realisticTimeline: {
      rule: 'date_within_fiscal_year',
      field: 'dateOfRealization',
      message: 'Realization date should be within the current fiscal year'
    },
    responsibilityRequired: {
      rule: 'field_required_for_approved',
      field: 'responsibility',
      condition: 'status !== "draft"',
      message: 'Responsibility must be assigned for submitted objectives'
    }
  },
  
  // Quality planning specific properties
  qualityPlanningProperties: {
    objectiveTypes: [
      'Process Improvement',
      'Customer Satisfaction',
      'Cost Reduction',
      'Efficiency Gain',
      'Quality Improvement',
      'Safety Enhancement',
      'Compliance Achievement',
      'Innovation Development'
    ],
    smartCriteria: {
      specific: true,
      measurable: true,
      achievable: true,
      relevant: true,
      timeBound: true
    },
    resourceCategories: [
      'Human Resources',
      'Financial Resources',
      'Equipment',
      'Training',
      'Technology',
      'External Services'
    ],
    monitoringMethods: [
      'KPI Tracking',
      'Audits',
      'Customer Feedback',
      'Process Metrics',
      'Management Reviews',
      'Benchmarking'
    ],
    responsibilityLevels: [
      'Individual',
      'Team',
      'Department',
      'Cross-functional',
      'Management'
    ]
  },
  
  // Performance metrics
  performanceMetrics: {
    trackMetrics: true,
    metrics: [
      'objective_achievement_rate',
      'timeline_adherence',
      'resource_utilization',
      'quality_improvement',
      'stakeholder_satisfaction'
    ],
    targets: {
      achievementRate: '85%',
      timelineAdherence: '90%',
      budgetAdherence: '95%'
    }
  },
  
  // Notification settings
  notifications: {
    toDepartment: {
      methods: ['email', 'system_notification'],
      events: [
        'objective_assigned',
        'deadline_approaching',
        'review_scheduled',
        'achievement_milestone'
      ]
    },
    toManagement: {
      methods: ['email', 'report'],
      events: [
        'approval_required',
        'objective_achieved',
        'risk_identified',
        'quarterly_review'
      ]
    },
    toQualityTeam: {
      methods: ['email', 'system_notification'],
      events: [
        'monitoring_due',
        'compliance_check',
        'improvement_opportunity',
        'audit_scheduled'
      ]
    },
    reminders: [
      { daysBefore: 30, event: 'quarterly_review_reminder' },
      { daysBefore: 7, event: 'monitoring_deadline' },
      { daysBefore: 3, event: 'approval_deadline' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['qualityObjectives', 'planningMatrix', 'departmentName'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackAchievementProgress: true,
    trackResponsibilityChanges: true,
    trackTimelineUpdates: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'quality_objectives_summary',
      'implementation_progress',
      'performance_dashboard',
      'resource_allocation',
      'achievement_report'
    ],
    includeMetrics: true,
    metrics: [
      'total_objectives',
      'completed_objectives',
      'in_progress_objectives',
      'achievement_rate',
      'timeline_adherence',
      'resource_utilization'
    ],
    autoGenerateCharts: true,
    chartTypes: ['gauge', 'bar', 'line', 'pie', 'timeline'],
    exportFormats: ['pdf', 'excel', 'dashboard'],
    scheduledReports: [
      'monthly_progress',
      'quarterly_review',
      'annual_achievement'
    ],
    dashboardWidgets: [
      'objective_status',
      'timeline_overview',
      'resource_allocation',
      'achievement_trend',
      'department_performance'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withPerformanceManagement: {
      kpiTracking: true,
      goalAlignment: true,
      performanceReviews: true
    },
    withResourceManagement: {
      resourceAllocation: true,
      budgetTracking: true,
      capacityPlanning: true
    },
    withQualityManagement: {
      auditPlanning: true,
      correctiveActions: true,
      managementReviews: true
    },
    withProjectManagement: {
      projectAlignment: true,
      timelineSync: true,
      milestoneTracking: true
    },
    withHRSystem: {
      responsibilityTracking: true,
      performanceEvaluation: true,
      trainingNeeds: true
    }
  },
  
  // Dependencies and relationships
  dependencies: {
    qualityObjectives: {
      dependsOn: 'departmentName',
      condition: (departmentName) => departmentName && departmentName.length > 0,
      message: 'Department name is required before defining objectives'
    },
    planningMatrix: {
      dependsOn: 'qualityObjectives',
      condition: (objectives) => objectives && objectives.length > 0,
      message: 'Quality objectives must be defined before creating planning matrix'
    }
  },
  
  // Auto-population rules
  autoPopulation: {
    planningMatrix: {
      from: 'qualityObjectives',
      mapping: 'qualityObjective',
      copyMethod: 'reference'
    }
  }
},
// Form 47 - Quality Objective Evaluation Form (Add this after Form 46)
'form-47': {
  id: 'form-47',
  name: 'Form 47 - Quality Objective Evaluation Form',
  description: 'Evaluate performance against settled objectives with detailed metrics and analysis',
  category: 'Quality Assurance',
  categoryGroup: 'general',
  icon: '📈',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/047',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Main evaluation table
    {
      id: 'evaluationRows',
      label: 'Quality Objectives Evaluation',
      type: 'array',
      required: true,
      minItems: 1,
      maxItems: 50,
      defaultRows: 10,
      addButtonText: 'Add Objective',
      removeButtonText: 'Remove Objective',
      fields: [
        {
          id: 'sn',
          label: 'ተ.ቁ / S.N',
          type: 'number',
          required: true,
          readonly: true,
          min: 1,
          order: 1
        },
        {
          id: 'settledObjective',
          label: 'የተቀመጠ ዓላማ / Settled Objective',
          type: 'textarea',
          required: true,
          placeholder: 'Enter the settled objective',
          validation: {
            minLength: 10,
            maxLength: 300
          },
          rows: 3,
          order: 2
        },
        {
          id: 'mou',
          label: 'መለኪያ / MoU (Measure of Understanding)',
          type: 'text',
          required: true,
          placeholder: 'Enter MoU',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 3
        },
        {
          id: 'plan',
          label: 'ዕቅድ / Plan',
          type: 'text',
          required: true,
          placeholder: 'Enter plan',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 4
        },
        {
          id: 'accomplishment',
          label: 'ክንውን / Accomplishment',
          type: 'text',
          required: true,
          placeholder: 'Enter accomplishment',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          order: 5
        },
        {
          id: 'performance',
          label: 'አፈፃፀም(%) / Performance (%)',
          type: 'number',
          required: true,
          placeholder: 'Enter percentage',
          validation: {
            min: 0,
            max: 200,
            step: 0.1
          },
          order: 6
        },
        {
          id: 'mainActivities',
          label: 'የተከናወኑ ዋና ዋና ግቦች / Main Performed Activities',
          type: 'textarea',
          required: true,
          placeholder: 'Describe main activities performed',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 3,
          order: 7
        },
        {
          id: 'description',
          label: 'ከዕቅድ በላይ/በታች የተከናወነበት ምክንያት / Description for Over/Under Accomplishments Against Plan',
          type: 'textarea',
          required: true,
          placeholder: 'Explain reasons for over/under accomplishment',
          validation: {
            minLength: 20,
            maxLength: 1000
          },
          rows: 3,
          order: 8
        }
      ],
      section: 'Evaluation Details',
      order: 1,
      configuration: {
        tableLayout: true,
        columns: [
          { id: 'sn', label: 'ተ.ቁ / S.N', width: '40px' },
          { id: 'settledObjective', label: 'የተቀመጠ ዓላማ / Settled Objective', width: '15%' },
          { id: 'mou', label: 'መለኪያ / MoU', width: '10%' },
          { id: 'plan', label: 'ዕቅድ / Plan', width: '8%' },
          { id: 'accomplishment', label: 'ክንውን / Accomplishment', width: '10%' },
          { id: 'performance', label: 'አፈፃፀም(%) / Performance (%)', width: '10%' },
          { id: 'mainActivities', label: 'የተከናወኑ ዋና ዋና ግቦች / Main Performed Activities', width: '20%' },
          { id: 'description', label: 'ከዕቅድ በላይ/በታች የተከናወነበት ምክንያት / Description for Over/Under Accomplishments Against Plan', width: '27%' }
        ],
        autoNumber: true,
        allowSorting: true,
        sortableColumns: ['performance', 'accomplishment']
      }
    },
    
    // Summary Section
    {
      id: 'summary',
      label: 'Evaluation Summary',
      type: 'object',
      fields: [
        {
          id: 'totalObjectives',
          label: 'Total Objectives Evaluated',
          type: 'number',
          required: false,
          readonly: true,
          order: 1
        },
        {
          id: 'averagePerformance',
          label: 'Average Performance (%)',
          type: 'number',
          required: false,
          readonly: true,
          order: 2
        },
        {
          id: 'onTarget',
          label: 'On Target (90-110%)',
          type: 'number',
          required: false,
          readonly: true,
          order: 3
        },
        {
          id: 'aboveTarget',
          label: 'Above Target (>110%)',
          type: 'number',
          required: false,
          readonly: true,
          order: 4
        },
        {
          id: 'belowTarget',
          label: 'Below Target (<90%)',
          type: 'number',
          required: false,
          readonly: true,
          order: 5
        },
        {
          id: 'overallStatus',
          label: 'Overall Status',
          type: 'select',
          required: false,
          readonly: true,
          options: [
            { value: 'excellent', label: 'Excellent (≥95%)' },
            { value: 'good', label: 'Good (85-94%)' },
            { value: 'satisfactory', label: 'Satisfactory (75-84%)' },
            { value: 'needs_improvement', label: 'Needs Improvement (60-74%)' },
            { value: 'poor', label: 'Poor (<60%)' }
          ],
          order: 6
        }
      ],
      section: 'Summary',
      order: 2
    },
    
    // Analysis Section
    {
      id: 'analysis',
      label: 'Performance Analysis',
      type: 'object',
      fields: [
        {
          id: 'strengths',
          label: 'Strengths / ጠንካራ ጎኖች',
          type: 'textarea',
          required: false,
          placeholder: 'Document key strengths identified',
          validation: {
            maxLength: 1000
          },
          rows: 3,
          order: 1
        },
        {
          id: 'improvementAreas',
          label: 'Areas for Improvement / ለማሻሻል የሚፈልጉ አካባቢዎች',
          type: 'textarea',
          required: false,
          placeholder: 'Identify areas needing improvement',
          validation: {
            maxLength: 1000
          },
          rows: 3,
          order: 2
        },
        {
          id: 'recommendations',
          label: 'Recommendations / እርምጃዎች',
          type: 'textarea',
          required: false,
          placeholder: 'Provide recommendations for next period',
          validation: {
            maxLength: 1000
          },
          rows: 3,
          order: 3
        }
      ],
      section: 'Analysis',
      order: 3
    },
    
    // Common fields
    {
      id: 'evaluationPeriod',
      label: 'Evaluation Period',
      type: 'text',
      required: true,
      placeholder: 'e.g., Q1 2024, FY 2023-2024',
      validation: {
        minLength: 5,
        maxLength: 50
      },
      section: 'Evaluation Information',
      order: 4
    },
    {
      id: 'evaluationDate',
      label: 'Evaluation Date',
      type: 'date',
      required: true,
      section: 'Evaluation Information',
      order: 5
    },
    {
      id: 'evaluator',
      label: 'Evaluator / አሰላሳሪ',
      type: 'text',
      required: true,
      placeholder: 'Name of evaluator',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Evaluation Information',
      order: 6
    },
    {
      id: 'department',
      label: 'Department / የስራ ክፍል',
      type: 'select',
      required: true,
      options: [
        { value: 'quality_assurance', label: 'Quality Assurance / ጥራት ማረጋገጫ' },
        { value: 'operations', label: 'Operations / አሰራር' },
        { value: 'production', label: 'Production / ምርት' },
        { value: 'hr', label: 'Human Resources / ሰው ሃብት' },
        { value: 'finance', label: 'Finance / ፋይናንስ' },
        { value: 'it', label: 'Information Technology / መረጃ ቴክኖሎጂ' },
        { value: 'marketing', label: 'Marketing / ግብይት' },
        { value: 'all', label: 'All Departments / ሁሉም ክፍሎች' }
      ],
      section: 'Evaluation Information',
      order: 7
    },
    {
      id: 'signature',
      label: 'Signature / ፊርማ',
      type: 'text',
      required: true,
      placeholder: 'Evaluator signature',
      section: 'Approval',
      order: 8
    }
  ],
  
  // Page configurations
  pagesConfig: {
    1: {
      title: 'QUALITY OBJECTIVE EVALUATION FORM',
      subtitle: 'Performance Evaluation Against Settled Objectives',
      footerDisclaimer: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ :: PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE'
    }
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 3,
    requiresApproval: true,
    approvalLevel: 'level3',
    retentionPeriod: '5 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.xls', '.xlsx', '.doc', '.docx'],
    maxAttachmentSize: 15,
    requiresPerformanceAnalysis: true,
    defaultEvaluationRows: 10,
    maxEvaluationRows: 50,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    autoCalculatePerformance: true,
    enableDataValidation: true,
    allowCrossPeriodComparison: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Quality Assurance Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 9001:2015',
    complianceLevel: 'Mandatory',
    relatedForms: ['form-46'],
    evaluationFrequency: 'Quarterly/Annual',
    performanceManagement: true,
    requiresTrendAnalysis: true,
    supportsBenchmarking: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft Evaluation',
        role: 'evaluator',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted for Review',
        role: 'evaluator',
        action: 'submit'
      },
      {
        id: 'department_review',
        name: 'Department Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'quality_assessment',
        name: 'Quality Assessment',
        role: 'quality_manager',
        action: 'assess'
      },
      {
        id: 'management_review',
        name: 'Management Review',
        role: 'senior_management',
        action: 'review_management'
      },
      {
        id: 'action_planning',
        name: 'Action Planning',
        role: 'planning_committee',
        action: 'plan_actions'
      },
      {
        id: 'approved',
        name: 'Approved',
        role: 'executive_director',
        action: 'approve'
      },
      {
        id: 'implementation',
        name: 'Implementation Monitoring',
        role: 'implementation_team',
        action: 'implement_actions'
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'system',
        action: 'close'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_review', condition: 'auto' },
      { from: 'department_review', to: 'quality_assessment', condition: 'reviewed' },
      { from: 'quality_assessment', to: 'management_review', condition: 'assessed' },
      { from: 'management_review', to: 'action_planning', condition: 'reviewed' },
      { from: 'action_planning', to: 'approved', condition: 'planned' },
      { from: 'approved', to: 'implementation', condition: 'approved' },
      { from: 'implementation', to: 'closed', condition: 'implemented' },
      { from: 'closed', to: 'archived', condition: '90_days_after_close' }
    ],
    approvalRequired: true,
    requiresMultipleReviews: true,
    evaluationCycle: 'Quarterly',
    actionPlanRequired: true,
    followUpRequired: true
  },
  
  // Default values
  defaultValues: {
    evaluationRows: () => Array(10).fill(null).map((_, i) => ({
      sn: i + 1,
      settledObjective: '',
      mou: '',
      plan: '',
      accomplishment: '',
      performance: '',
      mainActivities: '',
      description: ''
    })),
    evaluationPeriod: () => {
      const now = new Date();
      const quarter = Math.floor((now.getMonth() + 3) / 3);
      return `Q${quarter} ${now.getFullYear()}`;
    },
    evaluationDate: () => new Date().toISOString().split('T')[0],
    evaluator: (user) => user?.name || '',
    department: (user) => user?.department || 'quality_assurance',
    signature: (user) => user?.name?.charAt(0) || ''
  },
  
  // Auto-calculation rules
  autoCalculations: {
    summary: {
      totalObjectives: 'count(evaluationRows)',
      averagePerformance: 'average(evaluationRows.performance)',
      onTarget: 'count(evaluationRows.filter(row => row.performance >= 90 && row.performance <= 110))',
      aboveTarget: 'count(evaluationRows.filter(row => row.performance > 110))',
      belowTarget: 'count(evaluationRows.filter(row => row.performance < 90))',
      overallStatus: (data) => {
        const avg = data.summary?.averagePerformance || 0;
        if (avg >= 95) return 'excellent';
        if (avg >= 85) return 'good';
        if (avg >= 75) return 'satisfactory';
        if (avg >= 60) return 'needs_improvement';
        return 'poor';
      }
    },
    performanceColor: (performance) => {
      if (performance >= 110) return '#16a34a'; // Green for above target
      if (performance >= 90) return '#ca8a04';  // Yellow for on target
      return '#dc2626';  // Red for below target
    }
  },
  
  // Validation rules specific to Form47
  validationRules: {
    performanceRange: {
      rule: 'performance_within_range',
      field: 'performance',
      min: 0,
      max: 200,
      message: 'Performance must be between 0% and 200%'
    },
    accomplishmentFormat: {
      rule: 'accomplishment_format',
      field: 'accomplishment',
      pattern: '^(\\d+(\\.\\d+)?|N/A|Not Applicable)$',
      message: 'Accomplishment should be numeric or N/A'
    },
    descriptionRequiredForVariance: {
      rule: 'description_required_for_variance',
      fields: ['performance', 'description'],
      condition: 'performance < 90 || performance > 110',
      message: 'Description is required for performance below 90% or above 110%'
    }
  },
  
  // Performance evaluation specific properties
  evaluationProperties: {
    performanceCategories: [
      { range: '≥110%', label: 'Above Target', color: 'success' },
      { range: '90-110%', label: 'On Target', color: 'warning' },
      { range: '75-89%', label: 'Below Target', color: 'danger' },
      { range: '<75%', label: 'Significantly Below Target', color: 'critical' }
    ],
    evaluationCriteria: [
      'Timeliness',
      'Quality',
      'Cost Efficiency',
      'Stakeholder Satisfaction',
      'Innovation',
      'Compliance',
      'Resource Utilization'
    ],
    measurementUnits: [
      'Percentage',
      'Number',
      'Currency',
      'Hours',
      'Units',
      'Score',
      'Rating'
    ],
    comparisonMethods: [
      'Plan vs Actual',
      'Current vs Previous',
      'Department vs Average',
      'Target vs Achievement'
    ]
  },
  
  // Data analysis features
  analysisFeatures: {
    trendAnalysis: true,
    comparativeAnalysis: true,
    rootCauseAnalysis: true,
    predictiveAnalysis: true,
    benchmarking: true,
    visualization: {
      charts: ['bar', 'line', 'pie', 'gauge', 'radar'],
      dashboards: true,
      realTimeUpdates: false
    }
  },
  
  // Notification settings
  notifications: {
    toEvaluator: {
      methods: ['email', 'system_notification'],
      events: [
        'evaluation_started',
        'review_completed',
        'action_required',
        'deadline_approaching'
      ]
    },
    toManagement: {
      methods: ['email', 'report'],
      events: [
        'evaluation_submitted',
        'performance_trend',
        'critical_issue',
        'quarterly_summary'
      ]
    },
    toQualityTeam: {
      methods: ['email', 'dashboard'],
      events: [
        'quality_review_required',
        'compliance_issue',
        'improvement_opportunity',
        'benchmark_update'
      ]
    },
    reminders: [
      { daysBefore: 7, event: 'evaluation_deadline' },
      { daysBefore: 3, event: 'review_deadline' },
      { daysAfter: 1, event: 'follow_up_required' }
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['evaluationRows', 'summary', 'analysis'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackPerformanceChanges: true,
    trackReviewComments: true,
    trackApprovalHistory: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'performance_evaluation_summary',
      'trend_analysis_report',
      'gap_analysis',
      'improvement_plan',
      'executive_summary'
    ],
    includeMetrics: true,
    metrics: [
      'average_performance',
      'target_achievement_rate',
      'variance_analysis',
      'trend_comparison',
      'improvement_progress'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'gauge', 'radar', 'heatmap'],
    exportFormats: ['pdf', 'excel', 'powerpoint', 'dashboard'],
    scheduledReports: [
      'quarterly_performance',
      'annual_evaluation',
      'department_comparison',
      'trend_analysis'
    ],
    dashboardWidgets: [
      'performance_scorecard',
      'target_achievement',
      'trend_comparison',
      'variance_analysis',
      'improvement_tracking'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm46: {
      linkField: 'settledObjective',
      importObjectives: true,
      performanceComparison: true,
      bidirectionalSync: true
    },
    withPerformanceManagement: {
      kpiTracking: true,
      goalManagement: true,
      performanceReviews: true
    },
    withBusinessIntelligence: {
      dataAnalytics: true,
      dashboardIntegration: true,
      predictiveModeling: true
    },
    withQualityManagement: {
      correctiveActions: true,
      auditFindings: true,
      managementReviews: true
    },
    withProjectManagement: {
      projectPerformance: true,
      milestoneTracking: true,
      resourceAllocation: true
    },
    withHRSystem: {
      employeePerformance: true,
      competencyTracking: true,
      trainingNeeds: true
    }
  },
  
  // Performance improvement framework
  improvementFramework: {
    rootCauseAnalysis: true,
    correctiveActionPlanning: true,
    preventiveActionPlanning: true,
    continuousImprovement: true,
    bestPracticeSharing: true,
    benchmarking: {
      internal: true,
      external: true,
      industryStandards: true
    }
  },
  
  // Advanced analytics
  advancedAnalytics: {
    predictiveModeling: true,
    whatIfAnalysis: true,
    scenarioPlanning: true,
    riskAssessment: true,
    optimization: true,
    aiRecommendations: false // Can be enabled if AI system available
  }
},
// Form 48 - Trainee Attendance Form (Add this after Form 47)
'form-48': {
  id: 'form-48',
  name: 'Form 48 - Trainee Attendance Form',
  description: 'Track trainee attendance for training courses with daily morning/afternoon sessions',
  category: 'Training & Development',
  categoryGroup: 'general',
  icon: '📝',
  priorityOptions: true,
  department: 'HR',
  comingSoon: false,
  formNumber: 'OF/DG/048',
  pages: 1,
  
  // Header configuration for 1200px width
  header: {
    title: 'TRAINEE ATTENDANCE FORM',
    documentNumber: 'OF/DG/048',
    issueNumber: '1',
    revisionDate: '2024-01-01',
    pageInfo: 'Page 1 of 1',
    showLogo: true,
    showDocumentNumber: true,
    showPageNumbers: true,
    showRevisionInfo: true,
    bilingual: true,
    languages: {
      title: {
        en: 'TRAINEE ATTENDANCE FORM',
        am: 'የተማሪ ተገኝነት ቅጽ'
      },
      pageInfo: {
        en: 'Page {current} of {total}',
        am: 'ገጽ {current} ከ {total}'
      }
    }
  },
  
  // Footer configuration
  footer: {
    showDisclaimer: true,
    disclaimer: {
      en: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE',
      am: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ'
    },
    showFooterActions: true,
    actions: ['save', 'submit', 'cancel', 'print'],
    showSubmittedInfo: true,
    includeTimestamp: true,
    includeUserInfo: true,
    showPageNumbers: true,
    pageNumberPosition: 'bottom-center'
  },
  
  // Layout configuration for 1200px width
  layout: {
    containerWidth: '1200px',
    maxWidth: '1200px',
    minWidth: '800px',
    responsive: true,
    breakpoints: {
      desktop: '1200px',
      tablet: '768px',
      mobile: '480px'
    },
    spacing: {
      headerMargin: '20px',
      bodyPadding: '15px',
      footerMargin: '20px',
      rowSpacing: '5px',
      columnSpacing: '5px'
    },
    alignment: {
      header: 'center',
      body: 'left',
      footer: 'center'
    }
  },
  
  // Form fields configuration based on the React component
  fields: [
    // Course Information Section
    {
      id: 'courseInfo',
      label: 'Course Information',
      type: 'group',
      fields: [
        {
          id: 'courseTitle',
          label: 'የኮርሱ ርዕስ / Course Title',
          type: 'text',
          required: true,
          placeholder: 'Enter course title',
          validation: {
            minLength: 5,
            maxLength: 200
          },
          width: '40%',
          order: 1
        },
        {
          id: 'duration',
          label: 'ኮርሱ የሚወስደው ጊዜ / Course Duration',
          type: 'text',
          required: true,
          placeholder: 'e.g., 5 days, 40 hours',
          validation: {
            minLength: 3,
            maxLength: 50
          },
          width: '30%',
          order: 2
        },
        {
          id: 'targetGroup',
          label: 'ኮርሱን የሚወስደው ቡድን / Target Group',
          type: 'text',
          required: true,
          placeholder: 'e.g., Department Managers, All Staff',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          width: '30%',
          order: 3
        }
      ],
      section: 'Course Details',
      order: 1,
      layout: 'horizontal',
      columns: 3,
      containerWidth: '1200px'
    },
    
    // Main Attendance Table - Complex 5-day structure
    {
      id: 'attendanceRows',
      label: 'Trainee Attendance Records',
      type: 'array',
      required: true,
      minItems: 1,
      maxItems: 50,
      defaultRows: 12,
      addButtonText: 'Add Trainee',
      removeButtonText: 'Remove',
      fields: [
        {
          id: 'sn',
          label: 'ተ.ቁ / S.N',
          type: 'number',
          required: true,
          readonly: true,
          min: 1,
          width: '40px',
          order: 1
        },
        {
          id: 'fullName',
          label: 'ሙሉ ስም / Full Name',
          type: 'text',
          required: true,
          placeholder: 'Enter full name',
          validation: {
            minLength: 5,
            maxLength: 100
          },
          width: '250px',
          order: 2
        },
        {
          id: 'sex',
          label: 'ፆታ / Sex',
          type: 'select',
          required: true,
          options: [
            { value: 'M', label: 'M / ወንድ' },
            { value: 'F', label: 'F / ሴት' },
            { value: 'other', label: 'Other / ሌላ' }
          ],
          width: '60px',
          order: 3
        },
        // Day 1 Attendance
        {
          id: 'day1_morning',
          label: 'Day 1 - Morning',
          type: 'text',
          required: false,
          placeholder: 'AM',
          width: '85px',
          order: 4
        },
        {
          id: 'day1_afternoon',
          label: 'Day 1 - Afternoon',
          type: 'text',
          required: false,
          placeholder: 'PM',
          width: '85px',
          order: 5
        },
        // Day 2 Attendance
        {
          id: 'day2_morning',
          label: 'Day 2 - Morning',
          type: 'text',
          required: false,
          placeholder: 'AM',
          width: '85px',
          order: 6
        },
        {
          id: 'day2_afternoon',
          label: 'Day 2 - Afternoon',
          type: 'text',
          required: false,
          placeholder: 'PM',
          width: '85px',
          order: 7
        },
        // Day 3 Attendance
        {
          id: 'day3_morning',
          label: 'Day 3 - Morning',
          type: 'text',
          required: false,
          placeholder: 'AM',
          width: '85px',
          order: 8
        },
        {
          id: 'day3_afternoon',
          label: 'Day 3 - Afternoon',
          type: 'text',
          required: false,
          placeholder: 'PM',
          width: '85px',
          order: 9
        },
        // Day 4 Attendance
        {
          id: 'day4_morning',
          label: 'Day 4 - Morning',
          type: 'text',
          required: false,
          placeholder: 'AM',
          width: '85px',
          order: 10
        },
        {
          id: 'day4_afternoon',
          label: 'Day 4 - Afternoon',
          type: 'text',
          required: false,
          placeholder: 'PM',
          width: '85px',
          order: 11
        },
        // Day 5 Attendance
        {
          id: 'day5_morning',
          label: 'Day 5 - Morning',
          type: 'text',
          required: false,
          placeholder: 'AM',
          width: '85px',
          order: 12
        },
        {
          id: 'day5_afternoon',
          label: 'Day 5 - Afternoon',
          type: 'text',
          required: false,
          placeholder: 'PM',
          width: '85px',
          order: 13
        }
      ],
      section: 'Attendance Details',
      order: 2,
      configuration: {
        tableLayout: true,
        containerWidth: '1200px',
        tableWidth: '1200px',
        scrollable: true,
        maxHeight: '600px',
        complexHeader: true,
        headerRows: [
          {
            cells: [
              { label: 'ተ.ቁ / S.N', rowSpan: 3, colSpan: 1, width: '40px' },
              { label: 'ሙሉ ስም / Full Name', rowSpan: 3, colSpan: 1, width: '250px' },
              { label: 'ፆታ / sex', rowSpan: 3, colSpan: 1, width: '60px' },
              { label: 'ፊርማ / Signature', rowSpan: 1, colSpan: 10, width: '850px' }
            ]
          },
          {
            cells: [
              { label: 'ቀን 1', rowSpan: 1, colSpan: 2, width: '170px' },
              { label: 'ቀን 2', rowSpan: 1, colSpan: 2, width: '170px' },
              { label: 'ቀን 3', rowSpan: 1, colSpan: 2, width: '170px' },
              { label: 'ቀን 4', rowSpan: 1, colSpan: 2, width: '170px' },
              { label: 'ቀን 5', rowSpan: 1, colSpan: 2, width: '170px' }
            ]
          },
          {
            cells: [
              { label: 'ጠዋት / MR', rowSpan: 1, colSpan: 1, width: '85px' },
              { label: 'ከሰዓት / AN', rowSpan: 1, colSpan: 1, width: '85px' },
              { label: 'ጠዋት / MR', rowSpan: 1, colSpan: 1, width: '85px' },
              { label: 'ከሰዓት / AN', rowSpan: 1, colSpan: 1, width: '85px' },
              { label: 'ጠዋት / MR', rowSpan: 1, colSpan: 1, width: '85px' },
              { label: 'ከሰዓት / AN', rowSpan: 1, colSpan: 1, width: '85px' },
              { label: 'ጠዋት / MR', rowSpan: 1, colSpan: 1, width: '85px' },
              { label: 'ከሰዓት / AN', rowSpan: 1, colSpan: 1, width: '85px' },
              { label: 'ጠዋት / MR', rowSpan: 1, colSpan: 1, width: '85px' },
              { label: 'ከሰዓት / AN', rowSpan: 1, colSpan: 1, width: '85px' }
            ]
          }
        ],
        autoNumber: true,
        allowSorting: false,
        showAddRemoveButtons: true,
        buttonPosition: 'bottom'
      }
    },
    
    // Attendance Summary Section
    {
      id: 'attendanceSummary',
      label: 'Attendance Summary',
      type: 'object',
      fields: [
        {
          id: 'totalTrainees',
          label: 'Total Trainees / አጠቃላይ ተማሪዎች',
          type: 'number',
          required: false,
          readonly: true,
          width: '20%',
          order: 1
        },
        {
          id: 'averageAttendance',
          label: 'Average Attendance Rate (%) / አማካይ ተገኝነት',
          type: 'number',
          required: false,
          readonly: true,
          width: '20%',
          order: 2
        },
        {
          id: 'fullyAttended',
          label: 'Fully Attended / ሙሉ በሙሉ የተገኙ',
          type: 'number',
          required: false,
          readonly: true,
          width: '20%',
          order: 3
        },
        {
          id: 'partiallyAttended',
          label: 'Partially Attended / ከፊል ብቻ የተገኙ',
          type: 'number',
          required: false,
          readonly: true,
          width: '20%',
          order: 4
        },
        {
          id: 'notAttended',
          label: 'Not Attended / ያልተገኙ',
          type: 'number',
          required: false,
          readonly: true,
          width: '20%',
          order: 5
        }
      ],
      section: 'Summary',
      order: 3,
      layout: 'horizontal',
      columns: 5,
      containerWidth: '1200px'
    },
    
    // Signature Section
    {
      id: 'signatureSection',
      label: 'Approval Signatures',
      type: 'group',
      fields: [
        {
          id: 'coordinatorSignature',
          label: 'Training Coordinator\'s Signature / የስልጠና ኮንዲኔተር ፊርማ',
          type: 'text',
          required: true,
          placeholder: 'Coordinator signature',
          width: '60%',
          order: 1
        },
        {
          id: 'signatureDate',
          label: 'Date (YY/MM/DD) / ቀን (ዓ/ወ/ቀ)',
          type: 'text',
          required: true,
          placeholder: 'YY/MM/DD',
          validation: {
            pattern: '^\\d{2}/\\d{2}/\\d{2}$'
          },
          width: '40%',
          order: 2
        }
      ],
      section: 'Approval',
      order: 4,
      layout: 'horizontal',
      columns: 2,
      containerWidth: '1200px'
    },
    
    // Legend/Notes Section
    {
      id: 'legend',
      label: 'Legend / አስረጃ',
      type: 'text',
      required: false,
      readonly: true,
      defaultValue: 'Note: MR = Morning, AN = Afternoon / ማሳሰቢያ: MR = ጠዋት, AN = ከሰዓት',
      section: 'Notes',
      order: 5
    }
  ],
  
  // Page configurations for 1200px width
  pagesConfig: {
    1: {
      title: 'TRAINEE ATTENDANCE FORM',
      subtitle: 'Daily Attendance Tracking',
      headerHeight: '80px',
      footerHeight: '60px',
      bodyPadding: '20px',
      containerWidth: '1200px',
      maxWidth: '1200px',
      footerDisclaimer: {
        en: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE',
        am: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ'
      },
      printSettings: {
        paperSize: 'A4',
        orientation: 'landscape',
        margins: { top: '15mm', right: '15mm', bottom: '15mm', left: '15mm' }
      }
    }
  },
  
  // CSS/Styling configuration for 1200px layout
  styling: {
    container: {
      width: '1200px',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0',
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    header: {
      width: '1200px',
      padding: '15px 20px',
      borderBottom: '2px solid #333',
      textAlign: 'center',
      backgroundColor: '#f5f5f5'
    },
    table: {
      width: '1200px',
      tableLayout: 'fixed',
      borderCollapse: 'collapse',
      fontSize: '11px',
      marginTop: '20px'
    },
    th: {
      backgroundColor: '#2c5282',
      color: 'white',
      padding: '6px 4px',
      textAlign: 'center',
      border: '1px solid #ddd',
      fontSize: '10px',
      lineHeight: '1.1',
      fontWeight: 'bold'
    },
    td: {
      padding: '4px',
      border: '1px solid #ddd',
      verticalAlign: 'middle',
      textAlign: 'center'
    },
    input: {
      width: '100%',
      padding: '3px',
      border: '1px solid #ccc',
      borderRadius: '2px',
      fontSize: '11px',
      textAlign: 'center'
    },
    textInput: {
      width: '100%',
      padding: '4px',
      border: '1px solid #ccc',
      borderRadius: '3px',
      fontSize: '12px'
    },
    footer: {
      width: '1200px',
      padding: '15px 20px',
      borderTop: '2px solid #333',
      textAlign: 'center',
      backgroundColor: '#f5f5f5',
      marginTop: '20px'
    },
    courseInfoSection: {
      marginBottom: '20px',
      padding: '10px',
      backgroundColor: '#f8f9fa',
      border: '1px solid #dee2e6'
    }
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: false,
    retentionPeriod: '3 years',
    allowFileAttachment: false,
    requiresTrainingCoordinator: true,
    defaultTraineeRows: 12,
    maxTraineeRows: 50,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    autoCalculateAttendance: true,
    trackDailySessions: true,
    enableAttendanceValidation: true,
    containerWidth: '1200px',
    enforceWidthConsistency: true,
    showLegend: true,
    allowMultipleDays: true,
    defaultTrainingDays: 5,
    maxTrainingDays: 10
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Human Resources Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 10015:2019',
    complianceLevel: 'Mandatory',
    relatedForms: ['form-4'], // Training Schedule Form
    trainingManagement: true,
    attendanceTracking: true,
    requiresCertification: true,
    layout: 'fixed-width-1200px-complex',
    designVersion: '2.0'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft Attendance',
        role: 'training_coordinator',
        action: 'save_draft'
      },
      {
        id: 'in_progress',
        name: 'Training in Progress',
        role: 'training_coordinator',
        action: 'mark_in_progress'
      },
      {
        id: 'completed',
        name: 'Training Completed',
        role: 'training_coordinator',
        action: 'mark_completed'
      },
      {
        id: 'verified',
        name: 'Attendance Verified',
        role: 'hr_officer',
        action: 'verify'
      },
      {
        id: 'approved',
        name: 'Approved',
        role: 'hr_manager',
        action: 'approve'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'in_progress', condition: 'training_started' },
      { from: 'in_progress', to: 'completed', condition: 'training_ended' },
      { from: 'completed', to: 'verified', condition: 'attendance_recorded' },
      { from: 'verified', to: 'approved', condition: 'verification_complete' },
      { from: 'approved', to: 'archived', condition: '30_days_after_approval' }
    ],
    approvalRequired: false,
    requiresVerification: true,
    trainingPeriod: 'As per schedule',
    certificationBasedOnAttendance: true,
    minimumAttendanceForCertification: '80%'
  },
  
  // Default values
  defaultValues: {
    courseInfo: {
      courseTitle: '',
      duration: '5 days',
      targetGroup: 'All Staff'
    },
    attendanceRows: () => Array(12).fill(null).map((_, i) => ({
      sn: i + 1,
      fullName: '',
      sex: 'M',
      day1_morning: '',
      day1_afternoon: '',
      day2_morning: '',
      day2_afternoon: '',
      day3_morning: '',
      day3_afternoon: '',
      day4_morning: '',
      day4_afternoon: '',
      day5_morning: '',
      day5_afternoon: ''
    })),
    signatureSection: {
      signatureDate: () => {
        const now = new Date();
        const year = now.getFullYear().toString().slice(-2);
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return `${year}/${month}/${day}`;
      },
      coordinatorSignature: (user) => user?.name || ''
    }
  },
  
  // Auto-calculation rules for attendance
  autoCalculations: {
    attendanceSummary: {
      totalTrainees: 'count(attendanceRows)',
      averageAttendance: (data) => {
        const rows = data.attendanceRows || [];
        if (rows.length === 0) return 0;
        
        let totalSessions = 0;
        let attendedSessions = 0;
        
        rows.forEach(row => {
          // 5 days × 2 sessions per day = 10 sessions per trainee
          totalSessions += 10;
          const attendanceFields = [
            'day1_morning', 'day1_afternoon',
            'day2_morning', 'day2_afternoon',
            'day3_morning', 'day3_afternoon',
            'day4_morning', 'day4_afternoon',
            'day5_morning', 'day5_afternoon'
          ];
          
          attendanceFields.forEach(field => {
            if (row[field] && row[field].trim() !== '') {
              attendedSessions++;
            }
          });
        });
        
        return totalSessions > 0 ? Math.round((attendedSessions / totalSessions) * 100) : 0;
      },
      fullyAttended: (data) => {
        const rows = data.attendanceRows || [];
        return rows.filter(row => {
          const attendanceFields = [
            'day1_morning', 'day1_afternoon',
            'day2_morning', 'day2_afternoon',
            'day3_morning', 'day3_afternoon',
            'day4_morning', 'day4_afternoon',
            'day5_morning', 'day5_afternoon'
          ];
          return attendanceFields.every(field => row[field] && row[field].trim() !== '');
        }).length;
      },
      partiallyAttended: (data) => {
        const rows = data.attendanceRows || [];
        return rows.filter(row => {
          const attendanceFields = [
            'day1_morning', 'day1_afternoon',
            'day2_morning', 'day2_afternoon',
            'day3_morning', 'day3_afternoon',
            'day4_morning', 'day4_afternoon',
            'day5_morning', 'day5_afternoon'
          ];
          const attended = attendanceFields.filter(field => row[field] && row[field].trim() !== '').length;
          return attended > 0 && attended < 10;
        }).length;
      },
      notAttended: (data) => {
        const rows = data.attendanceRows || [];
        return rows.filter(row => {
          const attendanceFields = [
            'day1_morning', 'day1_afternoon',
            'day2_morning', 'day2_afternoon',
            'day3_morning', 'day3_afternoon',
            'day4_morning', 'day4_afternoon',
            'day5_morning', 'day5_afternoon'
          ];
          return attendanceFields.every(field => !row[field] || row[field].trim() === '');
        }).length;
      }
    }
  },
  
  // Validation rules
  validationRules: {
    dateFormat: {
      rule: 'date_format',
      field: 'signatureDate',
      pattern: '^\\d{2}/\\d{2}/\\d{2}$',
      message: 'Date must be in YY/MM/DD format'
    },
    attendanceMark: {
      rule: 'attendance_mark_format',
      fields: [
        'day1_morning', 'day1_afternoon',
        'day2_morning', 'day2_afternoon',
        'day3_morning', 'day3_afternoon',
        'day4_morning', 'day4_afternoon',
        'day5_morning', 'day5_afternoon'
      ],
      allowedValues: ['P', 'A', 'L', 'E', ''], // Present, Absent, Late, Excused
      message: 'Attendance mark must be P, A, L, E or empty'
    },
    nameRequired: {
      rule: 'field_required_for_attendance',
      field: 'fullName',
      condition: 'hasAttendanceMarks',
      message: 'Full name is required for trainees with attendance records'
    }
  },
  
  // Training specific properties
  trainingProperties: {
    attendanceMarks: [
      { code: 'P', label: 'Present / ተገኝቷል', color: '#16a34a' },
      { code: 'A', label: 'Absent / አልተገኘም', color: '#dc2626' },
      { code: 'L', label: 'Late / በዝግጅት', color: '#ca8a04' },
      { code: 'E', label: 'Excused / ምክንያት አለው', color: '#9333ea' }
    ],
    sessionTypes: [
      { code: 'MR', label: 'Morning / ጠዋት', time: '9:00 AM - 12:00 PM' },
      { code: 'AN', label: 'Afternoon / ከሰዓት', time: '1:00 PM - 4:00 PM' }
    ],
    trainingDays: [
      { day: 1, label: 'ቀን 1 / Day 1' },
      { day: 2, label: 'ቀን 2 / Day 2' },
      { day: 3, label: 'ቀን 3 / Day 3' },
      { day: 4, label: 'ቀን 4 / Day 4' },
      { day: 5, label: 'ቀን 5 / Day 5' }
    ],
    certificationRequirements: {
      minimumAttendance: '80%',
      minimumSessions: 8,
      allowMakeupSessions: true,
      requireFinalAssessment: false
    }
  },
  
  // Notification settings
  notifications: {
    toCoordinator: {
      methods: ['email', 'system_notification'],
      events: [
        'attendance_recorded',
        'low_attendance_alert',
        'certification_ready',
        'reminder_daily'
      ]
    },
    toTrainees: {
      methods: ['email'],
      events: [
        'attendance_summary',
        'certification_status',
        'training_completion'
      ],
      optional: true
    },
    toHR: {
      methods: ['email', 'report'],
      events: [
        'training_completed',
        'certification_report',
        'attendance_summary'
      ]
    }
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'attendance_summary',
      'training_completion',
      'certification_list',
      'performance_report'
    ],
    includeMetrics: true,
    metrics: [
      'attendance_rate',
      'completion_rate',
      'certification_rate',
      'average_session_attendance'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'heatmap'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'daily_attendance',
      'training_completion_summary',
      'monthly_training_report'
    ],
    dashboardWidgets: [
      'attendance_trend',
      'completion_rate',
      'top_trainees',
      'session_attendance'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm4: {
      linkField: 'courseTitle',
      importTrainingData: true,
      syncAttendance: true
    },
    withHRSystem: {
      employeeData: true,
      trainingRecords: true,
      certificationTracking: true
    },
    withLMS: {
      courseEnrollment: true,
      attendanceSync: true,
      gradeIntegration: false
    },
    withPayroll: {
      trainingAllowance: true,
      certificationBonus: false
    }
  }
},
// Form 49 - Document and Record Classification and Index Form (Add this after Form 48)
'form-49': {
  id: 'form-49',
  name: 'Form 49 - Document and Record Classification and Index Form',
  description: 'Classify and index documents and records with storage media and location details',
  category: 'Records Management',
  categoryGroup: 'general',
  icon: '📚',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/049',
  pages: 1,
  
  // Header configuration for 1200px width
  header: {
    title: 'DOCUMENT AND RECORD CLASSIFICATION AND INDEX FORM',
    documentNumber: 'OF/DG/049',
    issueNumber: '1',
    revisionDate: '2024-01-01',
    pageInfo: 'Page 1 of 1',
    showLogo: true,
    showDocumentNumber: true,
    showPageNumbers: true,
    showRevisionInfo: true,
    bilingual: true,
    languages: {
      title: {
        en: 'DOCUMENT AND RECORD CLASSIFICATION AND INDEX FORM',
        am: 'የሰነድ እና ሪኮርድ ክላሲፊኬሽን እና ኢንዴክስ ቅጽ'
      },
      pageInfo: {
        en: 'Page {current} of {total}',
        am: 'ገጽ {current} ከ {total}'
      }
    }
  },
  
  // Footer configuration
  footer: {
    showDisclaimer: true,
    disclaimer: {
      en: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE',
      am: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ'
    },
    showFooterActions: true,
    actions: ['save', 'submit', 'cancel', 'print', 'addRow'],
    showSubmittedInfo: true,
    includeTimestamp: true,
    includeUserInfo: true,
    showPageNumbers: true,
    pageNumberPosition: 'bottom-center'
  },
  
  // Layout configuration for 1200px width
  layout: {
    containerWidth: '1200px',
    maxWidth: '1200px',
    minWidth: '800px',
    responsive: true,
    breakpoints: {
      desktop: '1200px',
      tablet: '768px',
      mobile: '480px'
    },
    spacing: {
      headerMargin: '20px',
      bodyPadding: '15px',
      footerMargin: '20px',
      rowSpacing: '5px',
      columnSpacing: '5px'
    },
    alignment: {
      header: 'center',
      body: 'left',
      footer: 'center'
    }
  },
  
  // Form fields configuration
  fields: [
    // Department Name Section with dashed underline
    {
      id: 'departmentName',
      label: 'የስራ ክፍል ስም / Name of Department',
      type: 'text',
      required: true,
      placeholder: 'Enter department name',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Department Information',
      order: 1,
      styling: {
        container: {
          marginBottom: '20px'
        },
        label: {
          display: 'inline-block',
          marginRight: '10px',
          fontWeight: 'bold',
          fontSize: '14px'
        },
        input: {
          width: '300px',
          padding: '4px 8px',
          border: 'none',
          borderBottom: '2px dashed #4a5568',
          backgroundColor: 'transparent',
          fontSize: '14px',
          outline: 'none'
        }
      }
    },
    
    // Main Classification Table with complex header
    {
      id: 'classificationRows',
      label: 'Document and Record Classification',
      type: 'array',
      required: true,
      minItems: 1,
      maxItems: 100,
      defaultRows: 15,
      addButtonText: '+ Add Record',
      removeButtonText: '×',
      fields: [
        {
          id: 'drc',
          label: 'መለያ ኮድ / DRC',
          type: 'text',
          required: true,
          placeholder: 'Enter DRC code',
          validation: {
            minLength: 3,
            maxLength: 20,
            pattern: '^[A-Z]{2,3}-[0-9]{3,5}$'
          },
          width: '12%',
          order: 1,
          styling: {
            input: {
              border: 'none',
              borderBottom: '1px dashed #4a5568',
              backgroundColor: 'transparent',
              borderRadius: '0',
              textAlign: 'center'
            }
          }
        },
        {
          id: 'recordTitle',
          label: 'የሪኮርድ ርዕስ / Record Title',
          type: 'textarea',
          required: true,
          placeholder: 'Enter record title',
          validation: {
            minLength: 10,
            maxLength: 500
          },
          rows: 2,
          width: '25%',
          order: 2,
          styling: {
            textarea: {
              border: 'none',
              borderBottom: '1px dashed #4a5568',
              backgroundColor: 'transparent',
              borderRadius: '0',
              resize: 'vertical',
              minHeight: '40px'
            }
          }
        },
        {
          id: 'hard',
          label: 'በወረቀት / Hard',
          type: 'text',
          required: false,
          placeholder: 'e.g., Yes, No, Volume #',
          width: '12.5%',
          order: 3,
          styling: {
            input: {
              border: 'none',
              borderBottom: '1px dashed #4a5568',
              backgroundColor: 'transparent',
              borderRadius: '0',
              textAlign: 'center'
            }
          }
        },
        {
          id: 'electronics',
          label: 'በኤሌክትሮኒክስ / Electronics',
          type: 'text',
          required: false,
          placeholder: 'e.g., Yes, No, File path',
          width: '12.5%',
          order: 4,
          styling: {
            input: {
              border: 'none',
              borderBottom: '1px dashed #4a5568',
              backgroundColor: 'transparent',
              borderRadius: '0',
              textAlign: 'center'
            }
          }
        },
        {
          id: 'roomNo',
          label: 'የክፍል ቁጥር / Room No.',
          type: 'text',
          required: false,
          placeholder: 'e.g., R-101, R-202',
          validation: {
            maxLength: 20
          },
          width: '15%',
          order: 5,
          styling: {
            input: {
              border: 'none',
              borderBottom: '1px dashed #4a5568',
              backgroundColor: 'transparent',
              borderRadius: '0',
              textAlign: 'center'
            }
          }
        },
        {
          id: 'shelfNo',
          label: 'መደርደሪያ ቁጥር / Shelf No.',
          type: 'text',
          required: false,
          placeholder: 'e.g., S-01, S-02',
          validation: {
            maxLength: 20
          },
          width: '15%',
          order: 6,
          styling: {
            input: {
              border: 'none',
              borderBottom: '1px dashed #4a5568',
              backgroundColor: 'transparent',
              borderRadius: '0',
              textAlign: 'center'
            }
          }
        },
        // Remove button column
        {
          id: 'actions',
          label: 'Actions',
          type: 'custom',
          component: 'RemoveButton',
          width: '45px',
          order: 7,
          required: false,
          readonly: true
        }
      ],
      section: 'Classification Details',
      order: 2,
      configuration: {
        tableLayout: true,
        containerWidth: '1200px',
        tableWidth: '1200px',
        scrollable: true,
        maxHeight: '600px',
        complexHeader: true,
        headerRows: [
          {
            cells: [
              { label: 'መለያ ኮድ <br/> DRC', rowSpan: 2, colSpan: 1, width: '12%' },
              { label: 'የሪኮርድ ርዕስ <br/> Record Title', rowSpan: 2, colSpan: 1, width: '25%' },
              { label: 'የክምችት ሁኔታ <br/> Storage Media', rowSpan: 1, colSpan: 2, width: '25%' },
              { label: 'የሚገኝበት ስፍራ <br/> Location', rowSpan: 1, colSpan: 2, width: '30%' },
              { label: '', rowSpan: 2, colSpan: 1, width: '45px' } // Actions column
            ]
          },
          {
            cells: [
              { label: 'በወረቀት <br/> Hard', rowSpan: 1, colSpan: 1, width: '12.5%' },
              { label: 'በኤሌክትሮኒክስ <br/> Electronics', rowSpan: 1, colSpan: 1, width: '12.5%' },
              { label: 'የክፍል ቁጥር <br/> Room No.', rowSpan: 1, colSpan: 1, width: '15%' },
              { label: 'መደርደሪያ ቁጥር <br/> Shelf No.', rowSpan: 1, colSpan: 1, width: '15%' },
              { label: '', rowSpan: 1, colSpan: 1, width: '45px' }
            ]
          }
        ],
        // Total width calculation: 12% + 25% + 12.5% + 12.5% + 15% + 15% + 45px = ~100% + 45px
        autoNumber: false,
        allowSorting: true,
        sortableColumns: ['drc', 'recordTitle'],
        showAddRemoveButtons: true,
        buttonPosition: 'inline-bottom',
        addButtonConfig: {
          text: '+ Add Record',
          icon: '➕',
          position: 'after-table',
          style: {
            backgroundColor: '#2c5282',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer',
            marginTop: '10px'
          }
        },
        removeButtonConfig: {
          text: '×',
          icon: '❌',
          style: {
            backgroundColor: '#dc2626',
            color: 'white',
            border: 'none',
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            cursor: 'pointer',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto'
          }
        }
      }
    },
    
    // Add Row Button (Standalone)
    {
      id: 'addRowButton',
      label: '',
      type: 'custom',
      component: 'AddRowButton',
      action: 'addClassificationRow',
      section: 'Actions',
      order: 2.5,
      configuration: {
        position: 'after-table',
        buttonText: '+ Add Another Record',
        buttonIcon: '➕',
        style: {
          backgroundColor: '#2c5282',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 'bold',
          margin: '10px 0',
          display: 'inline-block'
        }
      }
    },
    
    // Summary Statistics Section
    {
      id: 'summary',
      label: 'Classification Summary',
      type: 'object',
      fields: [
        {
          id: 'totalRecords',
          label: 'Total Records / አጠቃላይ ሪኮርዶች',
          type: 'number',
          required: false,
          readonly: true,
          width: '25%',
          order: 1,
          styling: {
            input: {
              border: '1px dashed #4a5568',
              borderBottom: '2px dashed #4a5568',
              backgroundColor: 'transparent',
              textAlign: 'center'
            }
          }
        },
        {
          id: 'hardCopyCount',
          label: 'Hard Copies / በወረቀት ቅጂዎች',
          type: 'number',
          required: false,
          readonly: true,
          width: '25%',
          order: 2,
          styling: {
            input: {
              border: '1px dashed #4a5568',
              borderBottom: '2px dashed #4a5568',
              backgroundColor: 'transparent',
              textAlign: 'center'
            }
          }
        },
        {
          id: 'electronicCount',
          label: 'Electronic Copies / ኤሌክትሮኒክ ቅጂዎች',
          type: 'number',
          required: false,
          readonly: true,
          width: '25%',
          order: 3,
          styling: {
            input: {
              border: '1px dashed #4a5568',
              borderBottom: '2px dashed #4a5568',
              backgroundColor: 'transparent',
              textAlign: 'center'
            }
          }
        },
        {
          id: 'bothMediaCount',
          label: 'Both Media / ሁለቱም ሚዲያ',
          type: 'number',
          required: false,
          readonly: true,
          width: '25%',
          order: 4,
          styling: {
            input: {
              border: '1px dashed #4a5568',
              borderBottom: '2px dashed #4a5568',
              backgroundColor: 'transparent',
              textAlign: 'center'
            }
          }
        }
      ],
      section: 'Summary',
      order: 3,
      layout: 'horizontal',
      columns: 4,
      containerWidth: '1200px'
    },
    
    // Classification Standards Reference
    {
      id: 'standards',
      label: 'Classification Standards / ክላሲፊኬሽን ደንቦች',
      type: 'group',
      fields: [
        {
          id: 'classificationSystem',
          label: 'Classification System / ክላሲፊኬሽን ስርዓት',
          type: 'select',
          required: false,
          options: [
            { value: 'iso15489', label: 'ISO 15489:2016' },
            { value: 'moore', label: 'MooRE Classification' },
            { value: 'functional', label: 'Functional Classification' },
            { value: 'subject', label: 'Subject Classification' },
            { value: 'numeric', label: 'Numeric Classification' },
            { value: 'alphanumeric', label: 'Alphanumeric Classification' },
            { value: 'custom', label: 'Custom System / ብጁ ስርዓት' }
          ],
          width: '50%',
          order: 1
        },
        {
          id: 'retentionPeriod',
          label: 'Default Retention Period / ነባሪ የመያዣ ጊዜ',
          type: 'select',
          required: false,
          options: [
            { value: '1year', label: '1 Year / 1 ዓመት' },
            { value: '3years', label: '3 Years / 3 ዓመታት' },
            { value: '5years', label: '5 Years / 5 ዓመታት' },
            { value: '10years', label: '10 Years / 10 ዓመታት' },
            { value: 'permanent', label: 'Permanent / ዘላቂ' },
            { value: 'variable', label: 'Variable / ተለዋዋጭ' }
          ],
          width: '50%',
          order: 2
        }
      ],
      section: 'Standards',
      order: 4,
      layout: 'horizontal',
      columns: 2,
      containerWidth: '1200px'
    },
    
    // Prepared By Section
    {
      id: 'preparedBy',
      label: 'Preparation Details',
      type: 'group',
      fields: [
        {
          id: 'preparedByName',
          label: 'Prepared By / ያቀናበረው',
          type: 'text',
          required: true,
          placeholder: 'Name of preparer',
          validation: {
            minLength: 3,
            maxLength: 100
          },
          width: '40%',
          order: 1,
          styling: {
            input: {
              border: 'none',
              borderBottom: '2px dashed #4a5568',
              backgroundColor: 'transparent',
              fontSize: '14px',
              padding: '5px 0'
            }
          }
        },
        {
          id: 'preparedByTitle',
          label: 'Title / የስራ መደብ',
          type: 'text',
          required: false,
          placeholder: 'Title/Role',
          width: '30%',
          order: 2,
          styling: {
            input: {
              border: 'none',
              borderBottom: '2px dashed #4a5568',
              backgroundColor: 'transparent',
              fontSize: '14px',
              padding: '5px 0'
            }
          }
        },
        {
          id: 'preparationDate',
          label: 'Date / ቀን',
          type: 'date',
          required: true,
          width: '30%',
          order: 3,
          styling: {
            input: {
              border: 'none',
              borderBottom: '2px dashed #4a5568',
              backgroundColor: 'transparent',
              fontSize: '14px',
              padding: '5px 0'
            }
          }
        }
      ],
      section: 'Preparation',
      order: 5,
      layout: 'horizontal',
      columns: 3,
      containerWidth: '1200px'
    }
  ],
  
  // Page configurations for 1200px width
  pagesConfig: {
    1: {
      title: 'DOCUMENT AND RECORD CLASSIFICATION AND INDEX FORM',
      subtitle: 'Records Management System',
      headerHeight: '80px',
      footerHeight: '60px',
      bodyPadding: '20px',
      containerWidth: '1200px',
      maxWidth: '1200px',
      footerDisclaimer: {
        en: 'PLEASE MAKE SURE THAT THIS IS THE CORRECT ISSUE BEFORE USE',
        am: 'ከመጠቀምዎ በፊት ትክክለኛው ቅጽ መሆኑን ያረጋግጡ'
      },
      printSettings: {
        paperSize: 'A4',
        orientation: 'portrait',
        margins: { top: '15mm', right: '15mm', bottom: '15mm', left: '15mm' },
        hideOnPrint: ['.no-print', '[data-print="hide"]']
      }
    }
  },
  
  // Enhanced CSS/Styling configuration with dashed inputs
  styling: {
    container: {
      width: '1200px',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0',
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    header: {
      width: '1200px',
      padding: '15px 20px',
      borderBottom: '2px solid #333',
      textAlign: 'center',
      backgroundColor: '#f5f5f5'
    },
    table: {
      width: '1200px',
      tableLayout: 'fixed',
      borderCollapse: 'collapse',
      fontSize: '11px',
      marginTop: '20px',
      border: '2px solid #4a5568'
    },
    th: {
      backgroundColor: '#2c5282',
      color: 'white',
      padding: '8px 4px',
      textAlign: 'center',
      border: '1px solid #4a5568',
      fontSize: '10px',
      lineHeight: '1.1',
      fontWeight: 'bold',
      verticalAlign: 'middle'
    },
    td: {
      padding: '6px 4px',
      border: '1px solid #e2e8f0',
      verticalAlign: 'top'
    },
    input: {
      width: '100%',
      padding: '4px',
      border: 'none',
      borderBottom: '1px dashed #4a5568',
      backgroundColor: 'transparent',
      borderRadius: '0',
      fontSize: '11px',
      outline: 'none'
    },
    textarea: {
      width: '100%',
      minHeight: '40px',
      padding: '4px',
      border: 'none',
      borderBottom: '1px dashed #4a5568',
      backgroundColor: 'transparent',
      borderRadius: '0',
      fontSize: '11px',
      resize: 'vertical',
      outline: 'none'
    },
    select: {
      width: '100%',
      padding: '4px',
      border: 'none',
      borderBottom: '1px dashed #4a5568',
      backgroundColor: 'transparent',
      borderRadius: '0',
      fontSize: '11px',
      outline: 'none'
    },
    dashedInput: {
      border: '1px dashed #4a5568',
      borderBottom: '2px dashed #4a5568',
      backgroundColor: 'transparent',
      padding: '5px 8px',
      borderRadius: '0',
      outline: 'none'
    },
    footer: {
      width: '1200px',
      padding: '15px 20px',
      borderTop: '2px solid #333',
      textAlign: 'center',
      backgroundColor: '#f5f5f5',
      marginTop: '20px'
    },
    departmentSection: {
      marginBottom: '20px',
      padding: '10px 0',
      borderBottom: '1px solid #e2e8f0'
    },
    addButton: {
      backgroundColor: '#2c5282',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: 'bold',
      margin: '10px 0',
      display: 'inline-block',
      transition: 'background-color 0.2s',
      '&:hover': {
        backgroundColor: '#2b6cb0'
      }
    },
    removeButton: {
      backgroundColor: '#dc2626',
      color: 'white',
      border: 'none',
      width: '30px',
      height: '30px',
      borderRadius: '50%',
      cursor: 'pointer',
      fontSize: '18px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto',
      transition: 'background-color 0.2s',
      '&:hover': {
        backgroundColor: '#b91c1c'
      }
    }
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: false,
    retentionPeriod: '5 years',
    allowFileAttachment: false,
    requiresRecordsOfficer: true,
    defaultClassificationRows: 15,
    maxClassificationRows: 100,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    autoCalculateSummary: true,
    enableDRCValidation: true,
    containerWidth: '1200px',
    enforceWidthConsistency: true,
    enableAddRowButton: true,
    enableRemoveButtons: true,
    dashedInputs: true,
    printOptimized: true,
    supportsClassificationStandards: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Records Management Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'ISO 15489:2016',
    complianceLevel: 'Mandatory',
    relatedForms: ['form-5', 'form-6', 'form-7'], // File Movement, Incoming Records, Access Controlled Records
    recordsManagement: true,
    classificationSystem: true,
    indexingStandard: true,
    layout: 'fixed-width-1200px-classification',
    designVersion: '2.0',
    features: ['dashed-inputs', 'add-remove-buttons', 'complex-table', 'summary-calculations']
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft Classification',
        role: 'records_officer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'records_officer',
        action: 'submit'
      },
      {
        id: 'review',
        name: 'Records Review',
        role: 'records_manager',
        action: 'review'
      },
      {
        id: 'approved',
        name: 'Approved',
        role: 'department_head',
        action: 'approve'
      },
      {
        id: 'published',
        name: 'Published to Index',
        role: 'system',
        action: 'publish'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'archivist',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'review', condition: 'auto' },
      { from: 'review', to: 'approved', condition: 'reviewed' },
      { from: 'approved', to: 'published', condition: 'approved' },
      { from: 'published', to: 'archived', condition: 'superseded' }
    ],
    approvalRequired: false,
    requiresRecordsManagerReview: true,
    reviewPeriod: '30 days',
    autoPublish: true
  },
  
  // Default values
  defaultValues: {
    departmentName: (user) => user?.department || '',
    classificationRows: () => Array(15).fill(null).map((_, i) => ({
      id: i + 1,
      drc: '',
      recordTitle: '',
      hard: '',
      electronics: '',
      roomNo: '',
      shelfNo: ''
    })),
    preparedBy: {
      preparedByName: (user) => user?.name || '',
      preparedByTitle: (user) => user?.title || 'Records Officer',
      preparationDate: () => new Date().toISOString().split('T')[0]
    },
    standards: {
      classificationSystem: 'functional',
      retentionPeriod: '5years'
    }
  },
  
  // Auto-calculation rules for summary - CORRECTED VERSION
  autoCalculations: {
    summary: {
      totalRecords: 'count(classificationRows)',
      hardCopyCount: 'count(classificationRows.filter(row => row.hard && row.hard.trim() !== "" && row.hard.toLowerCase() !== "no"))',
      electronicCount: 'count(classificationRows.filter(row => row.electronics && row.electronics.trim() !== "" && row.electronics.toLowerCase() !== "no"))',
      bothMediaCount: 'count(classificationRows.filter(row => (row.hard && row.hard.trim() !== "" && row.hard.toLowerCase() !== "no") && (row.electronics && row.electronics.trim() !== "" && row.electronics.toLowerCase() !== "no")))'
    },
    
    // DRC code auto-generation
    drcGenerator: (department, sequence) => {
      const deptCode = department ? department.substring(0, 3).toUpperCase() : 'DEP';
      const seqNum = String(sequence).padStart(3, '0');
      return `${deptCode}-${seqNum}`;
    }
  },
  
  // Validation rules specific to Form49
  validationRules: {
    drcFormat: {
      rule: 'drc_format',
      field: 'drc',
      pattern: '^[A-Z]{2,3}-[0-9]{3,5}$',
      message: 'DRC must be in format: ABC-123 or ABC-12345'
    },
    atLeastOneMedia: {
      rule: 'at_least_one_media',
      fields: ['hard', 'electronics'],
      message: 'At least one storage media (Hard or Electronic) must be specified'
    },
    locationRequiredForPhysical: {
      rule: 'location_required_for_physical',
      fields: ['hard', 'roomNo', 'shelfNo'],
      condition: 'hard && hard.toLowerCase() !== "no"',
      message: 'Room and Shelf numbers are required for hard copy records'
    }
  },
  
  // Records classification specific properties
  classificationProperties: {
    drcSystems: [
      'Functional Classification System (FCS)',
      'Subject Classification System',
      'Alphanumeric System',
      'Decimal Classification',
      'Color Coding System',
      'Geographic Classification',
      'Chronological Classification'
    ],
    storageMediaOptions: [
      { value: 'yes', label: 'Yes / አዎ' },
      { value: 'no', label: 'No / አይደለም' },
      { value: 'volume', label: 'Volume # / ጥራዝ #' },
      { value: 'files', label: '# of Files / የፋይሎች ብዛት' },
      { value: 'gb', label: 'GB / ጊጋባይት' },
      { value: 'tb', label: 'TB / ቴራባይት' }
    ],
    roomNumbering: [
      'R-101', 'R-102', 'R-103', 'R-201', 'R-202', 'R-203',
      'Archive-1', 'Archive-2', 'Vault-1', 'Storage-A', 'Storage-B'
    ],
    shelfNumbering: [
      'S-01', 'S-02', 'S-03', 'S-04', 'S-05',
      'A-1', 'A-2', 'A-3', 'B-1', 'B-2', 'B-3',
      'Row-1', 'Row-2', 'Row-3', 'Bay-1', 'Bay-2'
    ]
  },
  
  // Action handlers for add/remove buttons
  actions: {
    addRow: {
      handler: 'addClassificationRow',
      label: 'Add Record Row',
      icon: '➕',
      position: 'after-table',
      confirm: false
    },
    removeRow: {
      handler: 'removeClassificationRow',
      label: 'Remove Record Row',
      icon: '❌',
      position: 'inline',
      confirm: true,
      confirmMessage: 'Are you sure you want to remove this record classification?'
    }
  },
  
  // JavaScript functions for dynamic behavior
  javascript: {
    addClassificationRow: (currentRows, formData) => {
      const newRowNumber = currentRows.length + 1;
      const deptName = formData.departmentName || '';
      const deptCode = deptName ? deptName.substring(0, 3).toUpperCase() : 'DEP';
      const drcCode = `${deptCode}-${String(newRowNumber).padStart(3, '0')}`;
      
      return {
        id: Date.now(),
        drc: drcCode,
        recordTitle: '',
        hard: '',
        electronics: '',
        roomNo: '',
        shelfNo: ''
      };
    },
    
    removeClassificationRow: (rows, index) => {
      const newRows = [...rows];
      newRows.splice(index, 1);
      return newRows;
    },
    
    // Auto-generate DRC codes when department changes
    updateDRCCodes: (rows, departmentName) => {
      if (!departmentName) return rows;
      
      const deptCode = departmentName.substring(0, 3).toUpperCase();
      return rows.map((row, index) => ({
        ...row,
        drc: row.drc || `${deptCode}-${String(index + 1).padStart(3, '0')}`
      }));
    }
  },
  
  // Notification settings
  notifications: {
    toRecordsOfficer: {
      methods: ['email', 'system_notification'],
      events: [
        'classification_completed',
        'review_requested',
        'approval_received'
      ]
    },
    toRecordsManager: {
      methods: ['email', 'report'],
      events: [
        'classification_submitted',
        'review_required',
        'index_update'
      ]
    },
    toDepartmentHead: {
      methods: ['email'],
      events: [
        'approval_required',
        'classification_approved',
        'quarterly_summary'
      ]
    }
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'classification_summary',
      'records_inventory',
      'storage_analysis',
      'retention_schedule'
    ],
    includeMetrics: true,
    metrics: [
      'total_records',
      'hard_vs_electronic',
      'storage_distribution',
      'retention_compliance'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'heatmap', 'treemap'],
    exportFormats: ['pdf', 'excel', 'csv', 'xml'],
    scheduledReports: [
      'monthly_inventory',
      'quarterly_classification',
      'annual_retention_review'
    ],
    dashboardWidgets: [
      'records_by_department',
      'media_distribution',
      'storage_location_map',
      'retention_timeline'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withDocumentManagement: {
      documentIndexing: true,
      versionControl: true,
      metadataSync: true
    },
    withRecordsManagement: {
      retentionScheduling: true,
      disposalTracking: true,
      auditTrail: true
    },
    withPhysicalStorage: {
      roomAllocation: true,
      shelfManagement: true,
      capacityPlanning: true
    },
    withDigitalStorage: {
      fileServerMapping: true,
      backupScheduling: true,
      accessControl: true
    },
    withForm5: {
      fileMovementTracking: true,
      locationUpdates: true
    },
    withForm6: {
      incomingRecords: true,
      registrationSync: true
    },
    withForm7: {
      accessControl: true,
      securityClassification: true
    }
  }
},
// Add this to the formsDatabase object (around line 3068, after form-25)

// Form 50 - Records Disposal Request Form
'form-50': {
  id: 'form-50',
  name: 'Form 50 - Records Disposal Request Form',
  description: 'Request and approval form for records disposal with three-part workflow (Applicant, Reviewer, DG)',
  category: 'Records Management',
  categoryGroup: 'general',
  icon: '🗑️',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/050',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Top Metadata Section
    {
      id: 'date',
      label: 'Date',
      type: 'date',
      required: true,
      placeholder: 'YY/MM/DD',
      validation: {
        pattern: '^\\d{2}/\\d{2}/\\d{2}$'
      },
      section: 'Metadata',
      order: 1
    },
    {
      id: 'reference',
      label: 'Reference',
      type: 'text',
      required: false,
      placeholder: 'Enter reference number',
      validation: {
        maxLength: 50
      },
      section: 'Metadata',
      order: 2
    },
    {
      id: 'to',
      label: 'To',
      type: 'text',
      required: true,
      placeholder: 'Name/Department for Approval',
      helpText: '(Approval)',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Metadata',
      order: 3
    },
    {
      id: 'from',
      label: 'From',
      type: 'text',
      required: true,
      placeholder: 'Name/Department of Requester',
      helpText: '(Disposal Requester)',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Metadata',
      order: 4
    },
    
    // PART A: APPLICANT SECTION
    {
      id: 'docTitle',
      label: '1. Document Title',
      type: 'text',
      required: true,
      placeholder: 'Enter document title',
      validation: {
        minLength: 5,
        maxLength: 500
      },
      section: 'Part A: Applicant',
      order: 5
    },
    {
      id: 'docNo',
      label: '2. Document No.',
      type: 'text',
      required: true,
      placeholder: 'Enter document number',
      validation: {
        pattern: '^[A-Z]{2,3}/[A-Z]{2}/[0-9]{3}$',
        minLength: 3,
        maxLength: 50
      },
      section: 'Part A: Applicant',
      order: 6
    },
    {
      id: 'issueNo',
      label: '3. Issue No.',
      type: 'text',
      required: true,
      placeholder: 'Enter issue number',
      validation: {
        pattern: '^[0-9]+$',
        maxLength: 10
      },
      section: 'Part A: Applicant',
      order: 7
    },
    {
      id: 'reasons',
      label: '4. Reasons for Disposal',
      type: 'textarea',
      required: true,
      placeholder: 'Provide detailed reasons for disposal...',
      validation: {
        minLength: 20,
        maxLength: 2000
      },
      rows: 4,
      section: 'Part A: Applicant',
      order: 8
    },
    {
      id: 'applicantName',
      label: 'Name',
      type: 'text',
      required: true,
      placeholder: 'Applicant name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Part A: Applicant',
      order: 9
    },
    {
      id: 'applicantSig',
      label: 'Signature',
      type: 'text',
      required: true,
      placeholder: 'Applicant signature/initials',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Part A: Applicant',
      order: 10
    },
    
    // PART B: REVIEWER SECTION
    {
      id: 'reviewerNote',
      label: 'Document Disposal Review Note',
      type: 'textarea',
      required: false,
      placeholder: 'Enter review notes and recommendations...',
      validation: {
        maxLength: 1500
      },
      rows: 5,
      section: 'Part B: Reviewer',
      order: 11
    },
    {
      id: 'reviewerName',
      label: 'Name',
      type: 'text',
      required: false,
      placeholder: 'Reviewer name',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Part B: Reviewer',
      order: 12
    },
    {
      id: 'reviewerSig',
      label: 'Signature',
      type: 'text',
      required: false,
      placeholder: 'Reviewer signature/initials',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Part B: Reviewer',
      order: 13
    },
    {
      id: 'reviewerDate',
      label: 'Date',
      type: 'date',
      required: false,
      placeholder: 'YY/MM/DD',
      validation: {
        pattern: '^\\d{2}/\\d{2}/\\d{2}$'
      },
      section: 'Part B: Reviewer',
      order: 14
    },
    
    // PART C: DG (Director General) SECTION
    {
      id: 'approvalNote',
      label: 'Approval Note',
      type: 'textarea',
      required: false,
      placeholder: 'Enter approval decision and notes...',
      validation: {
        maxLength: 1500
      },
      rows: 4,
      section: 'Part C: DG',
      order: 15
    },
    {
      id: 'approverName',
      label: 'Name',
      type: 'text',
      required: false,
      placeholder: 'Approver name (DG)',
      validation: {
        minLength: 5,
        maxLength: 100
      },
      section: 'Part C: DG',
      order: 16
    },
    {
      id: 'approverSig',
      label: 'Signature',
      type: 'text',
      required: false,
      placeholder: 'Approver signature/initials',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Part C: DG',
      order: 17
    },
    {
      id: 'approverDate',
      label: 'Date',
      type: 'date',
      required: false,
      placeholder: 'YY/MM/DD',
      validation: {
        pattern: '^\\d{2}/\\d{2}/\\d{2}$'
      },
      section: 'Part C: DG',
      order: 18
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 5,
    requiresApproval: true,
    approvalLevel: 'level3', // DG level approval
    retentionPeriod: '10 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
    maxAttachmentSize: 20,
    requiresThreeStepWorkflow: true,
    bilingualForm: true,
    languages: ['English', 'Amharic'],
    requiresRetentionScheduleCheck: true,
    autoGenerateReference: true,
    referenceNumberPrefix: 'DIS',
    confidentialHandling: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Records Management Department',
    confidentiality: 'Confidential',
    basedOnStandard: 'ISO 15489-1:2016',
    complianceLevel: 'Mandatory',
    disposalCategory: 'Records Management',
    retentionScheduleRequired: true,
    legalReviewRequired: true,
    formType: 'Disposal Request',
    relatedForms: ['form-8', 'form-12'],
    requiresArchivalReview: true
  },
  
  // Workflow configuration - Three-step approval process
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'applicant',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'applicant',
        action: 'submit'
      },
      {
        id: 'review_pending',
        name: 'Pending Review',
        role: 'records_reviewer',
        action: 'assign_for_review'
      },
      {
        id: 'under_review',
        name: 'Under Review',
        role: 'records_reviewer',
        action: 'review'
      },
      {
        id: 'review_completed',
        name: 'Review Completed',
        role: 'records_reviewer',
        action: 'complete_review'
      },
      {
        id: 'approval_pending',
        name: 'Pending DG Approval',
        role: 'director_general',
        action: 'assign_for_approval'
      },
      {
        id: 'under_approval',
        name: 'Under Approval',
        role: 'director_general',
        action: 'review_for_approval'
      },
      {
        id: 'approved',
        name: 'Approved for Disposal',
        role: 'director_general',
        action: 'approve'
      },
      {
        id: 'disposal_scheduled',
        name: 'Disposal Scheduled',
        role: 'records_officer',
        action: 'schedule_disposal'
      },
      {
        id: 'disposal_executed',
        name: 'Disposal Executed',
        role: 'disposal_team',
        action: 'execute_disposal'
      },
      {
        id: 'disposal_verified',
        name: 'Disposal Verified',
        role: 'quality_officer',
        action: 'verify_disposal'
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'records_manager',
        action: 'close'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'archivist',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'review_pending', condition: 'auto' },
      { from: 'review_pending', to: 'under_review', condition: 'assigned' },
      { from: 'under_review', to: 'review_completed', condition: 'reviewed' },
      { from: 'review_completed', to: 'approval_pending', condition: 'recommended' },
      { from: 'approval_pending', to: 'under_approval', condition: 'assigned' },
      { from: 'under_approval', to: 'approved', condition: 'approved_by_dg' },
      { from: 'approved', to: 'disposal_scheduled', condition: 'auto' },
      { from: 'disposal_scheduled', to: 'disposal_executed', condition: 'executed' },
      { from: 'disposal_executed', to: 'disposal_verified', condition: 'verified' },
      { from: 'disposal_verified', to: 'closed', condition: 'verified' },
      { from: 'closed', to: 'archived', condition: '90_days_after_close' }
    ],
    approvalRequired: true,
    requiresMultipleApprovals: true,
    minimumApprovalLevel: 'level3',
    reviewDeadline: '7 days',
    approvalDeadline: '14 days',
    disposalDeadline: '30 days',
    requiresLegalReview: true,
    requiresArchivalReview: true
  },
  
  // Default values
  defaultValues: {
    date: () => {
      const now = new Date();
      const year = now.getFullYear().toString().slice(-2);
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      return `${year}/${month}/${day}`;
    },
    issueNo: '1',
    reviewerDate: () => {
      const now = new Date();
      const year = now.getFullYear().toString().slice(-2);
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      return `${year}/${month}/${day}`;
    },
    approverDate: () => {
      const now = new Date();
      const year = now.getFullYear().toString().slice(-2);
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      return `${year}/${month}/${day}`;
    }
  },
  
  // Auto-generation functions
  autoGenerate: {
    reference: () => {
      const year = new Date().getFullYear();
      const randomNum = Math.floor(Math.random() * 900) + 100;
      return `DIS-${year}-${randomNum}`;
    }
  },
  
  // Validation rules specific to Form50
  validationRules: {
    documentNumberFormat: {
      rule: 'document_number_format',
      field: 'docNo',
      pattern: '^[A-Z]{2,3}/[A-Z]{2}/[0-9]{3}$',
      message: 'Document number must be in format: XX/XX/XXX'
    },
    dateFormat: {
      rule: 'date_format_yy_mm_dd',
      fields: ['date', 'reviewerDate', 'approverDate'],
      pattern: '^\\d{2}/\\d{2}/\\d{2}$',
      message: 'Date must be in YY/MM/DD format'
    },
    approvalSequence: {
      rule: 'approval_sequence',
      fields: ['reviewerDate', 'approverDate'],
      dependsOn: 'date',
      message: 'Reviewer date must be after submission, and approver date after reviewer date'
    }
  },
  
  // Disposal categories (for reference)
  disposalCategories: {
    types: [
      'Destruction',
      'Transfer to Archives',
      'Digital Preservation',
      'Long-term Storage',
      'Donation',
      'Sale',
      'Other'
    ],
    reasons: [
      'End of Retention Period',
      'Superseded by New Version',
      'Duplicate Copies',
      'Obsolete Information',
      'Space Constraints',
      'Legal Requirement',
      'Other'
    ],
    methods: [
      'Shredding',
      'Incineration',
      'Recycling',
      'Secure Digital Deletion',
      'Physical Destruction',
      'Professional Disposal Service'
    ]
  },
  
  // Legal and compliance requirements
  complianceRequirements: {
    requiresRetentionScheduleCheck: true,
    requiresLegalReview: true,
    requiresPrivacyAssessment: true,
    requiresDataProtectionReview: true,
    retentionPeriods: {
      financial: '7 years',
      personnel: '10 years',
      legal: 'Permanent',
      operational: '5 years',
      administrative: '3 years'
    },
    prohibitedDisposal: [
      'Records under litigation',
      'Records with active FOIA requests',
      'Records with historical significance',
      'Permanent retention records',
      'Records under audit'
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['docTitle', 'docNo', 'reasons', 'reviewerNote', 'approvalNote'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackApprovalPath: true,
    trackDisposalMethod: true,
    trackVerification: true,
    permanentAuditLog: true
  },
  
  // Notification settings
  notifications: {
    toApplicant: {
      methods: ['email', 'system_notification'],
      events: [
        'submission_acknowledgement',
        'review_assignment',
        'review_completed',
        'approval_decision',
        'disposal_completed'
      ]
    },
    toReviewer: {
      methods: ['email', 'system_notification'],
      events: [
        'assignment_notification',
        'deadline_reminder',
        'approval_request'
      ]
    },
    toDG: {
      methods: ['email', 'priority_notification'],
      events: [
        'approval_request',
        'urgent_review',
        'legal_compliance_alert'
      ]
    },
    toRecordsTeam: {
      methods: ['email', 'system_notification'],
      events: [
        'disposal_scheduled',
        'disposal_executed',
        'verification_required'
      ]
    }
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'disposal_request_summary',
      'approval_timeline',
      'disposal_methods_report',
      'compliance_report',
      'retention_analysis'
    ],
    includeMetrics: true,
    metrics: [
      'approval_time',
      'disposal_volume',
      'compliance_rate',
      'method_distribution',
      'cost_analysis'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'timeline', 'gauge'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'monthly_disposal_summary',
      'quarterly_compliance',
      'annual_retention_report'
    ],
    dashboardWidgets: [
      'pending_approvals',
      'disposal_methods',
      'compliance_status',
      'cost_savings'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm8: {
      linkField: 'docNo',
      statusSync: true,
      crossReference: true
    },
    withForm12: {
      linkField: 'docNo',
      masterListValidation: true,
      statusUpdate: true
    },
    withDocumentManagement: {
      documentRetrieval: true,
      versionHistory: true,
      metadataSync: true
    },
    withArchivalSystem: {
      transferTracking: true,
      preservationMetadata: true,
      accessControl: true
    },
    withLegalCompliance: {
      legalHoldCheck: true,
      privacyAssessment: true,
      regulatoryCompliance: true
    }
  }
},
// Add this to the formsDatabase object (after form-50)

// Form 51 - Disciplinary Case Hearing Summons Form
'form-51': {
  id: 'form-51',
  name: 'Form 51 - Disciplinary Case Hearing Summons Form',
  description: 'Official summons form for disciplinary case hearings with Amharic and English bilingual support',
  category: 'Human Resources',
  categoryGroup: 'general',
  icon: '⚖️',
  priorityOptions: true,
  department: 'HR',
  comingSoon: false,
  formNumber: 'OF/DG/051',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Top Metadata Section
    {
      id: 'refNo',
      label: 'ቁጥር / Reference Number',
      type: 'text',
      required: true,
      placeholder: 'Enter reference number',
      validation: {
        pattern: '^DC-[0-9]{4}-[0-9]{3}$',
        minLength: 3,
        maxLength: 20
      },
      section: 'Reference Information',
      order: 1
    },
    {
      id: 'date',
      label: 'ቀን / Date',
      type: 'text',
      required: true,
      placeholder: 'ዓ.ም/ወር/ቀን',
      helpText: 'ቀን/ወር/ዓ.ም (Day/Month/Year)',
      validation: {
        pattern: '^\\d{4}/\\d{2}/\\d{2}$',
        message: 'Use format: YYYY/MM/DD'
      },
      section: 'Reference Information',
      order: 2
    },
    
    // Recipient Information
    {
      id: 'toOfficial',
      label: 'ለ / To',
      type: 'text',
      required: true,
      placeholder: 'የሚጠራው ሃላፊ ስም',
      helpText: 'የሚጠራው ሃላፊ ስም / Name of Official to be Summoned',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Recipient Information',
      order: 3
    },
    
    // Case Details
    {
      id: 'accusedName',
      label: 'ተከሳሽ ስም / Accused Name',
      type: 'text',
      required: true,
      placeholder: 'የተከሳሽ ስም',
      helpText: 'በማን ላይ የቀረበ ክስ / Against whom the case was filed',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Case Details',
      order: 4
    },
    {
      id: 'caseDate',
      label: 'የምርመራ ቀን / Hearing Date',
      type: 'text',
      required: true,
      placeholder: 'የምርመራ ቀን',
      helpText: 'የሚመረመርበት ቀን / Date of hearing',
      validation: {
        pattern: '^\\d{4}/\\d{2}/\\d{2}$'
      },
      section: 'Case Details',
      order: 5
    },
    {
      id: 'caseTime',
      label: 'የምርመራ ሰዓት / Hearing Time',
      type: 'time',
      required: true,
      placeholder: 'ሰዓት',
      helpText: 'የምርመራ ሰዓት / Time of hearing',
      section: 'Case Details',
      order: 6
    },
    {
      id: 'officeNo',
      label: 'ቢሮ ቁጥር / Office Number',
      type: 'text',
      required: true,
      placeholder: 'ቢሮ ቁጥር',
      helpText: 'የሚመረመርበት ቢሮ ቁጥር / Office number where hearing will take place',
      validation: {
        pattern: '^[A-Z0-9-]+$',
        minLength: 1,
        maxLength: 20
      },
      section: 'Case Details',
      order: 7
    },
    
    // Issuer Information
    {
      id: 'issuerName',
      label: 'ስም / Name',
      type: 'text',
      required: true,
      placeholder: 'የቅጹን የሰጠው ሰው ስም',
      helpText: 'የቅጹን የሰጠው ሰው ስም / Name of issuer',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Issuer Information',
      order: 8
    },
    {
      id: 'issuerSignature',
      label: 'ፊርማ / Signature',
      type: 'text',
      required: true,
      placeholder: 'ፊርማ',
      helpText: 'የቅጹን የሰጠው ሰው ፊርማ / Signature of issuer',
      validation: {
        minLength: 2,
        maxLength: 50
      },
      section: 'Issuer Information',
      order: 9
    },
    {
      id: 'issuerTitle',
      label: 'ኃላፊነት / Title',
      type: 'text',
      required: true,
      placeholder: 'ኃላፊነት',
      helpText: 'የቅጹን የሰጠው ሰው ማዕረግ / Title of issuer',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Issuer Information',
      order: 10
    },
    
    // Additional Fields for Complete Functionality
    {
      id: 'caseType',
      label: 'የክሱ አይነት / Case Type',
      type: 'select',
      required: false,
      options: [
        { value: 'disciplinary', label: 'የዲሲፕሊን ክስ / Disciplinary Case' },
        { value: 'appeal', label: 'ይወቀሻ / Appeal Hearing' },
        { value: 'investigation', label: 'ምርመራ / Investigation' },
        { value: 'review', label: 'እንደገና ይገመግም / Review Hearing' },
        { value: 'other', label: 'ሌላ / Other' }
      ],
      section: 'Case Details',
      order: 11
    },
    {
      id: 'hearingDuration',
      label: 'የምርመራ ቆይታ / Hearing Duration',
      type: 'select',
      required: false,
      options: [
        { value: '30min', label: '30 ደቂቃ / 30 minutes' },
        { value: '1hour', label: '1 ሰዓት / 1 hour' },
        { value: '2hours', label: '2 ሰዓታት / 2 hours' },
        { value: 'halfday', label: 'ግማሽ ቀን / Half day' },
        { value: 'fullday', label: 'ሙሉ ቀን / Full day' }
      ],
      section: 'Case Details',
      order: 12
    },
    {
      id: 'requiredDocuments',
      label: 'የሚያመጡት ሰነዶች / Required Documents',
      type: 'textarea',
      required: false,
      placeholder: 'ለምርመራው የሚያመጡት ሰነዶች...',
      helpText: 'የሚያመጡት ሰነዶች / Documents to bring to the hearing',
      validation: {
        maxLength: 500
      },
      rows: 3,
      section: 'Case Details',
      order: 13
    },
    {
      id: 'additionalNotes',
      label: 'ተጨማሪ ማስታወሻ / Additional Notes',
      type: 'textarea',
      required: false,
      placeholder: 'ማንኛውም ተጨማሪ መረጃ...',
      helpText: 'ተጨማሪ ማስታወሻ / Any additional information',
      validation: {
        maxLength: 300
      },
      rows: 2,
      section: 'Additional Information',
      order: 14
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '7 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx'],
    maxAttachmentSize: 5,
    requiresWitnessNotification: false,
    autoGenerateReferenceNumber: true,
    referenceNumberPrefix: 'DC-SUMMONS',
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    requiresHRReview: true,
    requiresLegalReview: false,
    confidential: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Human Resources Department',
    confidentiality: 'Confidential',
    basedOnPolicy: 'Disciplinary Policy Section 6.2',
    legalStatus: 'Official Summons',
    enforceability: 'Mandatory',
    relatedForms: ['form-11', 'form-22'],
    requiresAcknowledgement: true,
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    complianceLevel: 'High'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'hr_officer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'hr_officer',
        action: 'submit'
      },
      {
        id: 'hr_manager_review',
        name: 'HR Manager Review',
        role: 'hr_manager',
        action: 'review'
      },
      {
        id: 'committee_approval',
        name: 'Committee Approval',
        role: 'disciplinary_committee',
        action: 'approve'
      },
      {
        id: 'issued',
        name: 'Issued',
        role: 'hr_department',
        action: 'issue'
      },
      {
        id: 'delivered',
        name: 'Delivered',
        role: 'official_messenger',
        action: 'deliver'
      },
      {
        id: 'acknowledged',
        name: 'Acknowledged',
        role: 'recipient',
        action: 'acknowledge'
      },
      {
        id: 'hearing_completed',
        name: 'Hearing Completed',
        role: 'disciplinary_committee',
        action: 'complete_hearing'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'hr_manager_review', condition: 'auto' },
      { from: 'hr_manager_review', to: 'committee_approval', condition: 'approved' },
      { from: 'committee_approval', to: 'issued', condition: 'approved' },
      { from: 'issued', to: 'delivered', condition: 'assigned' },
      { from: 'delivered', to: 'acknowledged', condition: 'acknowledged' },
      { from: 'acknowledged', to: 'hearing_completed', condition: 'hearing_done' },
      { from: 'hearing_completed', to: 'archived', condition: 'case_closed' }
    ],
    approvalRequired: true,
    requiresCommitteeApproval: true,
    acknowledgmentRequired: true,
    acknowledgmentDeadline: '3 days',
    hearingDeadline: '14 days',
    requiresDeliveryProof: true
  },
  
  // Default values
  defaultValues: {
    date: () => {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      return `${year}/${month}/${day}`;
    },
    caseDate: () => {
      const date = new Date();
      date.setDate(date.getDate() + 7); // Default to 7 days from now
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}/${month}/${day}`;
    },
    caseTime: '09:00',
    caseType: 'disciplinary',
    hearingDuration: '1hour'
  },
  
  // Auto-generation functions
  autoGenerate: {
    refNo: () => {
      const year = new Date().getFullYear();
      const randomNum = Math.floor(Math.random() * 900) + 100;
      return `DC-SUMMONS-${year}-${randomNum}`;
    }
  },
  
  // Validation rules specific to Form51
  validationRules: {
    hearingDateFuture: {
      rule: 'date_must_be_future',
      field: 'caseDate',
      message: 'Hearing date must be in the future'
    },
    referenceNumberFormat: {
      rule: 'reference_number_format',
      field: 'refNo',
      pattern: '^DC-[0-9]{4}-[0-9]{3}$',
      message: 'Reference number must be in format: DC-YYYY-NNN'
    },
    dateFormatConsistency: {
      rule: 'date_format_yyyymmdd',
      fields: ['date', 'caseDate'],
      pattern: '^\\d{4}/\\d{2}/\\d{2}$',
      message: 'All dates must be in YYYY/MM/DD format'
    }
  },
  
  // Legal requirements for summons
  legalRequirements: {
    requiredElements: [
      'recipient_name',
      'hearing_date',
      'hearing_time',
      'hearing_location',
      'case_reference',
      'issuer_signature'
    ],
    recipientRights: [
      'right_to_representation',
      'right_to_prepare_defense',
      'right_to_witnesses',
      'right_to_evidence_review'
    ],
    complianceStandards: [
      'due_process',
      'fair_hearing',
      'timely_notice',
      'proper_service'
    ],
    serviceRequirements: [
      'personal_delivery',
      'registered_mail',
      'email_confirmation',
      'acknowledgment_receipt'
    ]
  },
  
  // Notification settings
  notifications: {
    toRecipient: {
      methods: ['official_letter', 'email', 'sms'],
      languagePreference: true,
      confirmationRequired: true,
      reminders: [
        { daysBefore: 3, method: 'sms' },
        { daysBefore: 1, method: 'email' }
      ]
    },
    toCommittee: {
      methods: ['email', 'calendar_invite'],
      includeCaseDetails: true,
      autoSchedule: true
    },
    toHR: {
      methods: ['email', 'system_notification'],
      includeStatusUpdates: true
    },
    toLegal: {
      methods: ['email'],
      when: ['issuance', 'acknowledgment', 'completion']
    }
  },
  
  // Hearing management properties
  hearingProperties: {
    defaultVenue: 'Main Office Conference Room',
    allowedVenues: [
      'HR Department Meeting Room',
      'Executive Conference Room',
      'Designated Hearing Room',
      'Virtual Meeting'
    ],
    participants: [
      'Chairperson',
      'Committee Members',
      'Recipient',
      'Representative',
      'Witnesses',
      'Secretary',
      'Observer'
    ],
    durationOptions: [
      '30 minutes',
      '1 hour', 
      '2 hours',
      'Half day',
      'Full day'
    ],
    outcomes: [
      'Decision Reserved',
      'Adjourned',
      'Dismissed',
      'Warning Issued',
      'Action Recommended'
    ]
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['refNo', 'toOfficial', 'caseDate', 'issuerName'],
    requireReasonForChange: true,
    logLevel: 'detailed',
    trackDelivery: true,
    trackAcknowledgment: true,
    trackAttendance: true,
    trackOutcome: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'summons_summary',
      'hearing_schedule',
      'acknowledgment_report',
      'compliance_report'
    ],
    includeMetrics: true,
    metrics: [
      'issuance_rate',
      'acknowledgment_rate',
      'attendance_rate',
      'timeliness',
      'compliance_rate'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'timeline'],
    exportFormats: ['pdf', 'excel'],
    scheduledReports: [
      'weekly_hearing_schedule',
      'monthly_compliance',
      'quarterly_summary'
    ],
    dashboardWidgets: [
      'pending_summons',
      'acknowledgment_status',
      'hearing_calendar',
      'compliance_metrics'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withForm11: {
      linkField: 'accusedName',
      importData: true,
      autoPopulate: true,
      bidirectional: true,
      syncStatus: true
    },
    withForm22: {
      linkField: 'refNo',
      witnessCoordination: true,
      scheduleSync: true
    },
    withCalendarSystem: {
      autoSchedule: true,
      reminders: true,
      roomBooking: true
    },
    withHRSystem: {
      employeeData: true,
      departmentInfo: true,
      positionDetails: true
    },
    withDocumentManagement: {
      documentNumbering: true,
      versionControl: true,
      archivalSystem: true
    }
  }
},
// Form 52 - Meeting Notification Form
'form-52': {
  id: 'form-52',
  name: 'Form 52 - Meeting Notification Form',
  description: 'Meeting scheduling and notification form with agenda table and department head approval',
  category: 'Administration',
  categoryGroup: 'general',
  icon: '📅',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/052',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Header Section
    {
      id: 'department',
      label: 'የስራ ክፍል / Department',
      type: 'select',
      required: true,
      options: [
        { value: 'hr', label: 'ሰው ሀብት / Human Resources' },
        { value: 'finance', label: 'ፋይናንስ / Finance' },
        { value: 'it', label: 'መረጃ ቴክኖሎጂ / Information Technology' },
        { value: 'operations', label: 'አሰራር / Operations' },
        { value: 'marketing', label: 'ግብይት / Marketing' },
        { value: 'sales', label: 'ሽያጭ / Sales' },
        { value: 'quality', label: 'ጥራት / Quality Assurance' },
        { value: 'administration', label: 'አስተዳደር / Administration' },
        { value: 'all', label: 'ሁሉም ክፍሎች / All Departments' }
      ],
      section: 'Meeting Information',
      order: 1
    },
    {
      id: 'meetingTitle',
      label: 'የስብሰባው ርዕስ / Meeting Title',
      type: 'text',
      required: true,
      placeholder: 'የስብሰባው ርዕስ አስገባ',
      validation: {
        minLength: 5,
        maxLength: 200
      },
      section: 'Meeting Information',
      order: 2
    },
    {
      id: 'date',
      label: 'ቀን / Date',
      type: 'date',
      required: true,
      placeholder: 'ዓ.ም/ወር/ቀን',
      helpText: 'YYYY/MM/DD format',
      section: 'Meeting Information',
      order: 3
    },
    {
      id: 'time',
      label: 'ሰዓት / Time',
      type: 'time',
      required: true,
      placeholder: 'ሰዓት',
      helpText: 'HH:MM format',
      section: 'Meeting Information',
      order: 4
    },
    {
      id: 'location',
      label: 'ቦታ / Location',
      type: 'text',
      required: true,
      placeholder: 'ስብሰባው የሚካሄድበት ቦታ',
      validation: {
        minLength: 3,
        maxLength: 200
      },
      section: 'Meeting Information',
      order: 5
    },
    {
      id: 'medium',
      label: 'ስብሰባው የሚከናወንበት ዘዴ / Medium of the meeting',
      type: 'select',
      required: true,
      options: [
        { value: 'in_person', label: 'በአካል / In Person' },
        { value: 'virtual', label: 'በኢንተርኔት / Virtual' },
        { value: 'hybrid', label: 'ተደባለቅ / Hybrid' },
        { value: 'phone', label: 'በስልክ / Phone Conference' }
      ],
      section: 'Meeting Information',
      order: 6
    },
    {
      id: 'purpose',
      label: 'የስብሰባው ዓላማ / Purpose of the Meeting',
      type: 'textarea',
      required: true,
      placeholder: 'የስብሰባውን ዓላማ ይግለጹ...',
      validation: {
        minLength: 20,
        maxLength: 500
      },
      rows: 3,
      section: 'Meeting Information',
      order: 7
    },
    {
      id: 'attendees',
      label: 'ተሳታፊዎች / Attendees',
      type: 'multiselect',
      required: true,
      placeholder: 'ተሳታፊዎችን ይምረጡ',
      helpText: 'ለስብሰባው የሚጋበዙ ሰራተኞች',
      options: [], // Will be populated from user database
      section: 'Meeting Information',
      order: 8
    },
    {
      id: 'agenda',
      label: 'አጀንዳ / Agenda',
      type: 'text',
      required: false,
      placeholder: 'የአጀንዳውን አጠቃላይ ርዕስ',
      validation: {
        maxLength: 200
      },
      section: 'Meeting Information',
      order: 9
    },
    
    // Dynamic Agenda Table
    {
      id: 'agendaItems',
      label: 'አጀንዳ ዝርዝር / Agenda Items',
      type: 'array',
      required: true,
      minItems: 1,
      defaultRows: 3,
      maxRows: 20,
      addButtonText: '+ Add Agenda Item',
      removeButtonText: 'Remove Item',
      columns: [
        {
          id: 'time',
          label: 'ጊዜ / Time',
          type: 'text',
          required: true,
          placeholder: 'HH:MM',
          width: '100px',
          validation: {
            pattern: '^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$'
          }
        },
        {
          id: 'topic',
          label: 'ርዕስ / Topic',
          type: 'text',
          required: true,
          placeholder: 'የንግግሩ ርዕስ',
          width: '200px',
          validation: {
            minLength: 3,
            maxLength: 200
          }
        },
        {
          id: 'presenter',
          label: 'አቅራቢ / Presenter',
          type: 'text',
          required: true,
          placeholder: 'የንግግሩ አቅራቢ',
          width: '150px',
          validation: {
            minLength: 3,
            maxLength: 100
          }
        },
        {
          id: 'duration',
          label: 'ቆይታ / Duration',
          type: 'text',
          required: true,
          placeholder: 'e.g., 30 min',
          width: '100px',
          validation: {
            pattern: '^[0-9]+\\s*(min|mins|minutes|hour|hours)$'
          }
        }
      ],
      section: 'Agenda Details',
      order: 10
    },
    
    // Department Head Approval
    {
      id: 'headName',
      label: 'ስም / Name',
      type: 'text',
      required: true,
      placeholder: 'የስራ ክፍል ሃላፊ ስም',
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Department Head Approval',
      order: 11
    },
    {
      id: 'headSignature',
      label: 'ፊርማ / Signature',
      type: 'signature',
      required: true,
      placeholder: 'ፊርማ',
      section: 'Department Head Approval',
      order: 12
    },
    {
      id: 'headDate',
      label: 'ቀን / Date',
      type: 'date',
      required: true,
      placeholder: 'ዓ.ም/ወር/ቀን',
      helpText: 'YYYY/MM/DD format',
      section: 'Department Head Approval',
      order: 13
    },
    {
      id: 'headSeal',
      label: 'ማህተም / Seal',
      type: 'file',
      required: false,
      accept: '.jpg,.jpeg,.png,.pdf',
      helpText: 'የስራ ክፍል ማህተም / Department seal (optional)',
      section: 'Department Head Approval',
      order: 14
    },
    
    // Additional Fields
    {
      id: 'meetingType',
      label: 'የስብሰባ አይነት / Meeting Type',
      type: 'select',
      required: false,
      options: [
        { value: 'regular', label: 'የጊዜ ስብሰባ / Regular Meeting' },
        { value: 'emergency', label: 'አስቸኳይ ስብሰባ / Emergency Meeting' },
        { value: 'planning', label: 'የትግበራ እቅድ / Planning Meeting' },
        { value: 'review', label: 'የግምገማ ስብሰባ / Review Meeting' },
        { value: 'decision', label: 'የውሳኔ ስብሰባ / Decision Meeting' },
        { value: 'training', label: 'ስልጠና / Training Session' },
        { value: 'other', label: 'ሌላ / Other' }
      ],
      section: 'Additional Information',
      order: 15
    },
    {
      id: 'meetingCode',
      label: 'የስብሰባ ኮድ / Meeting Code',
      type: 'text',
      required: false,
      placeholder: 'For virtual meetings',
      helpText: 'Virtual meeting link/code',
      section: 'Additional Information',
      order: 16
    },
    {
      id: 'additionalNotes',
      label: 'ተጨማሪ ማስታወሻ / Additional Notes',
      type: 'textarea',
      required: false,
      placeholder: 'ማንኛውም ተጨማሪ መረጃ...',
      validation: {
        maxLength: 300
      },
      rows: 2,
      section: 'Additional Information',
      order: 17
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '2 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.doc', '.docx', '.jpg', '.png'],
    maxAttachmentSize: 10,
    autoGenerateMeetingCode: true,
    meetingCodePattern: 'MTG-{date}-{dept}',
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    requiresDepartmentHeadApproval: true,
    sendCalendarInvites: true,
    notifyAttendees: true,
    reminderEnabled: true,
    defaultAgendaItems: 3,
    maxAgendaItems: 20
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Administration Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'Meeting Management Policy',
    complianceLevel: 'Standard',
    meetingManagement: true,
    calendarIntegration: true,
    notificationSystem: true,
    bilingualForm: true,
    languages: ['Amharic', 'English'],
    relatedForms: [],
    requiresMinutes: true,
    minutesForm: 'form-53' // Assuming there's a meeting minutes form
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'meeting_organizer',
        action: 'save_draft'
      },
      {
        id: 'submitted',
        name: 'Submitted',
        role: 'meeting_organizer',
        action: 'submit'
      },
      {
        id: 'department_head_review',
        name: 'Department Head Review',
        role: 'department_head',
        action: 'review'
      },
      {
        id: 'approved',
        name: 'Approved',
        role: 'department_head',
        action: 'approve'
      },
      {
        id: 'notifications_sent',
        name: 'Notifications Sent',
        role: 'system',
        action: 'send_notifications'
      },
      {
        id: 'calendar_created',
        name: 'Calendar Event Created',
        role: 'system',
        action: 'create_calendar_event'
      },
      {
        id: 'meeting_held',
        name: 'Meeting Held',
        role: 'meeting_organizer',
        action: 'mark_as_held'
      },
      {
        id: 'minutes_submitted',
        name: 'Minutes Submitted',
        role: 'meeting_secretary',
        action: 'submit_minutes'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'submitted', condition: 'submitted' },
      { from: 'submitted', to: 'department_head_review', condition: 'auto' },
      { from: 'department_head_review', to: 'approved', condition: 'approved' },
      { from: 'approved', to: 'notifications_sent', condition: 'auto' },
      { from: 'notifications_sent', to: 'calendar_created', condition: 'auto' },
      { from: 'calendar_created', to: 'meeting_held', condition: 'meeting_date_passed' },
      { from: 'meeting_held', to: 'minutes_submitted', condition: 'minutes_required' },
      { from: 'minutes_submitted', to: 'archived', condition: 'minutes_approved' },
      { from: 'meeting_held', to: 'archived', condition: '30_days_after_meeting' }
    ],
    approvalRequired: true,
    requiresDepartmentHeadApproval: true,
    notificationDeadline: '24 hours before meeting',
    reminderSettings: {
      firstReminder: '24 hours before',
      secondReminder: '1 hour before'
    },
    autoCalendarCreation: true,
    minutesRequired: true
  },
  
  // Default values
  defaultValues: {
    date: () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow.toISOString().split('T')[0];
    },
    time: '10:00',
    medium: 'in_person',
    location: 'ዋና መ/ቤት ኮንፈረንስ ክፍል / Main Office Conference Room',
    agendaItems: () => [
      { time: '10:00', topic: 'የመጀመሪያ ነገር / Opening Remarks', presenter: '', duration: '10 min' },
      { time: '10:10', topic: 'የቀድሞ ስብሰባ ዝማኔ / Previous Meeting Minutes', presenter: '', duration: '15 min' },
      { time: '10:25', topic: 'አዲስ ነገር / New Business', presenter: '', duration: '30 min' }
    ],
    headDate: () => new Date().toISOString().split('T')[0],
    meetingType: 'regular'
  },
  
  // Auto-generation functions
  autoGenerate: {
    meetingCode: (data) => {
      const date = data.date ? data.date.replace(/-/g, '') : new Date().toISOString().split('T')[0].replace(/-/g, '');
      const dept = data.department ? data.department.substring(0, 3).toUpperCase() : 'GEN';
      const random = Math.floor(Math.random() * 900) + 100;
      return `MTG-${date}-${dept}-${random}`;
    }
  },
  
  // Validation rules
  validationRules: {
    agendaTimeSequence: {
      rule: 'agenda_time_sequence',
      field: 'agendaItems',
      message: 'Agenda items must be in chronological order'
    },
    meetingDateFuture: {
      rule: 'date_must_be_future',
      field: 'date',
      message: 'Meeting date must be in the future'
    },
    approvalDateBeforeMeeting: {
      rule: 'date_must_be_before',
      fields: ['headDate', 'date'],
      message: 'Approval date must be before meeting date'
    },
    durationFormat: {
      rule: 'duration_format',
      field: 'agendaItems.*.duration',
      pattern: '^[0-9]+\\s*(min|mins|minutes|hour|hours)$',
      message: 'Duration must be in format like "30 min" or "1 hour"'
    }
  },
  
  // Meeting management properties
  meetingProperties: {
    frequencyOptions: [
      'One-time',
      'Daily',
      'Weekly',
      'Bi-weekly',
      'Monthly',
      'Quarterly',
      'Annual'
    ],
    priorityLevels: [
      { value: 'low', label: 'ዝቅተኛ / Low' },
      { value: 'normal', label: 'መደበኛ / Normal' },
      { value: 'high', label: 'ከፍተኛ / High' },
      { value: 'urgent', label: 'አስቸኳይ / Urgent' }
    ],
    virtualPlatforms: [
      'Zoom',
      'Microsoft Teams',
      'Google Meet',
      'Webex',
      'Skype',
      'Other'
    ],
    roomTypes: [
      'Conference Room',
      'Training Room',
      'Board Room',
      'Office',
      'Virtual',
      'Other'
    ]
  },
  
  // Notification settings
  notifications: {
    toAttendees: {
      methods: ['email', 'calendar_invite', 'sms'],
      languagePreference: true,
      includeDetails: ['time', 'location', 'agenda', 'meeting_link'],
      reminders: [
        { time: '24_hours_before', method: 'email' },
        { time: '1_hour_before', method: 'sms' }
      ]
    },
    toDepartmentHead: {
      methods: ['email', 'system_notification'],
      includeDetails: ['meeting_title', 'organizer', 'estimated_duration', 'attendee_count']
    },
    toOrganizer: {
      methods: ['email', 'system_notification'],
      events: [
        'approval_received',
        'cancellation',
        'reminder_to_submit_minutes'
      ]
    }
  },
  
  // Calendar integration
  calendarIntegration: {
    supportedCalendars: ['Google Calendar', 'Outlook', 'iCal'],
    autoCreateEvent: true,
    includeDetails: true,
    sendUpdates: true,
    allowResponse: true,
    recurrencePatterns: ['none', 'daily', 'weekly', 'monthly', 'yearly']
  },
  
  // Resource management
  resourceManagement: {
    roomBooking: true,
    equipmentBooking: false,
    cateringBooking: false,
    autoCheckConflicts: true,
    approvalForResources: false
  },
  
  // Audit trail configuration
  auditTrail: {
    trackChanges: true,
    trackFields: ['meetingTitle', 'date', 'time', 'location', 'attendees', 'agendaItems'],
    requireReasonForChange: true,
    logLevel: 'standard',
    trackApproval: true,
    trackNotifications: true,
    trackAttendance: true,
    versionHistory: true
  },
  
  // Reporting configuration
  reporting: {
    generateReport: true,
    reportTemplates: [
      'meeting_summary',
      'attendance_report',
      'meeting_effectiveness',
      'department_meeting_summary'
    ],
    includeMetrics: true,
    metrics: [
      'meeting_frequency',
      'average_attendance',
      'meeting_duration',
      'agenda_completion_rate',
      'action_item_completion'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'pie', 'line', 'calendar'],
    exportFormats: ['pdf', 'excel', 'csv', 'ical'],
    scheduledReports: [
      'weekly_meeting_schedule',
      'monthly_meeting_summary',
      'quarterly_meeting_analysis'
    ],
    dashboardWidgets: [
      'upcoming_meetings',
      'meeting_attendance',
      'department_meeting_count',
      'meeting_type_distribution'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withCalendarSystem: {
      eventCreation: true,
      roomBooking: true,
      conflictChecking: true,
      syncAttendees: true
    },
    withEmailSystem: {
      notificationSending: true,
      templateManagement: true,
      tracking: true
    },
    withHRSystem: {
      employeeDirectory: true,
      departmentStructure: true,
      availabilityChecking: false
    },
    withMinutesSystem: {
      autoLink: true,
      templateSync: true,
      actionItemTracking: true
    },
    withDocumentManagement: {
      agendaStorage: true,
      attachmentManagement: true,
      versionControl: true
    }
  }
},
// Form 53 - Data Collection Sheet Form
'form-53': {
  id: 'form-53',
  name: 'Form 53 - Data Collection Sheet Form',
  description: 'Message and contact data collection form for tracking incoming communications and follow-up actions',
  category: 'Customer Service',
  categoryGroup: 'general',
  icon: '📞',
  priorityOptions: true,
  department: 'all',
  comingSoon: false,
  formNumber: 'OF/DG/053',
  pages: 1,
  
  // Form fields configuration based on the React component
  fields: [
    // Message Details Section
    {
      id: 'date',
      label: 'Date',
      type: 'date',
      required: true,
      placeholder: 'YYYY/MM/DD',
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Message Details',
      order: 1
    },
    {
      id: 'time',
      label: 'Time',
      type: 'time',
      required: true,
      placeholder: 'HH:MM',
      section: 'Message Details',
      order: 2
    },
    {
      id: 'contactType',
      label: 'Contact Type',
      type: 'select',
      required: true,
      options: [
        { value: 'phone', label: 'Phone Call' },
        { value: 'email', label: 'Email' },
        { value: 'in_person', label: 'In Person' },
        { value: 'letter', label: 'Letter' },
        { value: 'social_media', label: 'Social Media' },
        { value: 'website', label: 'Website Form' },
        { value: 'other', label: 'Other' }
      ],
      defaultValue: 'phone',
      section: 'Message Details',
      order: 3
    },
    
    // Caller Information Section
    {
      id: 'callerName',
      label: 'Name',
      type: 'text',
      required: true,
      placeholder: 'Caller/Contact Name',
      validation: {
        minLength: 2,
        maxLength: 100
      },
      section: 'Caller Information',
      order: 4
    },
    {
      id: 'gender',
      label: 'Gender',
      type: 'select',
      required: false,
      options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
        { value: 'other', label: 'Other' },
        { value: 'prefer_not_to_say', label: 'Prefer not to say' }
      ],
      section: 'Caller Information',
      order: 5
    },
    {
      id: 'company',
      label: 'Company/Organization',
      type: 'text',
      required: false,
      placeholder: 'Company or organization name',
      validation: {
        maxLength: 200
      },
      section: 'Caller Information',
      order: 6
    },
    {
      id: 'phone',
      label: 'Phone No.',
      type: 'phone',
      required: true,
      placeholder: 'Phone number',
      validation: {
        pattern: '^[+]?[0-9]{10,15}$'
      },
      section: 'Caller Information',
      order: 7
    },
    {
      id: 'email',
      label: 'Email',
      type: 'email',
      required: false,
      placeholder: 'Email address',
      validation: {
        email: true,
        maxLength: 100
      },
      section: 'Caller Information',
      order: 8
    },
    {
      id: 'address',
      label: 'Address',
      type: 'text',
      required: false,
      placeholder: 'Physical address',
      validation: {
        maxLength: 200
      },
      section: 'Caller Information',
      order: 9
    },
    
    // Message Content Section
    {
      id: 'messageFor',
      label: 'Message For',
      type: 'select',
      required: true,
      placeholder: 'Select recipient department/person',
      options: [], // To be populated from employee/department list
      helpText: 'Department or person the message is intended for',
      section: 'Message Content',
      order: 10
    },
    {
      id: 'message',
      label: 'Message',
      type: 'textarea',
      required: true,
      placeholder: 'Enter the complete message...',
      validation: {
        minLength: 10,
        maxLength: 2000
      },
      rows: 4,
      section: 'Message Content',
      order: 11
    },
    {
      id: 'category',
      label: 'Message Category',
      type: 'select',
      required: true,
      options: [
        { value: 'inquiry', label: 'Inquiry' },
        { value: 'complaint', label: 'Complaint' },
        { value: 'feedback', label: 'Feedback' },
        { value: 'request', label: 'Request' },
        { value: 'suggestion', label: 'Suggestion' },
        { value: 'emergency', label: 'Emergency' },
        { value: 'other', label: 'Other' }
      ],
      section: 'Message Content',
      order: 12
    },
    {
      id: 'urgency',
      label: 'Urgency Level',
      type: 'select',
      required: true,
      options: [
        { value: 'low', label: 'Low' },
        { value: 'normal', label: 'Normal' },
        { value: 'high', label: 'High' },
        { value: 'urgent', label: 'Urgent' }
      ],
      defaultValue: 'normal',
      section: 'Message Content',
      order: 13
    },
    {
      id: 'actionRequired',
      label: 'Action Required',
      type: 'textarea',
      required: true,
      placeholder: 'Describe required action...',
      validation: {
        minLength: 10,
        maxLength: 500
      },
      rows: 2,
      section: 'Message Content',
      order: 14
    },
    {
      id: 'followUpDeadline',
      label: 'Follow Up Deadline',
      type: 'date',
      required: true,
      placeholder: 'YYYY/MM/DD',
      helpText: 'Date by which follow-up must be completed',
      validation: {
        minDateField: 'date'
      },
      section: 'Message Content',
      order: 15
    },
    
    // Message Taken By Section
    {
      id: 'takenByName',
      label: 'Name',
      type: 'text',
      required: true,
      placeholder: 'Name of person taking the message',
      readonly: true, // Auto-populated from user session
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Message Taken By',
      order: 16
    },
    {
      id: 'department',
      label: 'Department',
      type: 'select',
      required: true,
      options: [
        { value: 'customer_service', label: 'Customer Service' },
        { value: 'reception', label: 'Reception' },
        { value: 'administration', label: 'Administration' },
        { value: 'sales', label: 'Sales' },
        { value: 'technical_support', label: 'Technical Support' },
        { value: 'hr', label: 'Human Resources' },
        { value: 'other', label: 'Other' }
      ],
      readonly: true, // Auto-populated from user session
      section: 'Message Taken By',
      order: 17
    },
    {
      id: 'position',
      label: 'Position',
      type: 'text',
      required: true,
      placeholder: 'Position/Title',
      readonly: true, // Auto-populated from user session
      validation: {
        minLength: 3,
        maxLength: 100
      },
      section: 'Message Taken By',
      order: 18
    },
    {
      id: 'takenByDate',
      label: 'Date',
      type: 'date',
      required: true,
      placeholder: 'YYYY/MM/DD',
      readonly: true, // Auto-populated
      validation: {
        maxDate: new Date().toISOString().split('T')[0]
      },
      section: 'Message Taken By',
      order: 19
    },
    {
      id: 'takenByTime',
      label: 'Time',
      type: 'time',
      required: true,
      readonly: true, // Auto-populated
      section: 'Message Taken By',
      order: 20
    },
    
    // Contact Method Section
    {
      id: 'contactMethod',
      label: 'Preferred Contact Method',
      type: 'select',
      required: true,
      options: [
        { value: 'phone', label: 'Phone' },
        { value: 'email', label: 'Email' },
        { value: 'sms', label: 'SMS' },
        { value: 'letter', label: 'Letter' },
        { value: 'in_person', label: 'In Person' },
        { value: 'same_as_original', label: 'Same as original contact method' }
      ],
      section: 'Contact Method',
      order: 21
    },
    {
      id: 'contactTime',
      label: 'Preferred Contact Time',
      type: 'select',
      required: false,
      options: [
        { value: 'morning', label: 'Morning (8:00-12:00)' },
        { value: 'afternoon', label: 'Afternoon (12:00-17:00)' },
        { value: 'evening', label: 'Evening (17:00-20:00)' },
        { value: 'anytime', label: 'Anytime' },
        { value: 'weekdays', label: 'Weekdays only' },
        { value: 'weekends', label: 'Weekends only' }
      ],
      section: 'Contact Method',
      order: 22
    },
    
    // Additional Fields
    {
      id: 'referenceNumber',
      label: 'Reference Number',
      type: 'text',
      required: false,
      readonly: true, // Auto-generated
      placeholder: 'Auto-generated',
      validation: {
        pattern: '^MSG-[0-9]{4}-[0-9]{3}$'
      },
      section: 'Additional Information',
      order: 23
    },
    {
      id: 'status',
      label: 'Status',
      type: 'select',
      required: true,
      options: [
        { value: 'new', label: 'New' },
        { value: 'in_progress', label: 'In Progress' },
        { value: 'assigned', label: 'Assigned' },
        { value: 'completed', label: 'Completed' },
        { value: 'closed', label: 'Closed' },
        { value: 'escalated', label: 'Escalated' }
      ],
      defaultValue: 'new',
      section: 'Additional Information',
      order: 24
    },
    {
      id: 'priority',
      label: 'Priority',
      type: 'select',
      required: true,
      options: [
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' },
        { value: 'critical', label: 'Critical' }
      ],
      defaultValue: 'medium',
      section: 'Additional Information',
      order: 25
    },
    {
      id: 'confidential',
      label: 'Confidential',
      type: 'checkbox',
      required: false,
      labelText: 'Mark as confidential',
      section: 'Additional Information',
      order: 26
    },
    {
      id: 'notes',
      label: 'Additional Notes',
      type: 'textarea',
      required: false,
      placeholder: 'Any additional notes or observations...',
      validation: {
        maxLength: 500
      },
      rows: 2,
      section: 'Additional Information',
      order: 27
    }
  ],
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 50,
    requiresApproval: false,
    retentionPeriod: '2 years',
    allowFileAttachment: true,
    attachmentTypes: ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'],
    maxAttachmentSize: 5,
    autoGenerateReferenceNumber: true,
    referenceNumberPrefix: 'MSG',
    autoPopulateUserInfo: true,
    enableFollowUpReminders: true,
    requiresAcknowledgement: false,
    bilingualForm: false,
    languages: ['English'],
    privacyCompliance: true,
    gdprCompliant: true
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Customer Service Department',
    confidentiality: 'Internal Use Only',
    basedOnStandard: 'Data Collection Best Practices',
    complianceLevel: 'Standard',
    dataProtection: true,
    privacyCompliance: true,
    requiresDataRetention: true,
    retentionPeriodMonths: 24,
    relatedForms: ['form-24', 'form-25'],
    communicationTracking: true
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'receptionist',
        action: 'save_draft'
      },
      {
        id: 'recorded',
        name: 'Recorded',
        role: 'receptionist',
        action: 'submit'
      },
      {
        id: 'assigned',
        name: 'Assigned',
        role: 'supervisor',
        action: 'assign'
      },
      {
        id: 'acknowledged',
        name: 'Acknowledged',
        role: 'assigned_person',
        action: 'acknowledge'
      },
      {
        id: 'in_progress',
        name: 'In Progress',
        role: 'assigned_person',
        action: 'work_on'
      },
      {
        id: 'follow_up_sent',
        name: 'Follow-up Sent',
        role: 'assigned_person',
        action: 'send_follow_up'
      },
      {
        id: 'response_received',
        name: 'Response Received',
        role: 'assigned_person',
        action: 'record_response'
      },
      {
        id: 'completed',
        name: 'Completed',
        role: 'supervisor',
        action: 'complete'
      },
      {
        id: 'closed',
        name: 'Closed',
        role: 'system',
        action: 'close'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'recorded', condition: 'submitted' },
      { from: 'recorded', to: 'assigned', condition: 'auto' },
      { from: 'assigned', to: 'acknowledged', condition: 'accepted' },
      { from: 'acknowledged', to: 'in_progress', condition: 'started' },
      { from: 'in_progress', to: 'follow_up_sent', condition: 'contact_made' },
      { from: 'follow_up_sent', to: 'response_received', condition: 'response_received' },
      { from: 'response_received', to: 'completed', condition: 'action_completed' },
      { from: 'completed', to: 'closed', condition: 'verified' },
      { from: 'closed', to: 'archived', condition: '30_days_after_close' }
    ],
    approvalRequired: false,
    requiresAssignment: true,
    followUpRequired: true,
    followUpDeadline: '48 hours',
    autoAssignment: true,
    escalationRules: [
      { condition: 'urgent_priority', action: 'escalate_immediately' },
      { condition: 'deadline_approaching', action: 'send_reminder' },
      { condition: 'deadline_passed', action: 'escalate_to_supervisor' }
    ]
  },
  
  // Default values
  defaultValues: {
    date: () => new Date().toISOString().split('T')[0],
    time: () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      return `${hours}:${minutes}`;
    },
    takenByDate: () => new Date().toISOString().split('T')[0],
    takenByTime: () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      return `${hours}:${minutes}`;
    },
    urgency: 'normal',
    priority: 'medium',
    status: 'new',
    contactType: 'phone',
    contactMethod: 'same_as_original',
    takenByName: (user) => user?.name || '',
    department: (user) => user?.department || 'reception',
    position: (user) => user?.position || 'Receptionist'
  },
  
  // Auto-generation functions
  autoGenerate: {
    referenceNumber: () => {
      const year = new Date().getFullYear();
      const randomNum = Math.floor(Math.random() * 900) + 100;
      return `MSG-${year}-${randomNum}`;
    }
  },
  
  // Validation rules
  validationRules: {
    emailOrPhoneRequired: {
      rule: 'email_or_phone_required',
      fields: ['phone', 'email'],
      message: 'Either phone number or email must be provided'
    },
    followUpDeadlineAfterDate: {
      rule: 'date_must_be_after',
      fields: ['followUpDeadline', 'date'],
      message: 'Follow-up deadline must be after the message date'
    },
    maxCharacters: {
      rule: 'max_characters',
      field: 'message',
      maxLength: 2000,
      message: 'Message cannot exceed 2000 characters'
    }
  },
  
  // Data collection specific properties
  dataCollectionProperties: {
    contactSources: [
      'Walk-in',
      'Phone Call',
      'Email',
      'Website',
      'Social Media',
      'Referral',
      'Campaign',
      'Other'
    ],
    messageCategories: [
      'General Inquiry',
      'Product Inquiry',
      'Service Request',
      'Complaint',
      'Feedback',
      'Technical Support',
      'Billing Issue',
      'Appointment',
      'Other'
    ],
    resolutionTypes: [
      'Information Provided',
      'Service Scheduled',
      'Issue Resolved',
      'Escalated',
      'Referred',
      'Pending',
      'No Action Required'
    ],
    satisfactionLevels: [
      'Very Satisfied',
      'Satisfied',
      'Neutral',
      'Dissatisfied',
      'Very Dissatisfied'
    ]
  },
  
  // Privacy and compliance
  privacyCompliance: {
    gdprCompliant: true,
    dataMinimization: true,
    purposeLimitation: true,
    retentionPolicy: '24 months',
    rightToErase: true,
    consentRequired: false,
    dataCategories: [
      'personal_identifiers',
      'contact_information',
      'communication_content'
    ]
  },
  
  // Notification settings
  notifications: {
    toAssignedPerson: {
      methods: ['email', 'system_notification'],
      events: [
        'assignment',
        'deadline_reminder',
        'escalation'
      ]
    },
    toSupervisor: {
      methods: ['email', 'report'],
      events: [
        'escalation',
        'critical_priority',
        'weekly_summary'
      ]
    },
    toCaller: {
      methods: ['email', 'sms', 'phone'],
      events: [
        'acknowledgement',
        'follow_up',
        'resolution'
      ],
      optional: true
    }
  },
  
  // Reporting and analytics
  reporting: {
    generateReport: true,
    reportTemplates: [
      'daily_message_summary',
      'category_analysis',
      'response_time_report',
      'satisfaction_report'
    ],
    includeMetrics: true,
    metrics: [
      'message_volume',
      'average_response_time',
      'resolution_rate',
      'category_distribution',
      'satisfaction_score'
    ],
    autoGenerateCharts: true,
    chartTypes: ['bar', 'line', 'pie', 'heatmap'],
    exportFormats: ['pdf', 'excel', 'csv'],
    scheduledReports: [
      'daily_summary',
      'weekly_performance',
      'monthly_analysis'
    ],
    dashboardWidgets: [
      'message_volume_trend',
      'top_categories',
      'response_time_metrics',
      'pending_messages'
    ]
  },
  
  // Integration with other systems
  integrations: {
    withCRM: {
      contactCreation: true,
      activityLogging: true,
      opportunityCreation: false
    },
    withCustomerService: {
      ticketCreation: true,
      statusSync: true,
      escalationPath: true
    },
    withCalendar: {
      followUpReminders: true,
      appointmentScheduling: true
    },
    withCommunication: {
      emailIntegration: true,
      smsIntegration: false,
      callLogging: true
    },
    withDocumentManagement: {
      attachmentStorage: true,
      documentLinking: true
    }
  }
},
// Form 54 - Disciplinary Case Witness Testimony Form
'form-54': {
  id: 'form-54',
  name: 'Form 54 - Disciplinary Case Witness Testimony Form',
  description: 'Witness testimony recording form for disciplinary cases with signature verification',
  category: 'Human Resources',
  categoryGroup: 'general',
  icon: '📜',
  priorityOptions: false,
  department: 'HR',
  comingSoon: false,
  formNumber: 'OF/DG/054',
  pages: 1,
  
  // Form fields configuration - EXACT match to React component
  fields: [
    // Top Reference Lines (3 dotted lines)
    {
      id: 'refNo',
      label: '',
      type: 'text',
      required: true,
      placeholder: '……………………………………..',
      className: 'f54-dot-line',
      section: 'header',
      order: 1,
      helpText: 'Reference number'
    },
    {
      id: 'additionalRef1',
      label: '',
      type: 'text',
      required: false,
      placeholder: '……………………………………..',
      className: 'f54-dot-line',
      section: 'header',
      order: 2,
      helpText: 'Additional reference 1'
    },
    {
      id: 'additionalRef2',
      label: '',
      type: 'text',
      required: false,
      placeholder: '……………………………………..',
      className: 'f54-dot-line',
      section: 'header',
      order: 3,
      helpText: 'Additional reference 2'
    },
    
    // Witness Identification Section
    {
      id: 'witnessName',
      label: '1 - የምስክሩ ስም:',
      type: 'text',
      required: true,
      placeholder: 'የምስክሩ ስም',
      className: 'f54-dash-line',
      section: 'witness_info',
      order: 4,
      validation: {
        minLength: 3,
        maxLength: 100
      }
    },
    {
      id: 'accusedName',
      label: 'የተከሳሹ ስም:',
      type: 'text',
      required: true,
      placeholder: 'የተከሳሹ ስም',
      className: 'f54-dash-line',
      section: 'witness_info',
      order: 5,
      validation: {
        minLength: 3,
        maxLength: 100
      }
    },
    {
      id: 'witnessType',
      label: 'የምስክር አይነት:',
      type: 'select',
      required: false,
      options: [
        { value: 'eyewitness', label: 'የዓይን ምስክር / Eyewitness' },
        { value: 'character', label: 'የባሕሪ ምስክር / Character Witness' },
        { value: 'expert', label: 'የባለሙያ ምስክር / Expert Witness' },
        { value: 'hearsay', label: 'የሰምቻለሁ ምስክር / Hearsay Witness' },
        { value: 'other', label: 'ሌላ / Other' }
      ],
      section: 'witness_info',
      order: 6
    },
    {
      id: 'witnessRelationship',
      label: 'የምስክሩ ግንኙነት:',
      type: 'text',
      required: false,
      placeholder: 'ከተከሳሹ ጋር ያለው ግንኙነት',
      className: 'f54-dash-line',
      section: 'witness_info',
      order: 7,
      validation: {
        maxLength: 100
      }
    },
    
    // Testimony Section
    {
      id: 'testimony',
      label: 'የምስክርነት ቃል:',
      type: 'textarea',
      required: true,
      placeholder: 'የምስክርነት ቃል ይጻፉ...',
      className: 'f54-testimony-area',
      rows: 15,
      section: 'testimony',
      order: 8,
      validation: {
        minLength: 50,
        maxLength: 5000
      }
    },
    
    // Date Field
    {
      id: 'date',
      label: '',
      type: 'text',
      required: true,
      placeholder: '…………….',
      className: 'f54-dot-line-small',
      section: 'signatures',
      order: 9,
      helpText: 'ቀን / Date',
      validation: {
        pattern: '^\\d{4}/\\d{2}/\\d{2}$'
      }
    },
    
    // Signature Section
    {
      id: 'witnessSignature',
      label: 'የምስክሩ ፊርማ',
      type: 'text',
      required: true,
      placeholder: '…………………..',
      className: 'f54-dot-line',
      section: 'signatures',
      order: 10,
      validation: {
        minLength: 2,
        maxLength: 50
      }
    },
    {
      id: 'recorderName',
      label: 'የመዝጋቢው ስም',
      type: 'text',
      required: true,
      placeholder: '……………………',
      className: 'f54-dot-line',
      section: 'signatures',
      order: 11,
      validation: {
        minLength: 3,
        maxLength: 100
      }
    },
    {
      id: 'recorderSignature',
      label: 'ፊርማ',
      type: 'text',
      required: true,
      placeholder: '………………………….',
      className: 'f54-dot-line',
      section: 'signatures',
      order: 12,
      validation: {
        minLength: 2,
        maxLength: 50
      }
    },
    
    // Additional Fields for Functionality
    {
      id: 'caseReference',
      label: 'የክስ ቁጥር:',
      type: 'text',
      required: false,
      placeholder: 'የክስ ቁጥር',
      className: 'f54-dash-line',
      section: 'case_info',
      order: 13,
      validation: {
        pattern: '^DC-[0-9]{4}-[0-9]{3}$'
      }
    },
    {
      id: 'location',
      label: 'የተሰጠበት ቦታ:',
      type: 'text',
      required: false,
      placeholder: 'የተሰጠበት ቦታ',
      className: 'f54-dash-line',
      section: 'case_info',
      order: 14,
      validation: {
        maxLength: 200
      }
    },
    {
      id: 'time',
      label: 'ሰዓት:',
      type: 'time',
      required: false,
      placeholder: 'ሰዓት',
      section: 'case_info',
      order: 15
    },
    {
      id: 'witnessStatement',
      label: 'የምስክሩ መግለጫ:',
      type: 'textarea',
      required: false,
      placeholder: 'ሌላ መግለጫ...',
      className: 'f54-dash-area',
      rows: 3,
      section: 'additional',
      order: 16,
      validation: {
        maxLength: 1000
      }
    }
  ],
  
  // Form layout sections matching the React component
  layout: {
    sections: [
      {
        id: 'header',
        title: '',
        fields: ['refNo', 'additionalRef1', 'additionalRef2'],
        className: 'f54-top-section'
      },
      {
        id: 'witness_info',
        title: '',
        fields: ['witnessName', 'accusedName', 'witnessType', 'witnessRelationship', 'caseReference', 'location', 'time'],
        className: 'f54-identification'
      },
      {
        id: 'testimony',
        title: 'የምስክርነት ቃል:',
        fields: ['testimony'],
        className: 'f54-testimony-section'
      },
      {
        id: 'signatures',
        title: '',
        fields: ['date', 'witnessSignature', 'recorderName', 'recorderSignature'],
        className: 'f54-footer-signatures'
      },
      {
        id: 'additional',
        title: '',
        fields: ['witnessStatement'],
        className: 'f54-additional-section'
      }
    ]
  },
  
  // Form settings
  settings: {
    allowEdit: true,
    allowDuplication: true,
    allowWithdrawal: true,
    saveDraft: true,
    maxSubmissionsPerDay: 10,
    requiresApproval: true,
    approvalLevel: 'level2',
    retentionPeriod: '10 years',
    allowFileAttachment: false,
    bilingualForm: true,
    languages: ['Amharic'],
    requiresWitnessVerification: true,
    confidential: true,
    legalDocument: true,
    requiresHRReview: true,
    autoGenerateReference: true,
    referenceNumberPrefix: 'WIT'
  },
  
  // Metadata
  metadata: {
    createdDate: '2024-01-01',
    version: '1.0.0',
    lastUpdated: '2024-01-15',
    createdBy: 'Human Resources Department',
    confidentiality: 'Confidential',
    basedOnPolicy: 'Disciplinary Procedure Section 7.1',
    legalStatus: 'Legal Document',
    enforceability: 'Admissible in Proceedings',
    relatedForms: ['form-11', 'form-22', 'form-51'],
    requiresNotarization: false,
    witnessProtection: true,
    bilingualForm: true,
    languages: ['Amharic'],
    complianceLevel: 'High'
  },
  
  // Workflow configuration
  workflow: {
    steps: [
      {
        id: 'draft',
        name: 'Draft',
        role: 'hr_officer',
        action: 'save_draft'
      },
      {
        id: 'testimony_recorded',
        name: 'Testimony Recorded',
        role: 'hr_officer',
        action: 'record_testimony'
      },
      {
        id: 'witness_review',
        name: 'Witness Review',
        role: 'witness',
        action: 'review_testimony'
      },
      {
        id: 'witness_signed',
        name: 'Witness Signed',
        role: 'witness',
        action: 'sign_testimony'
      },
      {
        id: 'recorder_signed',
        name: 'Recorder Signed',
        role: 'hr_officer',
        action: 'sign_as_recorder'
      },
      {
        id: 'hr_verification',
        name: 'HR Verification',
        role: 'hr_manager',
        action: 'verify'
      },
      {
        id: 'legal_review',
        name: 'Legal Review',
        role: 'legal_officer',
        action: 'review_legal',
        optional: true
      },
      {
        id: 'attached_to_case',
        name: 'Attached to Case File',
        role: 'case_manager',
        action: 'attach_to_case'
      },
      {
        id: 'archived',
        name: 'Archived',
        role: 'records_officer',
        action: 'archive'
      }
    ],
    transitions: [
      { from: 'draft', to: 'testimony_recorded', condition: 'submitted' },
      { from: 'testimony_recorded', to: 'witness_review', condition: 'witness_available' },
      { from: 'witness_review', to: 'witness_signed', condition: 'approved_by_witness' },
      { from: 'witness_signed', to: 'recorder_signed', condition: 'recorder_available' },
      { from: 'recorder_signed', to: 'hr_verification', condition: 'signed' },
      { from: 'hr_verification', to: 'legal_review', condition: 'requires_legal' },
      { from: 'hr_verification', to: 'attached_to_case', condition: 'verified' },
      { from: 'legal_review', to: 'attached_to_case', condition: 'cleared' },
      { from: 'attached_to_case', to: 'archived', condition: 'case_closed' }
    ],
    approvalRequired: true,
    requiresWitnessSignature: true,
    requiresRecorderSignature: true,
    witnessReviewRequired: true,
    legalReviewOptional: true,
    maximumTestimonyLength: '5000 characters'
  },
  
  // Default values
  defaultValues: {
    date: () => {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      return `${year}/${month}/${day}`;
    },
    time: () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      return `${hours}:${minutes}`;
    },
    location: 'HR Department Meeting Room',
    recorderName: (user) => user?.name || '',
    witnessType: 'eyewitness'
  },
  
  // Auto-generation functions
  autoGenerate: {
    refNo: () => {
      const year = new Date().getFullYear();
      const randomNum = Math.floor(Math.random() * 900) + 100;
      return `WIT-${year}-${randomNum}`;
    }
  },
  
  // Validation rules
  validationRules: {
    testimonyMinimumLength: {
      rule: 'min_length',
      field: 'testimony',
      length: 50,
      message: 'Testimony must be at least 50 characters'
    },
    dateFormat: {
      rule: 'date_format_yyyymmdd',
      field: 'date',
      pattern: '^\\d{4}/\\d{2}/\\d{2}$',
      message: 'Date must be in YYYY/MM/DD format'
    },
    caseReferenceFormat: {
      rule: 'case_reference_format',
      field: 'caseReference',
      pattern: '^DC-[0-9]{4}-[0-9]{3}$',
      message: 'Case reference must be in format: DC-YYYY-NNN'
    }
  },
  
  // Legal requirements for testimony
  legalRequirements: {
    requiredElements: [
      'witness_name',
      'accused_name',
      'testimony_content',
      'witness_signature',
      'recorder_signature',
      'date'
    ],
    witnessRights: [
      'right_to_review',
      'right_to_corrections',
      'right_to_refusal',
      'right_to_privacy'
    ],
    admissibilityFactors: [
      'voluntary_statement',
      'truthfulness_assurance',
      'witness_competence',
      'proper_recording'
    ],
    confidentiality: [
      'witness_protection',
      'limited_access',
      'secure_storage',
      'authorized_disclosure_only'
    ]
  },
  
  // CSS classes for styling (matching React component)
  cssClasses: {
    dotLine: 'f54-dot-line',
    dotLineSmall: 'f54-dot-line-small',
    dashLine: 'f54-dash-line',
    dashArea: 'f54-dash-area',
    testimonyArea: 'f54-testimony-area',
    topSection: 'f54-top-section',
    identification: 'f54-identification',
    testimonySection: 'f54-testimony-section',
    footerSignatures: 'f54-footer-signatures'
  },
  
  // Form rendering instructions
  renderingInstructions: {
    useDottedPlaceholders: true,
    dottedLinePlaceholder: '……………………………………..',
    smallDottedPlaceholder: '…………….',
    testimonyPlaceholder: '………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………………'
  }
},
  'qa-form-2': {
    id: 'qa-form-2',
    name: 'Corrective Action Report',
    description: 'Report and track corrective actions for quality issues',
    category: 'Quality Assurance',
    categoryGroup: 'qa',
    icon: '⚡',
    priorityOptions: true,
    department: 'QA',
    comingSoon: true,
    formNumber: 'OF-QA-002'
  },
  
  
  'qa-form-3': {
    id: 'qa-form-3',
    name: 'Preventive Action Report',
    description: 'Document preventive actions to avoid quality issues',
    category: 'Quality Assurance',
    categoryGroup: 'qa',
    icon: '🛡️',
    priorityOptions: true,
    department: 'QA',
    comingSoon: true,
    formNumber: 'OF-QA-003'
  },
  
  'qa-form-4': {
    id: 'qa-form-4',
    name: 'Management Review Report',
    description: 'Management review meeting minutes and action items',
    category: 'Quality Assurance',
    categoryGroup: 'qa',
    icon: '👥',
    priorityOptions: true,
    department: 'QA',
    comingSoon: true,
    formNumber: 'OF-QA-004'
  },
  
  'hr-form-2': {
    id: 'hr-form-2',
    name: 'Leave Application',
    description: 'Apply for various types of leave',
    category: 'Human Resources',
    categoryGroup: 'hr',
    icon: '🏖️',
    priorityOptions: true,
    department: 'HR',
    comingSoon: true,
    formNumber: 'OF-HR-001'
  },
  
  'hr-form-3': {
    id: 'hr-form-3',
    name: 'Performance Review',
    description: 'Employee performance evaluation and feedback',
    category: 'Human Resources',
    categoryGroup: 'hr',
    icon: '📈',
    priorityOptions: true,
    department: 'HR',
    comingSoon: true,
    formNumber: 'OF-HR-002'
  },
  
  'hr-form-4': {
    id: 'hr-form-4',
    name: 'Recruitment Request',
    description: 'Request new employee recruitment',
    category: 'Human Resources',
    categoryGroup: 'hr',
    icon: '👔',
    priorityOptions: true,
    department: 'HR',
    comingSoon: true,
    formNumber: 'OF-HR-003'
  },
  
  'finance-form-1': {
    id: 'finance-form-1',
    name: 'Purchase Requisition',
    description: 'Request purchase of goods and services',
    category: 'Finance',
    categoryGroup: 'finance',
    icon: '💰',
    priorityOptions: true,
    department: 'Finance',
    comingSoon: true,
    formNumber: 'OF-FIN-001'
  },
  
  'finance-form-2': {
    id: 'finance-form-2',
    name: 'Expense Report',
    description: 'Submit business expense reports',
    category: 'Finance',
    categoryGroup: 'finance',
    icon: '💳',
    priorityOptions: true,
    department: 'Finance',
    comingSoon: true,
    formNumber: 'OF-FIN-002'
  },
  
  'finance-form-3': {
    id: 'finance-form-3',
    name: 'Budget Request',
    description: 'Request budget allocation or adjustment',
    category: 'Finance',
    categoryGroup: 'finance',
    icon: '📊',
    priorityOptions: true,
    department: 'Finance',
    comingSoon: true,
    formNumber: 'OF-FIN-003'
  },
  
  'finance-form-4': {
    id: 'finance-form-4',
    name: 'Invoice Processing',
    description: 'Process vendor invoices and payments',
    category: 'Finance',
    categoryGroup: 'finance',
    icon: '🧾',
    priorityOptions: true,
    department: 'Finance',
    comingSoon: true,
    formNumber: 'OF-FIN-004'
  },
  
  'ai-form-1': {
    id: 'ai-form-1',
    name: 'AI Model Request',
    description: 'Request AI/ML model development or deployment',
    category: 'AI & ML',
    categoryGroup: 'ai',
    icon: '🤖',
    priorityOptions: true,
    department: 'AI',
    comingSoon: true,
    formNumber: 'OF-AI-001'
  },
  
  'ai-form-2': {
    id: 'ai-form-2',
    name: 'Data Access Request',
    description: 'Request access to datasets for AI training',
    category: 'AI & ML',
    categoryGroup: 'ai',
    icon: '📊',
    priorityOptions: true,
    department: 'AI',
    comingSoon: true,
    formNumber: 'OF-AI-002'
  },
  
  'ai-form-3': {
    id: 'ai-form-3',
    name: 'Model Validation Request',
    description: 'Request AI model validation and testing',
    category: 'AI & ML',
    categoryGroup: 'ai',
    icon: '✅',
    priorityOptions: true,
    department: 'AI',
    comingSoon: true,
    formNumber: 'OF-AI-003'
  },
  
  'ai-form-4': {
    id: 'ai-form-4',
    name: 'Ethics Review Request',
    description: 'Request ethical review for AI projects',
    category: 'AI & ML',
    categoryGroup: 'ai',
    icon: '⚖️',
    priorityOptions: true,
    department: 'AI',
    comingSoon: true,
    formNumber: 'OF-AI-004'
  },
  
  'security-form-1': {
    id: 'security-form-1',
    name: 'Access Control Request',
    description: 'Request access to secure systems or areas',
    category: 'Security',
    categoryGroup: 'security',
    icon: '🔐',
    priorityOptions: true,
    department: 'Security',
    comingSoon: true,
    formNumber: 'OF-SEC-002'
  },
  
  'security-form-2': {
    id: 'security-form-2',
    name: 'Security Incident Report',
    description: 'Report security incidents or breaches',
    category: 'Security',
    categoryGroup: 'security',
    icon: '🚨',
    priorityOptions: true,
    department: 'Security',
    comingSoon: true,
    formNumber: 'OF-SEC-003'
  },
  
  'security-form-3': {
    id: 'security-form-3',
    name: 'Risk Assessment Report',
    description: 'Security risk assessment and mitigation plan',
    category: 'Security',
    categoryGroup: 'security',
    icon: '⚠️',
    priorityOptions: true,
    department: 'Security',
    comingSoon: true,
    formNumber: 'OF-SEC-004'
  }
 };

 // ==================== FORM UTILITIES ====================
 export const formUtilities = {
  // Get form by ID
  getFormById: (formId) => {
    return formsDatabase[formId];
  },
  
  // Get forms by category
  getFormsByCategory: (category) => {
    return Object.values(formsDatabase).filter(
      form => form.category === category
    );
  },
  
  // Get forms by category group
  getFormsByCategoryGroup: (categoryGroup) => {
    return Object.values(formsDatabase).filter(
      form => form.categoryGroup === categoryGroup
    );
  },
  
  // Get all available categories
  getAllCategories: () => {
    const categories = new Set();
    Object.values(formsDatabase).forEach(form => {
      categories.add(form.category);
    });
    return Array.from(categories);
  },
  
  // Get all category groups
  getAllCategoryGroups: () => {
    const groups = new Set();
    Object.values(formsDatabase).forEach(form => {
      groups.add(form.categoryGroup);
    });
    return Array.from(groups);
  },
  
  // Get form validation rules
  getFormValidationRules: (formId) => {
    const form = formsDatabase[formId];
    return form ? form.validationRules || {} : {};
  },
  
  // Get form workflow
  getFormWorkflow: (formId) => {
    const form = formsDatabase[formId];
    return form ? form.workflow || {} : {};
  },
  
  // Validate form data
  validateFormData: (formId, formData) => {
    const form = formsDatabase[formId];
    if (!form) return { valid: false, errors: ['Form not found'] };
    
    const errors = {};
    let isValid = true;
    
    form.fields.forEach(field => {
      if (field.required) {
        const validator = formValidators.required;
        const result = validator(formData[field.id]);
        if (result !== true) {
          errors[field.id] = result;
          isValid = false;
        }
      }
      
      // Check validation rules
      if (field.validation && formData[field.id]) {
        for (const [rule, ruleValue] of Object.entries(field.validation)) {
          const validator = formValidators[rule];
          if (validator) {
            const result = validator(formData[field.id], ruleValue);
            if (result !== true) {
              errors[field.id] = result;
              isValid = false;
              break;
            }
          }
        }
      }
    });
    
    return { valid: isValid, errors };
  },
  
  // Generate form submission data
  generateSubmissionData: (formId, formData, user) => {
    const form = formsDatabase[formId];
    if (!form) return null;
    
    return {
      formId: form.id,
      formName: form.name,
      formCategory: form.category,
      formNumber: form.formNumber,
      formData: formData,
      submittedBy: user?.employeeId || 'unknown',
      submittedByName: user?.name || 'Unknown User',
      submittedByEmail: user?.email || '',
      submittedByDepartment: user?.department || '',
      submissionDate: new Date().toISOString(),
      status: 'pending',
      priority: formData.priority || 'medium'
    };
  },
  
  // Get form statistics
  getFormStatistics: () => {
    const stats = {
      totalForms: Object.keys(formsDatabase).length,
      activeForms: Object.values(formsDatabase).filter(f => !f.comingSoon).length,
      comingSoonForms: Object.values(formsDatabase).filter(f => f.comingSoon).length,
      byCategoryGroup: {},
      byDepartment: {},
      categories: {}
    };
    
    // Count by category group
    Object.values(formsDatabase).forEach(form => {
      if (!stats.byCategoryGroup[form.categoryGroup]) {
        stats.byCategoryGroup[form.categoryGroup] = { total: 0, active: 0 };
      }
      stats.byCategoryGroup[form.categoryGroup].total++;
      if (!form.comingSoon) {
        stats.byCategoryGroup[form.categoryGroup].active++;
      }
    });
    
    // Count by department
    Object.values(formsDatabase).forEach(form => {
      const dept = form.department;
      if (!stats.byDepartment[dept]) {
        stats.byDepartment[dept] = { total: 0, active: 0 };
      }
      stats.byDepartment[dept].total++;
      if (!form.comingSoon) {
        stats.byDepartment[dept].active++;
      }
    });
    
    // Count by category
    Object.values(formsDatabase).forEach(form => {
      if (!stats.categories[form.category]) {
        stats.categories[form.category] = 0;
      }
      stats.categories[form.category]++;
    });
    
    return stats;
  },
  
  // Export form configuration
  exportFormConfig: (formId) => {
    const form = formsDatabase[formId];
    if (!form) return null;
    
    return {
      ...form,
      exportDate: new Date().toISOString(),
      exportVersion: '1.0'
    };
  },
  
  // Import form configuration
  importFormConfig: (config) => {
    if (!config.id) {
      throw new Error('Form configuration must have an ID');
    }
    
    // Validate the config structure
    const requiredFields = ['name', 'description', 'category', 'fields'];
    for (const field of requiredFields) {
      if (!config[field]) {
        throw new Error(`Missing required field: ${field}`);
      }
    }
    
    // Add to configurations
    formsDatabase[config.id] = {
      ...config,
      comingSoon: config.comingSoon || false,
      priorityOptions: config.priorityOptions || true,
      department: config.department || 'all'
    };
    
    return config.id;
  },
  
  // Get forms for a specific user based on department
  getFormsForUser: (userDepartment) => {
    return Object.values(formsDatabase).filter(form => {
      const departmentMatch = form.department === 'all' || 
                             form.department === userDepartment || 
                             userDepartment === 'admin';
      return departmentMatch;
    });
  },
  
  // Get forms sorted by priority
  getFormsSortedByPriority: () => {
    const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
    return Object.values(formsDatabase)
      .filter(form => !form.comingSoon)
      .sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
  },
  
  // Get all form IDs for quick reference
  getAllFormIds: () => {
    return Object.keys(formsDatabase);
  },
  
  // Get available forms (not coming soon)
  getAvailableForms: () => {
    return Object.values(formsDatabase).filter(form => !form.comingSoon);
  },
  
  // Get coming soon forms
  getComingSoonForms: () => {
    return Object.values(formsDatabase).filter(form => form.comingSoon);
  },
  
  // Get forms with priority options
  getFormsWithPriority: () => {
    return Object.values(formsDatabase).filter(form => form.priorityOptions);
  },
  
  // Get forms by department
  getFormsByDepartment: (department) => {
    return Object.values(formsDatabase).filter(form => 
      form.department === 'all' || form.department === department || department === 'all'
    );
  },
  
  // Get forms with workflow
  getFormsWithWorkflow: () => {
    return Object.values(formsDatabase).filter(form => form.workflow);
  },
  
  // Get forms requiring approval
  getFormsRequiringApproval: () => {
    return Object.values(formsDatabase).filter(
      form => form.settings && form.settings.requiresApproval
    );
  },
  
  // Get audit forms
  getAuditForms: () => {
    return Object.values(formsDatabase).filter(
      form => form.category.includes('Audit') || form.category.includes('Quality')
    );
  },
  
  // Get forms by metadata property
  getFormsByMetadata: (property, value) => {
    return Object.values(formsDatabase).filter(
      form => form.metadata && form.metadata[property] === value
    );
  }
};


// ==================== DEFAULT EXPORTS ====================
// For backward compatibility with existing code
export const formConfigurations = formsDatabase;

// Default export
export default {
  formsDatabase,
  fieldTypes,
  formValidators,
  formUtilities
};