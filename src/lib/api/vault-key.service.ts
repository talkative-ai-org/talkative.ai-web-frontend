import { apiClient } from "./api-client";
import { API_ENDPOINTS } from "./api-endpoints";
import type {
    VaultKey,
    CreateVaultKeyRequest,
    UpdateVaultKeyRequest,
    ListVaultKeysParams,
} from "@/types/vault-key.types";

export class VaultKeyService {
    /**
     * Lists vault keys with optional filtering
     * Uses dedicated locker-specific endpoint if lockerId is provided
     */
    async listVaultKeys(params?: ListVaultKeysParams): Promise<VaultKey[]> {
        // Use dedicated locker-specific endpoint if lockerId is provided
        if (params?.lockerId) {
            const { lockerId, ...queryParams } = params;
            return apiClient.get(
                `/api/v1/vault-lockers/${lockerId}/credentials`,
                { params: queryParams }
            );
        }
        // Fallback to general endpoint for listing all credentials
        return apiClient.get(API_ENDPOINTS.VAULT_CREDENTIALS.BASE, { params });
    }

    async getVaultKeyById(id: string): Promise<VaultKey> {
        return apiClient.get(API_ENDPOINTS.VAULT_CREDENTIALS.BY_ID(id));
    }

    async getVaultKeyByName(name: string): Promise<VaultKey> {
        return apiClient.get(API_ENDPOINTS.VAULT_CREDENTIALS.BY_NAME(name));
    }

    async getApiKey(name: string): Promise<{ apiKey: string; version: number }> {
        return apiClient.get(API_ENDPOINTS.VAULT_CREDENTIALS.API_KEY(name));
    }

    async createVaultKey(data: CreateVaultKeyRequest): Promise<VaultKey> {
        return apiClient.post(API_ENDPOINTS.VAULT_CREDENTIALS.BASE, data);
    }

    async updateVaultKey(id: string, data: UpdateVaultKeyRequest): Promise<VaultKey> {
        return apiClient.patch(API_ENDPOINTS.VAULT_CREDENTIALS.BY_ID(id), data);
    }

    async deleteVaultKey(id: string): Promise<void> {
        return apiClient.delete(API_ENDPOINTS.VAULT_CREDENTIALS.BY_ID(id));
    }
}

export const vaultKeyService = new VaultKeyService();
