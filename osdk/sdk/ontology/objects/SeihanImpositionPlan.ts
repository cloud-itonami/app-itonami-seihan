import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeihanPlateJob } from './SeihanPlateJob.js';
import type { SeihanPlate } from './SeihanPlate.js';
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

export namespace SeihanImpositionPlan {
  export type PropertyKeys =
    | 'bleedAllowanceMm'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'impositionId'
    | 'isFinalized'
    | 'jobId'
    | 'signatureCount'
    | 'trimHeightMm'
    | 'trimWidthMm'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredPlates: SeihanPlate.ObjectSet;
    readonly job: $SingleLinkAccessor<SeihanPlateJob>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BleedAllowanceMm'
     */
    readonly bleedAllowanceMm: $PropType['double'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ImpositionId'
     */
    readonly impositionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsFinalized'
     */
    readonly isFinalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignatureCount'
     */
    readonly signatureCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrimHeightMm'
     */
    readonly trimHeightMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrimWidthMm'
     */
    readonly trimWidthMm: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SeihanImpositionPlan, SeihanImpositionPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihanImpositionPlan.Props = keyof SeihanImpositionPlan.Props,
  > = $Osdk.Instance<SeihanImpositionPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihanImpositionPlan.Props = keyof SeihanImpositionPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeihanImpositionPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeihanImpositionPlan';
  primaryKeyApiName: 'impositionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeihanImpositionPlan.ObjectSet;
    props: SeihanImpositionPlan.Props;
    linksType: SeihanImpositionPlan.Links;
    strictProps: SeihanImpositionPlan.StrictProps;
    requiredProps: 'impositionId';
    apiName: 'SeihanImpositionPlan';
    description: 'An imposition (face-up layout) plan including trim dimensions and signature count.';
    displayName: 'Imposition Plan';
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
      coveredPlates: $ObjectMetadata.Link<SeihanPlate, true>;
      job: $ObjectMetadata.Link<SeihanPlateJob, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'impositionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BleedAllowanceMm'
       */
      bleedAllowanceMm: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ImpositionId'
       */
      impositionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFinalized'
       */
      isFinalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignatureCount'
       */
      signatureCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrimHeightMm'
       */
      trimHeightMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrimWidthMm'
       */
      trimWidthMm: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.SeihanImpositionPlan';
    status: 'ACTIVE';
    titleProperty: 'impositionId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeihanImpositionPlan = {
  type: 'object',
  apiName: 'SeihanImpositionPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'impositionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeihanImpositionPlan',
  },
} satisfies SeihanImpositionPlan & { internalDoNotUseMetadata: { rid: string } } as SeihanImpositionPlan;
