import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace prepareMioFlowClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    claimedAt: {
      displayName: 'ClaimedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    claimedKwh: {
      displayName: 'ClaimedKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    flowClass: {
      displayName: 'FlowClass';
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
    rewardMechanism: {
      displayName: 'RewardMechanism';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Prepare a new mio flow-improvement claim (R1) for a flexibility asset that has been used, linking it to the mio verification backbone.
   */
  export interface Params {
    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly claimedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly claimedKwh: ActionParam.PrimitiveType<'double'>;

    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowClass: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rewardMechanism?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Prepare a new mio flow-improvement claim (R1) for a flexibility asset that has been used, linking it to the mio verification backbone.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: prepareMioFlowClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<prepareMioFlowClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Prepare a new mio flow-improvement claim (R1) for a flexibility asset that has been used, linking it to the mio verification backbone.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [claimedAt]
 * @param {ActionParam.PrimitiveType<"double">} claimedKwh
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flowClass
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [rewardMechanism]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface prepareMioFlowClaim extends ActionDefinition<prepareMioFlowClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'prepareMioFlowClaim';
    description: 'Prepare a new mio flow-improvement claim (R1) for a flexibility asset that has been used, linking it to the mio verification backbone.';
    displayName: 'Prepare Mio Flow Claim';
    modifiedEntities: {
      MioFlowClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: prepareMioFlowClaim.ParamsDefinition;
    rid: 'ri.action.prepare-mio-flow-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'prepare-mio-flow-claim';

    signatures: prepareMioFlowClaim.Signatures;
  };
  apiName: 'prepareMioFlowClaim';
  type: 'action';
  unsanitizedApiName: 'prepare-mio-flow-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const prepareMioFlowClaim: prepareMioFlowClaim = {
  apiName: 'prepareMioFlowClaim',
  type: 'action',
  unsanitizedApiName: 'prepare-mio-flow-claim',
  osdkMetadata: $osdkMetadata,
};
