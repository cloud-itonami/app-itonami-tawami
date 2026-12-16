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

export namespace MioFlowClaim {
  export type PropertyKeys =
    | 'assetId'
    | 'canonicalTargetId'
    | 'claimedAt'
    | 'claimedKwh'
    | 'claimId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flowClass'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'rewardMechanism'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus';

  export interface Links {
    readonly asset: $SingleLinkAccessor<FlexibilityAsset>;
    readonly buildVerifications: TawamiBuildVerification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetId'
     */
    readonly assetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimedAt'
     */
    readonly claimedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimedKwh'
     */
    readonly claimedKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'];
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
     *   display name: 'FlowClass'
     */
    readonly flowClass: $PropType['string'] | undefined;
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
     *   display name: 'RewardMechanism'
     */
    readonly rewardMechanism: $PropType['string'] | undefined;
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
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MioFlowClaim, MioFlowClaim.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MioFlowClaim.Props = keyof MioFlowClaim.Props,
  > = $Osdk.Instance<MioFlowClaim, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MioFlowClaim.Props = keyof MioFlowClaim.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MioFlowClaim extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MioFlowClaim';
  primaryKeyApiName: 'claimId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MioFlowClaim.ObjectSet;
    props: MioFlowClaim.Props;
    linksType: MioFlowClaim.Links;
    strictProps: MioFlowClaim.StrictProps;
    requiredProps: 'claimId';
    apiName: 'MioFlowClaim';
    description: 'A claim (R1) that a flexibility asset has been actually used, producing a mio flow-improvement record on the verification backbone.';
    displayName: 'Mio Flow Claim';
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
      asset: $ObjectMetadata.Link<FlexibilityAsset, false>;
      buildVerifications: $ObjectMetadata.Link<TawamiBuildVerification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'claimId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetId'
       */
      assetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimedAt'
       */
      claimedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimedKwh'
       */
      claimedKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'FlowClass'
       */
      flowClass: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RewardMechanism'
       */
      rewardMechanism: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MioFlowClaim';
    status: 'ACTIVE';
    titleProperty: 'claimId';
    type: 'object';
    visibility: undefined;
  };
}

export const MioFlowClaim = {
  type: 'object',
  apiName: 'MioFlowClaim',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'claimId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MioFlowClaim',
  },
} satisfies MioFlowClaim & { internalDoNotUseMetadata: { rid: string } } as MioFlowClaim;
