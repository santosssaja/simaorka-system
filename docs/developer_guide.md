# SIMAORKA Developer Guide

## Architecture
The project follows a **Clean Architecture** inspired structure within Next.js App Router.

### Directory Structure
- `src/app`: Next.js App Router pages (Frontend).
- `src/components`: UI Components (Shadcn UI + Custom).
- `src/backend`: Backend abstraction layer.
  - `interfaces`: Core Types and Repository Interfaces.
  - `server`: Implementation using external API.
  - `serverless`: Implementation using Supabase SDK directly.
  - `serverless-dummy`: Implementation using In-Memory Mock Data.

### Backend Factory
`src/backend/index.ts` exports the `Backend` object.
Change the import in `src/backend/index.ts` to switch between implementations (e.g., `ServerlessBackend` vs `DummyBackend`).

## Web3 Implementation
Located in `src/web3` and `contracts`.
- **Contracts:** Solidity smart contracts (OpenZeppelin based).
- **Integration:** Ethers.js used in frontend components (`KasWeb3Form`).

## Deploying Contracts
1.  Ensure `hardhat` is configured (if using Hardhat) or use Remix.
2.  Deploy `SimaorkaDues.sol`, `SimaorkaRoleNFT.sol`.
3.  Update `.env` with new addresses.
