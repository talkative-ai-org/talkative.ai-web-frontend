export interface VaultKey {
    id: string;
    name: string;
    description: string | null;
    version: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateVaultKeyRequest {
    name: string;
    description?: string;
    lockerId: string;
    apiKey: string;
}

export interface UpdateVaultKeyRequest {
    name?: string;
    description?: string;
    apiKey?: string;
}

export interface ListVaultKeysParams {
    search?: string;
    limit?: number;
    offset?: number;
    lockerId?: string;
}
