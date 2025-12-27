// backend/server.js - COMPLETE UPDATED VERSION WITH DUAL STORAGE SUPPORT
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// ========== MIDDLEWARE ==========
app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========== MONGODB CONNECTION ==========
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/form_management';

console.log('🔗 ===== MONGODB CONNECTION =====');
console.log('Using URI:', MONGODB_URI);

// For Mongoose v7+ and MongoDB driver v6+
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('✅ MongoDB Connected Successfully');
        console.log(`📊 Database: ${mongoose.connection.db.databaseName}`);
        console.log(`📊 Host: ${mongoose.connection.host}`);
        console.log(`📊 Port: ${mongoose.connection.port}`);
        console.log(`📊 Ready State: ${mongoose.connection.readyState}`);

        // Verify we can write to the database
        return mongoose.connection.db.admin().ping();
    })
    .then(() => {
        console.log('✅ MongoDB ping successful - ready for writes');
    })
    .catch(err => {
        console.error('❌ MongoDB Connection Error:', err.message);
        console.error('Full error:', err);
        console.log('⚠️ Will use in-memory storage if MongoDB not available');
    });

// ========== MONGODB SCHEMA & MODELS ==========

// MAIN REQUEST SCHEMA
const formRequestSchema = new mongoose.Schema({
    // Common fields for all forms
    formId: {
        type: String,
        required: true,
        enum: ['form-01', 'form-02', 'form-04', 'form-05'],
        index: true
    },
    formType: {
        type: String,
        required: true,
        enum: ['creation', 'approval', 'training', 'movement'],
        default: 'creation'
    },
    formName: {
        type: String,
        required: true,
        default: 'Unknown Form'
    },
    formNumber: {
        type: String,
        required: true,
        default: 'N/A'
    },

    // Form-specific data (flexible structure)
    formData: {
        type: mongoose.Schema.Types.Mixed,
        required: true,
        default: {}
    },

    // User information
    submittedBy: {
        type: String,
        required: true
    },
    submitterName: {
        type: String,
        required: true
    },
    submitterEmail: {
        type: String,
        default: ''
    },
    department: {
        type: String,
        default: 'General'
    },

    // Request tracking
    status: {
        type: String,
        enum: ['draft', 'pending', 'approved', 'rejected', 'in-progress', 'completed', 'forwarded', 'under_review', 'cancelled', 'returned', 'bypassed'],
        default: 'pending',
        index: true
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },

    // Approval routing
    sendTo: {
        type: String,
        default: ''
    },
    nextApprover: {
        type: String,
        default: ''
    },
    recipient: {
        type: String,
        default: ''
    },
    recipientLabel: {
        type: String,
        default: ''
    },
    currentApprover: {
        id: String,
        name: String,
        role: String
    },

    // Approval level tracking
    approvalLevel: {
        type: String,
        enum: ['division_head', 'assistant_director', 'deputy_director', 'director', 'expert', 'requester'],
        default: 'division_head'
    },
    
    escalationLevel: {
        type: Number,
        default: 1,
        min: 1,
        max: 4 // 1: Division, 2: Assistant, 3: Deputy, 4: Director
    },

    // Approval chain and history
    approvalChain: [{
        approverId: String,
        approverName: String,
        approverRole: String,
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected', 'forwarded', 'bypassed'],
            default: 'pending'
        },
        decisionDate: Date,
        comment: String
    }],

    approvalHistory: [{
        action: {
            type: String,
            enum: ['submitted', 'approved', 'rejected', 'bypassed', 'forwarded', 'returned', 'cancelled', 'reviewed'],
            required: true
        },
        performedBy: {
            type: String,
            required: true
        },
        performedById: {
            type: String,
            required: true
        },
        timestamp: {
            type: Date,
            default: Date.now
        },
        comment: {
            type: String,
            default: ''
        },
        recipient: {
            type: String,
            default: ''
        },
        recipientLabel: {
            type: String,
            default: ''
        },
        statusBefore: String,
        statusAfter: String
    }],

    approvalComment: {
        type: String,
        default: ''
    },
    approvedBy: {
        type: String,
        default: ''
    },
    rejectedBy: {
        type: String,
        default: ''
    },
    cancelledBy: {
        type: String,
        default: ''
    },
    bypassed: {
        type: Boolean,
        default: false
    },
    bypassedBy: {
        type: String,
        default: ''
    },

    // Timestamps
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },

    // Additional metadata
    savedLocally: {
        type: Boolean,
        default: false
    },
    version: {
        type: Number,
        default: 1
    }
}, {
    timestamps: true,
    indexes: [
        { formId: 1, createdAt: -1 },
        { status: 1, createdAt: -1 },
        { submittedBy: 1, createdAt: -1 },
        { department: 1, createdAt: -1 },
        { sendTo: 1, createdAt: -1 },
        { nextApprover: 1, createdAt: -1 },
        { recipient: 1, createdAt: -1 },
        { approvalLevel: 1, createdAt: -1 }
    ]
});

// ARCHIVE SCHEMA FOR VERSION HISTORY

const formArchiveSchema = new mongoose.Schema({
    // Original request data
    originalRequestId: {
        type: String,
        required: true,
        index: true
    },
    originalData: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    
    // Archive metadata
    archivedAt: {
        type: Date,
        default: Date.now,
        index: true
    },
    archivedBy: {
        type: String,
        required: true
    },
    archivedById: {
        type: String,
        required: true
    },
    archiveReason: {
        type: String,
        enum: ['approve_action', 'reject_action', 'bypass_action', 'forward_action', 'edit', 'system'],
        default: 'system'
    },
    version: {
        type: Number,
        default: 1
    },
    
    // Request information for easier querying
    formId: String,
    formName: String,
    statusBefore: String,
    statusAfter: String
}, {
    timestamps: true,
    indexes: [
        { originalRequestId: 1, archivedAt: -1 },
        { archivedBy: 1, archivedAt: -1 },
        { formId: 1, archivedAt: -1 }
    ]
});

// AUDIT LOG SCHEMA FOR ACTION TRACKING
const auditLogSchema = new mongoose.Schema({
    requestId: {
        type: String,
        required: true,
        index: true
    },
    action: {
        type: String,
        required: true,
        enum: ['approve', 'reject', 'bypass', 'forward', 'create', 'edit', 'view', 'delete']
    },
    performedBy: {
        type: String,
        required: true
    },
    performedById: {
        type: String,
        required: true
    },
    recipient: String,
    recipientLabel: String,
    comments: String,
    statusBefore: String,
    statusAfter: String,
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    },
    formId: String,
    formName: String,
    version: Number,
    ipAddress: String,
    userAgent: String
}, {
    timestamps: true,
    indexes: [
        { requestId: 1, timestamp: -1 },
        { performedBy: 1, timestamp: -1 },
        { action: 1, timestamp: -1 },
        { formId: 1, timestamp: -1 }
    ]
});
const approvedFormSchema = new mongoose.Schema({
    // Original request data
    originalRequestId: {
        type: String,
        required: true,
        index: true
    },
    
    // Complete form data
    formData: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    
    // Form metadata
    formId: {
        type: String,
        required: true,
        index: true
    },
    formName: {
        type: String,
        required: true
    },
    formNumber: {
        type: String,
        required: true
    },
    formType: {
        type: String,
        required: true
    },
    
    // Submission info
    submittedBy: {
        type: String,
        required: true
    },
    submitterName: {
        type: String,
        required: true
    },
    submitterEmail: {
        type: String,
        default: ''
    },
    department: {
        type: String,
        required: true
    },
    
    // Approval history (complete trail)
    approvalChain: [{
        approverId: String,
        approverName: String,
        approverRole: String,
        status: String,
        decisionDate: Date,
        comment: String,
        order: Number
    }],
    
    approvalHistory: [{
        action: String,
        performedBy: String,
        performedById: String,
        timestamp: Date,
        comment: String,
        recipient: String,
        statusBefore: String,
        statusAfter: String
    }],
    
    // Final approval info
    finalApprover: {
        name: String,
        id: String,
        role: String,
        date: Date
    },
    
    // Archive metadata
    archivedAt: {
        type: Date,
        default: Date.now,
        index: true
    },
    archivedBy: {
        type: String,
        default: 'system'
    },
    archiveStatus: {
        type: String,
        enum: ['approved', 'completed', 'implemented', 'closed'],
        default: 'approved',
        index: true
    },
    
    // Version and tracking
    version: {
        type: Number,
        default: 1
    },
    
    // Reference fields for easy querying
    approvalDate: {
        type: Date,
        default: Date.now,
        index: true
    },
    fiscalYear: {
        type: String,
        index: true
    },
    referenceNumber: {
        type: String,
        unique: true,
        index: true
    },
    
    // Implementation tracking (for later use)
    implementedBy: String,
    implementationDate: Date,
    implementationNotes: String,
    
    // Search indexes
    keywords: [String],
    
    // Soft delete
    isActive: {
        type: Boolean,
        default: true
    },
    deletedAt: Date,
    deletedBy: String
    
}, {
    timestamps: true,
    indexes: [
        { formId: 1, approvalDate: -1 },
        { department: 1, approvalDate: -1 },
        { submittedBy: 1, approvalDate: -1 },
        { archiveStatus: 1, approvalDate: -1 },
        { fiscalYear: 1, approvalDate: -1 },
        { keywords: 1 }
    ]
});

// Pre-save hook to update timestamps
formRequestSchema.pre('save', function (next) {
    try {
        this.updatedAt = Date.now();

        // Auto-set formName and formNumber based on formId
        if (!this.formName || this.formName === 'Unknown Form') {
            const formNames = {
                'form-01': 'Document Creation Form',
                'form-02': 'Document Approval Request Form',
                'form-04': 'Training Schedule Form',
                'form-05': 'File Movement Register'
            };
            this.formName = formNames[this.formId] || 'Unknown Form';
        }

        if (!this.formNumber || this.formNumber === 'N/A') {
            const formNumbers = {
                'form-01': 'OF/DG/001',
                'form-02': 'OF/DG/002',
                'form-04': 'OF/DG/004',
                'form-05': 'OF/DG/005'
            };
            this.formNumber = formNumbers[this.formId] || 'N/A';
        }

        // Auto-set formType based on formId
        if (!this.formType) {
            const formTypes = {
                'form-01': 'creation',
                'form-02': 'approval',
                'form-04': 'training',
                'form-05': 'movement'
            };
            this.formType = formTypes[this.formId] || 'creation';
        }

        // ✅ SAFE CALL to next()
        if (typeof next === 'function') {
            next();
        } else {
            console.warn('⚠️ next() not available in pre-save hook');
            // Continue without calling next
        }
        
    } catch (error) {
        console.error('Error in pre-save hook:', error);
        if (typeof next === 'function') {
            next(error);
        } else {
            throw error;
        }
    }
});

// Create models
const FormRequest = mongoose.model('FormRequest', formRequestSchema);
const FormArchive = mongoose.model('FormArchive', formArchiveSchema);
const AuditLog = mongoose.model('AuditLog', auditLogSchema);
const ApprovedForm = mongoose.model('ApprovedForm', approvedFormSchema); 

// ========== IN-MEMORY FALLBACK ==========
let inMemoryRequests = [];
let inMemoryArchive = [];

// Check connection status after server starts
setTimeout(() => {
    console.log('\n📊 ===== SERVER STARTUP STATUS =====');
    const isConnected = mongoose.connection.readyState === 1;
    console.log('MongoDB Ready State:', mongoose.connection.readyState);
    console.log('MongoDB Connected:', isConnected ? '✅ YES' : '❌ NO');
    console.log('In-memory requests:', inMemoryRequests.length);
    console.log('=====================================\n');
}, 2000);

// ========== HELPER FUNCTIONS ==========
const getStatusFromAction = (action) => {
    const actionMap = {
        'approve': 'approved',
        'reject': 'rejected',
        'bypass': 'forwarded',
        'forward': 'forwarded',
        'return': 'returned'
    };
    return actionMap[action] || 'pending';
};

// Helper to determine next approver
const determineNextApprover = (action, currentRequest, recipient) => {
    // If recipient is explicitly specified, use it
    if (recipient) {
        return recipient;
    }
    
    // Default routing based on action
    if (action === 'forward' || action === 'bypass') {
        // Move up the approval chain
        const routingChain = {
            'division_head': 'assistant_director',
            'assistant_director': 'deputy_director',
            'deputy_director': 'director',
            'director': 'expert',
            'expert': 'completed'
        };
        
        return routingChain[currentRequest.approvalLevel] || 'director';
    }
    
    // For approve/reject, default to sending back to requester
    if (action === 'approve' || action === 'reject') {
        return 'requester';
    }
    
    return recipient || 'requester';
};

// Helper to update approval level
const updateApprovalLevel = (action, currentLevel) => {
    if (action === 'forward' || action === 'bypass') {
        const levelMap = {
            'division_head': 'assistant_director',
            'assistant_director': 'deputy_director',
            'deputy_director': 'director',
            'director': 'expert',
            'expert': 'completed'
        };
        return levelMap[currentLevel] || 'director';
    }
    return currentLevel;
};

// Helper to get approver role
const getApproverRole = (approverId) => {
    if (approverId.includes('deputy')) return 'deputy_director';
    if (approverId.includes('director')) return 'director';
    if (approverId.includes('assistant')) return 'assistant_director';
    if (approverId.includes('division')) return 'division_head';
    if (approverId.includes('expert')) return 'expert';
    
    return 'approver';
};

// Helper to get request title from form data
const getRequestTitle = (request) => {
    if (request.formData) {
        if (request.formData.docTitle1) return request.formData.docTitle1;
        if (request.formData.trainingTitle) return request.formData.trainingTitle;
        if (request.formData.requesterName) return `Request from ${request.formData.requesterName}`;
        if (request.formData.documentTitle) return request.formData.documentTitle;
    }
    return request.formName || 'No Title';
};
const archiveApprovedForm = async (request, finalApprover) => {
    try {
        console.log(`📚 Archiving approved form: ${request._id}`);
        
        // Generate reference number
        const refNumber = `APP-${request.formNumber}-${Date.now().toString().slice(-6)}`;
        
        // Get fiscal year
        const now = new Date();
        const fiscalYear = now.getMonth() >= 6 ? 
            `${now.getFullYear()}-${now.getFullYear() + 1}` : 
            `${now.getFullYear() - 1}-${now.getFullYear()}`;
        
        // Extract keywords for search
        const extractKeywords = (formData) => {
            const keywords = [];
            if (formData.docTitle1) keywords.push(formData.docTitle1.toLowerCase());
            if (formData.documentTitle) keywords.push(formData.documentTitle.toLowerCase());
            if (formData.trainingTitle) keywords.push(formData.trainingTitle.toLowerCase());
            if (formData.purpose) {
                const words = formData.purpose.toLowerCase().split(/\s+/).slice(0, 10);
                keywords.push(...words);
            }
            return [...new Set(keywords)]; // Remove duplicates
        };
        
        // Create archive document
        const archiveDoc = new ApprovedForm({
            originalRequestId: request._id.toString(),
            formData: request.formData,
            
            // Form metadata
            formId: request.formId,
            formName: request.formName,
            formNumber: request.formNumber,
            formType: request.formType,
            
            // Submission info
            submittedBy: request.submittedBy,
            submitterName: request.submitterName,
            submitterEmail: request.submitterEmail || '',
            department: request.department,
            
            // Approval history
            approvalChain: request.approvalChain || [],
            approvalHistory: request.approvalHistory || [],
            
            // Final approval info
            finalApprover: {
                name: finalApprover.name || finalApprover.performedBy,
                id: finalApprover.id || finalApprover.performedById,
                role: finalApprover.role || 'final_approver',
                date: new Date()
            },
            
            // Archive metadata
            archivedAt: new Date(),
            archivedBy: finalApprover.name || finalApprover.performedBy || 'system',
            archiveStatus: 'approved',
            
            // Reference fields
            approvalDate: new Date(),
            fiscalYear: fiscalYear,
            referenceNumber: refNumber,
            
            // Keywords for search
            keywords: extractKeywords(request.formData)
        });
        
        // Save to ApprovedForms collection
        const savedArchive = await archiveDoc.save();
        
        console.log(`✅ Form archived with reference: ${refNumber}`);
        console.log(`📁 Archive ID: ${savedArchive._id}`);
        
        return {
            success: true,
            archiveId: savedArchive._id,
            referenceNumber: refNumber,
            message: 'Form archived successfully'
        };
        
    } catch (error) {
        console.error('❌ Failed to archive approved form:', error.message);
        throw error;
    }
}; 

// Function to save to archive collection
const saveToArchive = async (archiveData, req) => {
    try {
        const archiveDoc = new FormArchive({
            originalRequestId: archiveData.originalRequestId || archiveData._id,
            originalData: archiveData,
            archivedBy: archiveData.archivedBy,
            archivedById: archiveData.archivedById,
            archiveReason: archiveData.archiveReason,
            version: archiveData.version,
            formId: archiveData.formId,
            formName: archiveData.formName,
            statusBefore: archiveData.status,
            statusAfter: archiveData.status // Same for archive
        });
        
        await archiveDoc.save();
        console.log(`✅ Archived version ${archiveData.version} of request ${archiveData.originalRequestId}`);
        return true;
    } catch (error) {
        console.error('❌ Failed to save to archive:', error.message);
        throw error;
    }
};

// Function to save to audit log
const saveToAuditLog = async (auditData, req) => {
    try {
        const auditDoc = new AuditLog({
            requestId: auditData.requestId,
            action: auditData.action,
            performedBy: auditData.performedBy,
            performedById: auditData.performedById,
            recipient: auditData.recipient,
            recipientLabel: auditData.recipientLabel,
            comments: auditData.comments,
            statusBefore: auditData.statusBefore,
            statusAfter: auditData.statusAfter,
            formId: auditData.formId,
            formName: auditData.formName,
            version: auditData.version,
            ipAddress: auditData.ipAddress || req?.ip,
            userAgent: auditData.userAgent || req?.get('user-agent')
        });
        
        await auditDoc.save();
        console.log(`📝 Audit log created for action: ${auditData.action}`);
        return true;
    } catch (error) {
        console.error('❌ Failed to save audit log:', error.message);
        throw error;
    }
};

// Notification helper
const sendApprovalNotification = async (request, action, approver, recipient) => {
    try {
        console.log(`📢 Notification: Request ${request._id} ${action}d by ${approver}`);
        
        const notificationLog = {
            requestId: request._id,
            action: action,
            approver: approver,
            recipient: recipient,
            timestamp: new Date(),
            title: `${request.formName} - ${action.toUpperCase()}`,
            message: `${approver} ${action}d request "${getRequestTitle(request)}"`
        };
        
        console.log('📧 Notification details:', notificationLog);
        
    } catch (error) {
        console.error('❌ Notification error:', error);
    }
};

// Function to get request archive
const getRequestArchive = async (requestId) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;
        
        if (isConnected) {
            const archiveEntries = await FormArchive.find({ originalRequestId: requestId })
                .sort({ archivedAt: -1 });
            return archiveEntries;
        } else {
            // In-memory fallback
            return inMemoryArchive.filter(entry => entry.originalRequestId === requestId)
                .sort((a, b) => new Date(b.archivedAt) - new Date(a.archivedAt));
        }
    } catch (error) {
        console.error('❌ Error getting request archive:', error);
        return [];
    }
};

// Function to get request audit trail
const getRequestAuditTrail = async (requestId) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;
        
        if (isConnected) {
            const auditEntries = await AuditLog.find({ requestId: requestId })
                .sort({ timestamp: -1 });
            return auditEntries;
        } else {
            // In-memory fallback - we'd need to store this too
            console.log('⚠️ Audit trail not available in in-memory mode');
            return [];
        }
    } catch (error) {
        console.error('❌ Error getting audit trail:', error);
        return [];
    }
};

// Helper to calculate deputy stats from in-memory
const calculateDeputyStats = (requests) => {
    const byStatus = {};
    const byPriority = {};
    const byDepartment = {};
    
    let approvedCount = 0;
    let rejectedCount = 0;
    let totalProcessingTime = 0;
    let processedCount = 0;
    
    requests.forEach(request => {
        // Status counts
        byStatus[request.status] = (byStatus[request.status] || 0) + 1;
        
        // Priority counts
        byPriority[request.priority] = (byPriority[request.priority] || 0) + 1;
        
        // Department counts
        const dept = request.department || 'Unknown';
        byDepartment[dept] = (byDepartment[dept] || 0) + 1;
        
        // For approval rate
        if (request.status === 'approved') approvedCount++;
        if (request.status === 'rejected') rejectedCount++;
        
        // For processing time
        if ((request.status === 'approved' || request.status === 'rejected') && 
            request.createdAt && request.updatedAt) {
            const created = new Date(request.createdAt);
            const updated = new Date(request.updatedAt);
            const days = (updated - created) / (1000 * 60 * 60 * 24);
            totalProcessingTime += days;
            processedCount++;
        }
    });
    
    const totalDecisions = approvedCount + rejectedCount;
    const approvalRate = totalDecisions > 0 ? Math.round((approvedCount / totalDecisions) * 100) : 0;
    const avgProcessingTime = processedCount > 0 ? (totalProcessingTime / processedCount).toFixed(1) : 0;
    
    return {
        total: requests.length,
        byStatus,
        byPriority,
        byDepartment,
        approvalRate,
        avgProcessingTime
    };
};

// ========== API ENDPOINTS ==========

// 1. ROOT ENDPOINT
app.get('/', (req, res) => {
    const isConnected = mongoose.connection.readyState === 1;
    res.json({
        message: 'Form Management Backend API',
        version: '3.0.0',
        status: 'running',
        features: ['Form submission', 'Approver workflow', 'History tracking', 'Dual storage', 'Audit logging'],
        database: isConnected ? 'MongoDB' : 'In-memory (MongoDB not connected)',
        mongodb: {
            connected: isConnected,
            readyState: mongoose.connection.readyState,
            databaseName: mongoose.connection.db?.databaseName || 'Not connected'
        },
        requestsStored: isConnected ? 'Check /api/health' : inMemoryRequests.length,
        formsSupported: [
            { id: 'form-01', name: 'Document Creation Form', number: 'OF/DG/001' },
            { id: 'form-02', name: 'Document Approval Request Form', number: 'OF/DG/002' },
            { id: 'form-04', name: 'Training Schedule Form', number: 'OF/DG/004' },
            { id: 'form-05', name: 'File Movement Register', number: 'OF/DG/005' }
        ],
        endpoints: [
            'GET  /api/health',
            'GET  /api/requests',
            'POST /api/requests',
            'GET  /api/requests/:id',
            'PUT  /api/requests/:id',
            'PUT  /api/requests/:id/approve',
            'GET  /api/requests/:id/history',
            'GET  /api/requests/:id/archive',
            'GET  /api/requests/:id/audit',
            'GET  /api/requests/count',
            'GET  /api/forms/:formId',
            'GET  /api/requests/employee/:employeeId',
            'GET  /api/stats',
            'GET  /api/stats/archive',
            'GET  /api/test-db',
            'DELETE /api/clear-memory',
            'GET  /api/requests/deputy-director',
            'GET  /api/requests/recipient/:recipient',
            'GET  /api/stats/deputy-director'
        ]
    });
});

// 2. HEALTH CHECK
app.get('/api/health', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;

        if (!isConnected) {
            return res.json({
                status: 'WARNING',
                timestamp: new Date().toISOString(),
                requestCount: inMemoryRequests.length,
                server: 'Form Management Backend v3.0',
                database: 'In-memory (MongoDB not connected)',
                warning: 'Data will be lost on server restart',
                features: ['Form submission', 'Approver workflow', 'History tracking'],
                mongodb: {
                    connected: false,
                    readyState: mongoose.connection.readyState
                }
            });
        }

        const requestCount = await FormRequest.countDocuments();
        const archiveCount = await FormArchive.countDocuments();
        const auditCount = await AuditLog.countDocuments();
        
        res.json({
            status: 'OK',
            timestamp: new Date().toISOString(),
            requestCount: requestCount,
            archiveCount: archiveCount,
            auditCount: auditCount,
            server: 'Form Management Backend v3.0',
            database: 'MongoDB',
            features: ['Form submission', 'Approver workflow', 'History tracking', 'Dual storage', 'Audit logging'],
            mongodb: {
                connected: true,
                readyState: mongoose.connection.readyState,
                databaseName: mongoose.connection.db.databaseName
            }
        });
    } catch (error) {
        res.json({
            status: 'ERROR',
            timestamp: new Date().toISOString(),
            requestCount: inMemoryRequests.length,
            server: 'Form Management Backend v3.0',
            database: 'In-memory (MongoDB error)',
            error: error.message,
            mongodb: {
                connected: false,
                readyState: mongoose.connection.readyState
            }
        });
    }
});

// 3. GET REQUEST COUNT
app.get('/api/requests/count', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;

        if (!isConnected) {
            return res.json({
                success: true,
                count: inMemoryRequests.length,
                storage: 'in-memory',
                mongodbConnected: false
            });
        }

        const count = await FormRequest.countDocuments();
        res.json({
            success: true,
            count,
            storage: 'mongodb',
            mongodbConnected: true
        });
    } catch (error) {
        res.json({
            success: true,
            count: inMemoryRequests.length,
            storage: 'in-memory-fallback',
            mongodbConnected: false,
            error: error.message
        });
    }
});

// 4. GET ALL REQUESTS (with filtering)
app.get('/api/requests', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;
        const { formId, status, department, limit = 50, page = 1 } = req.query;

        if (!isConnected) {
            let filteredRequests = [...inMemoryRequests];

            // Apply filters
            if (formId) {
                filteredRequests = filteredRequests.filter(r => r.formId === formId);
            }
            if (status) {
                filteredRequests = filteredRequests.filter(r => r.status === status);
            }
            if (department) {
                filteredRequests = filteredRequests.filter(r => r.department === department);
            }

            // Pagination
            const startIndex = (page - 1) * limit;
            const endIndex = page * limit;
            const paginatedRequests = filteredRequests.slice(startIndex, endIndex);

            return res.json({
                success: true,
                count: filteredRequests.length,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(filteredRequests.length / limit),
                data: paginatedRequests,
                storage: 'in-memory',
                mongodbConnected: false
            });
        }

        // Build MongoDB query
        const query = {};
        if (formId) query.formId = formId;
        if (status) query.status = status;
        if (department) query.department = department;

        const skip = (page - 1) * limit;

        const [requests, totalCount] = await Promise.all([
            FormRequest.find(query)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(parseInt(limit)),
            FormRequest.countDocuments(query)
        ]);

        res.json({
            success: true,
            count: requests.length,
            total: totalCount,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(totalCount / limit),
            data: requests,
            storage: 'mongodb',
            mongodbConnected: true
        });
    } catch (error) {
        res.json({
            success: true,
            count: inMemoryRequests.length,
            data: inMemoryRequests.slice(0, 50),
            storage: 'in-memory-fallback',
            mongodbConnected: false,
            error: error.message
        });
    }
});
// 5. GET REQUESTS FOR DEPUTY DIRECTOR - UPDATED
app.get('/api/requests/deputy-director', async (req, res) => {
    console.log('🔍 Fetching requests for Deputy Director (2nd approval stage)');
    
    try {
      const isConnected = mongoose.connection.readyState === 1;
      const { limit = 50, page = 1, status } = req.query;
      
      // Default to looking for approved requests (after 1st approval)
      const targetStatus = status || 'approved';
  
      if (!isConnected) {
        // In-memory filtering
        let filteredRequests = inMemoryRequests.filter(request => 
          (request.sendTo === 'deputy_director' || 
           request.recipient === 'deputy_director' ||
           request.nextApprover === 'deputy_director') &&
          request.status === targetStatus  // Use parameterized status
        );
  
        // Pagination
        const skip = (page - 1) * limit;
        const paginated = filteredRequests.slice(skip, skip + parseInt(limit));
  
        return res.json({
          success: true,
          count: paginated.length,
          total: filteredRequests.length,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(filteredRequests.length / limit),
          data: paginated,
          storage: 'in-memory',
          mongodbConnected: false,
          statusFilter: targetStatus,
          note: "Requests that have been approved by previous approver and need 2nd approval"
        });
      }
  
      // MongoDB query for Deputy Director
      const query = {
        $and: [
          {
            $or: [
              { sendTo: 'deputy_director' },
              { recipient: 'deputy_director' },
              { nextApprover: 'deputy_director' }
            ]
          },
          { status: targetStatus }  // Parameterized status
        ]
      };
  
      const skip = (page - 1) * limit;
  
      const [requests, totalCount] = await Promise.all([
        FormRequest.find(query)
          .sort({ 
            priority: 1, // Sort by priority: urgent first
            createdAt: -1 // Then by date
          })
          .skip(skip)
          .limit(parseInt(limit)),
        FormRequest.countDocuments(query)
      ]);
  
      console.log(`✅ Found ${requests.length} ${targetStatus} requests for Deputy Director approval`);
  
      // Get statistics
      const statsQuery = {
        $or: [
          { sendTo: 'deputy_director' },
          { recipient: 'deputy_director' },
          { nextApprover: 'deputy_director' }
        ]
      };
  
      const allDeputyRequests = await FormRequest.find(statsQuery);
      const pendingCount = allDeputyRequests.filter(r => r.status === 'pending').length;
      const approvedCount = allDeputyRequests.filter(r => r.status === 'approved').length;
      const rejectedCount = allDeputyRequests.filter(r => r.status === 'rejected').length;
      const forwardedCount = allDeputyRequests.filter(r => r.status === 'forwarded').length;
  
      res.json({
        success: true,
        count: requests.length,
        total: totalCount,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(totalCount / limit),
        data: requests,
        statusFilter: targetStatus,
        stats: {
          pending: pendingCount,
          approved: approvedCount,
          rejected: rejectedCount,
          forwarded: forwardedCount,
          total: allDeputyRequests.length
        },
        storage: 'mongodb',
        mongodbConnected: true,
        note: "Requests approved by previous approver, awaiting Deputy Director's 2nd approval"
      });
  
    } catch (error) {
      console.error('❌ Error fetching deputy director requests:', error.message);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
});
// 6. GET REQUESTS FOR SPECIFIC RECIPIENT
app.get('/api/requests/recipient/:recipient', async (req, res) => {
    try {
        const { recipient } = req.params;
        const { status, limit = 100 } = req.query;
        
        console.log(`🔍 Fetching requests for recipient: ${recipient}`);
        
        const isConnected = mongoose.connection.readyState === 1;
        
        if (!isConnected) {
            let filteredRequests = inMemoryRequests.filter(request => 
                request.sendTo === recipient || 
                request.recipient === recipient ||
                request.nextApprover === recipient
            );
            
            if (status) {
                filteredRequests = filteredRequests.filter(r => r.status === status);
            }
            
            return res.json({
                success: true,
                recipient: recipient,
                count: filteredRequests.length,
                data: filteredRequests.slice(0, limit),
                storage: 'in-memory',
                mongodbConnected: false
            });
        }
        
        const query = {
            $or: [
                { sendTo: recipient },
                { recipient: recipient },
                { nextApprover: recipient }
            ]
        };
        
        if (status) {
            query.status = status;
        }
        
        const requests = await FormRequest.find(query)
            .sort({ priority: 1, createdAt: -1 })
            .limit(parseInt(limit));
        
        res.json({
            success: true,
            recipient: recipient,
            count: requests.length,
            data: requests,
            storage: 'mongodb',
            mongodbConnected: true
        });
        
    } catch (error) {
        console.error('❌ Error fetching recipient requests:', error.message);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 7. GET REQUESTS BY FORM ID
app.get('/api/forms/:formId', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;
        const { formId } = req.params;

        if (!isConnected) {
            const formRequests = inMemoryRequests.filter(r => r.formId === formId);
            return res.json({
                success: true,
                formId: formId,
                count: formRequests.length,
                data: formRequests,
                storage: 'in-memory',
                mongodbConnected: false
            });
        }

        const requests = await FormRequest.find({ formId: formId }).sort({ createdAt: -1 });

        res.json({
            success: true,
            formId: formId,
            count: requests.length,
            data: requests,
            storage: 'mongodb',
            mongodbConnected: true
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 8. GET SINGLE REQUEST BY ID
app.get('/api/requests/:id', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;
        const { id } = req.params;

        if (!isConnected) {
            const request = inMemoryRequests.find(r => r._id === id);
            if (!request) {
                return res.status(404).json({
                    success: false,
                    message: 'Request not found',
                    storage: 'in-memory',
                    mongodbConnected: false
                });
            }
            return res.json({
                success: true,
                data: request,
                storage: 'in-memory',
                mongodbConnected: false
            });
        }

        // Try MongoDB first
        let request = await FormRequest.findById(id);

        // If not found in MongoDB, check in-memory
        if (!request) {
            request = inMemoryRequests.find(r => r._id === id);
            if (!request) {
                return res.status(404).json({
                    success: false,
                    message: 'Request not found',
                    storage: 'mongodb',
                    mongodbConnected: true
                });
            }
            return res.json({
                success: true,
                data: request,
                storage: 'in-memory',
                mongodbConnected: true
            });
        }

        res.json({
            success: true,
            data: request,
            storage: 'mongodb',
            mongodbConnected: true
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            storage: 'error',
            mongodbConnected: mongoose.connection.readyState === 1
        });
    }
});

// 9. GET REQUEST ARCHIVE HISTORY
app.get('/api/requests/:id/archive', async (req, res) => {
    try {
        const { id } = req.params;
        const archiveEntries = await getRequestArchive(id);
        
        res.json({
            success: true,
            requestId: id,
            count: archiveEntries.length,
            data: archiveEntries
        });
    } catch (error) {
        console.error('❌ Error fetching request archive:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 10. GET REQUEST AUDIT TRAIL
app.get('/api/requests/:id/audit', async (req, res) => {
    try {
        const { id } = req.params;
        const auditEntries = await getRequestAuditTrail(id);
        
        res.json({
            success: true,
            requestId: id,
            count: auditEntries.length,
            data: auditEntries
        });
    } catch (error) {
        console.error('❌ Error fetching audit trail:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 11. GET REQUESTS BY EMPLOYEE ID
app.get('/api/requests/employee/:employeeId', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;
        const { employeeId } = req.params;

        console.log(`📋 Getting requests for employee: ${employeeId}`);

        if (!isConnected) {
            const employeeRequests = inMemoryRequests.filter(r =>
                r.submittedBy === employeeId ||
                r.submitterName?.toLowerCase().includes(employeeId.toLowerCase())
            );
            return res.json({
                success: true,
                employeeId: employeeId,
                count: employeeRequests.length,
                data: employeeRequests,
                storage: 'in-memory',
                mongodbConnected: false
            });
        }

        // Search in MongoDB (both submittedBy and submitterName fields)
        const requests = await FormRequest.find({
            $or: [
                { submittedBy: employeeId },
                { submitterName: { $regex: employeeId, $options: 'i' } }
            ]
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            employeeId: employeeId,
            count: requests.length,
            data: requests,
            storage: 'mongodb',
            mongodbConnected: true
        });
    } catch (error) {
        console.error('Error getting employee requests:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 12. CREATE NEW FORM REQUEST
app.post('/api/requests', async (req, res) => {
    console.log('\n📨 ===== NEW FORM SUBMISSION =====');
    console.log('📦 Form ID:', req.body.formId);
    console.log('📦 Timestamp:', new Date().toISOString());
    
    try {
        const {
            formId,
            formData,
            submittedBy,
            submitterName,
            submitterEmail,
            department,
            status = 'pending',
            priority = 'medium',
            formType,
            formName,
            formNumber,
            sendTo = 'division_head' // Default first approver
        } = req.body;

        // Validation
        if (!formId) {
            console.log('❌ Validation failed: Missing formId');
            return res.status(400).json({
                success: false,
                message: 'Missing required field: formId'
            });
        }

        // Validate formId is supported
        const supportedForms = ['form-01', 'form-02', 'form-04', 'form-05'];
        if (!supportedForms.includes(formId)) {
            console.log(`❌ Validation failed: Unsupported formId: ${formId}`);
            return res.status(400).json({
                success: false,
                message: `Unsupported formId: ${formId}. Supported forms: ${supportedForms.join(', ')}`
            });
        }

        // SPECIAL HANDLING FOR FORM-05: Clean date strings
        let cleanedFormData = formData || {};
        if (formId === 'form-05' && formData?.movementRecords && Array.isArray(formData.movementRecords)) {
            console.log('🧹 Cleaning Form-05 dates...');
            cleanedFormData = {
                ...formData,
                movementRecords: formData.movementRecords.map(record => ({
                    ...record,
                    // Ensure dates are proper strings (YYYY-MM-DD)
                    dateDelivered: record.dateDelivered ? new Date(record.dateDelivered).toISOString().split('T')[0] : '',
                    dateReturned: record.dateReturned ? new Date(record.dateReturned).toISOString().split('T')[0] : ''
                }))
            };
            console.log('✅ Dates cleaned for Form-05');
        }

        // Map form details
        const formNameMap = {
            'form-01': 'Document Creation Form',
            'form-02': 'Document Approval Request Form',
            'form-04': 'Training Schedule Form',
            'form-05': 'File Movement Register'
        };

        const formNumberMap = {
            'form-01': 'OF/DG/001',
            'form-02': 'OF/DG/002',
            'form-04': 'OF/DG/004',
            'form-05': 'OF/DG/005'
        };

        const formTypeMap = {
            'form-01': 'creation',
            'form-02': 'approval',
            'form-04': 'training',
            'form-05': 'movement'
        };

        // Map recipient labels
        const recipientLabelMap = {
            'division_head': 'Division Head',
            'assistant_director': 'Assistant Director',
            'deputy_director': 'Deputy Director',
            'director': 'Director General',
            'expert': 'Expert',
            'requester': 'Requester'
        };

        // Prepare request data with proper defaults
        const requestData = {
            formId,
            formData: cleanedFormData,
            submittedBy: submittedBy || 'unknown',
            submitterName: submitterName || 'Unknown User',
            submitterEmail: submitterEmail || '',
            department: department || 'General',
            status: status,
            priority: priority,
            formType: formType || formTypeMap[formId] || 'unknown',
            formName: formName || formNameMap[formId] || 'Unknown Form',
            formNumber: formNumber || formNumberMap[formId] || 'N/A',
            sendTo: sendTo,
            nextApprover: sendTo,
            recipient: sendTo,
            recipientLabel: recipientLabelMap[sendTo] || sendTo,
            approvalLevel: 'division_head',
            escalationLevel: 1
        };

        console.log('📝 Request data prepared:', {
            formId: requestData.formId,
            formName: requestData.formName,
            submitterName: requestData.submitterName,
            department: requestData.department,
            sendTo: requestData.sendTo
        });

        let savedRequest;
        let storageType = '';
        const isConnected = mongoose.connection.readyState === 1;

        // STRATEGY 1: Try MongoDB if connected
        if (isConnected) {
            console.log('💾 Attempting to save to MongoDB...');
            try {
                // SPECIAL: For Form-05, validate data structure
                if (formId === 'form-05') {
                    console.log('🔍 Validating Form-05 structure before save...');
                    if (!requestData.formData.movementRecords || requestData.formData.movementRecords.length === 0) {
                        console.log('❌ Form-05 has no movement records');
                        throw new Error('Form-05 requires at least one movement record');
                    }
                }

                const newRequest = new FormRequest(requestData);
                savedRequest = await newRequest.save();
                storageType = 'mongodb';
                console.log(`✅ Saved to MongoDB! ID: ${savedRequest._id}`);

                // Save to audit log
                try {
                    const auditData = {
                        requestId: savedRequest._id.toString(),
                        action: 'create',
                        performedBy: savedRequest.submitterName,
                        performedById: savedRequest.submittedBy,
                        comments: 'Form submitted',
                        statusBefore: 'none',
                        statusAfter: savedRequest.status,
                        formId: savedRequest.formId,
                        formName: savedRequest.formName,
                        version: savedRequest.version
                    };
                    await saveToAuditLog(auditData, req);
                } catch (auditError) {
                    console.error('❌ Audit log creation failed:', auditError.message);
                }

            } catch (mongoError) {
                console.error('❌ MongoDB save failed:', mongoError.message);
                console.error('❌ Error details:', mongoError);
                
                // If it's a validation error, provide helpful message
                if (mongoError.name === 'ValidationError') {
                    console.log('❌ Mongoose validation failed:', mongoError.errors);
                    return res.status(400).json({
                        success: false,
                        message: 'Data validation failed',
                        error: mongoError.message,
                        details: Object.keys(mongoError.errors)
                    });
                }
                
                // Continue to in-memory fallback
                console.log('🔄 Falling back to in-memory storage...');
            }
        }

        // STRATEGY 2: If MongoDB failed or not connected, use in-memory
        if (!savedRequest) {
            console.log('💾 Using in-memory storage...');
            savedRequest = {
                ...requestData,
                _id: `mem_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                createdAt: new Date(),
                updatedAt: new Date(),
                savedLocally: true
            };
            inMemoryRequests.push(savedRequest);
            storageType = 'in-memory';
            console.log(`✅ Saved to in-memory. Total: ${inMemoryRequests.length}`);
        }

        // Return success response
        console.log(`🎉 Form submission COMPLETE - Saved to: ${storageType}`);
        res.status(201).json({
            success: true,
            message: `${requestData.formName} submitted successfully! (Saved to ${storageType})`,
            data: savedRequest,
            storage: storageType,
            mongodb: {
                connected: isConnected,
                readyState: mongoose.connection.readyState
            }
        });

    } catch (error) {
        console.error('❌ UNEXPECTED ERROR IN POST /api/requests:');
        console.error('Error:', error.message);
        console.error('Stack:', error.stack);

        // Emergency fallback
        try {
            console.log('🚨 Attempting emergency fallback save...');
            const fallbackRequest = {
                formId: req.body.formId || 'unknown',
                formData: req.body.formData || {},
                submittedBy: req.body.submittedBy || 'unknown',
                submitterName: req.body.submitterName || 'Unknown User',
                _id: `emergency_${Date.now()}`,
                createdAt: new Date(),
                updatedAt: new Date(),
                emergency: true,
                savedLocally: true
            };
            inMemoryRequests.push(fallbackRequest);

            console.log(`✅ Emergency save complete. Total: ${inMemoryRequests.length}`);

            res.status(201).json({
                success: true,
                message: 'Form submitted to emergency fallback storage',
                data: fallbackRequest,
                storage: 'emergency-fallback',
                warning: 'Multiple save attempts failed, using emergency storage',
                mongodb: {
                    connected: mongoose.connection.readyState === 1,
                    readyState: mongoose.connection.readyState
                }
            });
        } catch (fallbackError) {
            console.error('❌ Emergency fallback also failed:', fallbackError.message);
            res.status(500).json({
                success: false,
                message: 'Failed to save form - all storage methods failed',
                error: error.message,
                mongodb: {
                    connected: mongoose.connection.readyState === 1,
                    readyState: mongoose.connection.readyState
                }
            });
        }
    }
});

// 13. UPDATE REQUEST (for edit mode)
app.put('/api/requests/:id', async (req, res) => {
    console.log('\n✏️ ===== UPDATE FORM REQUEST =====');
    console.log('📦 Request ID:', req.params.id);
    console.log('📦 Update data:', JSON.stringify(req.body, null, 2));

    try {
        const { id } = req.params;
        const updateData = req.body;

        const isConnected = mongoose.connection.readyState === 1;

        if (!isConnected) {
            // Update in-memory
            const index = inMemoryRequests.findIndex(r => r._id === id);
            if (index === -1) {
                return res.status(404).json({
                    success: false,
                    message: 'Request not found in local storage'
                });
            }

            inMemoryRequests[index] = {
                ...inMemoryRequests[index],
                ...updateData,
                updatedAt: new Date()
            };

            console.log('✅ Updated in-memory request');

            return res.json({
                success: true,
                message: 'Request updated successfully (in-memory)',
                data: inMemoryRequests[index],
                storage: 'in-memory'
            });
        }

        // Update in MongoDB
        const updatedRequest = await FormRequest.findByIdAndUpdate(
            id,
            { ...updateData, updatedAt: Date.now() },
            { new: true, runValidators: true }
        );

        if (!updatedRequest) {
            return res.status(404).json({
                success: false,
                message: 'Request not found in database'
            });
        }

        console.log('✅ Updated MongoDB request:', updatedRequest._id);

        res.json({
            success: true,
            message: 'Request updated successfully',
            data: updatedRequest,
            storage: 'mongodb'
        });

    } catch (error) {
        console.error('❌ Update error:', error.message);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 14. APPROVER ACTION ENDPOINT - ENHANCED WITH DUAL STORAGE
app.put('/api/requests/:id/approve', async (req, res) => {
    console.log('\n⚖️ ===== APPROVER ACTION SUBMISSION =====');
    console.log('📦 Request ID:', req.params.id);
    console.log('📦 Action data:', JSON.stringify(req.body, null, 2));

    try {
        const { id } = req.params;
        const { 
            action,           // 'approve', 'reject', 'bypass', 'forward'
            comments,         // approver's comments
            recipient,        // who to send to next
            recipientLabel,   // display name for recipient
            performedBy,      // approver name
            performedById,    // approver ID
            status           // new status (optional)
        } = req.body;

        // Validate required fields
        if (!action) {
            return res.status(400).json({
                success: false,
                message: 'Action is required (approve, reject, bypass, or forward)'
            });
        }

        if (!performedBy || !performedById) {
            return res.status(400).json({
                success: false,
                message: 'Approver information is required'
            });
        }

        // Additional validation
        if (action === 'reject' && (!comments || comments.trim().length < 5)) {
            return res.status(400).json({
                success: false,
                message: 'Comments are required for rejection (minimum 5 characters)'
            });
        }

        if (action === 'forward' && !recipient) {
            return res.status(400).json({
                success: false,
                message: 'Recipient is required when forwarding a request'
            });
        }

        const isConnected = mongoose.connection.readyState === 1;
        let updatedRequest;
        let archivedRequest = null;

        if (isConnected) {
            // Get the current request
            const request = await FormRequest.findById(id);
            if (!request) {
                return res.status(404).json({
                    success: false,
                    message: 'Request not found in database'
                });
            }

            // STEP 1: Save original version to archive BEFORE updating
            try {
                // Create a copy of the original request for archiving
                const originalRequestCopy = request.toObject();
                
                // Remove MongoDB specific fields
                delete originalRequestCopy._id;
                delete originalRequestCopy.__v;
                
                // Add archive metadata
                const archiveData = {
                    ...originalRequestCopy,
                    archivedAt: new Date(),
                    archivedBy: performedBy,
                    archivedById: performedById,
                    archiveReason: `${action}_action`,
                    originalRequestId: id,
                    version: request.version || 1
                };

                // Save to Archive collection
                await saveToArchive(archiveData, req);
                
                console.log(`📚 Archived original request before update`);
                archivedRequest = {
                    archivedAt: new Date(),
                    version: archiveData.version
                };
            } catch (archiveError) {
                console.error('❌ Archive save failed, but continuing:', archiveError.message);
                // Continue even if archiving fails
            }
            // Inside the PUT /api/requests/:id/approve endpoint
// Find this section (around line 850-950):

// ... previous code updating request fields ...

// ⬇️⬇️⬇️ ADD THE ARCHIVING LOGIC RIGHT HERE ⬇️⬇️⬇️

// Check if this is a FINAL approval (Director approves after Deputy)
if (action === 'approve' && request.approvalLevel === 'director') {
    console.log('🎯 FINAL APPROVAL DETECTED - Archiving form...');
    
    try {
        // Archive the approved form
        const archiveResult = await archiveApprovedForm(request, {
            name: performedBy,
            id: performedById,
            role: 'director'
        });
        
        // Update original request with archive reference
        request.archiveReference = archiveResult.referenceNumber;
        request.archiveId = archiveResult.archiveId;
        request.status = 'completed'; // Change status to completed
        request.finalizedAt = new Date();
        request.isArchived = true;
        
        console.log(`📋 Original request ${request._id} marked as completed`);
        
    } catch (archiveError) {
        console.error('❌ Archive failed, but continuing:', archiveError.message);
        // Continue even if archiving fails
    }
}

// Also handle Deputy Director approval (if it's the final step for some forms)
if (action === 'approve' && request.approvalLevel === 'deputy_director' && 
    (request.sendTo === 'completed' || !request.sendTo)) {
    
    console.log('🎯 DEPUTY FINAL APPROVAL - Archiving form...');
    
    try {
        const archiveResult = await archiveApprovedForm(request, {
            name: performedBy,
            id: performedById,
            role: 'deputy_director'
        });
        
        request.archiveReference = archiveResult.referenceNumber;
        request.archiveId = archiveResult.archiveId;
        request.status = 'completed';
        request.finalizedAt = new Date();
        request.isArchived = true;
        
    } catch (archiveError) {
        console.error('❌ Archive failed:', archiveError.message);
    }
}

// ⬆️⬆️⬆️ END OF ARCHIVING LOGIC ⬆️⬆️⬆️

// Then continue with saving the request
request.version = (request.version || 1) + 1;

// STEP 4: Save updated request to main collection
updatedRequest = await request.save();
console.log(`✅ Approver action saved to MongoDB: ${action} by ${performedBy}`);

            // STEP 2: Create history entry for current update
            const historyEntry = {
                action: action,
                performedBy: performedBy,
                performedById: performedById,
                timestamp: new Date(),
                comment: comments || '',
                recipient: recipient || '',
                recipientLabel: recipientLabel || recipient || '',
                statusBefore: request.status,
                statusAfter: status || getStatusFromAction(action)
            };

                     // STEP 3: Update the current request
                     request.updatedAt = new Date();
                     request.approvalComment = comments || '';  // ⬅️ SAVES COMMENT
                     
                     // ⭐⭐⭐ ADD THESE LINES TO SAVE APPROVER NAME ⭐⭐⭐
                     if (action === 'approve') {
                         request.approvedBy = performedBy;      // ⬅️ SAVES APPROVER NAME
                     } else if (action === 'reject') {
                         request.rejectedBy = performedBy;      // ⬅️ SAVES REJECTER NAME
                     }
                     // ⭐⭐⭐ END OF ADDITION ⭐⭐⭐
                     
                     if (!request.approvalHistory) {
                         request.approvalHistory = [];
                     }
                     request.approvalHistory.push(historyEntry);
            // Determine next recipient if not specified
            const nextRecipient = recipient || determineNextApprover(action, request, recipient);
            
            // Map recipient to label
            const recipientLabelMap = {
                'division_head': 'Division Head',
                'assistant_director': 'Assistant Director',
                'deputy_director': 'Deputy Director',
                'director': 'Director General',
                'expert': 'Expert',
                'requester': 'Requester'
            };

            // Update routing information
            request.sendTo = nextRecipient;
            request.nextApprover = nextRecipient;
            request.recipient = nextRecipient;
            request.recipientLabel = recipientLabel || recipientLabelMap[nextRecipient] || nextRecipient;

            // Update approval level if moving forward
            if (action === 'forward' || action === 'bypass') {
                request.approvalLevel = updateApprovalLevel(action, request.approvalLevel);
                request.escalationLevel = Math.min(request.escalationLevel + 1, 4);
            }

                       // Update status based on action
                       if (action === 'approve') {
                        request.status = 'approved';
                        request.approvedBy = performedBy;
                    } else if (action === 'reject') {
                        request.status = 'rejected';
                        request.rejectedBy = performedBy;
                    } else if (status) {
                        request.status = status;
                    }
            // Increment version
            request.version = (request.version || 1) + 1;

            // STEP 4: Save updated request to main collection
                        // STEP 4: Save updated request to main collection
                        console.log('🔍 DEBUG - Before saving to MongoDB:');
                        console.log('   - approvalComment:', request.approvalComment);
                        console.log('   - approvedBy:', request.approvedBy);
                        console.log('   - rejectedBy:', request.rejectedBy);
                        console.log('   - status:', request.status);
                        console.log('   - performedBy:', performedBy);
                        
                        updatedRequest = await request.save();
                        console.log(`✅ Approver action saved to MongoDB: ${action} by ${performedBy}`);
            updatedRequest = await request.save();
            console.log(`✅ Approver action saved to MongoDB: ${action} by ${performedBy}`);

            // STEP 5: Also save to audit log collection
            try {
                const auditLog = {
                    requestId: id,
                    action: action,
                    performedBy: performedBy,
                    performedById: performedById,
                    recipient: nextRecipient,
                    recipientLabel: recipientLabel || recipientLabelMap[nextRecipient] || nextRecipient,
                    comments: comments || '',
                    statusBefore: historyEntry.statusBefore,
                    statusAfter: updatedRequest.status,
                    formId: request.formId,
                    formName: request.formName,
                    version: request.version
                };
                
                await saveToAuditLog(auditLog, req);
                console.log(`📝 Audit log saved for action: ${action}`);
            } catch (auditError) {
                console.error('❌ Audit log save failed:', auditError.message);
                // Continue even if audit log fails
            }

        } else {
            // In-memory storage fallback
            const index = inMemoryRequests.findIndex(r => r._id === id);
            if (index === -1) {
                return res.status(404).json({
                    success: false,
                    message: 'Request not found in local storage'
                });
            }

            const request = inMemoryRequests[index];
            
            // STEP 1: Archive in-memory version
            try {
                const originalCopy = JSON.parse(JSON.stringify(request));
                originalCopy.archivedAt = new Date();
                originalCopy.archivedBy = performedBy;
                originalCopy.archivedById = performedById;
                originalCopy.archiveReason = `${action}_action`;
                originalCopy.originalRequestId = id;
                
                // Store in separate in-memory archive
                inMemoryArchive.push(originalCopy);
                
                console.log(`📚 Archived in-memory request (total: ${inMemoryArchive.length})`);
                archivedRequest = {
                    archivedAt: new Date(),
                    version: originalCopy.version || 1
                };
            } catch (archiveError) {
                console.error('❌ In-memory archive failed:', archiveError.message);
            }
            // STEP 2: Create history entry for current update
            const historyEntry = {
                action: action,
                performedBy: performedBy,        // ⬅️ Saves name in history
                performedById: performedById,
                timestamp: new Date(),
                comment: comments || '',         // ⬅️ Saves comment in history
                recipient: recipient || '',
                recipientLabel: recipientLabel || recipient || '',
                statusBefore: request.status,
                statusAfter: status || getStatusFromAction(action)
            };

            // STEP 3: Update the current request
            request.updatedAt = new Date();
            request.approvalComment = comments || '';  // ⬅️ SAVES COMMENT TO MAIN FIELD
            
            // ⭐⭐⭐ CRITICAL: Save who approved/rejected ⭐⭐⭐
            if (action === 'approve') {
                request.approvedBy = performedBy;      // ⬅️ SAVES APPROVER NAME
                console.log('✅ Saving approvedBy:', performedBy);
            } else if (action === 'reject') {
                request.rejectedBy = performedBy;      // ⬅️ SAVES REJECTER NAME
                console.log('✅ Saving rejectedBy:', performedBy);
            }
            // ⭐⭐⭐ END OF CRITICAL SECTION ⭐⭐⭐
            
            if (!request.approvalHistory) {
                request.approvalHistory = [];
            }
            request.approvalHistory.push(historyEntry);

            // Add to approval chain if this is an approval decision
            if (action === 'approve' || action === 'reject') {
                const chainEntry = {
                    approverId: performedById,
                    approverName: performedBy,
                    approverRole: getApproverRole(performedById),
                    status: action === 'approve' ? 'approved' : 
                            action === 'reject' ? 'rejected' : 'bypassed',
                    decisionDate: new Date(),
                    comment: comments || ''
                };
                
                if (!request.approvalChain) {
                    request.approvalChain = [];
                }
                request.approvalChain.push(chainEntry);
            }

            // ... (routing logic) ...

            // Update status based on action
            if (action === 'approve') {
                request.status = 'approved';
                // approvedBy is already set above
            } else if (action === 'reject') {
                request.status = 'rejected';
                // rejectedBy is already set above
            } else if (status) {
                request.status = status;
            }

            // Increment version
            request.version = (request.version || 1) + 1;

            updatedRequest = request;
            inMemoryRequests[index] = request;
            
            console.log(`✅ Approver action saved to memory: ${action} by ${performedBy}`);
        }

        console.log(`🎉 Approver action completed: ${action} → ${updatedRequest.status}`);
        console.log(`📤 Next approver: ${updatedRequest.recipientLabel || updatedRequest.recipient}`);

        // Send notification
        if (updatedRequest) {
            sendApprovalNotification(
                updatedRequest, 
                action, 
                performedBy, 
                updatedRequest.recipient
            );
        }

        // Create response message
        const actionMessages = {
            'approve': 'Request approved successfully',
            'reject': 'Request rejected successfully',
            'bypass': 'Request bypassed successfully',
            'forward': 'Request forwarded successfully'
        };

        res.json({
            success: true,
            message: `${actionMessages[action] || 'Action completed successfully'}${updatedRequest.recipient ? ` and sent to ${updatedRequest.recipientLabel || updatedRequest.recipient}` : ''}`,
            data: updatedRequest,
            storage: isConnected ? 'mongodb' : 'in-memory',
            archive: archivedRequest,
            action: {
                type: action,
                performedBy: performedBy,
                timestamp: new Date().toISOString(),
                recipient: updatedRequest.recipient,
                recipientLabel: updatedRequest.recipientLabel,
                comments: comments,
                newStatus: updatedRequest.status,
                version: updatedRequest.version
            }
        });

    } catch (error) {
        console.error('❌ Approver action error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to process approver action',
            error: error.message
        });
    }
});

// 15. GET APPROVER HISTORY FOR A REQUEST
app.get('/api/requests/:id/history', async (req, res) => {
    try {
        const { id } = req.params;
        const isConnected = mongoose.connection.readyState === 1;

        if (isConnected) {
            const request = await FormRequest.findById(id).select('approvalHistory updatedAt status approvalComment sendTo recipient approvalLevel');
            
            if (!request) {
                return res.status(404).json({
                    success: false,
                    message: 'Request not found'
                });
            }

            res.json({
                success: true,
                data: {
                    history: request.approvalHistory || [],
                    currentStatus: request.status,
                    approvalComment: request.approvalComment,
                    sendTo: request.sendTo,
                    recipient: request.recipient,
                    approvalLevel: request.approvalLevel,
                    lastUpdated: request.updatedAt
                }
            });
        } else {
            // In-memory fallback
            const request = inMemoryRequests.find(r => r._id === id);
            if (!request) {
                return res.status(404).json({
                    success: false,
                    message: 'Request not found in memory'
                });
            }

            res.json({
                success: true,
                data: {
                    history: request.approvalHistory || [],
                    currentStatus: request.status,
                    approvalComment: request.approvalComment,
                    sendTo: request.sendTo,
                    recipient: request.recipient,
                    approvalLevel: request.approvalLevel || 'division_head',
                    lastUpdated: request.updatedAt
                }
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});


// 16. GET DEPUTY DIRECTOR STATISTICS
app.get('/api/stats/deputy-director', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;
        
        if (!isConnected) {
            // In-memory statistics
            const deputyRequests = inMemoryRequests.filter(request => 
                request.sendTo === 'deputy_director' || 
                request.recipient === 'deputy_director' ||
                request.nextApprover === 'deputy_director'
            );
            
            const stats = calculateDeputyStats(deputyRequests);
            
            return res.json({
                success: true,
                data: stats
            });
        }
        
        // MongoDB aggregation for Deputy Director
        const deputyQuery = {
            $or: [
                { sendTo: 'deputy_director' },
                { recipient: 'deputy_director' },
                { nextApprover: 'deputy_director' }
            ]
        };
        
        const [
            totalCount,
            statusCounts,
            priorityCounts,
            departmentCounts,
            processingStats
        ] = await Promise.all([
            FormRequest.countDocuments(deputyQuery),
            FormRequest.aggregate([
                { $match: deputyQuery },
                { $group: { _id: "$status", count: { $sum: 1 } } }
            ]),
            FormRequest.aggregate([
                { $match: deputyQuery },
                { $group: { _id: "$priority", count: { $sum: 1 } } }
            ]),
            FormRequest.aggregate([
                { $match: deputyQuery },
                { $group: { _id: "$department", count: { $sum: 1 } } }
            ]),
            FormRequest.aggregate([
                {
                    $match: {
                        ...deputyQuery,
                        status: { $in: ['approved', 'rejected'] },
                        createdAt: { $exists: true },
                        updatedAt: { $exists: true }
                    }
                },
                {
                    $project: {
                        processingTime: {
                            $divide: [
                                { $subtract: ["$updatedAt", "$createdAt"] },
                                1000 * 60 * 60 * 24 // Convert to days
                            ]
                        }
                    }
                },
                {
                    $group: {
                        _id: null,
                        avgProcessingTime: { $avg: "$processingTime" },
                        minProcessingTime: { $min: "$processingTime" },
                        maxProcessingTime: { $max: "$processingTime" }
                    }
                }
            ])
        ]);
        
        // Calculate approval rate
        const approvedCount = statusCounts.find(s => s._id === 'approved')?.count || 0;
        const rejectedCount = statusCounts.find(s => s._id === 'rejected')?.count || 0;
        const totalDecisions = approvedCount + rejectedCount;
        const approvalRate = totalDecisions > 0 ? Math.round((approvedCount / totalDecisions) * 100) : 0;
        
        const stats = {
            total: totalCount,
            byStatus: statusCounts.reduce((acc, curr) => {
                acc[curr._id] = curr.count;
                return acc;
            }, {}),
            byPriority: priorityCounts.reduce((acc, curr) => {
                acc[curr._id] = curr.count;
                return acc;
            }, {}),
            byDepartment: departmentCounts.reduce((acc, curr) => {
                acc[curr._id] = curr.count;
                return acc;
            }, {}),
            approvalRate: approvalRate,
            avgProcessingTime: processingStats[0]?.avgProcessingTime ? processingStats[0].avgProcessingTime.toFixed(1) : 0,
            minProcessingTime: processingStats[0]?.minProcessingTime ? processingStats[0].minProcessingTime.toFixed(1) : 0,
            maxProcessingTime: processingStats[0]?.maxProcessingTime ? processingStats[0].maxProcessingTime.toFixed(1) : 0
        };
        
        res.json({
            success: true,
            data: stats
        });
        
    } catch (error) {
        console.error('❌ Error fetching deputy director stats:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 17. GET ARCHIVE STATISTICS
app.get('/api/stats/archive', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;
        
        if (!isConnected) {
            return res.json({
                success: true,
                inMemory: {
                    archiveCount: inMemoryArchive.length,
                    requestsWithArchive: new Set(inMemoryArchive.map(a => a.originalRequestId)).size
                }
            });
        }
        
        const [totalArchives, byReason, byMonth] = await Promise.all([
            FormArchive.countDocuments(),
            FormArchive.aggregate([
                { $group: { _id: "$archiveReason", count: { $sum: 1 } } }
            ]),
            FormArchive.aggregate([
                {
                    $group: {
                        _id: {
                            year: { $year: "$archivedAt" },
                            month: { $month: "$archivedAt" }
                        },
                        count: { $sum: 1 }
                    }
                },
                { $sort: { "_id.year": -1, "_id.month": -1 } },
                { $limit: 12 }
            ])
        ]);
        
        res.json({
            success: true,
            totalArchives,
            byReason: byReason.reduce((acc, curr) => {
                acc[curr._id] = curr.count;
                return acc;
            }, {}),
            recentMonths: byMonth
        });
    } catch (error) {
        console.error('❌ Error fetching archive stats:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// ========== APPROVED FORMS ARCHIVE ENDPOINTS ==========

// 18. GET ALL APPROVED FORMS (Archive)
app.get('/api/approved-forms', async (req, res) => {
    try {
        const { 
            page = 1, 
            limit = 20, 
            department, 
            formId,
            fiscalYear,
            startDate,
            endDate 
        } = req.query;
        
        const isConnected = mongoose.connection.readyState === 1;
        
        if (!isConnected) {
            // In-memory filtering
            let filteredForms = [...inMemoryApprovedForms].filter(form => form.isActive !== false);
            
            // Apply filters
            if (department) {
                filteredForms = filteredForms.filter(form => form.department === department);
            }
            if (formId) {
                filteredForms = filteredForms.filter(form => form.formId === formId);
            }
            if (fiscalYear) {
                filteredForms = filteredForms.filter(form => form.fiscalYear === fiscalYear);
            }
            
            // Date range filter
            if (startDate || endDate) {
                const start = startDate ? new Date(startDate) : null;
                const end = endDate ? new Date(endDate) : null;
                
                filteredForms = filteredForms.filter(form => {
                    const approvalDate = new Date(form.approvalDate || form.archivedAt);
                    if (start && approvalDate < start) return false;
                    if (end && approvalDate > end) return false;
                    return true;
                });
            }
            
            // Sort and paginate
            filteredForms.sort((a, b) => 
                new Date(b.approvalDate || b.archivedAt) - new Date(a.approvalDate || a.archivedAt)
            );
            
            const skip = (page - 1) * limit;
            const paginated = filteredForms.slice(skip, skip + parseInt(limit));
            
            return res.json({
                success: true,
                count: paginated.length,
                total: filteredForms.length,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(filteredForms.length / limit),
                data: paginated,
                storage: 'in-memory',
                mongodbConnected: false
            });
        }
        
        // MongoDB query
        const query = { isActive: true };
        
        // Apply filters
        if (department) query.department = department;
        if (formId) query.formId = formId;
        if (fiscalYear) query.fiscalYear = fiscalYear;
        
        // Date range filter
        if (startDate || endDate) {
            query.approvalDate = {};
            if (startDate) query.approvalDate.$gte = new Date(startDate);
            if (endDate) query.approvalDate.$lte = new Date(endDate);
        }
        
        const skip = (page - 1) * limit;
        
        const [forms, total] = await Promise.all([
            ApprovedForm.find(query)
                .sort({ approvalDate: -1 })
                .skip(skip)
                .limit(parseInt(limit))
                .select('-keywords -__v'),
            ApprovedForm.countDocuments(query)
        ]);
        
        res.json({
            success: true,
            count: forms.length,
            total: total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(total / limit),
            data: forms,
            storage: 'mongodb',
            mongodbConnected: true
        });
        
    } catch (error) {
        console.error('❌ Error fetching approved forms:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 19. SEARCH APPROVED FORMS
app.get('/api/approved-forms/search', async (req, res) => {
    try {
        const { q, field = 'all' } = req.query;
        
        if (!q) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }
        
        const isConnected = mongoose.connection.readyState === 1;
        
        if (!isConnected) {
            // In-memory search
            let filteredForms = [...inMemoryApprovedForms].filter(form => form.isActive !== false);
            
            if (field === 'all') {
                filteredForms = filteredForms.filter(form => {
                    return (
                        (form.formData?.docTitle1 && form.formData.docTitle1.toLowerCase().includes(q.toLowerCase())) ||
                        (form.formData?.documentTitle && form.formData.documentTitle.toLowerCase().includes(q.toLowerCase())) ||
                        (form.formData?.trainingTitle && form.formData.trainingTitle.toLowerCase().includes(q.toLowerCase())) ||
                        (form.formData?.purpose && form.formData.purpose.toLowerCase().includes(q.toLowerCase())) ||
                        (form.referenceNumber && form.referenceNumber.toLowerCase().includes(q.toLowerCase())) ||
                        (form.submitterName && form.submitterName.toLowerCase().includes(q.toLowerCase())) ||
                        (form.department && form.department.toLowerCase().includes(q.toLowerCase()))
                    );
                });
            } else {
                // Search in specific field
                filteredForms = filteredForms.filter(form => {
                    if (field.startsWith('formData.')) {
                        const fieldPath = field.replace('formData.', '');
                        return form.formData?.[fieldPath] && 
                               form.formData[fieldPath].toString().toLowerCase().includes(q.toLowerCase());
                    } else {
                        return form[field] && 
                               form[field].toString().toLowerCase().includes(q.toLowerCase());
                    }
                });
            }
            
            // Sort by date
            filteredForms.sort((a, b) => 
                new Date(b.approvalDate || b.archivedAt) - new Date(a.approvalDate || a.archivedAt)
            );
            
            return res.json({
                success: true,
                count: filteredForms.length,
                data: filteredForms.slice(0, 50),
                storage: 'in-memory',
                mongodbConnected: false
            });
        }
        
        // MongoDB search
        const searchQuery = { isActive: true };
        
        if (field === 'all') {
            searchQuery.$or = [
                { 'formData.docTitle1': { $regex: q, $options: 'i' } },
                { 'formData.documentTitle': { $regex: q, $options: 'i' } },
                { 'formData.trainingTitle': { $regex: q, $options: 'i' } },
                { 'formData.purpose': { $regex: q, $options: 'i' } },
                { referenceNumber: { $regex: q, $options: 'i' } },
                { submitterName: { $regex: q, $options: 'i' } },
                { department: { $regex: q, $options: 'i' } }
            ];
        } else {
            if (field.startsWith('formData.')) {
                const fieldPath = field;
                searchQuery[fieldPath] = { $regex: q, $options: 'i' };
            } else {
                searchQuery[field] = { $regex: q, $options: 'i' };
            }
        }
        
        const forms = await ApprovedForm.find(searchQuery)
            .sort({ approvalDate: -1 })
            .limit(50);
        
        res.json({
            success: true,
            count: forms.length,
            data: forms,
            storage: 'mongodb',
            mongodbConnected: true
        });
        
    } catch (error) {
        console.error('❌ Search error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 20. GET SINGLE APPROVED FORM
app.get('/api/approved-forms/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const isConnected = mongoose.connection.readyState === 1;
        
        if (!isConnected) {
            // In-memory search
            const form = inMemoryApprovedForms.find(f => 
                (f._id === id || f.referenceNumber === id) && f.isActive !== false
            );
            
            if (!form) {
                return res.status(404).json({
                    success: false,
                    message: 'Approved form not found in memory'
                });
            }
            
            return res.json({
                success: true,
                data: form,
                storage: 'in-memory',
                mongodbConnected: false
            });
        }
        
        // MongoDB search
        const form = await ApprovedForm.findById(id);
        
        if (!form) {
            return res.status(404).json({
                success: false,
                message: 'Approved form not found'
            });
        }
        
        res.json({
            success: true,
            data: form,
            storage: 'mongodb',
            mongodbConnected: true
        });
        
    } catch (error) {
        console.error('❌ Error fetching approved form:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 21. GET STATISTICS FOR APPROVED FORMS
app.get('/api/approved-forms/stats', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;
        
        if (!isConnected) {
            // In-memory statistics
            const activeForms = inMemoryApprovedForms.filter(f => f.isActive !== false);
            
            // Group by formId
            const byForm = {};
            activeForms.forEach(form => {
                byForm[form.formId] = (byForm[form.formId] || 0) + 1;
            });
            
            // Group by department
            const byDepartment = {};
            activeForms.forEach(form => {
                byDepartment[form.department] = (byDepartment[form.department] || 0) + 1;
            });
            
            // Group by month
            const byMonth = {};
            activeForms.forEach(form => {
                const date = new Date(form.approvalDate || form.archivedAt);
                const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
                byMonth[key] = (byMonth[key] || 0) + 1;
            });
            
            // Current fiscal year
            const now = new Date();
            const currentFiscalYear = now.getMonth() >= 6 ? 
                `${now.getFullYear()}-${now.getFullYear() + 1}` : 
                `${now.getFullYear() - 1}-${now.getFullYear()}`;
            
            const fiscalYearForms = activeForms.filter(f => f.fiscalYear === currentFiscalYear);
            const fiscalYearStats = {};
            fiscalYearForms.forEach(form => {
                fiscalYearStats[form.formId] = (fiscalYearStats[form.formId] || 0) + 1;
            });
            
            return res.json({
                success: true,
                stats: {
                    total: activeForms.length,
                    byForm: Object.entries(byForm).map(([formId, count]) => ({ _id: formId, count })),
                    byDepartment: Object.entries(byDepartment).map(([dept, count]) => ({ _id: dept, count })),
                    recentMonths: Object.entries(byMonth)
                        .map(([key, count]) => {
                            const [year, month] = key.split('-');
                            return { 
                                _id: { year: parseInt(year), month: parseInt(month) }, 
                                count 
                            };
                        })
                        .sort((a, b) => b._id.year - a._id.year || b._id.month - a._id.month)
                        .slice(0, 12),
                    currentFiscalYear: {
                        year: currentFiscalYear,
                        byForm: Object.entries(fiscalYearStats).map(([formId, count]) => ({ _id: formId, count }))
                    }
                },
                storage: 'in-memory',
                mongodbConnected: false
            });
        }
        
        // MongoDB statistics
        const [byForm, byDepartment, byMonth, totalCount] = await Promise.all([
            ApprovedForm.aggregate([
                { $match: { isActive: true } },
                { $group: { _id: "$formId", count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]),
            ApprovedForm.aggregate([
                { $match: { isActive: true } },
                { $group: { _id: "$department", count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]),
            ApprovedForm.aggregate([
                { $match: { isActive: true } },
                {
                    $group: {
                        _id: {
                            year: { $year: "$approvalDate" },
                            month: { $month: "$approvalDate" }
                        },
                        count: { $sum: 1 }
                    }
                },
                { $sort: { "_id.year": -1, "_id.month": -1 } },
                { $limit: 12 }
            ]),
            ApprovedForm.countDocuments({ isActive: true })
        ]);
        
        // Current fiscal year stats
        const now = new Date();
        const currentFiscalYear = now.getMonth() >= 6 ? 
            `${now.getFullYear()}-${now.getFullYear() + 1}` : 
            `${now.getFullYear() - 1}-${now.getFullYear()}`;
        
        const fiscalYearStats = await ApprovedForm.aggregate([
            { $match: { fiscalYear: currentFiscalYear, isActive: true } },
            { $group: { _id: "$formId", count: { $sum: 1 } } }
        ]);
        
        res.json({
            success: true,
            stats: {
                total: totalCount,
                byForm: byForm,
                byDepartment: byDepartment,
                recentMonths: byMonth,
                currentFiscalYear: {
                    year: currentFiscalYear,
                    byForm: fiscalYearStats
                }
            },
            storage: 'mongodb',
            mongodbConnected: true
        });
        
    } catch (error) {
        console.error('❌ Error fetching archive stats:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// ========== END OF APPROVED FORMS ENDPOINTS ==========
// 18. GET ALL APPROVED FORMS (Archive)
app.get('/api/approved-forms', async (req, res) => {
    try {
        const { 
            page = 1, 
            limit = 20, 
            department, 
            formId,
            fiscalYear,
            startDate,
            endDate 
        } = req.query;
        
        const query = { isActive: true };
        
        // Apply filters
        if (department) query.department = department;
        if (formId) query.formId = formId;
        if (fiscalYear) query.fiscalYear = fiscalYear;
        
        // Date range filter
        if (startDate || endDate) {
            query.approvalDate = {};
            if (startDate) query.approvalDate.$gte = new Date(startDate);
            if (endDate) query.approvalDate.$lte = new Date(endDate);
        }
        
        const skip = (page - 1) * limit;
        
        const [forms, total] = await Promise.all([
            ApprovedForm.find(query)
                .sort({ approvalDate: -1 })
                .skip(skip)
                .limit(parseInt(limit))
                .select('-keywords -__v'), // Exclude some fields
            ApprovedForm.countDocuments(query)
        ]);
        
        res.json({
            success: true,
            count: forms.length,
            total: total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(total / limit),
            data: forms
        });
        
    } catch (error) {
        console.error('❌ Error fetching approved forms:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 19. SEARCH APPROVED FORMS
app.get('/api/approved-forms/search', async (req, res) => {
    try {
        const { q, field = 'all' } = req.query;
        
        if (!q) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }
        
        const searchQuery = { isActive: true };
        
        if (field === 'all') {
            // Search in multiple fields
            searchQuery.$or = [
                { 'formData.docTitle1': { $regex: q, $options: 'i' } },
                { 'formData.documentTitle': { $regex: q, $options: 'i' } },
                { 'formData.trainingTitle': { $regex: q, $options: 'i' } },
                { 'formData.purpose': { $regex: q, $options: 'i' } },
                { referenceNumber: { $regex: q, $options: 'i' } },
                { submitterName: { $regex: q, $options: 'i' } },
                { department: { $regex: q, $options: 'i' } }
            ];
        } else {
            // Search in specific field
            if (field.startsWith('formData.')) {
                const fieldPath = field;
                searchQuery[fieldPath] = { $regex: q, $options: 'i' };
            } else {
                searchQuery[field] = { $regex: q, $options: 'i' };
            }
        }
        
        const forms = await ApprovedForm.find(searchQuery)
            .sort({ approvalDate: -1 })
            .limit(50);
        
        res.json({
            success: true,
            count: forms.length,
            data: forms
        });
        
    } catch (error) {
        console.error('❌ Search error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 20. GET SINGLE APPROVED FORM
app.get('/api/approved-forms/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const form = await ApprovedForm.findById(id);
        
        if (!form) {
            return res.status(404).json({
                success: false,
                message: 'Approved form not found'
            });
        }
        
        res.json({
            success: true,
            data: form
        });
        
    } catch (error) {
        console.error('❌ Error fetching approved form:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 21. GET STATISTICS FOR APPROVED FORMS
app.get('/api/approved-forms/stats', async (req, res) => {
    try {
        const [byForm, byDepartment, byMonth, totalCount] = await Promise.all([
            ApprovedForm.aggregate([
                { $match: { isActive: true } },
                { $group: { _id: "$formId", count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]),
            ApprovedForm.aggregate([
                { $match: { isActive: true } },
                { $group: { _id: "$department", count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]),
            ApprovedForm.aggregate([
                { $match: { isActive: true } },
                {
                    $group: {
                        _id: {
                            year: { $year: "$approvalDate" },
                            month: { $month: "$approvalDate" }
                        },
                        count: { $sum: 1 }
                    }
                },
                { $sort: { "_id.year": -1, "_id.month": -1 } },
                { $limit: 12 }
            ]),
            ApprovedForm.countDocuments({ isActive: true })
        ]);
        
        // Current fiscal year stats
        const now = new Date();
        const currentFiscalYear = now.getMonth() >= 6 ? 
            `${now.getFullYear()}-${now.getFullYear() + 1}` : 
            `${now.getFullYear() - 1}-${now.getFullYear()}`;
        
        const fiscalYearStats = await ApprovedForm.aggregate([
            { $match: { fiscalYear: currentFiscalYear, isActive: true } },
            { $group: { _id: "$formId", count: { $sum: 1 } } }
        ]);
        
        res.json({
            success: true,
            stats: {
                total: totalCount,
                byForm: byForm,
                byDepartment: byDepartment,
                recentMonths: byMonth,
                currentFiscalYear: {
                    year: currentFiscalYear,
                    byForm: fiscalYearStats
                }
            }
        });
        
    } catch (error) {
        console.error('❌ Error fetching archive stats:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// 18. TEST DATABASE CONNECTION - ENHANCED
app.get('/api/test-db', async (req, res) => {
    console.log('🧪 Testing database connection...');

    try {
        const isConnected = mongoose.connection.readyState === 1;
        const dbName = mongoose.connection.db?.databaseName || 'Not connected';

        // Try to actually write and read
        let testWrite = null;
        let testRead = null;
        let writeSuccess = false;
        let writeError = null;

        if (isConnected) {
            try {
                console.log('📝 Creating test document...');
                // Write test document
                const testDoc = new FormRequest({
                    formId: 'form-01',
                    formData: {
                        test: 'database write test',
                        timestamp: new Date().toISOString(),
                        server: 'Form Management Backend v3.0'
                    },
                    submittedBy: 'system',
                    submitterName: 'System Test',
                    submitterEmail: 'test@system.com',
                    department: 'System',
                    status: 'pending',
                    formName: 'Test Form',
                    formNumber: 'TEST/001',
                    sendTo: 'deputy_director',
                    approvalLevel: 'division_head'
                });

                testWrite = await testDoc.save();
                writeSuccess = true;
                console.log(`✅ Test document saved: ${testWrite._id}`);

                // Read it back
                console.log('🔍 Reading test document back...');
                testRead = await FormRequest.findById(testWrite._id);
                console.log(`✅ Test document read: ${!!testRead}`);

                // Count all documents
                const [requestCount, archiveCount, auditCount] = await Promise.all([
                    FormRequest.countDocuments(),
                    FormArchive.countDocuments(),
                    AuditLog.countDocuments()
                ]);
                console.log(`📊 Total documents: ${requestCount} requests, ${archiveCount} archives, ${auditCount} audits`);

                // Get counts by form type
                const formCounts = await FormRequest.aggregate([
                    { $group: { _id: "$formId", count: { $sum: 1 } } }
                ]);
                console.log('📊 Documents by form:', formCounts);

                // Clean up
                console.log('🧹 Cleaning up test document...');
                await FormRequest.deleteOne({ _id: testWrite._id });
                console.log('✅ Test document cleaned up');

            } catch (writeErr) {
                writeError = writeErr.message;
                console.error('❌ Test write failed:', writeErr.message);
                console.error('❌ Write error details:', writeErr);
            }
        }

        res.json({
            success: true,
            timestamp: new Date().toISOString(),
            mongodb: {
                connected: isConnected,
                readyState: mongoose.connection.readyState,
                states: {
                    0: 'disconnected',
                    1: 'connected',
                    2: 'connecting',
                    3: 'disconnecting'
                }[mongoose.connection.readyState],
                databaseName: dbName,
                host: mongoose.connection.host || 'Not connected',
                port: mongoose.connection.port || 'Not connected',
                writeTest: writeSuccess ? 'PASSED' : 'FAILED',
                writeError: writeError,
                testWriteId: testWrite?._id?.toString() || null,
                testReadSuccess: !!testRead
            },
            formsSupported: ['form-01', 'form-02', 'form-04', 'form-05'],
            features: ['Form submission', 'Approver workflow', 'History tracking', 'Dual storage', 'Audit logging'],
            inMemory: {
                count: inMemoryRequests.length,
                archiveCount: inMemoryArchive.length,
                sample: inMemoryRequests.slice(0, 3).map(r => ({
                    _id: r._id,
                    formId: r.formId,
                    formName: r.formName,
                    sendTo: r.sendTo,
                    createdAt: r.createdAt
                }))
            },
            environment: {
                MONGODB_URI: process.env.MONGODB_URI || 'Not set',
                NODE_ENV: process.env.NODE_ENV || 'development',
                PORT: PORT
            }
        });
    } catch (error) {
        console.error('❌ Database test error:', error.message);
        res.json({
            success: false,
            error: error.message,
            inMemory: {
                count: inMemoryRequests.length,
                archiveCount: inMemoryArchive.length
            }
        });
    }
});

// 19. CLEAR IN-MEMORY STORAGE (for testing)
app.delete('/api/clear-memory', (req, res) => {
    const requestCount = inMemoryRequests.length;
    const archiveCount = inMemoryArchive.length;
    inMemoryRequests = [];
    inMemoryArchive = [];
    res.json({
        success: true,
        message: `Cleared ${requestCount} in-memory requests and ${archiveCount} archives`,
        cleared: {
            requests: requestCount,
            archives: archiveCount
        }
    });
});

// 20. GET SERVER STATS
app.get('/api/stats', async (req, res) => {
    try {
        const isConnected = mongoose.connection.readyState === 1;

        let mongoStats = {};
        if (isConnected) {
            const [total, byForm, byStatus, withHistory, archiveCount, auditCount] = await Promise.all([
                FormRequest.countDocuments(),
                FormRequest.aggregate([
                    { $group: { _id: "$formId", count: { $sum: 1 } } }
                ]),
                FormRequest.aggregate([
                    { $group: { _id: "$status", count: { $sum: 1 } } }
                ]),
                FormRequest.countDocuments({ 
                    'approvalHistory.0': { $exists: true } 
                }),
                FormArchive.countDocuments(),
                AuditLog.countDocuments()
            ]);

            mongoStats = { 
                total, 
                byForm, 
                byStatus, 
                withHistory,
                archiveCount,
                auditCount 
            };
        }

        res.json({
            success: true,
            timestamp: new Date().toISOString(),
            version: '3.0.0',
            features: ['Form submission', 'Approver workflow', 'History tracking', 'Dual storage', 'Audit logging'],
            mongodb: {
                connected: isConnected,
                stats: mongoStats
            },
            memory: {
                count: inMemoryRequests.length,
                archiveCount: inMemoryArchive.length
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// ========== ERROR HANDLING ==========
app.use((req, res, next) => {
    console.log(`❌ Route not found: ${req.method} ${req.originalUrl}`);
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`,
        version: '3.0.0',
        availableEndpoints: [
            'GET  /',
            'GET  /api/health',
            'GET  /api/requests',
            'POST /api/requests',
            'GET  /api/requests/:id',
            'PUT  /api/requests/:id',
            'PUT  /api/requests/:id/approve',
            'GET  /api/requests/:id/history',
            'GET  /api/requests/:id/archive',
            'GET  /api/requests/:id/audit',
            'GET  /api/requests/count',
            'GET  /api/forms/:formId',
            'GET  /api/requests/employee/:employeeId',
            'GET  /api/stats',
            'GET  /api/stats/archive',
            'GET  /api/test-db',
            'DELETE /api/clear-memory',
            'GET  /api/requests/deputy-director',
            'GET  /api/requests/recipient/:recipient',
            'GET  /api/stats/deputy-director'
        ]
    });
});

app.use((err, req, res, next) => {
    console.error('❌ Server Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined,
        timestamp: new Date().toISOString()
    });
});

// ========== START SERVER ==========
app.listen(PORT, () => {
    console.log('===============================================');
    console.log(`🚀 Form Management Backend v3.0`);
    console.log(`📍 Port: ${PORT}`);
    console.log(`📡 Base URL: http://localhost:${PORT}`);
    console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
    console.log(`📝 Forms endpoint: http://localhost:${PORT}/api/requests`);
    console.log(`⚖️  Approver action: PUT http://localhost:${PORT}/api/requests/:id/approve`);
    console.log(`👨‍💼 Deputy Director: GET http://localhost:${PORT}/api/requests/deputy-director`);
    console.log(`📊 Deputy Stats: GET http://localhost:${PORT}/api/stats/deputy-director`);
    console.log(`📚 Archive: GET http://localhost:${PORT}/api/requests/:id/archive`);
    console.log(`📝 Audit: GET http://localhost:${PORT}/api/requests/:id/audit`);
    console.log(`🔍 Test DB: http://localhost:${PORT}/api/test-db`);
    console.log(`📊 Stats: http://localhost:${PORT}/api/stats`);
    console.log(`🔄 MongoDB State: ${mongoose.connection.readyState}`);
    console.log('===============================================');
    console.log('\n📋 NEW FEATURES:');
    console.log('✅ Approver workflow with actions (approve/reject/bypass/forward)');
    console.log('✅ Full approval history tracking');
    console.log('✅ Role-based routing (Division Head → Assistant → Deputy → Director)');
    console.log('✅ Deputy Director dashboard support');
    console.log('✅ Statistics and analytics for each role');
    console.log('✅ Comments and user tracking for all actions');
    console.log('✅ DUAL STORAGE: Main collection + Archive collection');
    console.log('✅ AUDIT LOGGING: Complete action tracking');
    console.log('✅ VERSION CONTROL: Request versioning with archiving');
    console.log('===============================================');

    // Initial connection check
    const isConnected = mongoose.connection.readyState === 1;
    if (!isConnected) {
        console.log('⚠️  WARNING: MongoDB not connected on startup');
        console.log('⚠️  Forms will be saved to in-memory storage');
        console.log('⚠️  Check your MongoDB installation and connection string');
    }
});