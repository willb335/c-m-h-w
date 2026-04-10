---
name: cardano-js-sdk
description: Use this whenever the user is building, debugging, integrating, or operating anything with input-output-hk/cardano-js-sdk (wallet flows, provider services, Ogmios, projection, tx construction, CIP-30, Cardano services docker setup, yarn workspace commands, or package selection). Proactively trigger when the user mentions Cardano JS SDK, cardano-services, @cardano-sdk/* packages, preprod/mainnet service setup, or transaction/wallet integration in this monorepo.
---

# Cardano JS SDK Skill

Practical guidance for working inside the `input-output-hk/cardano-js-sdk` monorepo.

## What this skill helps with

- Choosing the correct `@cardano-sdk/*` package for a task
- Local setup and build/test loops in the Yarn workspace
- Running provider services locally (especially preprod) via scripts/docker
- Wallet and dApp integration paths (including web-extension and CIP-30 context)
- Debugging common repo-level issues (Node/Yarn mismatch, Docker/service health, chromedriver/e2e)

## Repository baseline

Assume repository root is:
- `~/Hermes/cardano-js-sdk`

Current upstream analyzed:
- branch: `master`
- commit: `977604a138e549548d6312de9e7c438da08c835a`

Monorepo characteristics:
- Yarn workspaces (`workspaces: ["packages/*"]`)
- package manager pin: `yarn@3.2.1`
- major root scripts include `build`, `test`, `lint`, `docs`, `cleanup`, `tx-cbor`

## Fast start workflow

1) Validate toolchain
- Ensure Node 16+ (README says >=16.20.2)
- Ensure Yarn available and matching repo expectations
- Ensure Docker Compose V2 for service stacks

2) Install and build
- `yarn install`
- `yarn build`

3) Typical quality loop
- `yarn lint`
- `yarn test`

4) For service experimentation on preprod
- `./scripts/preprod-network.sh up`
- Wait until services are healthy
- Stop with `./scripts/preprod-network.sh down`

## Package selection guidance

When user intent is unclear, map to package first.

- Core domain types/helpers: `@cardano-sdk/core`
- Crypto primitives: `@cardano-sdk/crypto`
- Coin/input selection: `@cardano-sdk/input-selection`
- CIP-30 dApp connector types: `@cardano-sdk/dapp-connector`
- Governance types/utilities: `@cardano-sdk/governance`
- Keys/wallet key management: `@cardano-sdk/key-management`
- Wallet implementation modules: `@cardano-sdk/wallet`
- Browser extension wallet utilities: `@cardano-sdk/web-extension`
- Chain-sync projections: `@cardano-sdk/projection`, `@cardano-sdk/projection-typeorm`
- Service runtime + APIs: `@cardano-sdk/cardano-services`
- Client SDK for services: `@cardano-sdk/cardano-services-client`
- Tx construction helpers: `@cardano-sdk/tx-construction`
- Ogmios providers: `@cardano-sdk/ogmios`
- Shared utilities: `@cardano-sdk/util`, `@cardano-sdk/util-rxjs`, `@cardano-sdk/util-dev`

If task spans multiple areas (for example wallet + backend provider), explicitly propose boundaries and dependencies before coding.

## Service-side patterns (cardano-services)

For provider server and projector work:

- Prefer documented CLI/env patterns from `packages/cardano-services/README.md`
- Clearly separate:
  - provider-server concerns (HTTP API exposure)
  - projector concerns (chain-following into Postgres)
  - tx-submit mode (Ogmios vs submit-api)
- For production-like guidance, mention `SYNCHRONIZE=false` for TypeORM migration mode where relevant

## Troubleshooting checklist

### Build/tooling
- If workspace command behaves oddly, verify yarn version and clean:
  - `yarn cleanup`
  - `yarn install`
- If module format confusion appears, check package exports/build target before suggesting imports

### Service startup
- Confirm Docker/Compose V2 installed and daemon running
- Validate required dependent services (Ogmios/Postgres/Cardano node) and their URLs
- Confirm network config path references are correct

### E2E / browser extension tests
- Chromedriver mismatch can break tests; follow repo guidance:
  - reinstall chromedriver in `@cardano-sdk/e2e` workspace when versions drift

### Wallet/e2e assumptions
- Wallet tests may assume funded ADA state
- Hardware wallet work should point to `packages/wallet/HARDWARE_TESTING.md`

## Response style requirements for this skill

When helping the user:

1) Start with a short diagnosis of where in the monorepo the task lives.
2) Give minimal commands in execution order.
3) Call out assumptions (network, credentials, running services).
4) End with a quick verification step (what success looks like).

Avoid vague “try things”; favor concrete, reproducible commands.

## Reference files

For concise package metadata and package list, read:
- `references/package-map.md`
