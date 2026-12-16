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
      nullable: true;
      type: 'integer';
    };
    assetId: {
      displayName: 'AssetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    avgFlexValue: {
      displayName: 'AvgFlexValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    fastFlexCount: {
      displayName: 'FastFlexCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    resourceClass: {
      displayName: 'ResourceClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCapacityKwh: {
      displayName: 'TotalCapacityKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalShiftableKw: {
      displayName: 'TotalShiftableKw';
      multiplicity: false;
      nullable: false;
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
   * Recompute aggregate metrics for a resource class, including total capacity, tier distribution, and composite aggregate score.
   */
  export interface Params {
    readonly aggregateId: ActionParam.PrimitiveType<'string'>;

    readonly assetCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly assetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly avgFlexValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fastFlexCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resourceClass: ActionParam.PrimitiveType<'string'>;

    readonly totalCapacityKwh: ActionParam.PrimitiveType<'double'>;

    readonly totalShiftableKw: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute aggregate metrics for a resource class, including total capacity, tier distribution, and composite aggregate score.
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
 * Recompute aggregate metrics for a resource class, including total capacity, tier distribution, and composite aggregate score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aggregateId
 * @param {ActionParam.PrimitiveType<"integer">} [assetCount]
 * @param {ActionParam.PrimitiveType<"string">} [assetId]
 * @param {ActionParam.PrimitiveType<"double">} [avgFlexValue]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [fastFlexCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} resourceClass
 * @param {ActionParam.PrimitiveType<"double">} totalCapacityKwh
 * @param {ActionParam.PrimitiveType<"double">} totalShiftableKw
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeClassAggregate extends ActionDefinition<computeClassAggregate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeClassAggregate';
    description: 'Recompute aggregate metrics for a resource class, including total capacity, tier distribution, and composite aggregate score.';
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
