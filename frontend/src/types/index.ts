// Re-export all types
export * from './fund';

// User types
export interface User {
  id: number;
  email: string;
  name?: string;
  role: 'user' | 'admin' | 'fund_manager';
}

// API Response types
export interface ApiResponse<T> {
  code: number;
  data: T;
  message?: string;
}

export interface ApiError {
  status: number;
  message: string;
}

// Pagination types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Chart data types
export interface ChartDataPoint {
  name: string;
  y: number;
  InRef?: number;
}

// Date range for exports
export interface DateRange {
  startDate: string;
  endDate: string;
}
