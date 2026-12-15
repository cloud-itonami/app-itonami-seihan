import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace outputPlateFilm {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    colorCode: {
      displayName: 'ColorCode';
      multiplicity: false;
      nullable: true;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filmStatus: {
      displayName: 'FilmStatus';
      multiplicity: false;
      nullable: true;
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
      nullable: true;
      type: 'string';
    };
    isSpotColor: {
      displayName: 'IsSpotColor';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plateId: {
      displayName: 'PlateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plateName: {
      displayName: 'PlateName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plateOrder: {
      displayName: 'PlateOrder';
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
   * Marks a plate as having its film output generated and ready for verification.
   */
  export interface Params {
    readonly colorCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filmStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impositionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isSpotColor: ActionParam.PrimitiveType<'boolean'>;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly plateId: ActionParam.PrimitiveType<'string'>;

    readonly plateName: ActionParam.PrimitiveType<'string'>;

    readonly plateOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a plate as having its film output generated and ready for verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: outputPlateFilm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<outputPlateFilm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a plate as having its film output generated and ready for verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [colorCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filmStatus]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [impositionId]
 * @param {ActionParam.PrimitiveType<"boolean">} isSpotColor
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"string">} plateId
 * @param {ActionParam.PrimitiveType<"string">} plateName
 * @param {ActionParam.PrimitiveType<"integer">} plateOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface outputPlateFilm extends ActionDefinition<outputPlateFilm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'outputPlateFilm';
    description: 'Marks a plate as having its film output generated and ready for verification.';
    displayName: 'Output Plate Film';
    modifiedEntities: {
      SeihanPlate: {
        created: true;
        modified: false;
      };
    };
    parameters: outputPlateFilm.ParamsDefinition;
    rid: 'ri.action.output-plate-film';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'output-plate-film';

    signatures: outputPlateFilm.Signatures;
  };
  apiName: 'outputPlateFilm';
  type: 'action';
  unsanitizedApiName: 'output-plate-film';
  osdkMetadata: typeof $osdkMetadata;
}

export const outputPlateFilm: outputPlateFilm = {
  apiName: 'outputPlateFilm',
  type: 'action',
  unsanitizedApiName: 'output-plate-film',
  osdkMetadata: $osdkMetadata,
};
