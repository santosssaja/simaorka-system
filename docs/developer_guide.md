# SIMAORKA Developer Guide

Panduan lengkap untuk developer yang ingin berkontribusi atau melanjutkan pengembangan SIMAORKA.

## Daftar Isi
1. [Arsitektur Proyek](#arsitektur-proyek)
2. [Teknologi Stack](#teknologi-stack)
3. [Setup Development](#setup-development)
4. [Struktur Folder](#struktur-folder)
5. [Provider Abstraction](#provider-abstraction)
6. [React Query Hooks](#react-query-hooks)
7. [Komponen Layout](#komponen-layout)
8. [Routing & Pages](#routing--pages)
9. [Web3 Integration](#web3-integration)
10. [Best Practices](#best-practices)

---

## Arsitektur Proyek

SIMAORKA menggunakan arsitektur **Provider Abstraction** yang memungkinkan frontend berjalan dengan 3 mode backend:

```
┌─────────────────┐     ┌──────────────────┐
│   React Query   │────▶│   dataProvider   │
│     Hooks       │     │     (Proxy)      │
└─────────────────┘     └────────┬─────────┘
                                 │
           ┌─────────────────────┼─────────────────────┐
           ▼                     ▼                     ▼
   ┌───────────────┐    ┌───────────────┐    ┌───────────────┐
   │ DummyProvider │    │  ApiProvider  │    │SupabaseProvider│
   │  (Mock Data)  │    │ (REST API)    │    │ (Supabase SDK)│
   └───────────────┘    └───────────────┘    └───────────────┘
```

### Mode Backend

Set via environment variable `NEXT_PUBLIC_BACKEND_MODE`:

| Mode | Deskripsi | Use Case |
|------|-----------|----------|
| `dummy` | Data mock in-memory | Frontend development, demo |
| `api` | REST API calls | Production dengan backend terpisah |
| `supabase` | Supabase SDK langsung | Serverless deployment |

---

## Teknologi Stack

| Kategori | Teknologi |
|----------|-----------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Data Fetching | TanStack React Query |
| Form | React Hook Form + Zod |
| Date | date-fns |
| Web3 | ethers.js v6 |

---

## Setup Development

```bash
# Clone repository
git clone <repo-url>
cd simaorka-system

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Set backend mode (default: dummy)
# NEXT_PUBLIC_BACKEND_MODE=dummy

# Run development server
npm run dev
```

### Environment Variables

```env
# Backend mode: dummy | api | supabase
NEXT_PUBLIC_BACKEND_MODE=dummy

# API mode
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api

# Supabase mode
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx

# Web3 (optional)
NEXT_PUBLIC_CHAIN_ID=11155111
NEXT_PUBLIC_ROLE_NFT_ADDRESS=0x...
NEXT_PUBLIC_GOV_TOKEN_ADDRESS=0x...
```

---

## Struktur Folder

```
src/
├── app/                    # Next.js App Router
│   ├── (public)/          # Public pages (non-auth)
│   ├── (protected)/       # Authenticated pages (dengan Sidebar)
│   ├── org/[slug]/        # Public org detail
│   ├── explore/           # Explore organizations
│   └── page.tsx           # Landing page
│
├── components/
│   ├── layout/            # Layout components
│   │   ├── TopNav.tsx
│   │   ├── AppShell.tsx
│   │   ├── Sidebar.tsx
│   │   ├── MobileBottomNav.tsx
│   │   ├── OrgSwitcher.tsx
│   │   ├── Breadcrumbs.tsx
│   │   └── PageHeader.tsx
│   ├── shared/
│   │   └── ui/            # shadcn/ui components
│   ├── dashboard/         # Dashboard-specific components
│   └── landing/           # Landing page components
│
├── data/
│   ├── provider/          # Data provider abstraction
│   │   ├── types.ts       # DTOs & interfaces
│   │   ├── interface.ts   # Provider contract
│   │   ├── index.ts       # Mode switching
│   │   ├── dummyProvider.ts
│   │   ├── apiProvider.ts
│   │   └── supabaseProvider.ts
│   └── queries/           # React Query hooks
│       ├── index.ts
│       └── provider.tsx   # QueryClientProvider
│
├── lib/                   # Utilities
│   ├── utils.ts
│   └── supabase/
│
└── web3/                  # Web3 integration
```

---

## Provider Abstraction

### Menambah Endpoint Baru

1. **Definisikan type** di `src/data/provider/types.ts`:

```typescript
export interface NewEntity {
  id: string
  name: string
  // ...
}
```

2. **Tambahkan ke interface** di `src/data/provider/interface.ts`:

```typescript
export interface DataProvider {
  // ...existing
  newEntity: {
    list(): Promise<NewEntity[]>
    create(data: Omit<NewEntity, 'id'>): Promise<NewEntity>
  }
}
```

3. **Implementasikan di setiap provider**:
   - `dummyProvider.ts` - Mock data
   - `apiProvider.ts` - API calls
   - `supabaseProvider.ts` - Supabase queries

4. **Buat React Query hook** di `src/data/queries/index.ts`:

```typescript
export function useNewEntities() {
  return useQuery({
    queryKey: ['newEntities'],
    queryFn: () => dataProvider.newEntity.list(),
  })
}
```

---

## React Query Hooks

Semua data fetching menggunakan React Query hooks dari `@/data/queries`:

```typescript
import { useOrganization, useMembers, useEvents } from '@/data/queries'

function MyComponent() {
  const { data: org, isLoading } = useOrganization('himti')
  const { data: members } = useMembers(org?.id || '')
  
  if (isLoading) return <Skeleton />
  // ...
}
```

### Available Hooks

| Hook | Deskripsi |
|------|-----------|
| `useMe()` | Current user |
| `usePublicOrganizations()` | List public orgs |
| `useOrganization(slug)` | Single org by slug |
| `useAnnouncements(orgId)` | Org announcements |
| `useEvents(orgId)` | Org events |
| `useMembers(orgId)` | Org members |
| `useDocuments(orgId)` | Org documents |
| `useVotes(orgId)` | Org votes |
| `useNotifications()` | User notifications |

---

## Komponen Layout

### TopNav
Public navbar dengan navigation links dan auth buttons.

### AppShell
Wrapper untuk authenticated pages dengan Sidebar dan mobile nav.

### Sidebar
Collapsible sidebar dengan:
- Org Switcher
- Main menu (context-aware)
- Admin menu (role-based)
- User menu

### PageHeader
Standardized page header dengan breadcrumbs, title, dan actions.

```tsx
<PageHeader
  title="Pengumuman"
  description="Kelola pengumuman organisasi"
  actions={<Button>Buat Baru</Button>}
/>
```

---

## Routing & Pages

### Public Routes
| Route | Deskripsi |
|-------|-----------|
| `/` | Landing page |
| `/explore` | Explore organizations |
| `/org/[slug]` | Public org detail |
| `/news` | Global news |
| `/events` | Global events |

### Protected Routes (`/dashboard`, `/org/[slug]/*`)
| Route | Deskripsi |
|-------|-----------|
| `/dashboard` | User dashboard |
| `/org/[slug]/dashboard` | Org dashboard |
| `/org/[slug]/announcements` | Announcements |
| `/org/[slug]/events` | Events & calendar |
| `/org/[slug]/members` | Members list |
| `/org/[slug]/documents` | Documents |
| `/org/[slug]/votes` | Voting |

### Admin Routes
| Route | Deskripsi |
|-------|-----------|
| `/admin/orgs` | Manage all orgs |
| `/admin/stats` | Platform statistics |

---

## Web3 Integration

Web3 features menggunakan ethers.js dan fokus pada UX yang "invisible":

- **Sertifikat Jabatan** (bukan "NFT")
- **Hak Suara** (bukan "Token")
- Blockchain details disembunyikan dari user

### Komponen Web3

```tsx
import { WalletConnectButton } from '@/components/web3/wallet-connect'
import { CertificateStatusCard } from '@/components/web3/certificate-status'
```

---

## Best Practices

### 1. Selalu gunakan Provider
Jangan fetch langsung, gunakan `dataProvider` atau React Query hooks.

### 2. Handle semua states
```tsx
if (isLoading) return <LoadingState />
if (error) return <ErrorState />
if (!data.length) return <EmptyState />
return <DataList data={data} />
```

### 3. Type-safe
Gunakan types dari `@/data/provider/types` untuk semua data.

### 4. Responsive
Test semua halaman di mobile view. Gunakan `MobileBottomNav` untuk mobile.

### 5. Accessibility
- `aria-label` untuk icon-only buttons
- Keyboard navigation support
- Proper heading hierarchy

---

## Troubleshooting

### Build Error: Module not found
Pastikan import path menggunakan alias `@/`:
```typescript
// ✅ Correct
import { Button } from '@/components/shared/ui/button'

// ❌ Wrong
import { Button } from '../../../components/shared/ui/button'
```

### React Query not updating
Check staleTime dan refetchOnWindowFocus di QueryClient config.

### Dummy mode tidak persist
Data di DummyProvider hanya in-memory, hilang saat refresh. Ini expected behavior.

---

## Kontribusi

1. Fork repository
2. Buat branch feature: `git checkout -b feature/nama-fitur`
3. Commit changes: `git commit -m 'Add: nama fitur'`
4. Push branch: `git push origin feature/nama-fitur`
5. Buat Pull Request

---

*Last updated: January 2026*
