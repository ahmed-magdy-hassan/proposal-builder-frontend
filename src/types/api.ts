import {
  ProposalData,
  ProposalTemplate,
  ExportOptions,
  ProposalSearchFilters,
  ProposalCollaborator,
  ProposalComment,
  ProposalVersion,
  ProposalAnalytics,
} from './proposal';

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
  timestamp: string;
}

export interface PaginatedResponse<T = any> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

// Error types
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: string;
}

// Request types
export interface CreateProposalRequest {
  title: string;
  client: string;
  templateId?: string;
  settings?: Partial<ProposalData['settings']>;
}

export interface UpdateProposalRequest {
  id: string;
  updates: Partial<ProposalData>;
}

export interface SaveProposalRequest {
  proposal: ProposalData;
  autoSave?: boolean;
}

export interface LoadProposalRequest {
  id: string;
  includeMetadata?: boolean;
  includeComments?: boolean;
}

export interface DeleteProposalRequest {
  id: string;
  permanent?: boolean;
}

export interface ExportProposalRequest {
  proposalId: string;
  format: 'pdf' | 'docx' | 'html';
  options?: Partial<ExportOptions>;
}

export interface SearchProposalsRequest {
  filters?: ProposalSearchFilters;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Template API types
export interface CreateTemplateRequest {
  name: string;
  description: string;
  category: string;
  data: ProposalData;
  isPublic?: boolean;
  tags?: string[];
}

export interface UpdateTemplateRequest {
  id: string;
  updates: Partial<ProposalTemplate>;
}

export interface SearchTemplatesRequest {
  query?: string;
  category?: string;
  tags?: string[];
  author?: string;
  isPublic?: boolean;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Collaboration API types
export interface InviteCollaboratorRequest {
  proposalId: string;
  email: string;
  role: 'viewer' | 'editor' | 'admin';
  message?: string;
}

export interface UpdateCollaboratorRequest {
  proposalId: string;
  collaboratorId: string;
  role: 'viewer' | 'editor' | 'admin';
  permissions?: Partial<ProposalCollaborator['permissions']>;
}

export interface RemoveCollaboratorRequest {
  proposalId: string;
  collaboratorId: string;
}

// Comment API types
export interface CreateCommentRequest {
  proposalId: string;
  content: string;
  sectionId?: string;
  containerId?: string;
  elementId?: string;
  position?: { x: number; y: number };
  parentId?: string;
}

export interface UpdateCommentRequest {
  commentId: string;
  content: string;
}

export interface DeleteCommentRequest {
  commentId: string;
}

export interface GetCommentsRequest {
  proposalId: string;
  sectionId?: string;
  containerId?: string;
  elementId?: string;
  includeReplies?: boolean;
}

// Version control API types
export interface CreateVersionRequest {
  proposalId: string;
  changes: string[];
  isAutoSave?: boolean;
}

export interface GetVersionsRequest {
  proposalId: string;
  page?: number;
  pageSize?: number;
}

export interface RestoreVersionRequest {
  proposalId: string;
  versionId: string;
}

// Analytics API types
export interface GetAnalyticsRequest {
  proposalId: string;
  dateRange?: {
    start: string;
    end: string;
  };
  granularity?: 'hour' | 'day' | 'week' | 'month';
}

// File upload types
export interface UploadFileRequest {
  file: File;
  proposalId?: string;
  sectionId?: string;
  containerId?: string;
  elementId?: string;
}

export interface UploadFileResponse {
  id: string;
  url: string;
  filename: string;
  size: number;
  mimeType: string;
  uploadedAt: string;
}

// WebSocket message types
export interface WebSocketMessage {
  type: string;
  data: any;
  timestamp: string;
  userId?: string;
}

export interface CollaborationMessage extends WebSocketMessage {
  type: 'collaboration';
  data: {
    action: 'cursor' | 'selection' | 'edit' | 'comment' | 'presence';
    proposalId: string;
    sectionId?: string;
    containerId?: string;
    elementId?: string;
    payload: any;
  };
}

export interface PresenceMessage extends WebSocketMessage {
  type: 'presence';
  data: {
    proposalId: string;
    users: Array<{
      id: string;
      name: string;
      email: string;
      cursor?: { x: number; y: number };
      lastSeen: string;
    }>;
  };
}

// Real-time sync types
export interface SyncMessage extends WebSocketMessage {
  type: 'sync';
  data: {
    proposalId: string;
    version: number;
    changes: Array<{
      type: 'section' | 'content' | 'container' | 'element';
      action: 'create' | 'update' | 'delete' | 'reorder';
      id: string;
      data?: any;
      timestamp: string;
    }>;
  };
}

// Notification types
export interface NotificationMessage extends WebSocketMessage {
  type: 'notification';
  data: {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    proposalId?: string;
    actionUrl?: string;
    read: boolean;
    createdAt: string;
  };
}

// API Client types
export interface ApiClientConfig {
  baseURL: string;
  timeout: number;
  retries: number;
  retryDelay: number;
  headers: Record<string, string>;
}

export interface ApiClient {
  get<T>(url: string, config?: any): Promise<ApiResponse<T>>;
  post<T>(url: string, data?: any, config?: any): Promise<ApiResponse<T>>;
  put<T>(url: string, data?: any, config?: any): Promise<ApiResponse<T>>;
  patch<T>(url: string, data?: any, config?: any): Promise<ApiResponse<T>>;
  delete<T>(url: string, config?: any): Promise<ApiResponse<T>>;
  upload<T>(url: string, file: File, config?: any): Promise<ApiResponse<T>>;
  download(url: string, filename?: string): Promise<void>;
}

// Cache types
export interface CacheConfig {
  ttl: number;
  maxSize: number;
  strategy: 'lru' | 'fifo' | 'lfu';
}

export interface CacheEntry<T = any> {
  key: string;
  value: T;
  timestamp: number;
  ttl: number;
  hits: number;
}

// Rate limiting types
export interface RateLimitConfig {
  requests: number;
  window: number;
  burst?: number;
}

export interface RateLimitInfo {
  limit: number;
  remaining: number;
  reset: number;
  retryAfter?: number;
}

// Authentication types
export interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin' | 'super_admin';
  permissions: string[];
  createdAt: string;
  lastLoginAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  remember?: boolean;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
  confirmPassword: string;
}

// Settings types
export interface UserSettings {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  timezone: string;
  notifications: {
    email: boolean;
    push: boolean;
    desktop: boolean;
    proposals: boolean;
    comments: boolean;
    collaborations: boolean;
  };
  editor: {
    autoSave: boolean;
    autoSaveInterval: number;
    showLineNumbers: boolean;
    wordWrap: boolean;
    fontSize: number;
    fontFamily: string;
  };
  privacy: {
    profileVisibility: 'public' | 'private' | 'contacts';
    showOnlineStatus: boolean;
    allowCollaboration: boolean;
  };
}

export interface UpdateSettingsRequest {
  settings: Partial<UserSettings>;
}

// Health check types
export interface HealthCheckResponse {
  status: 'healthy' | 'degraded' | 'unhealthy';
  version: string;
  uptime: number;
  services: {
    database: 'up' | 'down';
    redis: 'up' | 'down';
    storage: 'up' | 'down';
    email: 'up' | 'down';
  };
  timestamp: string;
}
