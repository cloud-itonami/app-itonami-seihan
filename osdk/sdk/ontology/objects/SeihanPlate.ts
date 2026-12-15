import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeihanPlateJob } from './SeihanPlateJob.js';
import type { SeihanImpositionPlan } from './SeihanImpositionPlan.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SeihanPlate {
  export type PropertyKeys =
    | 'colorCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'filmStatus'
    | 'governanceStatus'
    | 'impositionId'
    | 'isSpotColor'
    | 'jobId'
    | 'plateId'
    | 'plateName'
    | 'plateOrder'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly impositionPlan: $SingleLinkAccessor<SeihanImpositionPlan>;
    readonly job: $SingleLinkAccessor<SeihanPlateJob>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ColorCode'
     */
    readonly colorCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilmStatus'
     */
    readonly filmStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ImpositionId'
     */
    readonly impositionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSpotColor'
     */
    readonly isSpotColor: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlateId'
     */
    readonly plateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PlateName'
     */
    readonly plateName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlateOrder'
     */
    readonly plateOrder: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SeihanPlate, SeihanPlate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihanPlate.Props = keyof SeihanPlate.Props,
  > = $Osdk.Instance<SeihanPlate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihanPlate.Props = keyof SeihanPlate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeihanPlate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeihanPlate';
  primaryKeyApiName: 'plateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeihanPlate.ObjectSet;
    props: SeihanPlate.Props;
    linksType: SeihanPlate.Links;
    strictProps: SeihanPlate.StrictProps;
    requiredProps: 'plateId';
    apiName: 'SeihanPlate';
    description: 'An individual printing plate (CMYK or spot) derived from a plate job.';
    displayName: 'Plate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      impositionPlan: $ObjectMetadata.Link<SeihanImpositionPlan, false>;
      job: $ObjectMetadata.Link<SeihanPlateJob, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'plateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ColorCode'
       */
      colorCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilmStatus'
       */
      filmStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ImpositionId'
       */
      impositionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSpotColor'
       */
      isSpotColor: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlateId'
       */
      plateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlateName'
       */
      plateName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlateOrder'
       */
      plateOrder: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SeihanPlate';
    status: 'ACTIVE';
    titleProperty: 'plateId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeihanPlate = {
  type: 'object',
  apiName: 'SeihanPlate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'plateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeihanPlate',
  },
} satisfies SeihanPlate & { internalDoNotUseMetadata: { rid: string } } as SeihanPlate;
