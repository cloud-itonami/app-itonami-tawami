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
    advanceWindowH: {
      displayName: 'AdvanceWindowH';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    availability: {
      displayName: 'Availability';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bestUse: {
      displayName: 'BestUse';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deferWindowH: {
      displayName: 'DeferWindowH';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    dryRunVerified: {
      displayName: 'DryRunVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    durationMin: {
      displayName: 'DurationMin';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    energyCapacityKwh: {
      displayName: 'EnergyCapacityKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flexValue: {
      displayName: 'FlexValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
      nullable: false;
      type: 'double';
    };
    responsiveness: {
      displayName: 'Responsiveness';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shiftability: {
      displayName: 'Shiftability';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shiftableKw: {
      displayName: 'ShiftableKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    source: {
      displayName: 'Source';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcing: {
      displayName: 'Sourcing';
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
    tier: {
      displayName: 'Tier';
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
   * Register an observation-only flexibility asset under Tawami charter gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).
   */
  export interface Params {
    readonly advanceWindowH: ActionParam.PrimitiveType<'double'>;

    readonly aggregateId: ActionParam.PrimitiveType<'string'>;

    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly availability: ActionParam.PrimitiveType<'double'>;

    readonly bestUse: ActionParam.PrimitiveType<'string'>;

    readonly deferWindowH: ActionParam.PrimitiveType<'double'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly durationMin: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly energyCapacityKwh: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flexValue: ActionParam.PrimitiveType<'double'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly resourceClass: ActionParam.PrimitiveType<'string'>;

    readonly responseTimeMin: ActionParam.PrimitiveType<'double'>;

    readonly responsiveness: ActionParam.PrimitiveType<'double'>;

    readonly shiftability: ActionParam.PrimitiveType<'double'>;

    readonly shiftableKw: ActionParam.PrimitiveType<'double'>;

    readonly source: ActionParam.PrimitiveType<'string'>;

    readonly sourcing: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly tier: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register an observation-only flexibility asset under Tawami charter gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).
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
 * Register an observation-only flexibility asset under Tawami charter gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).
 * @param {ActionParam.PrimitiveType<"double">} advanceWindowH
 * @param {ActionParam.PrimitiveType<"string">} aggregateId
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"double">} availability
 * @param {ActionParam.PrimitiveType<"string">} bestUse
 * @param {ActionParam.PrimitiveType<"double">} deferWindowH
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"double">} durationMin
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} energyCapacityKwh
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} flexValue
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"string">} resourceClass
 * @param {ActionParam.PrimitiveType<"double">} responseTimeMin
 * @param {ActionParam.PrimitiveType<"double">} responsiveness
 * @param {ActionParam.PrimitiveType<"double">} shiftability
 * @param {ActionParam.PrimitiveType<"double">} shiftableKw
 * @param {ActionParam.PrimitiveType<"string">} source
 * @param {ActionParam.PrimitiveType<"string">} sourcing
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} tier
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFlexibilityAsset extends ActionDefinition<registerFlexibilityAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFlexibilityAsset';
    description: 'Register an observation-only flexibility asset under Tawami charter gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).';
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
