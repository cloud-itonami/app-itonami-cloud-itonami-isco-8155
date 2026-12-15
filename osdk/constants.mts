export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8155" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-815-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.furleathercoordisco8155" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8155" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fur & Leather Preparing Plant Scheduling Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a governor-gated actor that manages crew scheduling, task assignment, and supply-chain coordination for fur and leather preparing machine operators (ISCO-08 8155)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fur-leather-coord-isco-8155-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorCrew": "entityId",
  "MachineTask": "entityId",
  "SupplyChainOrder": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId",
  "PlantFacility": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-crew": {
    "objectType": "OperatorCrew",
    "primaryKey": "entityId"
  },
  "assign-machine-task": {
    "objectType": "MachineTask",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyChainOrder",
    "primaryKey": "entityId"
  },
  "enforce-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-plant-facility": {
    "objectType": "PlantFacility",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
