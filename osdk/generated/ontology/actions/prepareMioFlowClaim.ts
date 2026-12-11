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
    additionality: {
      displayName: 'Additionality';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    assetId: {
      displayName: 'AssetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    baselineMethod: {
      displayName: 'BaselineMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cash: {
      displayName: 'Cash';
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
    doubleCountKey: {
      displayName: 'DoubleCountKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dryRunVerified: {
      displayName: 'DryRunVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    leakage: {
      displayName: 'Leakage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementSource: {
      displayName: 'MeasurementSource';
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
    orderDeltaKwh: {
      displayName: 'OrderDeltaKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    preparedAt: {
      displayName: 'PreparedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rewardMechanism: {
      displayName: 'RewardMechanism';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceActor: {
      displayName: 'SourceActor';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Prepare a non-monetary (cash === 0) moyai reciprocity flow-improvement claim for the mio verification backbone (G5, R1 seam).
   */
  export interface Params {
    readonly additionality: ActionParam.PrimitiveType<'double'>;

    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly baselineMethod: ActionParam.PrimitiveType<'string'>;

    readonly cash: ActionParam.PrimitiveType<'double'>;

    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly doubleCountKey: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowClass: ActionParam.PrimitiveType<'string'>;

    readonly leakage: ActionParam.PrimitiveType<'double'>;

    readonly measurementSource: ActionParam.PrimitiveType<'string'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly orderDeltaKwh: ActionParam.PrimitiveType<'double'>;

    readonly preparedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly rewardMechanism: ActionParam.PrimitiveType<'string'>;

    readonly sourceActor: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Prepare a non-monetary (cash === 0) moyai reciprocity flow-improvement claim for the mio verification backbone (G5, R1 seam).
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
 * Prepare a non-monetary (cash === 0) moyai reciprocity flow-improvement claim for the mio verification backbone (G5, R1 seam).
 * @param {ActionParam.PrimitiveType<"double">} additionality
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"string">} baselineMethod
 * @param {ActionParam.PrimitiveType<"double">} cash
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"string">} doubleCountKey
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flowClass
 * @param {ActionParam.PrimitiveType<"double">} leakage
 * @param {ActionParam.PrimitiveType<"string">} measurementSource
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"double">} orderDeltaKwh
 * @param {ActionParam.PrimitiveType<"timestamp">} preparedAt
 * @param {ActionParam.PrimitiveType<"string">} rewardMechanism
 * @param {ActionParam.PrimitiveType<"string">} sourceActor
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface prepareMioFlowClaim extends ActionDefinition<prepareMioFlowClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'prepareMioFlowClaim';
    description: 'Prepare a non-monetary (cash === 0) moyai reciprocity flow-improvement claim for the mio verification backbone (G5, R1 seam).';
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
