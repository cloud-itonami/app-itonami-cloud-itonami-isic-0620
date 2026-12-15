import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileProductionSettlement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settledVolumeM3: {
      displayName: 'SettledVolumeM3';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settlementPeriodEnd: {
      displayName: 'SettlementPeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    settlementPeriodStart: {
      displayName: 'SettlementPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    unitPricePerM3: {
      displayName: 'UnitPricePerM3';
      multiplicity: false;
      nullable: true;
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
   * Reconciles extracted gas volumes against delivery obligations and marks the settlement period as fully reconciled.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settledVolumeM3: ActionParam.PrimitiveType<'double'>;

    readonly settlementPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly settlementPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly unitPricePerM3?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reconciles extracted gas volumes against delivery obligations and marks the settlement period as fully reconciled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileProductionSettlement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileProductionSettlement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reconciles extracted gas volumes against delivery obligations and marks the settlement period as fully reconciled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"double">} settledVolumeM3
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementPeriodStart
 * @param {ActionParam.PrimitiveType<"double">} [unitPricePerM3]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileProductionSettlement extends ActionDefinition<reconcileProductionSettlement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileProductionSettlement';
    description: 'Reconciles extracted gas volumes against delivery obligations and marks the settlement period as fully reconciled.';
    displayName: 'Reconcile Production Settlement';
    modifiedEntities: {
      ProductionSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileProductionSettlement.ParamsDefinition;
    rid: 'ri.action.reconcile-production-settlement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-production-settlement';

    signatures: reconcileProductionSettlement.Signatures;
  };
  apiName: 'reconcileProductionSettlement';
  type: 'action';
  unsanitizedApiName: 'reconcile-production-settlement';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileProductionSettlement: reconcileProductionSettlement = {
  apiName: 'reconcileProductionSettlement',
  type: 'action',
  unsanitizedApiName: 'reconcile-production-settlement',
  osdkMetadata: $osdkMetadata,
};
