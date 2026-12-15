export const REPO_FULL_NAME = "cloud-itonami/app-itonami-seihan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-seihan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seihanseihanplate" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSeihan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Seihan Plate Planning Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for commercial paper printing plate-making (seihan) decision planning, covering plate jobs, imposition plans, and pre-press findings." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/seihan-seihan-plate-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeihanPlateJob": "jobId",
  "SeihanPlate": "plateId",
  "SeihanImpositionPlan": "impositionId",
  "SeihanFinding": "findingId",
  "SeihanPaperSpec": "paperSpecId"
} as const;
export const ACTION_BINDINGS = {
  "approve-plate-job": {
    "objectType": "SeihanPlateJob",
    "primaryKey": "jobId"
  },
  "resolve-finding": {
    "objectType": "SeihanFinding",
    "primaryKey": "findingId"
  },
  "finalize-imposition": {
    "objectType": "SeihanImpositionPlan",
    "primaryKey": "impositionId"
  },
  "output-plate-film": {
    "objectType": "SeihanPlate",
    "primaryKey": "plateId"
  },
  "register-paper-spec": {
    "objectType": "SeihanPaperSpec",
    "primaryKey": "paperSpecId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
