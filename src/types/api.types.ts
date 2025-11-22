export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: ApiError;
}

export interface ApiError {
    code: string;
    message: string;
    details?: unknown;
}

export interface PaginationParams {
    limit?: number;
    offset?: number;
}

export interface ApiRequestConfig {
    params?: Record<string, string | number | boolean | undefined>;
    headers?: Record<string, string>;
}
