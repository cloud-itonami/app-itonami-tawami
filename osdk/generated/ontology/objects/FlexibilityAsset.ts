import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ResourceClassAggregate } from './ResourceClassAggregate.js';
import type { FlexibilityLedgerTx } from './FlexibilityLedgerTx.js';
import type { MioFlowClaim } from './MioFlowClaim.js';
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
    | 'advanceWindowH'
    | 'aggregateId'
    | 'assetId'
    | 'availability'
    | 'bestUse'
    | 'deferWindowH'
    | 'dryRunVerified'
    | 'durationMin'
    | 'egressPermitted'
    | 'energyCapacityKwh'
    | 'executionMode'
    | 'flexValue'
    | 'name'
    | 'recordedAt'
    | 'resourceClass'
    | 'responseTimeMin'
    | 'responsiveness'
    | 'shiftability'
    | 'shiftableKw'
    | 'source'
    | 'sourcing'
    | 'status'
    | 'tier'
    | 'validationDigest';

  export interface Links {
    readonly classAggregate: $SingleLinkAccessor<ResourceClassAggregate>;
    readonly ledgerTxs: FlexibilityLedgerTx.ObjectSet;
    readonly mioClaims: MioFlowClaim.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvanceWindowH'
     */
    readonly advanceWindowH: $PropType['double'] | undefined;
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
     *   display name: 'Availability'
     */
    readonly availability: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BestUse'
     */
    readonly bestUse: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeferWindowH'
     */
    readonly deferWindowH: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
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
     *   display name: 'EnergyCapacityKwh'
     */
    readonly energyCapacityKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlexValue'
     */
    readonly flexValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'Responsiveness'
     */
    readonly responsiveness: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Shiftability'
     */
    readonly shiftability: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftableKw'
     */
    readonly shiftableKw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Source'
     */
    readonly source: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Sourcing'
     */
    readonly sourcing: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Tier'
     */
    readonly tier: $PropType['string'] | undefined;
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
    description: undefined;
    displayName: 'Flexibility Asset';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      classAggregate: $ObjectMetadata.Link<ResourceClassAggregate, false>;
      ledgerTxs: $ObjectMetadata.Link<FlexibilityLedgerTx, true>;
      mioClaims: $ObjectMetadata.Link<MioFlowClaim, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvanceWindowH'
       */
      advanceWindowH: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'Availability'
       */
      availability: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BestUse'
       */
      bestUse: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeferWindowH'
       */
      deferWindowH: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EnergyCapacityKwh'
       */
      energyCapacityKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlexValue'
       */
      flexValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'Responsiveness'
       */
      responsiveness: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Shiftability'
       */
      shiftability: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftableKw'
       */
      shiftableKw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Source'
       */
      source: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Sourcing'
       */
      sourcing: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Tier'
       */
      tier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FlexibilityAsset';
    status: 'ACTIVE';
    titleProperty: 'name';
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
