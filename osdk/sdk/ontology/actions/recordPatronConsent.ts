import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPatronConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentScope: {
      displayName: 'ConsentScope';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    patronId: {
      displayName: 'PatronId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Records a new patron consent artifact with scope, signature timestamp, and data-handling terms.
   */
  export interface Params {
    readonly consentScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly patronId: ActionParam.PrimitiveType<'string'>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly signedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new patron consent artifact with scope, signature timestamp, and data-handling terms.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPatronConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPatronConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new patron consent artifact with scope, signature timestamp, and data-handling terms.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} patronId
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} signedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPatronConsent extends ActionDefinition<recordPatronConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPatronConsent';
    description: 'Records a new patron consent artifact with scope, signature timestamp, and data-handling terms.';
    displayName: 'Record Patron Consent';
    modifiedEntities: {
      PatronConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPatronConsent.ParamsDefinition;
    rid: 'ri.action.record-patron-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-patron-consent';

    signatures: recordPatronConsent.Signatures;
  };
  apiName: 'recordPatronConsent';
  type: 'action';
  unsanitizedApiName: 'record-patron-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPatronConsent: recordPatronConsent = {
  apiName: 'recordPatronConsent',
  type: 'action',
  unsanitizedApiName: 'record-patron-consent',
  osdkMetadata: $osdkMetadata,
};
