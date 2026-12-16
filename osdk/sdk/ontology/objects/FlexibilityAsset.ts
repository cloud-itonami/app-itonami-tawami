import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ResourceClassAggregate } from './ResourceClassAggregate.js';
import type { FlexibilityLedgerTx } from './FlexibilityLedgerTx.js';
import type { MioFlowClaim } from './MioFlowClaim.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace FlexibilityAsset {
  export type PropertyKeys =
    | 'aggregateId'
    | 'assetId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'durationMin'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'name'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'resourceClass'
    | 'responseTimeMin'
    | 'shiftableKw'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assets: ResourceClassAggregate.ObjectSet;
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly flowClaims: MioFlowClaim.ObjectSet;
    readonly ledgerTransactions: FlexibilityLedgerTx.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregateId'
     */
    readonly aggregateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssetId'
     */
    readonly assetId: $PropType['string'];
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
     *   display name: 'DurationMin'
     */
    readonly durationMin: $PropType['double'] | undefined;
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
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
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
     *   display name: 'ResponseTimeMin'
     */
    readonly responseTimeMin: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftableKw'
     */
    readonly shiftableKw: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FlexibilityAsset, FlexibilityAsset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlexibilityAsset.Props = keyof FlexibilityAsset.Props,
  > = $Osdk.Instance<FlexibilityAsset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlexibilityAsset.Props = keyof FlexibilityAsset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlexibilityAsset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlexibilityAsset';
  primaryKeyApiName: 'assetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlexibilityAsset.ObjectSet;
    props: FlexibilityAsset.Props;
    linksType: FlexibilityAsset.Links;
    strictProps: FlexibilityAsset.StrictProps;
    requiredProps: 'assetId';
    apiName: 'FlexibilityAsset';
    description: 'A shiftable energy resource (battery, heat-pump, EV, cold-store, datacenter, industrial) scored for its ability to bend future energy flow in time.';
    displayName: 'Flexibility Asset';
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
      assets: $ObjectMetadata.Link<ResourceClassAggregate, true>;
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      flowClaims: $ObjectMetadata.Link<MioFlowClaim, true>;
      ledgerTransactions: $ObjectMetadata.Link<FlexibilityLedgerTx, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregateId'
       */
      aggregateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssetId'
       */
      assetId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'DurationMin'
       */
      durationMin: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ResponseTimeMin'
       */
      responseTimeMin: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftableKw'
       */
      shiftableKw: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.FlexibilityAsset';
    status: 'ACTIVE';
    titleProperty: 'assetId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlexibilityAsset = {
  type: 'object',
  apiName: 'FlexibilityAsset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlexibilityAsset',
  },
} satisfies FlexibilityAsset & { internalDoNotUseMetadata: { rid: string } } as FlexibilityAsset;
