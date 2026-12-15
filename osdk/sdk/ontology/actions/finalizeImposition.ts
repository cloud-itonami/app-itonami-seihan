import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeImposition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bleedAllowanceMm: {
      displayName: 'BleedAllowanceMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    impositionId: {
      displayName: 'ImpositionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signatureCount: {
      displayName: 'SignatureCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    trimHeightMm: {
      displayName: 'TrimHeightMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    trimWidthMm: {
      displayName: 'TrimWidthMm';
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
   * Locks the imposition plan as final, preventing further trim or signature changes.
   */
  export interface Params {
    readonly bleedAllowanceMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impositionId: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signatureCount: ActionParam.PrimitiveType<'integer'>;

    readonly trimHeightMm: ActionParam.PrimitiveType<'double'>;

    readonly trimWidthMm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Locks the imposition plan as final, preventing further trim or signature changes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeImposition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeImposition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Locks the imposition plan as final, preventing further trim or signature changes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [bleedAllowanceMm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} impositionId
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"integer">} signatureCount
 * @param {ActionParam.PrimitiveType<"double">} trimHeightMm
 * @param {ActionParam.PrimitiveType<"double">} trimWidthMm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeImposition extends ActionDefinition<finalizeImposition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeImposition';
    description: 'Locks the imposition plan as final, preventing further trim or signature changes.';
    displayName: 'Finalize Imposition';
    modifiedEntities: {
      SeihanImpositionPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeImposition.ParamsDefinition;
    rid: 'ri.action.finalize-imposition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-imposition';

    signatures: finalizeImposition.Signatures;
  };
  apiName: 'finalizeImposition';
  type: 'action';
  unsanitizedApiName: 'finalize-imposition';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeImposition: finalizeImposition = {
  apiName: 'finalizeImposition',
  type: 'action',
  unsanitizedApiName: 'finalize-imposition',
  osdkMetadata: $osdkMetadata,
};
