import { createCurvedPath, createHorizontalBezier } from '@/utils'

export const WORKFLOW_CANVAS = {
  WIDTH: 1360,
  HEIGHT: 588,
  COMPACT_BREAKPOINT: 1024
}

export const WORKFLOW_ROUND_POSITIONS = [
  { id: 1, x: 1126, y: 520 },
  { id: 2, x: 856, y: 520 },
  { id: 3, x: 586, y: 520 },
  { id: 4, x: 316, y: 520 }
]

export const buildWorkflowEdges = () => [
  // Left Developer inputs -> SUBMIT PULL REQUEST
  {
    id: 'branch-to-pr',
    d: createHorizontalBezier(216, 114, 286, 236, 0.56),
    tone: 'blue',
    marker: 'blue'
  },
  {
    id: 'write-to-pr',
    d: createHorizontalBezier(216, 198, 286, 242, 0.52),
    tone: 'blue',
    marker: 'blue'
  },
  {
    id: 'fixBug-to-pr',
    d: createHorizontalBezier(216, 282, 286, 250, 0.52),
    tone: 'blue',
    marker: 'blue'
  },
  {
    id: 'createBug-to-pr',
    d: createHorizontalBezier(216, 366, 286, 258, 0.56),
    tone: 'amber',
    marker: 'warning'
  },

  // SUBMIT PULL REQUEST -> Center Hub
  {
    id: 'pr-to-hub',
    d: createHorizontalBezier(478, 246, 542, 246, 0.5),
    tone: 'blue',
    marker: 'blue'
  },

  // Center Hub -> Branch 2: PASSED (Green)
  {
    id: 'hub-to-approved',
    d: createHorizontalBezier(794, 246, 888, 114, 0.52),
    tone: 'success',
    marker: 'success'
  },
  {
    id: 'approved-to-merge',
    d: createHorizontalBezier(1056, 114, 1106, 114, 0.5),
    tone: 'success',
    marker: 'success'
  },
  {
    id: 'merge-to-deploy',
    d: createCurvedPath([
      { x: 1219, y: 138 },
      { x: 1219, y: 176 }
    ]),
    tone: 'success',
    marker: 'success'
  },

  // Center Hub -> Branch 1: REJECTED (Red / Orange)
  {
    id: 'hub-to-reject',
    d: createHorizontalBezier(794, 246, 904, 324, 0.52),
    tone: 'danger',
    marker: 'danger'
  },
  {
    id: 'reject-to-prRejected',
    d: createHorizontalBezier(1102, 324, 1144, 324, 0.5),
    tone: 'danger',
    marker: 'danger'
  },
  {
    id: 'prRejected-to-return',
    d: createCurvedPath([
      { x: 1240, y: 348 },
      { x: 1240, y: 386 }
    ]),
    tone: 'danger',
    marker: 'danger'
  },
  {
    id: 'return-to-fixPush',
    d: createHorizontalBezier(1118, 410, 1080, 410, 0.5),
    tone: 'warning',
    marker: 'warning'
  },

  // LARGE RETURN LOOP: RETURN TO DEVELOPER / FIX CODE & PUSH AGAIN -> WRITE CODE / SUBMIT PR
  {
    id: 'return-loop-main',
    d: createCurvedPath([
      { x: 1228, y: 434 },
      {
        x: 1166,
        y: 520,
        c1: { x: 1228, y: 492 },
        c2: { x: 1206, y: 520 }
      },
      { x: 150, y: 520 }
    ]),
    tone: 'warning',
    isLoop: true
  },
  {
    id: 'fixPush-to-loop',
    d: createCurvedPath([
      { x: 972, y: 434 },
      {
        x: 972,
        y: 520,
        c1: { x: 972, y: 478 },
        c2: { x: 972, y: 504 }
      }
    ]),
    tone: 'warning'
  },
  {
    id: 'loop-to-write',
    d: createCurvedPath([
      { x: 150, y: 520 },
      {
        x: 10,
        y: 438,
        c1: { x: 48, y: 520 },
        c2: { x: 10, y: 494 }
      },
      { x: 10, y: 238 },
      {
        x: 24,
        y: 198,
        c1: { x: 10, y: 208 },
        c2: { x: 15, y: 198 }
      }
    ]),
    tone: 'warning',
    marker: 'warning',
    isLoop: true
  },
  {
    id: 'loop-to-submit',
    d: createCurvedPath([
      { x: 382, y: 520 },
      {
        x: 382,
        y: 274,
        c1: { x: 382, y: 446 },
        c2: { x: 382, y: 350 }
      }
    ]),
    tone: 'purple',
    marker: 'warning',
    isLoop: true
  }
]
