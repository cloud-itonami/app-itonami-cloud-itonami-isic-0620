import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performWellSafetyAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annularPressureKpa: {
      displayName: 'AnnularPressureKpa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    h2sConcentrationPpm: {
      displayName: 'H2sConcentrationPpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maaspKpa: {
      displayName: 'MaaspKpa';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    reservoirPressureKpa: {
      displayName: 'ReservoirPressureKpa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes a per-jurisdiction well-safety regulatory assessment checking reservoir pressure, annular pressure vs MAASP, CO2 corrosion, and H2S vs IDLH thresholds.
   */
  export interface Params {
    readonly annularPressureKpa: ActionParam.PrimitiveType<'double'>;

    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly h2sConcentrationPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly maaspKpa?: ActionParam.PrimitiveType<'double'> | null;

    readonly reservoirPressureKpa: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a per-jurisdiction well-safety regulatory assessment checking reservoir pressure, annular pressure vs MAASP, CO2 corrosion, and H2S vs IDLH thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performWellSafetyAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performWellSafetyAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a per-jurisdiction well-safety regulatory assessment checking reservoir pressure, annular pressure vs MAASP, CO2 corrosion, and H2S vs IDLH thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} annularPressureKpa
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [h2sConcentrationPpm]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"double">} [maaspKpa]
 * @param {ActionParam.PrimitiveType<"double">} reservoirPressureKpa
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performWellSafetyAssessment extends ActionDefinition<performWellSafetyAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performWellSafetyAssessment';
    description: 'Executes a per-jurisdiction well-safety regulatory assessment checking reservoir pressure, annular pressure vs MAASP, CO2 corrosion, and H2S vs IDLH thresholds.';
    displayName: 'Perform Well Safety Assessment';
    modifiedEntities: {
      WellSafetyAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: performWellSafetyAssessment.ParamsDefinition;
    rid: 'ri.action.perform-well-safety-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-well-safety-assessment';

    signatures: performWellSafetyAssessment.Signatures;
  };
  apiName: 'performWellSafetyAssessment';
  type: 'action';
  unsanitizedApiName: 'perform-well-safety-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const performWellSafetyAssessment: performWellSafetyAssessment = {
  apiName: 'performWellSafetyAssessment',
  type: 'action',
  unsanitizedApiName: 'perform-well-safety-assessment',
  osdkMetadata: $osdkMetadata,
};
