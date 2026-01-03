import React from 'react';
import Form01 from './pages/DocumentHeader/Form/Form01';
import Form02 from './pages/DocumentHeader/Form/Form02';
import Form03 from './pages/DocumentHeader/Form/Form03';
import Form04 from './pages/DocumentHeader/Form/Form04';
import Form05 from './pages/DocumentHeader/Form/Form05';
import Form06 from './pages/DocumentHeader/Form/Form06';
import Form07 from './pages/DocumentHeader/Form/Form07';
import Form08 from './pages/DocumentHeader/Form/Form08'; 
import Form09 from './pages/DocumentHeader/Form/Form09';
import Form10 from './pages/DocumentHeader/Form/Form10'; 
import Form11 from './pages/DocumentHeader/Form/Form11'; 
import Form12 from './pages/DocumentHeader/Form/Form12';
import Form14 from './pages/DocumentHeader/Form/Form14';
import Form15 from './pages/DocumentHeader/Form/Form15';  
import Form16 from './pages/DocumentHeader/Form/Form16';
import Form17 from './pages/DocumentHeader/Form/Form17';
import Form18 from './pages/DocumentHeader/Form/Form18';
import Form19 from './pages/DocumentHeader/Form/Form19';
import Form20 from './pages/DocumentHeader/Form/Form20';
import Form21 from './pages/DocumentHeader/Form/Form21'; 
import Form22 from './pages/DocumentHeader/Form/Form22';
import Form23 from './pages/DocumentHeader/Form/Form23';
import Form24 from './pages/DocumentHeader/Form/Form24';
import Form25 from './pages/DocumentHeader/Form/Form25';
import Form26 from './pages/DocumentHeader/Form/Form26';
import Form27 from './pages/DocumentHeader/Form/Form27';
import Form28 from './pages/DocumentHeader/Form/Form28';
import Form29 from './pages/DocumentHeader/Form/Form29';
import Form30 from './pages/DocumentHeader/Form/Form30';
import Form31 from './pages/DocumentHeader/Form/Form31';
import Form32 from './pages/DocumentHeader/Form/Form32';
import Form33 from './pages/DocumentHeader/Form/Form33';
import Form34 from './pages/DocumentHeader/Form/Form34';
import Form35 from './pages/DocumentHeader/Form/Form35';
import Form36 from './pages/DocumentHeader/Form/Form36';
import Form37 from './pages/DocumentHeader/Form/Form37';
import Form38 from './pages/DocumentHeader/Form/Form38';
import Form39 from './pages/DocumentHeader/Form/Form39';
import Form40 from './pages/DocumentHeader/Form/Form40';
import Form41 from './pages/DocumentHeader/Form/Form41';
import Form42 from './pages/DocumentHeader/Form/Form42';
import Form43 from './pages/DocumentHeader/Form/Form43';
import Form44 from './pages/DocumentHeader/Form/Form44';
import Form45 from './pages/DocumentHeader/Form/Form45';

import Form46 from './pages/DocumentHeader/Form/Form46';
import Form47 from './pages/DocumentHeader/Form/Form47';
import Form48 from './pages/DocumentHeader/Form/Form48';
import Form49 from './pages/DocumentHeader/Form/Form49';
import Form50 from './pages/DocumentHeader/Form/Form50';
import Form51 from './pages/DocumentHeader/Form/Form51';
import Form52 from './pages/DocumentHeader/Form/Form52';
import Form53 from './pages/DocumentHeader/Form/Form53';
import Form54 from './pages/DocumentHeader/Form/Form54';
import Form55 from './pages/DocumentHeader/Form/Form55';
import Form56 from './pages/DocumentHeader/Form/Form56';
import Form57 from './pages/DocumentHeader/Form/Form57';
import Form58 from './pages/DocumentHeader/Form/Form58';
import Form59 from './pages/DocumentHeader/Form/Form59';
import Form60 from './pages/DocumentHeader/Form/Form60';
import { formConfigurations } from './form-config';



// Debug Form32 import specifically
console.log('=== FORM32 DEBUG ===');
console.log('Form32 value:', Form32);
console.log('Form32 type:', typeof Form32);
console.log('Form32 keys:', Form32 ? Object.keys(Form32) : 'null');

// If Form32 is an empty object, fix it
let Form32Component = Form32;
if (Form32 && typeof Form32 === 'object') {
  if (Object.keys(Form32).length === 0) {
    console.error('❌ Form32 is an empty object! Creating fallback component');
    Form32Component = ({ onBack, user, initialData, readOnly }) => (
      <div className="p-6 bg-white rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4">Form 32 - Document Review and Approval</h1>
        <p className="text-gray-600 mb-4">
          Document review, approval, and tracking form for quality management system
        </p>
        <div className="bg-yellow-50 p-4 rounded border border-yellow-200 mb-4">
          <p className="text-yellow-700">
            <strong>Note:</strong> This form is currently using a fallback component. 
            Please check Form32.js for proper implementation.
          </p>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Document Title</label>
            <input 
              type="text" 
              className="w-full p-2 border rounded"
              placeholder="Enter document title"
              disabled={readOnly}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Review Comments</label>
            <textarea 
              className="w-full p-2 border rounded"
              rows="3"
              placeholder="Enter review comments"
              disabled={readOnly}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Approval Status</label>
            <select className="w-full p-2 border rounded" disabled={readOnly}>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button 
            onClick={onBack}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            Cancel
          </button>
          <button 
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            disabled={readOnly}
          >
            {readOnly ? 'View Only' : 'Submit Review'}
          </button>
        </div>
      </div>
    );
  } else if (Form32.default) {
    // If it's an object with a default export
    console.log('✅ Form32 has default export, using it');
    Form32Component = Form32.default;
  }
}

// Form components mapping
export const formComponents = {
  'form-1': Form01,
  'form-01': Form01,
  'form-2': Form02,
  'form-3': Form03,
  'form-4': Form04,
  'form-5': Form05,
  'form-6': Form06,
  'form-7': Form07,
  'form-8': Form08,
  'form-9': Form09, 
  'form-10': Form10,
  'form-11': Form11,
  'form-12': Form12,
  'form-14': Form14,
  'form-15': Form15,
  'form-16': Form16,
  'form-17': Form17,
  'form-18': Form18,
  'form-19': Form19,
  'form-20': Form20,
  'form-21': Form21,
  'form-22': Form22, 
  'form-23': Form23,
  'form-24': Form24,
  'form-25': Form25,
  'form-26': Form26,
  'form-27': Form27,
  'form-28': Form28,
  'form-29': Form29,
  'form-30': Form30,
  'form-31': Form31,
  'form-32': Form32Component, // Use the fixed Form32
  'form-33': Form33,
  'form-34': Form34,
  'form-35': Form35,
  'form-36': Form36,
  'form-37': Form37,
  'form-38': Form38,
  'form-39': Form39,
  'form-40': Form40,
  'form-41': Form41,
  'form-42': Form42,
  'form-43': Form43,
  'form-44': Form44,
  'form-45': Form45,
  'form-46': Form46,
  'form-47': Form47,
  'form-48': Form48,
  'form-49': Form49,
  'form-50': Form50,
  'form-51': Form51,
  'form-52': Form52,
  'form-53': Form53,
  'form-54': Form54,
  'form-55': Form55,
  'form-56': Form56,
  'form-57': Form57,
  'form-58': Form58,
  'form-59': Form59,
  'form-60': Form60,
};

// Category group configuration
export const categoryGroups = [
  { id: 'general', name: 'General Forms', icon: '📝', description: 'General purpose forms for all departments including audit reports' },
  { id: 'hr', name: 'HR Forms', icon: '👥', description: 'Human resources and personnel forms' },
  { id: 'security', name: 'Security Forms', icon: '🔒', description: 'Security and compliance forms' },
  { id: 'qa', name: 'QA Forms', icon: '✅', description: 'Quality assurance and testing forms' },
  { id: 'ai', name: 'AI Forms', icon: '🤖', description: 'Artificial intelligence and machine learning forms' },
  { id: 'finance', name: 'Finance Forms', icon: '💰', description: 'Financial and budget approval forms' }
];

// Generate forms from configuration - FIXED VERSION
export const generateForms = (currentUser, handleBackFromCustomComponent, BACKEND_URL) => {
  const forms = [];
  const addedFormIds = new Set(); // Track which form IDs we've already added
  
  // Helper function to add form only if not already added
  const addFormIfNotExists = (form) => {
    if (!addedFormIds.has(form.id)) {
      forms.push(form);
      addedFormIds.add(form.id);
    } else {
      console.warn(`⚠️ Skipping duplicate form: ${form.id}`);
    }
  };
  
  // 1. Generate forms from configurations
  Object.entries(formConfigurations).forEach(([formId, config]) => {
    const formComponent = formComponents[formId];
    
    addFormIfNotExists({
      id: formId,
      name: config.name,
      description: config.description,
      category: config.category,
      categoryGroup: config.categoryGroup || 'general',
      icon: config.icon,
      priorityOptions: config.priorityOptions !== false,
      department: config.department || 'all',
      comingSoon: config.comingSoon || false,
      fields: config.fields || [],
      config: {
        ...config,
        formId: formId,
        user: currentUser,
        onBack: handleBackFromCustomComponent,
        backendUrl: BACKEND_URL
      },
      component: formComponent
    });
  });

  // 2. Add additional forms only if they don't already exist
  const additionalForms = [
    {
      id: 'form-20',
      name: 'Root Cause Analysis Form',
      description: 'Perform 5 Whys analysis for non-conformities and issues',
      category: 'Quality Assurance',
      categoryGroup: 'qa',
      icon: '🔍',
      priorityOptions: true,
      department: 'QA',
      comingSoon: false,
      fields: [],
      config: {
        formId: 'form-20',
        name: 'Root Cause Analysis Form',
        description: 'Perform 5 Whys analysis for non-conformities and issues',
        user: currentUser,
        onBack: handleBackFromCustomComponent,
        backendUrl: BACKEND_URL
      },
      component: formComponents['form-20']
    },
    {
      id: 'form-14',
      name: 'Form 14 - Service Request Form',
      description: 'Service request and delivery tracking form',
      category: 'General',
      categoryGroup: 'general',
      icon: '🛠️',
      priorityOptions: true,
      department: 'all',
      comingSoon: false,
      fields: [],
      config: {
        formId: 'form-14',
        name: 'Form 14 - Service Request Form',
        description: 'Service request and delivery tracking form',
        user: currentUser,
        onBack: handleBackFromCustomComponent,
        backendUrl: BACKEND_URL
      },
      component: formComponents['form-14']
    },
    {
      id: 'form-15',
      name: 'Form 15 - Corrective Action Plan',
      description: 'Track and manage corrective actions for non-conformities',
      category: 'Quality Assurance',
      categoryGroup: 'qa',
      icon: '⚡',
      priorityOptions: true,
      department: 'QA',
      comingSoon: false,
      fields: [],
      config: {
        formId: 'form-15',
        name: 'Form 15 - Corrective Action Plan',
        description: 'Track and manage corrective actions for non-conformities',
        user: currentUser,
        onBack: handleBackFromCustomComponent,
        backendUrl: BACKEND_URL
      },
      component: formComponents['form-15']
    },
    {
      id: 'form-16',
      name: 'Form 16 - Internal Audit Program',
      description: 'Annual internal audit schedule and program',
      category: 'Quality Assurance',
      categoryGroup: 'qa',
      icon: '📅',
      priorityOptions: true,
      department: 'QA',
      comingSoon: false,
      fields: [],
      config: {
        formId: 'form-16',
        name: 'Form 16 - Internal Audit Program',
        description: 'Annual internal audit schedule and program',
        user: currentUser,
        onBack: handleBackFromCustomComponent,
        backendUrl: BACKEND_URL
      },
      component: formComponents['form-16']
    },
    {
      id: 'form-17',
      name: 'Form 17 - Internal Quality Audit Plan',
      description: 'Plan and schedule internal quality audits',
      category: 'Quality Assurance',
      categoryGroup: 'qa',
      icon: '📋',
      priorityOptions: true,
      department: 'QA',
      comingSoon: false,
      fields: [],
      config: {
        formId: 'form-17',
        name: 'Form 17 - Internal Quality Audit Plan',
        description: 'Plan and schedule internal quality audits',
        user: currentUser,
        onBack: handleBackFromCustomComponent,
        backendUrl: BACKEND_URL
      },
      component: formComponents['form-17']
    }
  ];

  additionalForms.forEach(addFormIfNotExists);

  // 3. Add "coming soon" placeholder forms only if they don't already exist
  // Skip form-8 and form-9 if they're already in formConfigurations
  for (let i = 8; i <= 9; i++) {
    const formId = `form-${i}`;
    if (!addedFormIds.has(formId)) {
      addFormIfNotExists({
        id: formId,
        name: `Form ${i}`,
        description: `Form ${i} - General purpose form with standard workflow`,
        category: 'General',
        categoryGroup: 'general',
        icon: '📄',
        priorityOptions: i % 2 === 0,
        department: 'all',
        comingSoon: true,
        fields: [],
        config: {
          id: formId,
          name: `Form ${i}`,
          description: `Form ${i} description`
        },
        component: null
      });
    }
  }
  
  // QA Forms - skip if already exist
  for (let i = 1; i <= 4; i++) {
    const formId = `qa-form-${i}`;
    if (!addedFormIds.has(formId)) {
      addFormIfNotExists({
        id: formId,
        name: `QA Form ${i}`,
        description: `QA Form ${i} - Quality assurance and testing form`,
        category: 'QA',
        categoryGroup: 'qa',
        icon: '✅',
        priorityOptions: true,
        department: 'QA',
        comingSoon: true,
        fields: [],
        config: {
          id: formId,
          name: `QA Form ${i}`,
          description: `QA Form ${i} description`
        },
        component: null
      });
    }
  }
  
  // More HR Forms (coming soon)
  for (let i = 2; i <= 4; i++) {
    const formId = `hr-form-${i}`;
    if (!addedFormIds.has(formId)) {
      addFormIfNotExists({
        id: formId,
        name: `HR Form ${i}`,
        description: `HR Form ${i} - Human resources and personnel management`,
        category: 'HR',
        categoryGroup: 'hr',
        icon: '👥',
        priorityOptions: i % 2 === 0,
        department: 'HR',
        comingSoon: true,
        fields: [],
        config: {
          id: formId,
          name: `HR Form ${i}`,
          description: `HR Form ${i} description`
        },
        component: null
      });
    }
  }
  
  // AI Forms (all coming soon)
  for (let i = 1; i <= 4; i++) {
    const formId = `ai-form-${i}`;
    if (!addedFormIds.has(formId)) {
      addFormIfNotExists({
        id: formId,
        name: `AI Form ${i}`,
        description: `AI Form ${i} - Artificial intelligence and machine learning requests`,
        category: 'AI',
        categoryGroup: 'ai',
        icon: '🤖',
        priorityOptions: true,
        department: 'AI',
        comingSoon: true,
        fields: [],
        config: {
          id: formId,
          name: `AI Form ${i}`,
          description: `AI Form ${i} description`
        },
        component: null
      });
    }
  }
  
  // Finance Forms (all coming soon)
  for (let i = 1; i <= 4; i++) {
    const formId = `finance-form-${i}`;
    if (!addedFormIds.has(formId)) {
      addFormIfNotExists({
        id: formId,
        name: `Finance Form ${i}`,
        description: `Finance Form ${i} - Financial requests and budget approvals`,
        category: 'Finance',
        categoryGroup: 'finance',
        icon: '💰',
        priorityOptions: i % 2 === 0,
        department: 'Finance',
        comingSoon: true,
        fields: [],
        config: {
          id: formId,
          name: `Finance Form ${i}`,
          description: `Finance Form ${i} description`
        },
        component: null
      });
    }
  }
  
  // Security Forms (coming soon)
  for (let i = 1; i <= 3; i++) {
    const formId = `security-form-${i}`;
    if (!addedFormIds.has(formId)) {
      addFormIfNotExists({
        id: formId,
        name: `Security Form ${i}`,
        description: `Security Form ${i} - Security and compliance forms`,
        category: 'Security',
        categoryGroup: 'security',
        icon: '🔒',
        priorityOptions: true,
        department: 'Security',
        comingSoon: true,
        fields: [],
        config: {
          id: formId,
          name: `Security Form ${i}`,
          description: `Security Form ${i} description`
        },
        component: null
      });
    }
  }
  
  console.log(`✅ Generated ${forms.length} unique forms`);
  
  // Check for Form32 specifically
  const form32 = forms.find(f => f.id === 'form-32');
  if (form32) {
    console.log('Form32 in generated forms:', {
      component: form32.component,
      type: typeof form32.component,
      isFunction: typeof form32.component === 'function'
    });
  }
  
  return forms;
};

// Filter forms based on category group and search
export const filterForms = (forms, selectedCategoryGroup, searchTerm) => {
  if (!selectedCategoryGroup) return [];
  
  return forms.filter(form => {
    const matchesCategoryGroup = form.categoryGroup === selectedCategoryGroup;
    const matchesSearch = form.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         form.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategoryGroup && matchesSearch;
  });
};

// Sort forms by favorites
export const sortFormsByFavorites = (forms, favoriteForms) => {
  return [...forms].sort((a, b) => {
    const aIsFavorite = favoriteForms.includes(a.id);
    const bIsFavorite = favoriteForms.includes(b.id);
    return aIsFavorite === bIsFavorite ? 0 : aIsFavorite ? -1 : 1;
  });
};

// Handle form selection
export const handleFormSelect = (formConfig, setSelectedComponent, currentUser, handleBackFromCustomComponent, BACKEND_URL, showTempNotification) => {
  if (formConfig.comingSoon) {
    showTempNotification(`${formConfig.name} is coming soon!`, 'info');
    return;
  }
  
  // Check if this form has a custom component
  if (formConfig.component) {
    console.log(`Loading form: ${formConfig.id}`, {
      component: formConfig.component,
      type: typeof formConfig.component
    });
    
    // Add CSS to hide sidebar and header when form is open
    document.body.classList.add('form-full-page-mode');
    
    setSelectedComponent({
      component: formConfig.component,
      config: {
        ...formConfig.config,
        formId: formConfig.id,
        user: currentUser,
        onBack: handleBackFromCustomComponent,
        backendUrl: BACKEND_URL
      },
      user: currentUser
    });
  } else {
    showTempNotification(`${formConfig.name} is not available yet!`, 'error');
  }
};

// Handle edit request
export const handleEditRequest = (request, availableForms, setSelectedComponent, currentUser, handleBackFromCustomComponent, BACKEND_URL, setShowRequestModal, showTempNotification) => {
  const formConfig = availableForms.find(f => f.id === request.formId);
  
  if (formConfig) {
    if (formConfig.component) {
      // Add CSS to hide sidebar and header when form is open
      document.body.classList.add('form-full-page-mode');
      
      setSelectedComponent({
        component: formConfig.component,
        config: {
          ...formConfig.config,
          editMode: true,
          existingData: request.formData,
          requestId: request._id,
          formId: request.formId,
          user: currentUser,
          onBack: handleBackFromCustomComponent,
          backendUrl: BACKEND_URL
        },
        user: currentUser
      });
    } else {
      showTempNotification(`${formConfig.name} is coming soon!`, 'info');
    }
    setShowRequestModal(false);
  }
};

// Handle duplicate request
export const handleDuplicateRequest = (request, availableForms, setSelectedComponent, currentUser, handleBackFromCustomComponent, BACKEND_URL, setShowRequestModal, showTempNotification) => {
  const formConfig = availableForms.find(f => f.id === request.formId);
  
  if (formConfig) {
    if (formConfig.component) {
      // Add CSS to hide sidebar and header when form is open
      document.body.classList.add('form-full-page-mode');
      
      setSelectedComponent({
        component: formConfig.component,
        config: {
          ...formConfig.config,
          duplicateData: request.formData,
          formId: request.formId,
          user: currentUser,
          onBack: handleBackFromCustomComponent,
          backendUrl: BACKEND_URL
        },
        user: currentUser
      });
    } else {
      showTempNotification(`${formConfig.name} is coming soon!`, 'info');
    }
    setShowRequestModal(false);
  }
};

// Get form categories for filters
export const getFormCategories = (forms) => {
  const categories = [...new Set(forms.map(form => form.category))];
  return ['all', ...categories];
};

// Get most used forms
export const getMostUsedForms = (forms, requests) => {
  const formUsage = {};
  requests.forEach(request => {
    formUsage[request.formId] = (formUsage[request.formId] || 0) + 1;
  });
  
  return forms
    .map(form => ({
      ...form,
      usageCount: formUsage[form.id] || 0
    }))
    .sort((a, b) => b.usageCount - a.usageCount)
    .slice(0, 5);
};

// Get form statistics from configuration
export const getFormStatistics = () => {
  const forms = Object.values(formConfigurations);
  const availableForms = forms.filter(f => !f.comingSoon);
  
  return {
    total: forms.length,
    available: availableForms.length,
    comingSoon: forms.filter(f => f.comingSoon).length,
    categories: {}
  };
};

// Initialize favorite forms from localStorage
export const initializeFavoriteForms = (currentUser, setFavoriteForms) => {
  const savedFavorites = localStorage.getItem(`favorites_${currentUser.employeeId}`);
  if (savedFavorites) {
    setFavoriteForms(JSON.parse(savedFavorites));
  }
};

// Save favorite forms to localStorage
export const saveFavoriteForms = (currentUser, favoriteForms) => {
  localStorage.setItem(`favorites_${currentUser.employeeId}`, JSON.stringify(favoriteForms));
};

// Toggle favorite form
export const toggleFavorite = (formId, favoriteForms, setFavoriteForms, showTempNotification, e) => {
  e?.stopPropagation();
  if (favoriteForms.includes(formId)) {
    setFavoriteForms(favoriteForms.filter(id => id !== formId));
    showTempNotification('Removed from favorites', 'info');
  } else {
    setFavoriteForms([...favoriteForms, formId]);
    showTempNotification('Added to favorites', 'info');
  }
};

// Get forms for quick access
export const getQuickAccessForms = (forms, favoriteForms, count = 4) => {
  return forms
    .filter(form => !form.comingSoon || favoriteForms.includes(form.id))
    .slice(0, count);
};

// Default export
const FormManager = {
  formComponents,
  categoryGroups,
  generateForms,
  filterForms,
  sortFormsByFavorites,
  handleFormSelect,
  handleEditRequest,
  handleDuplicateRequest,
  getFormCategories,
  getMostUsedForms,
  getFormStatistics,
  initializeFavoriteForms,
  saveFavoriteForms,
  toggleFavorite,
  getQuickAccessForms
};

export default FormManager;