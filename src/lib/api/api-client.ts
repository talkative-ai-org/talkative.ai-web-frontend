import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from "axios";
import type { ApiResponse, ApiError } from "@/types/api.types";

class ApiClient {
    private client: AxiosInstance;
    private baseURL: string;

    constructor() {
        this.baseURL = this.getBaseURL();
        this.client = axios.create({
            baseURL: this.baseURL,
            timeout: 30000,
            headers: {
                "Content-Type": "application/json",
            },
        });

        this.setupInterceptors();
    }

    private getBaseURL(): string {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;

        if (!apiUrl) {
            throw new Error(
                "NEXT_PUBLIC_API_URL environment variable is not defined. " +
                "Please set it in your .env.local file."
            );
        }

        return apiUrl;
    }

    private setupInterceptors(): void {
        this.client.interceptors.request.use(
            this.handleRequest,
            this.handleRequestError
        );

        this.client.interceptors.response.use(
            this.handleResponse,
            this.handleResponseError
        );
    }

    private handleRequest = (
        config: InternalAxiosRequestConfig
    ): InternalAxiosRequestConfig => {
        return config;
    };

    private handleRequestError = (error: AxiosError): Promise<AxiosError> => {
        console.error("Request error:", error);
        return Promise.reject(error);
    };

    private handleResponse = <T>(response: AxiosResponse<ApiResponse<T>>): T => {
        // Handle 204 No Content (void responses)
        if (response.status === 204) {
            return undefined as T;
        }

        const { data } = response;

        if (!data.success) {
            throw new ApiClientError(
                data.error?.message || "Request failed",
                data.error?.code || "UNKNOWN_ERROR",
                response.status,
                data.error?.details
            );
        }

        return data.data as T;
    };

    private handleResponseError = (error: AxiosError<ApiResponse>): Promise<never> => {
        if (error.response) {
            const { status, data } = error.response;

            throw new ApiClientError(
                data?.error?.message || this.getDefaultErrorMessage(status),
                data?.error?.code || this.getErrorCodeFromStatus(status),
                status,
                data?.error?.details
            );
        }

        if (error.request) {
            throw new ApiClientError(
                "No response received from server. Please check your network connection.",
                "NETWORK_ERROR",
                0
            );
        }

        throw new ApiClientError(
            error.message || "An unexpected error occurred",
            "REQUEST_SETUP_ERROR",
            0
        );
    };

    private getDefaultErrorMessage(status: number): string {
        switch (status) {
            case 400:
                return "Bad request. Please check your input.";
            case 401:
                return "Unauthorized. Please log in again.";
            case 403:
                return "Forbidden. You don't have permission to access this resource.";
            case 404:
                return "Resource not found.";
            case 409:
                return "Conflict. The resource already exists.";
            case 422:
                return "Validation error. Please check your input.";
            case 500:
                return "Internal server error. Please try again later.";
            case 503:
                return "Service unavailable. Please try again later.";
            default:
                return "An error occurred. Please try again.";
        }
    }

    private getErrorCodeFromStatus(status: number): string {
        switch (status) {
            case 400:
                return "BAD_REQUEST";
            case 401:
                return "UNAUTHORIZED";
            case 403:
                return "FORBIDDEN";
            case 404:
                return "NOT_FOUND";
            case 409:
                return "CONFLICT";
            case 422:
                return "VALIDATION_ERROR";
            case 500:
                return "INTERNAL_SERVER_ERROR";
            case 503:
                return "SERVICE_UNAVAILABLE";
            default:
                return "UNKNOWN_ERROR";
        }
    }

    public async get<T>(url: string, config?: { params?: Record<string, unknown> }): Promise<T> {
        return this.client.get<ApiResponse<T>>(url, config);
    }

    public async post<T, D = unknown>(url: string, data?: D): Promise<T> {
        return this.client.post<ApiResponse<T>>(url, data);
    }

    public async patch<T, D = unknown>(url: string, data?: D): Promise<T> {
        return this.client.patch<ApiResponse<T>>(url, data);
    }

    public async put<T, D = unknown>(url: string, data?: D): Promise<T> {
        return this.client.put<ApiResponse<T>>(url, data);
    }

    public async delete<T>(url: string, config?: { params?: Record<string, unknown> }): Promise<T> {
        return this.client.delete<ApiResponse<T>>(url, config);
    }
}

export class ApiClientError extends Error {
    constructor(
        message: string,
        public code: string,
        public status: number,
        public details?: unknown
    ) {
        super(message);
        this.name = "ApiClientError";
        Object.setPrototypeOf(this, ApiClientError.prototype);
    }

    public toApiError(): ApiError {
        return {
            code: this.code,
            message: this.message,
            details: this.details,
        };
    }
}

export const apiClient = new ApiClient();
