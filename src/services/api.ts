import { STORAGE_KEYS } from '@/constants';
import { ApiResponse, ApiError } from '@/types/api';

// API Client class
class ApiClient {
  private baseURL: string;
  private timeout: number;
  private retries: number;
  private retryDelay: number;
  private headers: Record<string, string>;

  constructor(
    config: {
      baseURL?: string;
      timeout?: number;
      retries?: number;
      retryDelay?: number;
      headers?: Record<string, string>;
    } = {}
  ) {
    this.baseURL = config.baseURL || '/api';
    this.timeout = config.timeout || 10000;
    this.retries = config.retries || 3;
    this.retryDelay = config.retryDelay || 1000;
    this.headers = {
      'Content-Type': 'application/json',
      ...config.headers,
    };
  }

  private async request<T>(
    method: string,
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(`${this.baseURL}${url}`, {
        method,
        headers: this.headers,
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal,
        ...config,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return {
        success: true,
        data: result,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  async get<T>(url: string, config?: any): Promise<ApiResponse<T>> {
    return this.request<T>('GET', url, undefined, config);
  }

  async post<T>(
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    return this.request<T>('POST', url, data, config);
  }

  async put<T>(url: string, data?: any, config?: any): Promise<ApiResponse<T>> {
    return this.request<T>('PUT', url, data, config);
  }

  async patch<T>(
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    return this.request<T>('PATCH', url, data, config);
  }

  async delete<T>(url: string, config?: any): Promise<ApiResponse<T>> {
    return this.request<T>('DELETE', url, undefined, config);
  }

  async upload<T>(
    url: string,
    file: File,
    config?: any
  ): Promise<ApiResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);

    return this.request<T>('POST', url, formData, {
      ...config,
      headers: {
        ...this.headers,
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  async download(url: string, filename?: string): Promise<void> {
    const response = await fetch(`${this.baseURL}${url}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename || 'download';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
  }
}

// Create default API client
export const apiClient = new ApiClient();

// Proposal API service
export class ProposalService {
  async loadProposal(proposalId: string): Promise<any> {
    try {
      // For now, load from localStorage
      const stored = localStorage.getItem(STORAGE_KEYS.PROPOSAL);
      if (!stored) {
        throw new Error('No proposal found');
      }
      return JSON.parse(stored);
    } catch (error) {
      throw new Error(`Failed to load proposal: ${error}`);
    }
  }

  async saveProposal(proposal: any, autoSave = false): Promise<any> {
    try {
      // For now, save to localStorage
      const updatedProposal = {
        ...proposal,
        metadata: {
          ...proposal.metadata,
          updatedAt: new Date().toISOString(),
          version: (proposal.metadata?.version || 0) + 1,
        },
      };

      localStorage.setItem(
        STORAGE_KEYS.PROPOSAL,
        JSON.stringify(updatedProposal)
      );

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, autoSave ? 100 : 500));

      return updatedProposal;
    } catch (error) {
      throw new Error(`Failed to save proposal: ${error}`);
    }
  }

  async loadProposals(): Promise<any[]> {
    try {
      // For now, load from localStorage
      const proposals: any[] = [];
      const stored = localStorage.getItem(STORAGE_KEYS.PROPOSAL);
      if (stored) {
        proposals.push(JSON.parse(stored));
      }
      return proposals;
    } catch (error) {
      throw new Error(`Failed to load proposals: ${error}`);
    }
  }

  async deleteProposal(proposalId: string): Promise<void> {
    try {
      // For now, remove from localStorage
      localStorage.removeItem(STORAGE_KEYS.PROPOSAL);

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (error) {
      throw new Error(`Failed to delete proposal: ${error}`);
    }
  }

  async exportProposal(proposal: any, format: string): Promise<any> {
    try {
      // Import PDF export utility
      const { exportProposalToPDF } = await import('@/utils/pdfExport');

      await exportProposalToPDF(proposal, {
        format: 'A4',
        orientation: 'portrait',
        margin: 20,
        quality: 'high',
        includeMetadata: true,
        includeQRCode: false,
      });

      return { success: true, format };
    } catch (error) {
      throw new Error(`Failed to export proposal: ${error}`);
    }
  }
}

// Template API service
export class TemplateService {
  async loadTemplates(): Promise<any[]> {
    try {
      // For now, return empty array
      return [];
    } catch (error) {
      throw new Error(`Failed to load templates: ${error}`);
    }
  }

  async loadTemplate(templateId: string): Promise<any> {
    try {
      // For now, return null
      return null;
    } catch (error) {
      throw new Error(`Failed to load template: ${error}`);
    }
  }

  async saveTemplate(template: any): Promise<any> {
    try {
      // For now, return the template
      return template;
    } catch (error) {
      throw new Error(`Failed to save template: ${error}`);
    }
  }
}

// Create service instances
export const proposalService = new ProposalService();
export const templateService = new TemplateService();

// Export default API client
export default apiClient;
