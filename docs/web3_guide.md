# SIMAORKA Web3 Guide

## Overview
SIMAORKA integrates Web3 features to enhance transparency for Treasury (Kas) and Governance.

## Prerequisites
- **MetaMask** wallet installed.
- Network: **Sepolia Testnet** (for testing).

## Features

### 1. Treasury Management (Kas Web3)
**Path:** `/org/[slug]/finance`

- **Pay Dues:** Members can pay dues using ETH (or native token).
- **Transparency:** All transactions are recorded on-chain.
- **Smart Contract:** `SimaorkaDues.sol`.

### 2. Identity & Governance
**Path:** `/org/[slug]/governance`

- **Identity Verification:**
  - Uses **Soulbound Tokens (SBT)** via `SimaorkaRoleNFT.sol`.
  - Roles (e.g., Ketua, Bendahara) are minted as NFTs to your wallet.
  - You must hold the NFT to vote.

- **Voting:**
  - Proposals are managed via the Governance Dashboard.
  - Voting verifies your Role NFT.
  - Votes are recorded (currently hybrid Off-chain/On-chain simulation).

## Contract Addresses (Sepolia)
- **Dues Contract:** `0x...` (See `.env.local`)
- **Role NFT:** `0x...`
- **Gov Token:** `0x...`
