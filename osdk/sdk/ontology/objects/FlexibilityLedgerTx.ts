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

export namespace FlexibilityLedgerTx {
  export type PropertyKeys =
    | 'assetId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'direction'
    | 'egressPermitted'
    | 'executionMode'
    | 'flexValueDelta'
    | 'gateCheck'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'shiftHours'
    | 'shiftKw'
    | 'txId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly asset: $SingleLinkAccessor<FlexibilityAsset>;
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
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Direction'
     */
    readonly direction: $PropType['string'] | undefined;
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
     *   display name: 'FlexValueDelta'
     */
    readonly flexValueDelta: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateCheck'
     */
    readonly gateCheck: $PropType['string'] | undefined;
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
     *   display name: 'ShiftHours'
     */
    readonly shiftHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftKw'
     */
    readonly shiftKw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TxId'
     */
    readonly txId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<FlexibilityLedgerTx, FlexibilityLedgerTx.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlexibilityLedgerTx.Props = keyof FlexibilityLedgerTx.Props,
  > = $Osdk.Instance<FlexibilityLedgerTx, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlexibilityLedgerTx.Props = keyof FlexibilityLedgerTx.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlexibilityLedgerTx extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlexibilityLedgerTx';
  primaryKeyApiName: 'txId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlexibilityLedgerTx.ObjectSet;
    props: FlexibilityLedgerTx.Props;
    linksType: FlexibilityLedgerTx.Links;
    strictProps: FlexibilityLedgerTx.StrictProps;
    requiredProps: 'txId';
    apiName: 'FlexibilityLedgerTx';
    description: 'An immutable ledger entry recording a flexibility adjustment — a shift in energy draw commitment for an asset.';
    displayName: 'Flexibility Ledger Transaction';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'txId';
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
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Direction'
       */
      direction: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FlexValueDelta'
       */
      flexValueDelta: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateCheck'
       */
      gateCheck: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ShiftHours'
       */
      shiftHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftKw'
       */
      shiftKw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TxId'
       */
      txId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.FlexibilityLedgerTx';
    status: 'ACTIVE';
    titleProperty: 'txId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlexibilityLedgerTx = {
  type: 'object',
  apiName: 'FlexibilityLedgerTx',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'txId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlexibilityLedgerTx',
  },
} satisfies FlexibilityLedgerTx & { internalDoNotUseMetadata: { rid: string } } as FlexibilityLedgerTx;
