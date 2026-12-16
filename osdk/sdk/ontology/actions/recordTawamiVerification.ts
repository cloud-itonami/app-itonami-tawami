import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTawamiVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateId: {
      displayName: 'AggregateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    allGatesPassed: {
      displayName: 'AllGatesPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    buildDigest: {
      displayName: 'BuildDigest';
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
    claimId: {
      displayName: 'ClaimId';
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
    gateResults: {
      displayName: 'GateResults';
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
    ontologyValid: {
      displayName: 'OntologyValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    sdkGenerated: {
      displayName: 'SdkGenerated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Record a build verification result, checking all gates G1–G7 and ontology schema validity.
   */
  export interface Params {
    readonly aggregateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly allGatesPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly buildDigest: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateResults: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sdkGenerated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a build verification result, checking all gates G1–G7 and ontology schema validity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTawamiVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTawamiVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a build verification result, checking all gates G1–G7 and ontology schema validity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [aggregateId]
 * @param {ActionParam.PrimitiveType<"boolean">} allGatesPassed
 * @param {ActionParam.PrimitiveType<"string">} buildDigest
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateResults
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [ontologyValid]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [sdkGenerated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface recordTawamiVerification extends ActionDefinition<recordTawamiVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTawamiVerification';
    description: 'Record a build verification result, checking all gates G1–G7 and ontology schema validity.';
    displayName: 'Record Tawami Verification';
    modifiedEntities: {
      TawamiBuildVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTawamiVerification.ParamsDefinition;
    rid: 'ri.action.record-tawami-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-tawami-verification';

    signatures: recordTawamiVerification.Signatures;
  };
  apiName: 'recordTawamiVerification';
  type: 'action';
  unsanitizedApiName: 'record-tawami-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTawamiVerification: recordTawamiVerification = {
  apiName: 'recordTawamiVerification',
  type: 'action',
  unsanitizedApiName: 'record-tawami-verification',
  osdkMetadata: $osdkMetadata,
};
