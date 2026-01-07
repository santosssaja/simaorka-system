# API Endpoints & Interfaces

The application uses an abstract backend layer located in `src/backend`. This allows switching between different implementations:
1. **serverless-dummy**: In-memory mock data.
2. **serverless**: Supabase.
3. **server**: Traditional REST API.

Configure the backend by setting `NEXT_PUBLIC_BACKEND_TYPE` in `.env`.

## Interfaces

### OrganizationRepository
- `getById(id: string): Promise<Organization | null>`
- `list(): Promise<Organization[]>`
- `create(org: Omit<Organization, "id">): Promise<Organization>`

### AuthRepository
- `getUser(): Promise<{ id: string; email?: string } | null>`
- `signIn(): Promise<void>`
- `signOut(): Promise<void>`

### NewsRepository
- `getById(id: string): Promise<NewsArticle | null>`
- `getBySlug(slug: string): Promise<NewsArticle | null>`
- `list(): Promise<NewsArticle[]>`
- `create(article: Omit<NewsArticle, "id">): Promise<NewsArticle>`

### EventRepository
- `getById(id: string): Promise<Event | null>`
- `list(): Promise<Event[]>
- `create(event: Omit<Event, "id">): Promise<Event>`

## Backend Factory
Usage:
```typescript
import { Backend } from "@/backend"

const data = await Backend.organizations.list()
```
