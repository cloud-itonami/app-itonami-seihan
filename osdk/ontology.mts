import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSeihanPlateJob = defineObject({
  apiName: "SeihanPlateJob",
  displayName: "Plate Job",
  pluralDisplayName: "Plate Jobs",
  description: "A plate-making job request specifying page count, colors, paper dimensions, bleed, and trap settings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageCount: int(),
    colorChannels: str(),
    paperWidthMm: dbl(),
    paperHeightMm: dbl(),
    bleedMm: dbl(),
    trapMm: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihanPlate = defineObject({
  apiName: "SeihanPlate",
  displayName: "Plate",
  pluralDisplayName: "Plates",
  description: "An individual printing plate derived from a plate job, representing one color separation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plateName: str(),
    colorChannel: str(),
    filmOutputPath: str(),
    isFilmOutput: bool(),
    outputTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihanImpositionPlan = defineObject({
  apiName: "SeihanImpositionPlan",
  displayName: "Imposition Plan",
  pluralDisplayName: "Imposition Plans",
  description: "An imposition plan specifying page arrangement, trim dimensions, and signature count for a plate job.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signatureCount: int(),
    trimWidthMm: dbl(),
    trimHeightMm: dbl(),
    isFinalized: bool(),
    finalizedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihanPaperSpec = defineObject({
  apiName: "SeihanPaperSpec",
  displayName: "Paper Specification",
  pluralDisplayName: "Paper Specifications",
  description: "A registered paper stock specification including dimensions, weight, and finish characteristics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specName: str(),
    basisWeightGsm: dbl(),
    finishType: str(),
    isRegistered: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihanFinding = defineObject({
  apiName: "SeihanFinding",
  displayName: "Pre-Press Finding",
  pluralDisplayName: "Pre-Press Findings",
  description: "A pre-press finding or issue identified during plate planning that must be resolved before output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingCode: str(),
    severity: str(),
    description: str(),
    isResolved: bool(),
    resolvedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlateJobProducesPlates = defineLink({
  apiName: "plateJobProducesPlates",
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
      apiName: "sourceJob",
      displayName: "sourceJob",
      pluralDisplayName: "sourceJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlateJobHasImposition = defineLink({
  apiName: "plateJobHasImposition",
  one: {
    object: objSeihanPlateJob,
    metadata: {
      apiName: "impositionPlans",
      displayName: "impositionPlans",
      pluralDisplayName: "impositionPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanImpositionPlan,
    metadata: {
      apiName: "sourceJob",
      displayName: "sourceJob",
      pluralDisplayName: "sourceJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlateJobReferencesPaper = defineLink({
  apiName: "plateJobReferencesPaper",
  one: {
    object: objSeihanPlateJob,
    metadata: {
      apiName: "paperSpecs",
      displayName: "paperSpecs",
      pluralDisplayName: "paperSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanPaperSpec,
    metadata: {
      apiName: "referencingJobs",
      displayName: "referencingJobs",
      pluralDisplayName: "referencingJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlateJobYieldsFindings = defineLink({
  apiName: "plateJobYieldsFindings",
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
      apiName: "sourceJob",
      displayName: "sourceJob",
      pluralDisplayName: "sourceJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkImpositionPlanUsesPaper = defineLink({
  apiName: "impositionPlanUsesPaper",
  one: {
    object: objSeihanImpositionPlan,
    metadata: {
      apiName: "paperSpecs",
      displayName: "paperSpecs",
      pluralDisplayName: "paperSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanPaperSpec,
    metadata: {
      apiName: "referencingPlans",
      displayName: "referencingPlans",
      pluralDisplayName: "referencingPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "seihanPlatePlanningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "seihanPlatePlanningGovernedRecords",
      displayName: "seihanPlatePlanningGovernedRecords",
      pluralDisplayName: "seihanPlatePlanningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanPlateJob,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "seihanPlatePlanningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "seihanPlatePlanningDomainItems",
      displayName: "seihanPlatePlanningDomainItems",
      pluralDisplayName: "seihanPlatePlanningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihanPlateJob,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApprovePlateJob = defineCreateObjectAction({
  objectType: objSeihanPlateJob,
  apiName: "approve-plate-job",
  displayName: "Approve Plate Job",
  description: "Approve a plate job for plate output, setting the isApproved flag to true. Requires all blocking findings to be resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pageCount: reqInt(),
    colorChannels: reqStr(),
    paperWidthMm: reqDbl(),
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
  description: "Mark a plate as having its film output generated, recording the output path and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plateName: reqStr(),
    colorChannel: reqStr(),
    filmOutputPath: reqStr(),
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
  description: "Finalize an imposition plan, locking trim dimensions and signature count for production.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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

export const actionRegisterPaperSpec = defineCreateObjectAction({
  objectType: objSeihanPaperSpec,
  apiName: "register-paper-spec",
  displayName: "Register Paper Specification",
  description: "Register a new paper stock specification with dimensions, weight, and finish details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specName: reqStr(),
    basisWeightGsm: reqDbl(),
    finishType: reqStr(),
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
  description: "Mark a pre-press finding as resolved, recording the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    findingCode: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
