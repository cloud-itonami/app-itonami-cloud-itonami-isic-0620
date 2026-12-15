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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0620 under ADR-2608130100 and ADR-0093.",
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

export const objGasWellIntake = defineObject({
  apiName: "GasWellIntake",
  displayName: "Gas Well Intake",
  pluralDisplayName: "Gas Well Intakes",
  description: "A registered gas-well intake record capturing well identity, location, and initial drilling parameters for a natural gas extraction site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wellDesignation: str(),
    wellDepthMeters: dbl(),
    surfaceElevationMeters: dbl(),
    drillingStartDate: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellSafetyAssessment = defineObject({
  apiName: "WellSafetyAssessment",
  displayName: "Well Safety Assessment",
  pluralDisplayName: "Well Safety Assessments",
  description: "A per-jurisdiction regulatory assessment of gas-well safety covering reservoir pressure, annular pressure vs MAASP, CO2 corrosion, and H2S exposure thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    reservoirPressureKpa: dbl(),
    annularPressureKpa: dbl(),
    maaspKpa: dbl(),
    h2sConcentrationPpm: dbl(),
    assessmentDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtractionOperation = defineObject({
  apiName: "ExtractionOperation",
  displayName: "Extraction Operation",
  pluralDisplayName: "Extraction Operations",
  description: "An active gas extraction operation record tracking production rates, phase transitions, and operational state within the gasfield simulation loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationPhase: str(),
    productionRateM3PerDay: dbl(),
    cumulativeProductionM3: dbl(),
    lastSuperstepTimestamp: ts(),
    isSupervised: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionSettlement = defineObject({
  apiName: "ProductionSettlement",
  displayName: "Production Settlement",
  pluralDisplayName: "Production Settlements",
  description: "A production settlement record for reconciling extracted gas volumes against delivery obligations and accounting entries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementPeriodStart: ts(),
    settlementPeriodEnd: ts(),
    settledVolumeM3: dbl(),
    unitPricePerM3: dbl(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGasfieldRegistry = defineObject({
  apiName: "GasfieldRegistry",
  displayName: "Gasfield Registry",
  pluralDisplayName: "Gasfield Registrys",
  description: "A registry entry tracking gasfield-level facts, phase transitions, and governance state for the gasfield simulation environment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gasfieldName: str(),
    totalActiveWells: int(),
    currentPhase: str(),
    lastRegistryUpdate: ts(),
    isGovernorActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "An identity record for a qualified operator authorized to fork, deploy, run, and manage gas extraction operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    operatorRole: str(),
    registrationDate: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWellHasSafetyAssessment = defineLink({
  apiName: "wellHasSafetyAssessment",
  one: {
    object: objGasWellIntake,
    metadata: {
      apiName: "safetyAssessments",
      displayName: "safetyAssessments",
      pluralDisplayName: "safetyAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellSafetyAssessment,
    metadata: {
      apiName: "wellIntake",
      displayName: "wellIntake",
      pluralDisplayName: "wellIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWellSupportsOperation = defineLink({
  apiName: "wellSupportsOperation",
  one: {
    object: objGasWellIntake,
    metadata: {
      apiName: "extractionOperations",
      displayName: "extractionOperations",
      pluralDisplayName: "extractionOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionOperation,
    metadata: {
      apiName: "wellIntake",
      displayName: "wellIntake",
      pluralDisplayName: "wellIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationProducesSettlement = defineLink({
  apiName: "operationProducesSettlement",
  one: {
    object: objExtractionOperation,
    metadata: {
      apiName: "productionSettlements",
      displayName: "productionSettlements",
      pluralDisplayName: "productionSettlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionSettlement,
    metadata: {
      apiName: "extractionOperation",
      displayName: "extractionOperation",
      pluralDisplayName: "extractionOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGasfieldContainsWell = defineLink({
  apiName: "gasfieldContainsWell",
  one: {
    object: objGasfieldRegistry,
    metadata: {
      apiName: "wells",
      displayName: "wells",
      pluralDisplayName: "wells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGasWellIntake,
    metadata: {
      apiName: "gasfield",
      displayName: "gasfield",
      pluralDisplayName: "gasfield",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesGasfield = defineLink({
  apiName: "operatorManagesGasfield",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "managedGasfields",
      displayName: "managedGasfields",
      pluralDisplayName: "managedGasfields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGasfieldRegistry,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterGasWellIntake = defineCreateObjectAction({
  objectType: objGasWellIntake,
  apiName: "register-gas-well-intake",
  displayName: "Register Gas Well Intake",
  description: "Registers a new gas-well intake record with well designation, depth, and drilling parameters for a jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wellDesignation: reqStr(),
    wellDepthMeters: reqDbl(),
    surfaceElevationMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformWellSafetyAssessment = defineCreateObjectAction({
  objectType: objWellSafetyAssessment,
  apiName: "perform-well-safety-assessment",
  displayName: "Perform Well Safety Assessment",
  description: "Executes a per-jurisdiction well-safety regulatory assessment checking reservoir pressure, annular pressure vs MAASP, CO2 corrosion, and H2S vs IDLH thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    reservoirPressureKpa: reqDbl(),
    annularPressureKpa: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceExtractionPhase = defineCreateObjectAction({
  objectType: objExtractionOperation,
  apiName: "advance-extraction-phase",
  displayName: "Advance Extraction Phase",
  description: "Transitions an extraction operation to the next operational phase within the gasfield simulation superstep loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationPhase: reqStr(),
    productionRateM3PerDay: reqDbl(),
    cumulativeProductionM3: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileProductionSettlement = defineCreateObjectAction({
  objectType: objProductionSettlement,
  apiName: "reconcile-production-settlement",
  displayName: "Reconcile Production Settlement",
  description: "Reconciles extracted gas volumes against delivery obligations and marks the settlement period as fully reconciled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementPeriodStart: reqTs(),
    settlementPeriodEnd: reqTs(),
    settledVolumeM3: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGasfieldRegistry = defineCreateObjectAction({
  objectType: objGasfieldRegistry,
  apiName: "update-gasfield-registry",
  displayName: "Update Gasfield Registry",
  description: "Updates the gasfield registry with new facts, phase transitions, and governance state from the gasfield simulation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gasfieldName: reqStr(),
    totalActiveWells: reqInt(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentity,
  apiName: "verify-operator-identity",
  displayName: "Verify Operator Identity",
  description: "Verifies a qualified operator identity to authorize fork, deploy, run, and improve gas extraction operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    operatorRole: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
