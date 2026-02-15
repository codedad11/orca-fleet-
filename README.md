# orca-fleet

Run a fleet of coding agents in parallel git worktrees.

> Current status: minimal starter scaffold. The `Fleet` class keeps an in-memory list of agent names and logs when they are added or launched; worktree orchestration is not implemented yet.

## Requirements

- Node.js 20+
- npm

## Getting started

```bash
npm install
npm run build
npm start
```

Expected output:

```text
Added claude-1
Launching 1 agents
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run build` | Compile TypeScript from `src/` to `dist/` with `tsc` |
| `npm start` | Run the compiled entry point (`dist/index.js`) |

## Project structure

```text
.
├── .github/workflows/ci.yml   # CI: npm ci + npm run build
├── src/
│   ├── index.ts               # Entry point, imports the CLI
│   ├── cli.ts                 # Demo: adds "claude-1" and launches the fleet
│   └── fleet.ts               # Fleet class (agent registry and launch stub)
├── package.json
├── tsconfig.json
└── README.md
```

## Usage

```ts
import { Fleet } from "./fleet";

const fleet = new Fleet();
fleet.addAgent("claude-1");
fleet.addAgent("codex-1");
fleet.launchAll();
// Added claude-1
// Added codex-1
// Launching 2 agents
```

## CI

`.github/workflows/ci.yml` runs on every push on `ubuntu-latest`: installs dependencies with `npm ci` and builds with `npm run build`. `package-lock.json` is committed so `npm ci` works.

## Notes

- `chalk`, `simple-git`, and `yargs` are declared as dependencies for planned CLI/worktree features but are not yet imported by the source.
- `npm audit` currently reports critical advisories in `simple-git`'s transitive dependency (`@simple-git/argv-parser`); fixing requires upgrading to `simple-git` 4.x.
