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

export namespace MioFlowClaim {
  export type PropertyKeys =
    | 'additionality'
    | 'assetId'
    | 'baselineMethod'
    | 'cash'
    | 'claimId'
    | 'doubleCountKey'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'flowClass'
    | 'leakage'
    | 'measurementSource'
    | 'name'
    | 'orderDeltaKwh'
    | 'preparedAt'
    | 'rewardMechanism'
    | 'sourceActor'
    | 'status'
    | 'validationDigest';

  export interface Links {
    readonly asset: $SingleLinkAccessor<FlexibilityAsset>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Additionality'
     */
    readonly additionality: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssetId'
     */
    readonly assetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BaselineMethod'
     */
    readonly baselineMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Cash'
     */
    readonly cash: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DoubleCountKey'
     */
    readonly doubleCountKey: $PropType['string'] | undefined;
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
     *   display name: 'FlowClass'
     */
    readonly flowClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Leakage'
     */
    readonly leakage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementSource'
     */
    readonly measurementSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderDeltaKwh'
     */
    readonly orderDeltaKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PreparedAt'
     */
    readonly preparedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RewardMechanism'
     */
    readonly rewardMechanism: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceActor'
     */
    readonly sourceActor: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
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
    description: undefined;
    displayName: 'Mio Flow Claim';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      asset: $ObjectMetadata.Link<FlexibilityAsset, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'claimId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Additionality'
       */
      additionality: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssetId'
       */
      assetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BaselineMethod'
       */
      baselineMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Cash'
       */
      cash: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DoubleCountKey'
       */
      doubleCountKey: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FlowClass'
       */
      flowClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Leakage'
       */
      leakage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementSource'
       */
      measurementSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderDeltaKwh'
       */
      orderDeltaKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreparedAt'
       */
      preparedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RewardMechanism'
       */
      rewardMechanism: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceActor'
       */
      sourceActor: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MioFlowClaim';
    status: 'ACTIVE';
    titleProperty: 'name';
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
