// Provider Interface - Contract for all providers
import type {
    User,
    StudentProfile,
    Organization,
    OrganizationMember,
    OrgApplication,
    Announcement,
    NewsPost,
    Event,
    FinanceLedger,
    FinanceTransaction,
    OrgDocument,
    DocumentVersion,
    DiscussionThread,
    DiscussionPost,
    ChatThread,
    ChatMessage,
    Vote,
    Notification,
    DashboardSummary,
    OrgDashboard,
    OrgRequest,
    AuditLog,
    WalletInfo,
    RoleCertificate,
    AttendanceStatus,
    AuthLoginRequest,
    AuthRegisterRequest,
    AuthLoginResponse,
    WalletState,
} from "./types"
import { ethers } from "ethers"

export interface DataProvider {
    // ============ Auth ============
    auth: {
        loginGoogle(token?: string): Promise<void | AuthLoginResponse>
        loginWithRole?(role: "user" | "admin" | "superadmin"): Promise<void>
        login(data: AuthLoginRequest): Promise<AuthLoginResponse>
        register(data: AuthRegisterRequest): Promise<AuthLoginResponse>
        logout(): Promise<void>
        getSession(): Promise<{ user: User } | null>
        forgotPassword(email: string): Promise<{ message: string }>
        changePassword(data: import("./types").AuthChangePasswordRequest): Promise<{ message: string }>
    }

    // ============ Me ============
    me: {
        get(): Promise<User | null>
        getProfile(): Promise<StudentProfile | null>
        updateProfile(data: Partial<StudentProfile>): Promise<StudentProfile>
        updateAvatar(file: File): Promise<{ avatar_url: string }>
        getMyOrganizations(): Promise<Array<{
            organization: Organization
            role: string
            position?: string
            is_admin: boolean
        }>>
    }

    // ============ Public ============
    public: {
        listOrganizations(params?: {
            search?: string
            faculty?: string
            category?: string
            openMember?: boolean
        }): Promise<Organization[]>
        getOrganizationBySlug(slug: string): Promise<Organization | null>
        getOrganizationMembers(slug: string): Promise<OrganizationMember[]>
        getOrganizationEvents(slug: string): Promise<Event[]>
        getOrganizationNews(slug: string): Promise<NewsPost[]>
        getPublicNews(): Promise<NewsPost[]>
    }

    // ============ Dashboard ============
    dashboard: {
        getSummary(): Promise<DashboardSummary>
    }

    // ============ Organization ============
    org: {
        getDashboard(orgId: string): Promise<OrgDashboard>
        getById(orgId: string): Promise<Organization | null>
        update(orgId: string, data: Partial<Organization>): Promise<Organization>
    }

    // ============ Announcements ============
    announcements: {
        list(orgId: string): Promise<Announcement[]>
        getById(orgId: string, id: string): Promise<Announcement | null>
        create(orgId: string, data: Omit<Announcement, "id" | "created_at">): Promise<Announcement>
        update(orgId: string, id: string, data: Partial<Announcement>): Promise<Announcement>
        delete(orgId: string, id: string): Promise<void>
    }

    // ============ News ============
    news: {
        list(orgId: string): Promise<NewsPost[]>
        getById(orgId: string, id: string): Promise<NewsPost | null>
        create(orgId: string, data: Omit<NewsPost, "id" | "created_at">): Promise<NewsPost>
        update(orgId: string, id: string, data: Partial<NewsPost>): Promise<NewsPost>
        delete(orgId: string, id: string): Promise<void>
    }

    // ============ Events ============
    events: {
        list(orgId: string): Promise<Event[]>
        listGlobal(): Promise<Event[]>
        getById(orgId: string, id: string): Promise<Event | null>
        create(orgId: string, data: Omit<Event, "id" | "created_at">): Promise<Event>
        update(orgId: string, id: string, data: Partial<Event>): Promise<Event>
        delete(orgId: string, id: string): Promise<void>
        rsvp(orgId: string, id: string, status: AttendanceStatus): Promise<void>
        setReminder(orgId: string, id: string, remindAt: string): Promise<void>
    }

    // ============ Members ============
    members: {
        list(orgId: string): Promise<OrganizationMember[]>
        updateRole(orgId: string, memberId: string, roles: string[]): Promise<void>
        updatePosition(orgId: string, memberId: string, position: string): Promise<void>
        kick(orgId: string, memberId: string): Promise<void>
    }

    // ============ Applications ============
    applications: {
        list(orgId: string, status?: "pending" | "accepted" | "rejected"): Promise<OrgApplication[]>
        apply(orgId: string, note?: string): Promise<OrgApplication>
        accept(orgId: string, applicationId: string): Promise<void>
        reject(orgId: string, applicationId: string, reason?: string): Promise<void>
        cancel(orgId: string, applicationId: string): Promise<void>
        getMyStatus(orgId: string): Promise<OrgApplication | null>
    }

    // ============ Finance ============
    finance: {
        getLedger(orgId: string): Promise<FinanceLedger | null>
        listTransactions(orgId: string): Promise<FinanceTransaction[]>
        createTransaction(
            orgId: string,
            data: Omit<FinanceTransaction, "id" | "created_by">
        ): Promise<FinanceTransaction>
    }

    // ============ Documents ============
    documents: {
        list(orgId: string): Promise<OrgDocument[]>
        getById(orgId: string, docId: string): Promise<OrgDocument | null>
        upload(orgId: string, data: Omit<OrgDocument, "id" | "created_at">, file?: File): Promise<OrgDocument>
        uploadVersion(orgId: string, docId: string, file: File): Promise<DocumentVersion>
        delete(orgId: string, docId: string): Promise<void>
        getSignedUrl(orgId: string, docId: string): Promise<string>
    }

    // ============ Discussions ============
    discussions: {
        listThreads(orgId: string): Promise<DiscussionThread[]>
        getThread(orgId: string, threadId: string): Promise<DiscussionThread | null>
        getPosts(orgId: string, threadId: string): Promise<DiscussionPost[]>
        createThread(orgId: string, data: { title: string; content: string }): Promise<DiscussionThread>
        createPost(orgId: string, threadId: string, content: string, parentId?: string): Promise<DiscussionPost>
        lockThread(orgId: string, threadId: string): Promise<void>
    }

    // ============ Chat ============
    chat: {
        listThreads(orgId: string): Promise<ChatThread[]>
        getMessages(threadId: string, before?: string): Promise<ChatMessage[]>
        sendMessage(threadId: string, content: string): Promise<ChatMessage>
    }

    // ============ Votes ============
    votes: {
        list(orgId: string): Promise<Vote[]>
        getById(orgId: string, voteId: string): Promise<Vote | null>
        create(orgId: string, data: Omit<Vote, "id" | "status" | "results">): Promise<Vote>
        cast(orgId: string, voteId: string, optionId: string): Promise<void>
        getResults(orgId: string, voteId: string): Promise<Record<string, number>>
    }

    // ============ Notifications ============
    notifications: {
        list(): Promise<Notification[]>
        markRead(id: string): Promise<void>
        markAllRead(): Promise<void>
    }

    // ============ Web3 ============
    web3: {
        // Client-side interactions
        connect(): Promise<WalletState>
        payDues(orgId: string, amount: string, ref: string, signer: ethers.JsonRpcSigner): Promise<any>
        checkRole(address: string, signer: ethers.JsonRpcSigner | ethers.BrowserProvider): Promise<boolean>

        // Server-side / Data interactions
        getWalletNonce(): Promise<string>
        verifyWallet(address: string, signature: string): Promise<WalletInfo>
        getMyWallet(): Promise<WalletInfo | null>
        getMyCertificates(): Promise<RoleCertificate[]>
        getVotingPower(orgId: string): Promise<number>
    }

    // ============ Admin ============
    admin: {
        listOrgs(): Promise<Organization[]>
        listOrgRequests(params?: {
            page?: number
            page_size?: number
            status?: string
        }): Promise<OrgRequest[]>
        approveOrgRequest(id: string): Promise<void>
        rejectOrgRequest(id: string, reason?: string): Promise<void>
        getStats(): Promise<{ orgs: number; users: number; events: number }>
        getAuditLogs(params?: { action?: string; entity?: string }): Promise<AuditLog[]>
    }

    // ============ Organizations ============
    organizations: {
        apply(slug: string, note?: string): Promise<void>
    }

    // ============ Org Requests ============
    orgRequests: {
        create(data: {
            proposed_name: string
            proposed_slug: string
            proposed_description: string
            requester_name: string
            requester_email: string
            requester_phone: string
        }): Promise<void>
    }
}
