import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlexibilityAsset } from './FlexibilityAsset.js';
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

export namespace ResourceClassAggregate {
  export type PropertyKeys =
    | 'aggregateId'
    | 'assetCount'
    | 'bestUse'
    | 'computedAt'
    | 'coverageGap'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'meanResponsiveness'
    | 'resourceClass'
    | 'status'
    | 'targetAssetCount'
    | 'totalFlexValue'
    | 'validationDigest';

  export interface Links {
    readonly assets: FlexibilityAsset.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregateId'
     */
    readonly aggregateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AssetCount'
     */
    readonly assetCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BestUse'
     */
    readonly bestUse: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoverageGap'
     */
    readonly coverageGap: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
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
     *   display name: 'MeanResponsiveness'
     */
    readonly meanResponsiveness: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResourceClass'
     */
    readonly resourceClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetAssetCount'
     */
    readonly targetAssetCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalFlexValue'
     */
    readonly totalFlexValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ResourceClassAggregate, ResourceClassAggregate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResourceClassAggregate.Props = keyof ResourceClassAggregate.Props,
  > = $Osdk.Instance<ResourceClassAggregate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResourceClassAggregate.Props = keyof ResourceClassAggregate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResourceClassAggregate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResourceClassAggregate';
  primaryKeyApiName: 'aggregateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResourceClassAggregate.ObjectSet;
    props: ResourceClassAggregate.Props;
    linksType: ResourceClassAggregate.Links;
    strictProps: ResourceClassAggregate.StrictProps;
    requiredProps: 'aggregateId';
    apiName: 'ResourceClassAggregate';
    description: undefined;
    displayName: 'Resource Class Aggregate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      assets: $ObjectMetadata.Link<FlexibilityAsset, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'aggregateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregateId'
       */
      aggregateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssetCount'
       */
      assetCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BestUse'
       */
      bestUse: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoverageGap'
       */
      coverageGap: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'MeanResponsiveness'
       */
      meanResponsiveness: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResourceClass'
       */
      resourceClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetAssetCount'
       */
      targetAssetCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalFlexValue'
       */
      totalFlexValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ResourceClassAggregate';
    status: 'ACTIVE';
    titleProperty: 'resourceClass';
    type: 'object';
    visibility: undefined;
  };
}

export const ResourceClassAggregate = {
  type: 'object',
  apiName: 'ResourceClassAggregate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'aggregateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResourceClassAggregate',
  },
} satisfies ResourceClassAggregate & { internalDoNotUseMetadata: { rid: string } } as ResourceClassAggregate;
