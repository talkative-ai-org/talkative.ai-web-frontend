import { apiClient } from "./api-client";
import { API_ENDPOINTS } from "./api-endpoints";
import type {
    VaultLocker,
    VaultLockerWithCount,
    CreateVaultLockerRequest,
    UpdateVaultLockerRequest,
    ListVaultLockersParams,
    DeleteVaultLockerParams,
} from "@/types/vault-locker.types";

export class VaultLockerService {
    async listVaultLockers(
        params?: ListVaultLockersParams
    ): Promise<VaultLocker[] | VaultLockerWithCount[]> {
        return apiClient.get(API_ENDPOINTS.VAULT_LOCKERS.BASE, { params });
    }

    async getVaultLockerById(id: string, includeVaults?: boolean): Promise<VaultLocker> {
        return apiClient.get(API_ENDPOINTS.VAULT_LOCKERS.BY_ID(id), {
            params: { includeVaults },
        });
    }

    async getVaultLockerByName(name: string, includeVaults?: boolean): Promise<VaultLocker> {
        return apiClient.get(API_ENDPOINTS.VAULT_LOCKERS.BY_NAME(name), {
            params: { includeVaults },
        });
    }

    async createVaultLocker(data: CreateVaultLockerRequest): Promise<VaultLocker> {
        return apiClient.post(API_ENDPOINTS.VAULT_LOCKERS.BASE, data);
    }

    async updateVaultLocker(
        id: string,
        data: UpdateVaultLockerRequest
    ): Promise<VaultLocker> {
        return apiClient.patch(API_ENDPOINTS.VAULT_LOCKERS.BY_ID(id), data);
    }

    async deleteVaultLocker(id: string, params?: DeleteVaultLockerParams): Promise<void> {
        return apiClient.delete(API_ENDPOINTS.VAULT_LOCKERS.BY_ID(id), { params });
    }
}

export const vaultLockerService = new VaultLockerService();
