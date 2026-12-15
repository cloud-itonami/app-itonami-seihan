import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPaperSpec {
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
    heightMm: {
      displayName: 'HeightMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isCommercialGrade: {
      displayName: 'IsCommercialGrade';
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
    paperName: {
      displayName: 'PaperName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paperSpecId: {
      displayName: 'PaperSpecId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    weightGsm: {
      displayName: 'WeightGsm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    widthMm: {
      displayName: 'WidthMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Registers a new paper stock specification for use in plate job planning.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heightMm: ActionParam.PrimitiveType<'double'>;

    readonly isCommercialGrade?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly paperName: ActionParam.PrimitiveType<'string'>;

    readonly paperSpecId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightGsm?: ActionParam.PrimitiveType<'double'> | null;

    readonly widthMm: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new paper stock specification for use in plate job planning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPaperSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPaperSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new paper stock specification for use in plate job planning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} heightMm
 * @param {ActionParam.PrimitiveType<"boolean">} [isCommercialGrade]
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"string">} paperName
 * @param {ActionParam.PrimitiveType<"string">} paperSpecId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [weightGsm]
 * @param {ActionParam.PrimitiveType<"double">} widthMm
 */
export interface registerPaperSpec extends ActionDefinition<registerPaperSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPaperSpec';
    description: 'Registers a new paper stock specification for use in plate job planning.';
    displayName: 'Register Paper Specification';
    modifiedEntities: {
      SeihanPaperSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPaperSpec.ParamsDefinition;
    rid: 'ri.action.register-paper-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-paper-spec';

    signatures: registerPaperSpec.Signatures;
  };
  apiName: 'registerPaperSpec';
  type: 'action';
  unsanitizedApiName: 'register-paper-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPaperSpec: registerPaperSpec = {
  apiName: 'registerPaperSpec',
  type: 'action',
  unsanitizedApiName: 'register-paper-spec',
  osdkMetadata: $osdkMetadata,
};
