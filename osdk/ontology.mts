import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-seihan under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSeihanPlateJob = defineObject({
  apiName: "SeihanPlateJob",
  displayName: "Plate Job",
  pluralDisplayName: "Plate Jobs",
  description: "A plate-making job request specifying page count, colors, paper dimensions, bleed, and trap settings.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    pageCount: int(),
    colorSet: str(),
    paperWidthMm: dbl(),
    paperHeightMm: dbl(),
    bleedMm: dbl(),
    trapMm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihanPlate = defineObject({
  apiName: "SeihanPlate",
  displayName: "Plate",
  pluralDisplayName: "Plates",
  description: "An individual printing plate (CMYK or spot) derived from a plate job.",
  primaryKeyPropertyApiName: "plateId",
  titlePropertyApiName: "plateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    plateId: str(),
    plateName: str(),
    plateOrder: int(),
    isSpotColor: bool(),
    colorCode: str(),
    filmStatus: str(),
    jobId: str(),
    impositionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihanImpositionPlan = defineObject({
  apiName: "SeihanImpositionPlan",
  displayName: "Imposition Plan",
  pluralDisplayName: "Imposition Plans",
  description: "An imposition (face-up layout) plan including trim dimensions and signature count.",
  primaryKeyPropertyApiName: "impositionId",
  titlePropertyApiName: "impositionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    impositionId: str(),
    signatureCount: int(),
    trimWidthMm: dbl(),
    trimHeightMm: dbl(),
    bleedAllowanceMm: dbl(),
    isFinalized: bool(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihanFinding = defineObject({
  apiName: "SeihanFinding",
  displayName: "Pre-Press Finding",
  pluralDisplayName: "Pre-Press Findings",
  description: "A blocking or advisory finding that must be resolved before plate output.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    severity: str(),
    message: str(),
    isResolved: bool(),
    detectedAt: ts(),
    resolvedAt: ts(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihanPaperSpec = defineObject({
  apiName: "SeihanPaperSpec",
  displayName: "Paper Specification",
  pluralDisplayName: "Paper Specifications",
  description: "A paper stock specification used in plate job planning.",
  primaryKeyPropertyApiName: "paperSpecId",
  titlePropertyApiName: "paperSpecId",
  implementsInterfaces: interfaceMapping,
  properties: {
    paperSpecId: str(),
    paperName: str(),
    widthMm: dbl(),
    heightMm: dbl(),
    weightGsm: dbl(),
    isCommercialGrade: bool(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlateJobHasPlates = defineLink({
  apiName: "plateJobHasPlates",
  one: {
    object: objSeihanPlateJob,
    metadata: {
      apiName: "plates",
      displayName: "plates",
      pluralDisplayName: "plates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanPlate,
    metadata: {
      apiName: "job",
      displayName: "job",
      pluralDisplayName: "job",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkPlateJobHasImposition = defineLink({
  apiName: "plateJobHasImposition",
  one: {
    object: objSeihanPlateJob,
    metadata: {
      apiName: "impositionPlan",
      displayName: "impositionPlan",
      pluralDisplayName: "impositionPlan",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanImpositionPlan,
    metadata: {
      apiName: "job",
      displayName: "job",
      pluralDisplayName: "job",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkPlateJobHasFindings = defineLink({
  apiName: "plateJobHasFindings",
  one: {
    object: objSeihanPlateJob,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanFinding,
    metadata: {
      apiName: "job",
      displayName: "job",
      pluralDisplayName: "job",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkPlateJobUsesPaperSpec = defineLink({
  apiName: "plateJobUsesPaperSpec",
  one: {
    object: objSeihanPlateJob,
    metadata: {
      apiName: "paperSpec",
      displayName: "paperSpec",
      pluralDisplayName: "paperSpec",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanPaperSpec,
    metadata: {
      apiName: "jobs",
      displayName: "jobs",
      pluralDisplayName: "jobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkImpositionPlanCoversPlates = defineLink({
  apiName: "impositionPlanCoversPlates",
  one: {
    object: objSeihanImpositionPlan,
    metadata: {
      apiName: "coveredPlates",
      displayName: "coveredPlates",
      pluralDisplayName: "coveredPlates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanPlate,
    metadata: {
      apiName: "impositionPlan",
      displayName: "impositionPlan",
      pluralDisplayName: "impositionPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "impositionId",
});

export const actionApprovePlateJob = defineCreateObjectAction({
  objectType: objSeihanPlateJob,
  apiName: "approve-plate-job",
  displayName: "Approve Plate Job",
  description: "Marks a plate job as approved for plate output after all blocking findings are resolved.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    pageCount: reqInt(),
    colorSet: reqStr(),
    paperWidthMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveFinding = defineCreateObjectAction({
  objectType: objSeihanFinding,
  apiName: "resolve-finding",
  displayName: "Resolve Finding",
  description: "Marks a pre-press finding as resolved and records the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    severity: reqStr(),
    message: reqStr(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeImposition = defineCreateObjectAction({
  objectType: objSeihanImpositionPlan,
  apiName: "finalize-imposition",
  displayName: "Finalize Imposition",
  description: "Locks the imposition plan as final, preventing further trim or signature changes.",
  status: "active",
  parameterConfiguration: {
    impositionId: reqStr(),
    signatureCount: reqInt(),
    trimWidthMm: reqDbl(),
    trimHeightMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOutputPlateFilm = defineCreateObjectAction({
  objectType: objSeihanPlate,
  apiName: "output-plate-film",
  displayName: "Output Plate Film",
  description: "Marks a plate as having its film output generated and ready for verification.",
  status: "active",
  parameterConfiguration: {
    plateId: reqStr(),
    plateName: reqStr(),
    plateOrder: reqInt(),
    isSpotColor: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPaperSpec = defineCreateObjectAction({
  objectType: objSeihanPaperSpec,
  apiName: "register-paper-spec",
  displayName: "Register Paper Specification",
  description: "Registers a new paper stock specification for use in plate job planning.",
  status: "active",
  parameterConfiguration: {
    paperSpecId: reqStr(),
    paperName: reqStr(),
    widthMm: reqDbl(),
    heightMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
