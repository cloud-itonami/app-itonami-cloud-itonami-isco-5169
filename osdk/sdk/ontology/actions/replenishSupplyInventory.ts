import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace replenishSupplyInventory {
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
    itemName: {
      displayName: 'ItemName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRestockedAt: {
      displayName: 'LastRestockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reorderThreshold: {
      displayName: 'ReorderThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unitCost: {
      displayName: 'UnitCost';
      multiplicity: false;
      nullable: true;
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
   * Updates stock levels and restock timestamp for a supply inventory item when quantity falls below threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemName: ActionParam.PrimitiveType<'string'>;

    readonly lastRestockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityOnHand: ActionParam.PrimitiveType<'integer'>;

    readonly reorderThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly unitCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates stock levels and restock timestamp for a supply inventory item when quantity falls below threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: replenishSupplyInventory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<replenishSupplyInventory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates stock levels and restock timestamp for a supply inventory item when quantity falls below threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockedAt]
 * @param {ActionParam.PrimitiveType<"integer">} quantityOnHand
 * @param {ActionParam.PrimitiveType<"integer">} reorderThreshold
 * @param {ActionParam.PrimitiveType<"double">} [unitCost]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface replenishSupplyInventory extends ActionDefinition<replenishSupplyInventory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'replenishSupplyInventory';
    description: 'Updates stock levels and restock timestamp for a supply inventory item when quantity falls below threshold.';
    displayName: 'Replenish Supply Inventory';
    modifiedEntities: {
      SupplyInventoryItem: {
        created: true;
        modified: false;
      };
    };
    parameters: replenishSupplyInventory.ParamsDefinition;
    rid: 'ri.action.replenish-supply-inventory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'replenish-supply-inventory';

    signatures: replenishSupplyInventory.Signatures;
  };
  apiName: 'replenishSupplyInventory';
  type: 'action';
  unsanitizedApiName: 'replenish-supply-inventory';
  osdkMetadata: typeof $osdkMetadata;
}

export const replenishSupplyInventory: replenishSupplyInventory = {
  apiName: 'replenishSupplyInventory',
  type: 'action',
  unsanitizedApiName: 'replenish-supply-inventory',
  osdkMetadata: $osdkMetadata,
};
