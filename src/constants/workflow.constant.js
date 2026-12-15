export const WORKFLOW_NODES = {
  // Left — Developer input nodes
  CREATE_BRANCH: 'createBranch',
  WRITE_CODE: 'writeCode',
  FIX_BUG: 'fixBug',
  CREATE_BUG: 'createBug',
  SUBMIT_PR: 'submitPr',

  // Center — Code Review Engine (4 quadrants)
  PULL_REQUEST: 'pullRequest',
  ANH_TOI_REVIEW: 'anhToiReview',
  CODE_INSPECTION: 'codeInspection',
  APPROVAL_GATE: 'approvalGate',

  // Right — Branch 1: Rejected / Request Changes
  REQUEST_CHANGES: 'requestChanges',
  PR_REJECTED: 'prRejected',
  RETURN_TO_DEVELOPER: 'returnToDeveloper',
  FIX_CODE_PUSH: 'fixCodePush',

  // Right — Branch 2: Approved / Success (Green)
  APPROVED: 'approved',
  MERGE_PR: 'mergePr',
  DEPLOYED_COMPLETED: 'deployedCompleted'
}

export const WORKFLOW_BADGES = {
  CODE_PUSHED: 'codePushed',
  REVIEW_STARTED: 'reviewStarted',
  BUG_DETECTED: 'bugDetected',
  CHANGES_REQUESTED: 'changesRequested',
  FIX_AGAIN: 'fixAgain',
  PR_REOPENED: 'prReopened',
  APPROVAL_PENDING: 'approvalPending',
  FINALLY_MERGED: 'finallyMerged',
  REVIEW_AGAIN: 'reviewAgain'
}

export const REVIEW_ROUNDS = [
  { id: 1, key: 'round01', labelKey: 'rounds.round01', statusKey: 'rounds.status01' },
  { id: 2, key: 'round02', labelKey: 'rounds.round02', statusKey: 'rounds.status02' },
  { id: 3, key: 'round03', labelKey: 'rounds.round03', statusKey: 'rounds.status03' },
  { id: 4, key: 'round04', labelKey: 'rounds.round04', statusKey: 'rounds.status04' }
]

/**
 * Full automatic simulation sequence for a SINGLE Pull Request (PR #404)
 * looping through 4 review rounds before finally getting approved & merged.
 */
export const SIMULATION_STEPS = [
  // Initial coding phase
  {
    id: 'dev-init',
    round: 1,
    phase: 'developer',
    durationMs: 2200,
    activeNodes: [
      WORKFLOW_NODES.CREATE_BRANCH,
      WORKFLOW_NODES.WRITE_CODE,
      WORKFLOW_NODES.CREATE_BUG
    ],
    activeEdges: ['branch-to-pr', 'write-to-pr', 'createBug-to-pr'],
    activeBadges: [WORKFLOW_BADGES.CODE_PUSHED],
    logKey: 'logs.devInit',
    tone: 'blue'
  },
  {
    id: 'submit-r1',
    round: 1,
    phase: 'submit',
    durationMs: 1800,
    activeNodes: [WORKFLOW_NODES.SUBMIT_PR, WORKFLOW_NODES.PULL_REQUEST],
    activeEdges: ['write-to-pr', 'pr-to-hub'],
    activeBadges: [WORKFLOW_BADGES.CODE_PUSHED, WORKFLOW_BADGES.REVIEW_STARTED],
    logKey: 'logs.submitR1',
    tone: 'blue'
  },
  // Round 1 — Review & Reject
  {
    id: 'review-r1',
    round: 1,
    phase: 'review',
    durationMs: 2300,
    activeNodes: [
      WORKFLOW_NODES.PULL_REQUEST,
      WORKFLOW_NODES.ANH_TOI_REVIEW,
      WORKFLOW_NODES.CODE_INSPECTION
    ],
    activeEdges: ['pr-to-hub'],
    activeBadges: [WORKFLOW_BADGES.REVIEW_STARTED],
    logKey: 'logs.reviewR1',
    tone: 'indigo'
  },
  {
    id: 'reject-r1',
    round: 1,
    phase: 'rejected',
    durationMs: 2200,
    activeNodes: [
      WORKFLOW_NODES.ANH_TOI_REVIEW,
      WORKFLOW_NODES.APPROVAL_GATE,
      WORKFLOW_NODES.REQUEST_CHANGES,
      WORKFLOW_NODES.PR_REJECTED
    ],
    activeEdges: ['hub-to-reject', 'reject-to-prRejected'],
    activeBadges: [WORKFLOW_BADGES.BUG_DETECTED, WORKFLOW_BADGES.CHANGES_REQUESTED],
    logKey: 'logs.rejectR1',
    tone: 'danger'
  },
  {
    id: 'loop-r1',
    round: 1,
    phase: 'loopback',
    durationMs: 2500,
    activeNodes: [
      WORKFLOW_NODES.RETURN_TO_DEVELOPER,
      WORKFLOW_NODES.FIX_CODE_PUSH,
      WORKFLOW_NODES.FIX_BUG,
      WORKFLOW_NODES.WRITE_CODE
    ],
    activeEdges: [
      'prRejected-to-return',
      'return-to-fixPush',
      'return-loop-main',
      'loop-to-write'
    ],
    activeBadges: [
      WORKFLOW_BADGES.CHANGES_REQUESTED,
      WORKFLOW_BADGES.FIX_AGAIN,
      WORKFLOW_BADGES.REVIEW_AGAIN
    ],
    completedFailedRound: 1,
    logKey: 'logs.loopR1',
    tone: 'warning'
  },

  // Round 2 — Reopen, Fix Bug, Create Another Bug, Review & Reject
  {
    id: 'submit-r2',
    round: 2,
    phase: 'submit',
    durationMs: 1900,
    activeNodes: [
      WORKFLOW_NODES.FIX_BUG,
      WORKFLOW_NODES.CREATE_BUG,
      WORKFLOW_NODES.SUBMIT_PR,
      WORKFLOW_NODES.PULL_REQUEST
    ],
    activeEdges: ['fixBug-to-pr', 'createBug-to-pr', 'pr-to-hub'],
    activeBadges: [WORKFLOW_BADGES.PR_REOPENED, WORKFLOW_BADGES.REVIEW_STARTED],
    logKey: 'logs.submitR2',
    tone: 'blue'
  },
  {
    id: 'review-r2',
    round: 2,
    phase: 'review',
    durationMs: 2200,
    activeNodes: [
      WORKFLOW_NODES.ANH_TOI_REVIEW,
      WORKFLOW_NODES.CODE_INSPECTION,
      WORKFLOW_NODES.APPROVAL_GATE
    ],
    activeEdges: ['pr-to-hub'],
    activeBadges: [WORKFLOW_BADGES.REVIEW_STARTED, WORKFLOW_BADGES.BUG_DETECTED],
    logKey: 'logs.reviewR2',
    tone: 'indigo'
  },
  {
    id: 'reject-r2',
    round: 2,
    phase: 'rejected',
    durationMs: 2100,
    activeNodes: [
      WORKFLOW_NODES.REQUEST_CHANGES,
      WORKFLOW_NODES.PR_REJECTED,
      WORKFLOW_NODES.RETURN_TO_DEVELOPER
    ],
    activeEdges: ['hub-to-reject', 'reject-to-prRejected', 'prRejected-to-return'],
    activeBadges: [WORKFLOW_BADGES.BUG_DETECTED, WORKFLOW_BADGES.CHANGES_REQUESTED],
    logKey: 'logs.rejectR2',
    tone: 'danger'
  },
  {
    id: 'loop-r2',
    round: 2,
    phase: 'loopback',
    durationMs: 2400,
    activeNodes: [
      WORKFLOW_NODES.RETURN_TO_DEVELOPER,
      WORKFLOW_NODES.FIX_CODE_PUSH,
      WORKFLOW_NODES.WRITE_CODE,
      WORKFLOW_NODES.FIX_BUG
    ],
    activeEdges: ['return-to-fixPush', 'return-loop-main', 'loop-to-write', 'loop-to-submit'],
    activeBadges: [
      WORKFLOW_BADGES.CHANGES_REQUESTED,
      WORKFLOW_BADGES.FIX_AGAIN,
      WORKFLOW_BADGES.REVIEW_AGAIN
    ],
    completedFailedRound: 2,
    logKey: 'logs.loopR2',
    tone: 'warning'
  },

  // Round 3 — Reopen, Nitpicks, Review & Reject again
  {
    id: 'submit-r3',
    round: 3,
    phase: 'submit',
    durationMs: 1900,
    activeNodes: [
      WORKFLOW_NODES.WRITE_CODE,
      WORKFLOW_NODES.FIX_BUG,
      WORKFLOW_NODES.SUBMIT_PR,
      WORKFLOW_NODES.PULL_REQUEST
    ],
    activeEdges: ['write-to-pr', 'fixBug-to-pr', 'pr-to-hub'],
    activeBadges: [WORKFLOW_BADGES.PR_REOPENED, WORKFLOW_BADGES.CODE_PUSHED],
    logKey: 'logs.submitR3',
    tone: 'blue'
  },
  {
    id: 'review-r3',
    round: 3,
    phase: 'review',
    durationMs: 2200,
    activeNodes: [
      WORKFLOW_NODES.ANH_TOI_REVIEW,
      WORKFLOW_NODES.CODE_INSPECTION,
      WORKFLOW_NODES.APPROVAL_GATE
    ],
    activeEdges: ['pr-to-hub'],
    activeBadges: [WORKFLOW_BADGES.REVIEW_STARTED],
    logKey: 'logs.reviewR3',
    tone: 'indigo'
  },
  {
    id: 'loop-r3',
    round: 3,
    phase: 'loopback',
    durationMs: 2500,
    activeNodes: [
      WORKFLOW_NODES.REQUEST_CHANGES,
      WORKFLOW_NODES.PR_REJECTED,
      WORKFLOW_NODES.RETURN_TO_DEVELOPER,
      WORKFLOW_NODES.FIX_CODE_PUSH
    ],
    activeEdges: [
      'hub-to-reject',
      'reject-to-prRejected',
      'prRejected-to-return',
      'return-to-fixPush',
      'return-loop-main',
      'loop-to-submit'
    ],
    activeBadges: [
      WORKFLOW_BADGES.CHANGES_REQUESTED,
      WORKFLOW_BADGES.FIX_AGAIN,
      WORKFLOW_BADGES.REVIEW_AGAIN
    ],
    completedFailedRound: 3,
    logKey: 'logs.loopR3',
    tone: 'warning'
  },

  // Round 4 — Final Push, Approval Pending, Finally Approved & Merged!
  {
    id: 'submit-r4',
    round: 4,
    phase: 'submit',
    durationMs: 1900,
    activeNodes: [
      WORKFLOW_NODES.FIX_BUG,
      WORKFLOW_NODES.SUBMIT_PR,
      WORKFLOW_NODES.PULL_REQUEST
    ],
    activeEdges: ['fixBug-to-pr', 'pr-to-hub'],
    activeBadges: [WORKFLOW_BADGES.PR_REOPENED, WORKFLOW_BADGES.REVIEW_STARTED],
    logKey: 'logs.submitR4',
    tone: 'blue'
  },
  {
    id: 'approval-pending-r4',
    round: 4,
    phase: 'pending',
    durationMs: 2400,
    activeNodes: [
      WORKFLOW_NODES.ANH_TOI_REVIEW,
      WORKFLOW_NODES.CODE_INSPECTION,
      WORKFLOW_NODES.APPROVAL_GATE
    ],
    activeEdges: ['pr-to-hub', 'hub-to-approved'],
    activeBadges: [WORKFLOW_BADGES.APPROVAL_PENDING],
    logKey: 'logs.pendingR4',
    tone: 'indigo'
  },
  {
    id: 'approved-r4',
    round: 4,
    phase: 'approved',
    durationMs: 2200,
    activeNodes: [
      WORKFLOW_NODES.APPROVAL_GATE,
      WORKFLOW_NODES.APPROVED,
      WORKFLOW_NODES.MERGE_PR
    ],
    activeEdges: ['hub-to-approved', 'approved-to-merge'],
    activeBadges: [WORKFLOW_BADGES.FINALLY_MERGED],
    logKey: 'logs.approvedR4',
    tone: 'success'
  },
  {
    id: 'deployed-r4',
    round: 4,
    phase: 'deployed',
    durationMs: 3200,
    activeNodes: [
      WORKFLOW_NODES.APPROVED,
      WORKFLOW_NODES.MERGE_PR,
      WORKFLOW_NODES.DEPLOYED_COMPLETED
    ],
    activeEdges: ['hub-to-approved', 'approved-to-merge', 'merge-to-deploy'],
    activeBadges: [WORKFLOW_BADGES.FINALLY_MERGED],
    completedSuccess: true,
    logKey: 'logs.deployedR4',
    tone: 'success'
  }
]
