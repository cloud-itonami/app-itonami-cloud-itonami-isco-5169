import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitRobotActionProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionAuthorized: {
      displayName: 'ExecutionAuthorized';
      multiplicity: false;
      nullable: true;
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
    proposedActionType: {
      displayName: 'ProposedActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskClassification: {
      displayName: 'RiskClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetEquipmentId: {
      displayName: 'TargetEquipmentId';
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
   * Submits a proposed robot action to the Personal Services Governor for risk classification and gating.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposedActionType: ActionParam.PrimitiveType<'string'>;

    readonly riskClassification: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetEquipmentId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a proposed robot action to the Personal Services Governor for risk classification and gating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitRobotActionProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitRobotActionProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a proposed robot action to the Personal Services Governor for risk classification and gating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [executionAuthorized]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposedActionType
 * @param {ActionParam.PrimitiveType<"string">} riskClassification
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} targetEquipmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitRobotActionProposal extends ActionDefinition<submitRobotActionProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitRobotActionProposal';
    description: 'Submits a proposed robot action to the Personal Services Governor for risk classification and gating.';
    displayName: 'Submit Robot Action Proposal';
    modifiedEntities: {
      RobotActionProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitRobotActionProposal.ParamsDefinition;
    rid: 'ri.action.submit-robot-action-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-robot-action-proposal';

    signatures: submitRobotActionProposal.Signatures;
  };
  apiName: 'submitRobotActionProposal';
  type: 'action';
  unsanitizedApiName: 'submit-robot-action-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitRobotActionProposal: submitRobotActionProposal = {
  apiName: 'submitRobotActionProposal',
  type: 'action',
  unsanitizedApiName: 'submit-robot-action-proposal',
  osdkMetadata: $osdkMetadata,
};
