import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeihanPlate } from './SeihanPlate.js';
import type { SeihanImpositionPlan } from './SeihanImpositionPlan.js';
import type { SeihanFinding } from './SeihanFinding.js';
import type { SeihanPaperSpec } from './SeihanPaperSpec.js';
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

export namespace SeihanPlateJob {
  export type PropertyKeys =
    | 'bleedMm'
    | 'colorSet'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'jobId'
    | 'pageCount'
    | 'paperHeightMm'
    | 'paperWidthMm'
    | 'trapMm'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly findings: SeihanFinding.ObjectSet;
    readonly impositionPlan: SeihanImpositionPlan.ObjectSet;
    readonly paperSpec: SeihanPaperSpec.ObjectSet;
    readonly plates: SeihanPlate.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BleedMm'
     */
    readonly bleedMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColorSet'
     */
    readonly colorSet: $PropType['string'] | undefined;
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
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PageCount'
     */
    readonly pageCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaperHeightMm'
     */
    readonly paperHeightMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaperWidthMm'
     */
    readonly paperWidthMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrapMm'
     */
    readonly trapMm: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SeihanPlateJob, SeihanPlateJob.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihanPlateJob.Props = keyof SeihanPlateJob.Props,
  > = $Osdk.Instance<SeihanPlateJob, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihanPlateJob.Props = keyof SeihanPlateJob.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeihanPlateJob extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeihanPlateJob';
  primaryKeyApiName: 'jobId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeihanPlateJob.ObjectSet;
    props: SeihanPlateJob.Props;
    linksType: SeihanPlateJob.Links;
    strictProps: SeihanPlateJob.StrictProps;
    requiredProps: 'jobId';
    apiName: 'SeihanPlateJob';
    description: 'A plate-making job request specifying page count, colors, paper dimensions, bleed, and trap settings.';
    displayName: 'Plate Job';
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
      findings: $ObjectMetadata.Link<SeihanFinding, true>;
      impositionPlan: $ObjectMetadata.Link<SeihanImpositionPlan, true>;
      paperSpec: $ObjectMetadata.Link<SeihanPaperSpec, true>;
      plates: $ObjectMetadata.Link<SeihanPlate, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'jobId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BleedMm'
       */
      bleedMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColorSet'
       */
      colorSet: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageCount'
       */
      pageCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaperHeightMm'
       */
      paperHeightMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaperWidthMm'
       */
      paperWidthMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrapMm'
       */
      trapMm: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.SeihanPlateJob';
    status: 'ACTIVE';
    titleProperty: 'jobId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeihanPlateJob = {
  type: 'object',
  apiName: 'SeihanPlateJob',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jobId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeihanPlateJob',
  },
} satisfies SeihanPlateJob & { internalDoNotUseMetadata: { rid: string } } as SeihanPlateJob;
