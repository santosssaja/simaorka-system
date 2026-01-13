BEGIN;

-- =========================
-- ENUMS (tambahan)
-- =========================
DO $$ BEGIN
  CREATE TYPE web3_chain AS ENUM ('sepolia','ethereum','polygon','bsc','other');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE org_role_assignment_status AS ENUM ('active','revoked','expired');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE document_action AS ENUM ('view','edit','approve');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE document_type AS ENUM ('ADART','LPJ','PROPOSAL','SK','MOU','OTHER');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE vote_status AS ENUM ('draft','active','closed');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- =========================
-- 1) UPGRADE: user_wallets
-- =========================
ALTER TABLE user_wallets
  ADD COLUMN IF NOT EXISTS verification_nonce text,
  ADD COLUMN IF NOT EXISTS verification_message text,
  ADD COLUMN IF NOT EXISTS is_primary boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS last_verified_at timestamptz;

-- Satu primary wallet per user
CREATE UNIQUE INDEX IF NOT EXISTS ux_user_wallets_primary
  ON user_wallets (user_id)
  WHERE is_primary = true;

-- =========================
-- 2) WEB3 CONTRACT REGISTRY
-- =========================
CREATE TABLE IF NOT EXISTS web3_contracts (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  chain web3_chain NOT NULL,
  role_nft_address text NOT NULL,
  gov_token_address text NOT NULL,
  dues_contract_address text,
  voting_contract_address text,
  active boolean NOT NULL DEFAULT true,
  deployed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (chain, role_nft_address)
);

-- =========================
-- 3) ORGANIZATION PERIODS
-- =========================
CREATE TABLE IF NOT EXISTS org_periods (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name text NOT NULL,
  start_at timestamptz NOT NULL,
  end_at timestamptz NOT NULL,
  is_active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT org_period_time_check CHECK (start_at <= end_at),
  UNIQUE (organization_id, name)
);

CREATE INDEX IF NOT EXISTS idx_org_periods_active
  ON org_periods (organization_id, is_active);

-- =========================
-- 4) ROLE CATALOG & NFT ASSIGNMENTS
-- =========================
CREATE TABLE IF NOT EXISTS org_roles_catalog (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  role_code text NOT NULL,               -- e.g. KETUA, BENDAHARA
  display_name text NOT NULL,
  rank int NOT NULL DEFAULT 0,
  default_vote_power int,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (organization_id, role_code)
);

CREATE TABLE IF NOT EXISTS org_role_assignments (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  period_id uuid NOT NULL REFERENCES org_periods(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  wallet_address text NOT NULL,
  role_code text NOT NULL,
  nft_token_id bigint NOT NULL,
  mint_tx_hash text,
  revoke_tx_hash text,
  status org_role_assignment_status NOT NULL DEFAULT 'active',
  assigned_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  UNIQUE (period_id, user_id, role_code)
);

CREATE INDEX IF NOT EXISTS idx_role_assignments_active
  ON org_role_assignments (period_id, status);

-- =========================
-- 5) DOCUMENTS (NFT-GATED)
-- =========================
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  title text NOT NULL,
  doc_type document_type NOT NULL DEFAULT 'OTHER',
  is_private boolean NOT NULL DEFAULT true,
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS document_versions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  document_id uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  version_no int NOT NULL,
  file_url text NOT NULL,
  file_hash_sha256 text NOT NULL,
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  onchain_proof_tx text,
  UNIQUE (document_id, version_no)
);

CREATE TABLE IF NOT EXISTS document_access_rules (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  document_id uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  action document_action NOT NULL,
  required_roles text[] NOT NULL,      -- e.g. {'KETUA','SEKRETARIS'}
  period_active_only boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (document_id, action)
);

CREATE INDEX IF NOT EXISTS idx_document_access_doc
  ON document_access_rules (document_id);

-- =========================
-- 6) VOTING (DAO TOKEN - HYBRID)
-- =========================
CREATE TABLE IF NOT EXISTS votes (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  period_id uuid REFERENCES org_periods(id) ON DELETE SET NULL,
  title text NOT NULL,
  description text,
  options jsonb NOT NULL,               -- array of options
  start_at timestamptz NOT NULL,
  end_at timestamptz NOT NULL,
  status vote_status NOT NULL DEFAULT 'draft',
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT vote_time_check CHECK (start_at <= end_at)
);

CREATE TABLE IF NOT EXISTS vote_casts (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  vote_id uuid NOT NULL REFERENCES votes(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  wallet_address text NOT NULL,
  choice text NOT NULL,
  weight_snapshot numeric NOT NULL,
  tx_hash text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (vote_id, wallet_address)
);

CREATE INDEX IF NOT EXISTS idx_vote_casts_vote
  ON vote_casts (vote_id);

COMMIT;
