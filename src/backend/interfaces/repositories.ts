import {
    Organization, OrganizationMember, NewsPost, Event, Announcement, Notification, User,
    FinanceLedger, FinanceTransaction, Web3Payment,
    OrgPeriod, RoleAssignment, Vote,
    DiscussionThread, DiscussionPost, ChatThread, ChatMessage, SignUpInput, OrgDocument
} from "./types"

export interface OrganizationRepository {
    getById(id: string): Promise<Organization | null>
    getBySlug(slug: string): Promise<Organization | null>
    list(): Promise<Organization[]>
    getMembers(orgId: string): Promise<OrganizationMember[]>
    create(org: Omit<Organization, "id" | "created_at" | "slug">): Promise<Organization>
}

export interface AuthRepository {
    getUser(): Promise<User | null>
    signIn(email?: string, password?: string): Promise<void>
    signInWithOAuth(provider: string): Promise<void>
    signUp(data: SignUpInput): Promise<void>
    signOut(): Promise<void>
}

export interface NewsRepository {
    getById(id: string): Promise<NewsPost | null>
    getBySlug(slug: string): Promise<NewsPost | null>
    list(orgId?: string): Promise<NewsPost[]>
    create(article: Omit<NewsPost, "id" | "created_at">): Promise<NewsPost>
}

export interface EventRepository {
    getById(id: string): Promise<Event | null>
    list(orgId?: string): Promise<Event[]>
    create(event: Omit<Event, "id">): Promise<Event>
}

export interface AnnouncementRepository {
    getById(id: string): Promise<Announcement | null>
    list(orgId?: string): Promise<Announcement[]>
    create(announcement: Omit<Announcement, "id" | "created_at">): Promise<Announcement>
}

export interface NotificationRepository {
    list(): Promise<Notification[]>
    markAsRead(id: string): Promise<void>
}

/* NEW REPOSITORIES */

export interface FinanceRepository {
    getLedger(orgId: string): Promise<FinanceLedger | null>
    listTransactions(orgId: string): Promise<FinanceTransaction[]>
    createTransaction(tx: Omit<FinanceTransaction, "id" | "occurred_at">): Promise<FinanceTransaction>
}

export interface Web3Repository {
    generateNonce(address: string): Promise<string>
    verifyWallet(address: string, signature: string): Promise<boolean>
    recordPayment(payment: Omit<Web3Payment, "id" | "status">): Promise<Web3Payment>
}

export interface DocumentRepository {
    list(orgId: string): Promise<OrgDocument[]>
    upload(doc: Omit<OrgDocument, "id" | "created_at">, file?: File): Promise<OrgDocument>
    delete(id: string): Promise<void>
}

export interface OrgPeriodRepository {
    list(orgId: string): Promise<OrgPeriod[]>
    getActive(orgId: string): Promise<OrgPeriod | null>
    create(period: Omit<OrgPeriod, "id">): Promise<OrgPeriod>
}

export interface GovernanceRepository {
    listVotes(orgId: string): Promise<Vote[]>
    getVote(id: string): Promise<Vote | null>
    createVote(vote: Omit<Vote, "id">): Promise<Vote>
    castVote(voteId: string, choice: string): Promise<void>
}

export interface DiscussionRepository {
    listThreads(orgId: string): Promise<DiscussionThread[]>
    getThread(id: string): Promise<DiscussionThread | null>
    createThread(thread: Omit<DiscussionThread, "id" | "created_at" | "updated_at" | "reply_count">): Promise<DiscussionThread>
    listPosts(threadId: string): Promise<DiscussionPost[]>
    createPost(post: Omit<DiscussionPost, "id" | "created_at">): Promise<DiscussionPost>
}

export interface ChatRepository {
    listThreads(): Promise<ChatThread[]>
    getThread(id: string): Promise<ChatThread | null>
    createThread(type: 'direct' | 'group', participantIds: string[]): Promise<ChatThread>
    listMessages(threadId: string): Promise<ChatMessage[]>
    sendMessage(threadId: string, content: string): Promise<ChatMessage>
}

export interface BackendInterface {
    organizations: OrganizationRepository
    auth: AuthRepository
    news: NewsRepository
    events: EventRepository
    announcements: AnnouncementRepository
    notifications: NotificationRepository
    finance: FinanceRepository
    web3: Web3Repository
    periods: OrgPeriodRepository
    governance: GovernanceRepository
    discussions: DiscussionRepository
    chat: ChatRepository
    documents: DocumentRepository
}
