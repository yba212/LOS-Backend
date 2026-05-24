import { ENV } from "./env";
import { CredentialType, IssuerType } from "./ndiProofRegistry";

export interface ProofAttribute {
  name: string;
}

export interface CredentialProofConfig {
  proofName: string;
  schemaUrl: string;
  attributes: ProofAttribute[];
}

export interface ProofConfig {
  proofName: string;
  schemaUrl: string;
  attributes: ProofAttribute[];
}

export type IssuerRegistry = Partial<
  Record<CredentialType, ProofConfig>
>;

export const NDI_PROOF_REGISTRY: Record<
  IssuerType,
  IssuerRegistry
> = {
    FOUNDATIONAL: {
        FOUNDATIONAL_ID: {
            proofName: "Verify Foundational ID",
            schemaUrl:  `${ENV.NDI_SCHEMA_BASE_URL}/schemas/c7952a0a-e9b5-4a4b-a714-1e5d0a1ae076`,
            attributes: [
                { name: "ID Type" },
                { name: "ID Number" },
                { name: "Full Name" },
                { name: "Gender" },
                { name: "Date of Birth" },
                { name: "Citizenship" },
            ],
        }
    }}
        