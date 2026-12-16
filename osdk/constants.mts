export const REPO_FULL_NAME = "cloud-itonami/app-itonami-seihan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-seihan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seihanplateplanning" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSeihan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Seihan Plate Planning Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for commercial paper plate-making (seihan) covering plate jobs, imposition plans, paper specifications, plate outputs, and pre-press findings." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "seihanPlatePlanningToRepositoryAnchor",
    "fromObject": "SeihanPlateJob",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "seihanPlatePlanningToCanonicalParent",
    "fromObject": "SeihanPlateJob",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/seihan-plate-planning-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeihanPlateJob": "entityId",
  "SeihanPlate": "entityId",
  "SeihanImpositionPlan": "entityId",
  "SeihanPaperSpec": "entityId",
  "SeihanFinding": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-plate-job": {
    "objectType": "SeihanPlateJob",
    "primaryKey": "entityId"
  },
  "output-plate-film": {
    "objectType": "SeihanPlate",
    "primaryKey": "entityId"
  },
  "finalize-imposition": {
    "objectType": "SeihanImpositionPlan",
    "primaryKey": "entityId"
  },
  "register-paper-spec": {
    "objectType": "SeihanPaperSpec",
    "primaryKey": "entityId"
  },
  "resolve-finding": {
    "objectType": "SeihanFinding",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
