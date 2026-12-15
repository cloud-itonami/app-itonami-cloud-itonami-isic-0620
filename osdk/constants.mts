export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0620" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-062-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gaswellextraction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0620" as const;
export const ONTOLOGY_DISPLAY_NAME = "Natural Gas Extraction Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 0620 natural gas extraction covering gas-well intake, per-jurisdiction well-safety regulatory assessment, extraction operations, and production settlement for a community opera" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gas-well-extraction-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GasWellIntake": "entityId",
  "WellSafetyAssessment": "entityId",
  "ExtractionOperation": "entityId",
  "ProductionSettlement": "entityId",
  "GasfieldRegistry": "entityId",
  "OperatorIdentity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-gas-well-intake": {
    "objectType": "GasWellIntake",
    "primaryKey": "entityId"
  },
  "perform-well-safety-assessment": {
    "objectType": "WellSafetyAssessment",
    "primaryKey": "entityId"
  },
  "advance-extraction-phase": {
    "objectType": "ExtractionOperation",
    "primaryKey": "entityId"
  },
  "reconcile-production-settlement": {
    "objectType": "ProductionSettlement",
    "primaryKey": "entityId"
  },
  "update-gasfield-registry": {
    "objectType": "GasfieldRegistry",
    "primaryKey": "entityId"
  },
  "verify-operator-identity": {
    "objectType": "OperatorIdentity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
