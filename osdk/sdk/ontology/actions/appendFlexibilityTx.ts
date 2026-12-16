import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendFlexibilityTx {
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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    direction: {
      displayName: 'Direction';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    flexValueDelta: {
      displayName: 'FlexValueDelta';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    gateCheck: {
      displayName: 'GateCheck';
      multiplicity: false;
      nullable: true;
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
    shiftHours: {
      displayName: 'ShiftHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    shiftKw: {
      displayName: 'ShiftKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    txId: {
      displayName: 'TxId';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Append an immutable ledger transaction recording a flexibility shift (advance or defer) for an asset, with gate checks applied.
   */
  export interface Params {
    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly direction: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flexValueDelta?: ActionParam.PrimitiveType<'double'> | null;

    readonly gateCheck?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shiftHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly shiftKw: ActionParam.PrimitiveType<'double'>;

    readonly txId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append an immutable ledger transaction recording a flexibility shift (advance or defer) for an asset, with gate checks applied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendFlexibilityTx.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendFlexibilityTx.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append an immutable ledger transaction recording a flexibility shift (advance or defer) for an asset, with gate checks applied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} direction
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [flexValueDelta]
 * @param {ActionParam.PrimitiveType<"string">} [gateCheck]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [shiftHours]
 * @param {ActionParam.PrimitiveType<"double">} shiftKw
 * @param {ActionParam.PrimitiveType<"string">} txId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendFlexibilityTx extends ActionDefinition<appendFlexibilityTx.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendFlexibilityTx';
    description: 'Append an immutable ledger transaction recording a flexibility shift (advance or defer) for an asset, with gate checks applied.';
    displayName: 'Append Flexibility Ledger Transaction';
    modifiedEntities: {
      FlexibilityLedgerTx: {
        created: true;
        modified: false;
      };
    };
    parameters: appendFlexibilityTx.ParamsDefinition;
    rid: 'ri.action.append-flexibility-tx';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-flexibility-tx';

    signatures: appendFlexibilityTx.Signatures;
  };
  apiName: 'appendFlexibilityTx';
  type: 'action';
  unsanitizedApiName: 'append-flexibility-tx';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendFlexibilityTx: appendFlexibilityTx = {
  apiName: 'appendFlexibilityTx',
  type: 'action',
  unsanitizedApiName: 'append-flexibility-tx',
  osdkMetadata: $osdkMetadata,
};
