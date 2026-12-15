import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeSanitationTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    equipmentId: {
      displayName: 'EquipmentId';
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
    qualityScore: {
      displayName: 'QualityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    robotAssigned: {
      displayName: 'RobotAssigned';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taskType: {
      displayName: 'TaskType';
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
   * Authorizes a sanitation task for robot execution after governor approval is confirmed.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly qualityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly robotAssigned: ActionParam.PrimitiveType<'boolean'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taskType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Authorizes a sanitation task for robot execution after governor approval is confirmed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeSanitationTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeSanitationTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Authorizes a sanitation task for robot execution after governor approval is confirmed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [qualityScore]
 * @param {ActionParam.PrimitiveType<"boolean">} robotAssigned
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} taskType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeSanitationTask extends ActionDefinition<authorizeSanitationTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeSanitationTask';
    description: 'Authorizes a sanitation task for robot execution after governor approval is confirmed.';
    displayName: 'Authorize Sanitation Task';
    modifiedEntities: {
      SanitationTask: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeSanitationTask.ParamsDefinition;
    rid: 'ri.action.authorize-sanitation-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-sanitation-task';

    signatures: authorizeSanitationTask.Signatures;
  };
  apiName: 'authorizeSanitationTask';
  type: 'action';
  unsanitizedApiName: 'authorize-sanitation-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeSanitationTask: authorizeSanitationTask = {
  apiName: 'authorizeSanitationTask',
  type: 'action',
  unsanitizedApiName: 'authorize-sanitation-task',
  osdkMetadata: $osdkMetadata,
};
