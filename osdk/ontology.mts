import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5169 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceEngagement = defineObject({
  apiName: "ServiceEngagement",
  displayName: "Service Engagement",
  pluralDisplayName: "Service Engagements",
  description: "A booked personal services engagement between the practice and a patron, tracking scope, schedule, and consent state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patronName: str(),
    serviceCategory: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    consentObtained: bool(),
    engagementFee: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSanitationTask = defineObject({
  apiName: "SanitationTask",
  displayName: "Sanitation Task",
  pluralDisplayName: "Sanitation Tasks",
  description: "A discrete equipment sanitation or cleanup task assigned to the service-support robot during an engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskType: str(),
    equipmentId: str(),
    robotAssigned: bool(),
    startedAt: ts(),
    completedAt: ts(),
    qualityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyInventoryItem = defineObject({
  apiName: "SupplyInventoryItem",
  displayName: "Supply Inventory Item",
  pluralDisplayName: "Supply Inventory Items",
  description: "A consumable or reusable supply item tracked in the practice inventory for service delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    quantityOnHand: int(),
    reorderThreshold: int(),
    unitCost: dbl(),
    lastRestockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApprovalRecord = defineObject({
  apiName: "GovernorApprovalRecord",
  displayName: "Governor Approval Record",
  pluralDisplayName: "Governor Approval Records",
  description: "An immutable audit entry recording a governor decision on a proposed action, including sign-off status and rationale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionProposalId: str(),
    decisionStatus: str(),
    riskLevel: str(),
    humanSignOffRequired: bool(),
    decidedAt: ts(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatronConsentRecord = defineObject({
  apiName: "PatronConsentRecord",
  displayName: "Patron Consent Record",
  pluralDisplayName: "Patron Consent Records",
  description: "A consent artifact capturing a patron's agreement to specific service terms, data handling, and health disclosures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patronId: str(),
    consentScope: str(),
    signedAt: ts(),
    revokedAt: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotActionProposal = defineObject({
  apiName: "RobotActionProposal",
  displayName: "Robot Action Proposal",
  pluralDisplayName: "Robot Action Proposals",
  description: "A proposed physical action by the service-support robot that requires governor gating before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedActionType: str(),
    targetEquipmentId: str(),
    riskClassification: str(),
    submittedAt: ts(),
    executionAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementSanitationTasks = defineLink({
  apiName: "engagementSanitationTasks",
  one: {
    object: objServiceEngagement,
    metadata: {
      apiName: "sanitationTasks",
      displayName: "sanitationTasks",
      pluralDisplayName: "sanitationTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanitationTask,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementConsentRecords = defineLink({
  apiName: "engagementConsentRecords",
  one: {
    object: objServiceEngagement,
    metadata: {
      apiName: "consentRecords",
      displayName: "consentRecords",
      pluralDisplayName: "consentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatronConsentRecord,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSanitationTaskSupplyItems = defineLink({
  apiName: "sanitationTaskSupplyItems",
  one: {
    object: objSanitationTask,
    metadata: {
      apiName: "supplyItems",
      displayName: "supplyItems",
      pluralDisplayName: "supplyItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyInventoryItem,
    metadata: {
      apiName: "sanitationTask",
      displayName: "sanitationTask",
      pluralDisplayName: "sanitationTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotProposalGovernorApprovals = defineLink({
  apiName: "robotProposalGovernorApprovals",
  one: {
    object: objRobotActionProposal,
    metadata: {
      apiName: "governorApprovals",
      displayName: "governorApprovals",
      pluralDisplayName: "governorApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorApprovalRecord,
    metadata: {
      apiName: "robotProposal",
      displayName: "robotProposal",
      pluralDisplayName: "robotProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementRobotProposals = defineLink({
  apiName: "engagementRobotProposals",
  one: {
    object: objServiceEngagement,
    metadata: {
      apiName: "robotProposals",
      displayName: "robotProposals",
      pluralDisplayName: "robotProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotActionProposal,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAuthorizeSanitationTask = defineCreateObjectAction({
  objectType: objSanitationTask,
  apiName: "authorize-sanitation-task",
  displayName: "Authorize Sanitation Task",
  description: "Authorizes a sanitation task for robot execution after governor approval is confirmed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    equipmentId: reqStr(),
    robotAssigned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPatronConsent = defineCreateObjectAction({
  objectType: objPatronConsentRecord,
  apiName: "record-patron-consent",
  displayName: "Record Patron Consent",
  description: "Records a new patron consent artifact with scope, signature timestamp, and data-handling terms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patronId: reqStr(),
    consentScope: reqStr(),
    signedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRobotActionProposal = defineCreateObjectAction({
  objectType: objRobotActionProposal,
  apiName: "submit-robot-action-proposal",
  displayName: "Submit Robot Action Proposal",
  description: "Submits a proposed robot action to the Personal Services Governor for risk classification and gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedActionType: reqStr(),
    targetEquipmentId: reqStr(),
    riskClassification: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReplenishSupplyInventory = defineCreateObjectAction({
  objectType: objSupplyInventoryItem,
  apiName: "replenish-supply-inventory",
  displayName: "Replenish Supply Inventory",
  description: "Updates stock levels and restock timestamp for a supply inventory item when quantity falls below threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    quantityOnHand: reqInt(),
    reorderThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseServiceEngagement = defineCreateObjectAction({
  objectType: objServiceEngagement,
  apiName: "close-service-engagement",
  displayName: "Close Service Engagement",
  description: "Marks a service engagement as completed, triggering final audit review and consent retention checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patronName: reqStr(),
    serviceCategory: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
