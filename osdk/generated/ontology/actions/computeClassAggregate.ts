import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeClassAggregate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateId: {
      displayName: 'AggregateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assetCount: {
      displayName: 'AssetCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    bestUse: {
      displayName: 'BestUse';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    coverageGap: {
      displayName: 'CoverageGap';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    meanResponsiveness: {
      displayName: 'MeanResponsiveness';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    resourceClass: {
      displayName: 'ResourceClass';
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
    targetAssetCount: {
      displayName: 'TargetAssetCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalFlexValue: {
      displayName: 'TotalFlexValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Compute aggregate-first resource-class flexibility totals (G2 aggregate-only, zero per-person profiles).
   */
  export interface Params {
    readonly aggregateId: ActionParam.PrimitiveType<'string'>;

    readonly assetCount: ActionParam.PrimitiveType<'integer'>;

    readonly bestUse: ActionParam.PrimitiveType<'string'>;

    readonly computedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly coverageGap: ActionParam.PrimitiveType<'integer'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly meanResponsiveness: ActionParam.PrimitiveType<'double'>;

    readonly resourceClass: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly targetAssetCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalFlexValue: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute aggregate-first resource-class flexibility totals (G2 aggregate-only, zero per-person profiles).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeClassAggregate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeClassAggregate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compute aggregate-first resource-class flexibility totals (G2 aggregate-only, zero per-person profiles).
 * @param {ActionParam.PrimitiveType<"string">} aggregateId
 * @param {ActionParam.PrimitiveType<"integer">} assetCount
 * @param {ActionParam.PrimitiveType<"string">} bestUse
 * @param {ActionParam.PrimitiveType<"timestamp">} computedAt
 * @param {ActionParam.PrimitiveType<"integer">} coverageGap
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} meanResponsiveness
 * @param {ActionParam.PrimitiveType<"string">} resourceClass
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"integer">} targetAssetCount
 * @param {ActionParam.PrimitiveType<"double">} totalFlexValue
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeClassAggregate extends ActionDefinition<computeClassAggregate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeClassAggregate';
    description: 'Compute aggregate-first resource-class flexibility totals (G2 aggregate-only, zero per-person profiles).';
    displayName: 'Compute Class Aggregate';
    modifiedEntities: {
      ResourceClassAggregate: {
        created: true;
        modified: false;
      };
    };
    parameters: computeClassAggregate.ParamsDefinition;
    rid: 'ri.action.compute-class-aggregate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-class-aggregate';

    signatures: computeClassAggregate.Signatures;
  };
  apiName: 'computeClassAggregate';
  type: 'action';
  unsanitizedApiName: 'compute-class-aggregate';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeClassAggregate: computeClassAggregate = {
  apiName: 'computeClassAggregate',
  type: 'action',
  unsanitizedApiName: 'compute-class-aggregate',
  osdkMetadata: $osdkMetadata,
};
