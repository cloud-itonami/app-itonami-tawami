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
    appendedAt: {
      displayName: 'AppendedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    asOf: {
      displayName: 'AsOf';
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
    datomCount: {
      displayName: 'DatomCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    datomsJson: {
      displayName: 'DatomsJson';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    derivedFlag: {
      displayName: 'DerivedFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    prevCid: {
      displayName: 'PrevCid';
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
    txCid: {
      displayName: 'TxCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    txId: {
      displayName: 'TxId';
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
   * Append a content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the flexibility ledger (G4).
   */
  export interface Params {
    readonly appendedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly asOf: ActionParam.PrimitiveType<'string'>;

    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly datomCount: ActionParam.PrimitiveType<'integer'>;

    readonly datomsJson: ActionParam.PrimitiveType<'string'>;

    readonly derivedFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly prevCid: ActionParam.PrimitiveType<'string'>;

    readonly sourcing: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly txCid: ActionParam.PrimitiveType<'string'>;

    readonly txId: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the flexibility ledger (G4).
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
 * Append a content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the flexibility ledger (G4).
 * @param {ActionParam.PrimitiveType<"timestamp">} appendedAt
 * @param {ActionParam.PrimitiveType<"string">} asOf
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"integer">} datomCount
 * @param {ActionParam.PrimitiveType<"string">} datomsJson
 * @param {ActionParam.PrimitiveType<"boolean">} derivedFlag
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} prevCid
 * @param {ActionParam.PrimitiveType<"string">} sourcing
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} txCid
 * @param {ActionParam.PrimitiveType<"string">} txId
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendFlexibilityTx extends ActionDefinition<appendFlexibilityTx.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendFlexibilityTx';
    description: 'Append a content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the flexibility ledger (G4).';
    displayName: 'Append Flexibility Tx';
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
