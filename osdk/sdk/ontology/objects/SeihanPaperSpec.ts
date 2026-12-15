import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeihanPlateJob } from './SeihanPlateJob.js';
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

export namespace SeihanPaperSpec {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'heightMm'
    | 'isCommercialGrade'
    | 'jobId'
    | 'paperName'
    | 'paperSpecId'
    | 'updatedAt'
    | 'validationDigest'
    | 'weightGsm'
    | 'widthMm';

  export interface Links {
    readonly jobs: $SingleLinkAccessor<SeihanPlateJob>;
  }

  export interface Props {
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
     *   display name: 'HeightMm'
     */
    readonly heightMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCommercialGrade'
     */
    readonly isCommercialGrade: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaperName'
     */
    readonly paperName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaperSpecId'
     */
    readonly paperSpecId: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'WeightGsm'
     */
    readonly weightGsm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WidthMm'
     */
    readonly widthMm: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SeihanPaperSpec, SeihanPaperSpec.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihanPaperSpec.Props = keyof SeihanPaperSpec.Props,
  > = $Osdk.Instance<SeihanPaperSpec, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihanPaperSpec.Props = keyof SeihanPaperSpec.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeihanPaperSpec extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeihanPaperSpec';
  primaryKeyApiName: 'paperSpecId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeihanPaperSpec.ObjectSet;
    props: SeihanPaperSpec.Props;
    linksType: SeihanPaperSpec.Links;
    strictProps: SeihanPaperSpec.StrictProps;
    requiredProps: 'paperSpecId';
    apiName: 'SeihanPaperSpec';
    description: 'A paper stock specification used in plate job planning.';
    displayName: 'Paper Specification';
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
      jobs: $ObjectMetadata.Link<SeihanPlateJob, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'paperSpecId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'HeightMm'
       */
      heightMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCommercialGrade'
       */
      isCommercialGrade: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaperName'
       */
      paperName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaperSpecId'
       */
      paperSpecId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WeightGsm'
       */
      weightGsm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WidthMm'
       */
      widthMm: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.SeihanPaperSpec';
    status: 'ACTIVE';
    titleProperty: 'paperSpecId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeihanPaperSpec = {
  type: 'object',
  apiName: 'SeihanPaperSpec',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'paperSpecId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeihanPaperSpec',
  },
} satisfies SeihanPaperSpec & { internalDoNotUseMetadata: { rid: string } } as SeihanPaperSpec;
