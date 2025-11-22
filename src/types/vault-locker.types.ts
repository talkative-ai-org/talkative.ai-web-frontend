export interface VaultLocker {
    id: string;
    name: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
}

export interface VaultLockerWithCount extends VaultLocker {
    vaultCount: number;
}

export interface CreateVaultLockerRequest {
    name: string;
    description?: string;
}

export interface UpdateVaultLockerRequest {
    name?: string;
    description?: string;
}

export interface ListVaultLockersParams {
    search?: string;
    limit?: number;
    offset?: number;
    includeCount?: boolean;
}

export interface DeleteVaultLockerParams {
    force?: boolean;
}
