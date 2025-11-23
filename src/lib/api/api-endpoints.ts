const API_VERSION = "v1";

export const API_ENDPOINTS = {
    VAULT_LOCKERS: {
        BASE: `/api/${API_VERSION}/vault-lockers`,
        BY_ID: (id: string) => `/api/${API_VERSION}/vault-lockers/${id}`,
        BY_NAME: (name: string) => `/api/${API_VERSION}/vault-lockers/by-name/${name}`,
        VAULTS: (id: string) => `/api/${API_VERSION}/vault-lockers/${id}/vaults`,
    },
    VAULT_CREDENTIALS: {
        BASE: `/api/${API_VERSION}/vault-credentials`,
        BY_ID: (id: string) => `/api/${API_VERSION}/vault-credentials/${id}`,
        BY_NAME: (name: string) => `/api/${API_VERSION}/vault-credentials/by-name/${name}`,
        API_KEY: (name: string) => `/api/${API_VERSION}/vault-credentials/${name}/api-key`,
    },
    MODELS: {
        BASE: `/api/${API_VERSION}/models`,
        BY_ID: (id: string) => `/api/${API_VERSION}/models/${id}`,
        BY_TYPE: (type: string) => `/api/${API_VERSION}/models/type/${type}`,
    },
} as const;
