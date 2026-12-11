import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace TawamiBuildVerification {
  export type PropertyKeys =
    | 'cljkSuitesPassed'
    | 'cljsTextPinSha256'
    | 'consentCssSha256'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'executionPlane'
    | 'noServerKeyVerified'
    | 'packageId'
    | 'runtimePinSha256'
    | 'sdkSha256'
    | 'status'
    | 'validationDigest'
    | 'verificationId'
    | 'verifiedAt'
    | 'version'
    | 'zeroShellAndMjsVerified';

  export type Links = {};

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CljkSuitesPassed'
     */
    readonly cljkSuitesPassed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CljsTextPinSha256'
     */
    readonly cljsTextPinSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentCssSha256'
     */
    readonly consentCssSha256: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionPlane'
     */
    readonly executionPlane: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoServerKeyVerified'
     */
    readonly noServerKeyVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackageId'
     */
    readonly packageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuntimePinSha256'
     */
    readonly runtimePinSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SdkSha256'
     */
    readonly sdkSha256: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationId'
     */
    readonly verificationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Version'
     */
    readonly version: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ZeroShellAndMjsVerified'
     */
    readonly zeroShellAndMjsVerified: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TawamiBuildVerification, TawamiBuildVerification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TawamiBuildVerification.Props = keyof TawamiBuildVerification.Props,
  > = $Osdk.Instance<TawamiBuildVerification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TawamiBuildVerification.Props = keyof TawamiBuildVerification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TawamiBuildVerification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TawamiBuildVerification';
  primaryKeyApiName: 'verificationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TawamiBuildVerification.ObjectSet;
    props: TawamiBuildVerification.Props;
    linksType: TawamiBuildVerification.Links;
    strictProps: TawamiBuildVerification.StrictProps;
    requiredProps: 'verificationId';
    apiName: 'TawamiBuildVerification';
    description: undefined;
    displayName: 'Tawami Build Verification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {};
    pluralDisplayName: '';
    primaryKeyApiName: 'verificationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CljkSuitesPassed'
       */
      cljkSuitesPassed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CljsTextPinSha256'
       */
      cljsTextPinSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentCssSha256'
       */
      consentCssSha256: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionPlane'
       */
      executionPlane: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoServerKeyVerified'
       */
      noServerKeyVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackageId'
       */
      packageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuntimePinSha256'
       */
      runtimePinSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SdkSha256'
       */
      sdkSha256: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationId'
       */
      verificationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Version'
       */
      version: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ZeroShellAndMjsVerified'
       */
      zeroShellAndMjsVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.TawamiBuildVerification';
    status: 'ACTIVE';
    titleProperty: 'packageId';
    type: 'object';
    visibility: undefined;
  };
}

export const TawamiBuildVerification = {
  type: 'object',
  apiName: 'TawamiBuildVerification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verificationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TawamiBuildVerification',
  },
} satisfies TawamiBuildVerification & { internalDoNotUseMetadata: { rid: string } } as TawamiBuildVerification;
