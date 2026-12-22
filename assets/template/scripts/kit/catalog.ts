export const entries = {
  'game-ui-compiler': '.build/src/cli.js',
  'gen-assets': 'generate.ts',
  'game-ui-qa': 'dist/cli/index.js',
  'game-feel-kit': 'dist/cli.js',
  'game-feel-qa': 'dist/cli.js',
} as const

type Tool = keyof typeof entries
interface Route {
  skills: string[]
  tools: Tool[]
  steps: string[]
}

// Agents select one or more routes by intent. These steps never execute on discovery.
const reuse =
  'Search with --catalog before generation. Pair every source with its .asset.json and record description, usage and tags.'
export const workflows = {
  ui: {
    skills: ['game-ui-and-hud', 'create-game-assets', 'ego-browser'],
    tools: ['game-ui-compiler', 'gen-assets', 'game-ui-qa'],
    steps: [
      'Plan each screen and state from screen.json. Preserve stable IDs, text, boxes and actions.',
      reuse,
      'Preview required image jobs. Reuse approved assets and generate only within authorization.',
      'Build the design. Pair its preview with layout.json, agent.json and separate assets.',
      'Compare the implemented state against the approved reference. Check hit targets and text.',
    ],
  },
  art: {
    skills: ['create-game-assets'],
    tools: ['gen-assets'],
    steps: [reuse, 'Log references, preview image jobs, inspect alpha and placement at game size.'],
  },
  audio: {
    skills: ['audio-design'],
    tools: ['gen-assets'],
    steps: [
      reuse,
      'Preview effects with --sfx or music with --music. Respect audition and integration scope.',
    ],
  },
  feel: {
    skills: ['game-feel', 'audio-design'],
    tools: ['game-feel-kit', 'game-feel-qa'],
    steps: [
      'Check event timing and cue recipes. Measure motion and sound on a recorded playthrough.',
    ],
  },
  gameplay: {
    skills: ['game-design', 'level-design', 'puzzle'],
    tools: [],
    steps: [
      'Use applicable rule and level skills. Verify deterministic examples, failure and retry.',
    ],
  },
  review: {
    skills: ['ego-browser', 'game-ui-and-hud', 'game-feel'],
    tools: ['game-ui-qa', 'game-feel-qa'],
    steps: ['Use the checks relevant to the request. Collect real game evidence and report gaps.'],
  },
} satisfies Record<string, Route>
