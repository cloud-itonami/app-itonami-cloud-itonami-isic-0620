import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceExtractionPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cumulativeProductionM3: {
      displayName: 'CumulativeProductionM3';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isSupervised: {
      displayName: 'IsSupervised';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSuperstepTimestamp: {
      displayName: 'LastSuperstepTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationPhase: {
      displayName: 'OperationPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productionRateM3PerDay: {
      displayName: 'ProductionRateM3PerDay';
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
   * Transitions an extraction operation to the next operational phase within the gasfield simulation superstep loop.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cumulativeProductionM3: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSupervised?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSuperstepTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationPhase: ActionParam.PrimitiveType<'string'>;

    readonly productionRateM3PerDay: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions an extraction operation to the next operational phase within the gasfield simulation superstep loop.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceExtractionPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceExtractionPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions an extraction operation to the next operational phase within the gasfield simulation superstep loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} cumulativeProductionM3
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSupervised]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSuperstepTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} operationPhase
 * @param {ActionParam.PrimitiveType<"double">} productionRateM3PerDay
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceExtractionPhase extends ActionDefinition<advanceExtractionPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceExtractionPhase';
    description: 'Transitions an extraction operation to the next operational phase within the gasfield simulation superstep loop.';
    displayName: 'Advance Extraction Phase';
    modifiedEntities: {
      ExtractionOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceExtractionPhase.ParamsDefinition;
    rid: 'ri.action.advance-extraction-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-extraction-phase';

    signatures: advanceExtractionPhase.Signatures;
  };
  apiName: 'advanceExtractionPhase';
  type: 'action';
  unsanitizedApiName: 'advance-extraction-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceExtractionPhase: advanceExtractionPhase = {
  apiName: 'advanceExtractionPhase',
  type: 'action',
  unsanitizedApiName: 'advance-extraction-phase',
  osdkMetadata: $osdkMetadata,
};
