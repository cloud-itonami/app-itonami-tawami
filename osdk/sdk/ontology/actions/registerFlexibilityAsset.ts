import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFlexibilityAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateId: {
      displayName: 'AggregateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assetId: {
      displayName: 'AssetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMin: {
      displayName: 'DurationMin';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resourceClass: {
      displayName: 'ResourceClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseTimeMin: {
      displayName: 'ResponseTimeMin';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    shiftableKw: {
      displayName: 'ShiftableKw';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new shiftable energy resource as a flexibility asset, computing initial flex-value and assigning tier and best-use mio flow-class.
   */
  export interface Params {
    readonly aggregateId: ActionParam.PrimitiveType<'string'>;

    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMin?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resourceClass: ActionParam.PrimitiveType<'string'>;

    readonly responseTimeMin?: ActionParam.PrimitiveType<'double'> | null;

    readonly shiftableKw?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new shiftable energy resource as a flexibility asset, computing initial flex-value and assigning tier and best-use mio flow-class.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFlexibilityAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFlexibilityAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new shiftable energy resource as a flexibility asset, computing initial flex-value and assigning tier and best-use mio flow-class.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aggregateId
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [durationMin]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} resourceClass
 * @param {ActionParam.PrimitiveType<"double">} [responseTimeMin]
 * @param {ActionParam.PrimitiveType<"double">} [shiftableKw]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFlexibilityAsset extends ActionDefinition<registerFlexibilityAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFlexibilityAsset';
    description: 'Register a new shiftable energy resource as a flexibility asset, computing initial flex-value and assigning tier and best-use mio flow-class.';
    displayName: 'Register Flexibility Asset';
    modifiedEntities: {
      FlexibilityAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFlexibilityAsset.ParamsDefinition;
    rid: 'ri.action.register-flexibility-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-flexibility-asset';

    signatures: registerFlexibilityAsset.Signatures;
  };
  apiName: 'registerFlexibilityAsset';
  type: 'action';
  unsanitizedApiName: 'register-flexibility-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFlexibilityAsset: registerFlexibilityAsset = {
  apiName: 'registerFlexibilityAsset',
  type: 'action',
  unsanitizedApiName: 'register-flexibility-asset',
  osdkMetadata: $osdkMetadata,
};
