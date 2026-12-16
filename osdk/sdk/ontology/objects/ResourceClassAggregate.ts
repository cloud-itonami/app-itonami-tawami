import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlexibilityAsset } from './FlexibilityAsset.js';
import type { TawamiBuildVerification } from './TawamiBuildVerification.js';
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
    | 'assetId'
    | 'avgFlexValue'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fastFlexCount'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'resourceClass'
    | 'totalCapacityKwh'
    | 'totalShiftableKw'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly aggregate: $SingleLinkAccessor<FlexibilityAsset>;
    readonly buildVerifications: TawamiBuildVerification.ObjectSet;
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
     *   display name: 'AssetId'
     */
    readonly assetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AvgFlexValue'
     */
    readonly avgFlexValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'FastFlexCount'
     */
    readonly fastFlexCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResourceClass'
     */
    readonly resourceClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalCapacityKwh'
     */
    readonly totalCapacityKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalShiftableKw'
     */
    readonly totalShiftableKw: $PropType['double'] | undefined;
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
    description: 'An aggregate view of all flexibility assets within a single resource class, computing class-level metrics and tier distributions.';
    displayName: 'Resource Class Aggregate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      aggregate: $ObjectMetadata.Link<FlexibilityAsset, false>;
      buildVerifications: $ObjectMetadata.Link<TawamiBuildVerification, true>;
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
       *   display name: 'AssetId'
       */
      assetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AvgFlexValue'
       */
      avgFlexValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FastFlexCount'
       */
      fastFlexCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResourceClass'
       */
      resourceClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalCapacityKwh'
       */
      totalCapacityKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalShiftableKw'
       */
      totalShiftableKw: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ResourceClassAggregate';
    status: 'ACTIVE';
    titleProperty: 'aggregateId';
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
