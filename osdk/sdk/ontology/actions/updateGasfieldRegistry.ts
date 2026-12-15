import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGasfieldRegistry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    gasfieldName: {
      displayName: 'GasfieldName';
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
    isGovernorActive: {
      displayName: 'IsGovernorActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRegistryUpdate: {
      displayName: 'LastRegistryUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalActiveWells: {
      displayName: 'TotalActiveWells';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Updates the gasfield registry with new facts, phase transitions, and governance state from the gasfield simulation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gasfieldName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGovernorActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRegistryUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalActiveWells: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the gasfield registry with new facts, phase transitions, and governance state from the gasfield simulation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGasfieldRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGasfieldRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the gasfield registry with new facts, phase transitions, and governance state from the gasfield simulation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gasfieldName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGovernorActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRegistryUpdate]
 * @param {ActionParam.PrimitiveType<"integer">} totalActiveWells
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGasfieldRegistry extends ActionDefinition<updateGasfieldRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGasfieldRegistry';
    description: 'Updates the gasfield registry with new facts, phase transitions, and governance state from the gasfield simulation.';
    displayName: 'Update Gasfield Registry';
    modifiedEntities: {
      GasfieldRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGasfieldRegistry.ParamsDefinition;
    rid: 'ri.action.update-gasfield-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-gasfield-registry';

    signatures: updateGasfieldRegistry.Signatures;
  };
  apiName: 'updateGasfieldRegistry';
  type: 'action';
  unsanitizedApiName: 'update-gasfield-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGasfieldRegistry: updateGasfieldRegistry = {
  apiName: 'updateGasfieldRegistry',
  type: 'action',
  unsanitizedApiName: 'update-gasfield-registry',
  osdkMetadata: $osdkMetadata,
};
