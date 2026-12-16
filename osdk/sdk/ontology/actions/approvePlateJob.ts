import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approvePlateJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bleedMm: {
      displayName: 'BleedMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    colorChannels: {
      displayName: 'ColorChannels';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    paperHeightMm: {
      displayName: 'PaperHeightMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    paperWidthMm: {
      displayName: 'PaperWidthMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trapMm: {
      displayName: 'TrapMm';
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
   * Approve a plate job for plate output, setting the isApproved flag to true. Requires all blocking findings to be resolved.
   */
  export interface Params {
    readonly bleedMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly colorChannels: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pageCount: ActionParam.PrimitiveType<'integer'>;

    readonly paperHeightMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly paperWidthMm: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly trapMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a plate job for plate output, setting the isApproved flag to true. Requires all blocking findings to be resolved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approvePlateJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approvePlateJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a plate job for plate output, setting the isApproved flag to true. Requires all blocking findings to be resolved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [bleedMm]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} colorChannels
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} pageCount
 * @param {ActionParam.PrimitiveType<"double">} [paperHeightMm]
 * @param {ActionParam.PrimitiveType<"double">} paperWidthMm
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [trapMm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approvePlateJob extends ActionDefinition<approvePlateJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approvePlateJob';
    description: 'Approve a plate job for plate output, setting the isApproved flag to true. Requires all blocking findings to be resolved.';
    displayName: 'Approve Plate Job';
    modifiedEntities: {
      SeihanPlateJob: {
        created: true;
        modified: false;
      };
    };
    parameters: approvePlateJob.ParamsDefinition;
    rid: 'ri.action.approve-plate-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-plate-job';

    signatures: approvePlateJob.Signatures;
  };
  apiName: 'approvePlateJob';
  type: 'action';
  unsanitizedApiName: 'approve-plate-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const approvePlateJob: approvePlateJob = {
  apiName: 'approvePlateJob',
  type: 'action',
  unsanitizedApiName: 'approve-plate-job',
  osdkMetadata: $osdkMetadata,
};
