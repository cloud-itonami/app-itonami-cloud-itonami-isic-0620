import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGasWellIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drillingStartDate: {
      displayName: 'DrillingStartDate';
      multiplicity: false;
      nullable: true;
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    surfaceElevationMeters: {
      displayName: 'SurfaceElevationMeters';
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
    wellDepthMeters: {
      displayName: 'WellDepthMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    wellDesignation: {
      displayName: 'WellDesignation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new gas-well intake record with well designation, depth, and drilling parameters for a jurisdiction.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drillingStartDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly surfaceElevationMeters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wellDepthMeters: ActionParam.PrimitiveType<'double'>;

    readonly wellDesignation: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new gas-well intake record with well designation, depth, and drilling parameters for a jurisdiction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGasWellIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGasWellIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new gas-well intake record with well designation, depth, and drilling parameters for a jurisdiction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [drillingStartDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"double">} surfaceElevationMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} wellDepthMeters
 * @param {ActionParam.PrimitiveType<"string">} wellDesignation
 */
export interface registerGasWellIntake extends ActionDefinition<registerGasWellIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGasWellIntake';
    description: 'Registers a new gas-well intake record with well designation, depth, and drilling parameters for a jurisdiction.';
    displayName: 'Register Gas Well Intake';
    modifiedEntities: {
      GasWellIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGasWellIntake.ParamsDefinition;
    rid: 'ri.action.register-gas-well-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-gas-well-intake';

    signatures: registerGasWellIntake.Signatures;
  };
  apiName: 'registerGasWellIntake';
  type: 'action';
  unsanitizedApiName: 'register-gas-well-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGasWellIntake: registerGasWellIntake = {
  apiName: 'registerGasWellIntake',
  type: 'action',
  unsanitizedApiName: 'register-gas-well-intake',
  osdkMetadata: $osdkMetadata,
};
