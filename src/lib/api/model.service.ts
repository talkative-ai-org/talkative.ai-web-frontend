import { apiClient } from "./api-client";
import { API_ENDPOINTS } from "./api-endpoints";
import type {
    Model,
    CreateModelRequest,
    UpdateModelRequest,
    ListModelsParams,
} from "@/types/model.types";

export class ModelService {
    async listModels(params?: ListModelsParams): Promise<Model[]> {
        return apiClient.get(API_ENDPOINTS.MODELS.BASE, { params });
    }

    async getModelById(id: string): Promise<Model> {
        return apiClient.get(API_ENDPOINTS.MODELS.BY_ID(id));
    }

    async getModelsByType(type: 'llm' | 'stt' | 'tts'): Promise<Model[]> {
        return apiClient.get(API_ENDPOINTS.MODELS.BY_TYPE(type));
    }

    async createModel(data: CreateModelRequest): Promise<Model> {
        return apiClient.post(API_ENDPOINTS.MODELS.BASE, data);
    }

    async updateModel(id: string, data: UpdateModelRequest): Promise<Model> {
        return apiClient.patch(API_ENDPOINTS.MODELS.BY_ID(id), data);
    }

    async deleteModel(id: string): Promise<void> {
        return apiClient.delete(API_ENDPOINTS.MODELS.BY_ID(id));
    }
}

export const modelService = new ModelService();
