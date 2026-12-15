export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5169" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-516-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.personalservicespractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5169" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Personal Services Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent personal services practice where a service-support robot performs supply setup and equipment sanitation under actor-proposed actions and human oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/personal-services-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceEngagement": "entityId",
  "SanitationTask": "entityId",
  "SupplyInventoryItem": "entityId",
  "GovernorApprovalRecord": "entityId",
  "PatronConsentRecord": "entityId",
  "RobotActionProposal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "authorize-sanitation-task": {
    "objectType": "SanitationTask",
    "primaryKey": "entityId"
  },
  "record-patron-consent": {
    "objectType": "PatronConsentRecord",
    "primaryKey": "entityId"
  },
  "submit-robot-action-proposal": {
    "objectType": "RobotActionProposal",
    "primaryKey": "entityId"
  },
  "replenish-supply-inventory": {
    "objectType": "SupplyInventoryItem",
    "primaryKey": "entityId"
  },
  "close-service-engagement": {
    "objectType": "ServiceEngagement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
