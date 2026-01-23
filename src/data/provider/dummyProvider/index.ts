// Dummy Provider - Main class using modular data files
import type { DataProvider } from "../interface"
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
    WalletState,
    AuthLoginResponse,
} from "../types"

// Import mock data
import {
    mockUser,
    mockUsers,
    mockProfile,
    mockOrganizations,
    getOrgBySlug,
    getOrgById,
    mockMembers,
    getMembersByOrgId,
    mockEvents,
    getEventsByOrgId,
    getPublicEvents,
    getUpcomingEvents,
    mockAnnouncements,
    getAnnouncementsByOrgId,
    mockNews,
    getNewsByOrgId,
    getPublicNews,
    mockNotifications,
    getLedgerByOrgId,
    getTransactionsByLedgerId,
    // New domain imports
    mockDocuments,
    getDocumentsByOrgId,
    getDocumentById,
    mockVotes,
    getVotesByOrgId,
    getVoteById,
    mockDiscussions,
    getDiscussionsByOrgId,
    getDiscussionById,
    mockDiscussionPosts,
    getPostsByThreadId,
    mockChatThreads,
    getChatThreadsByOrgId,
    mockChatMessages,
    getMessagesByThreadId,
} from "./data"

// ============ Dummy Provider Implementation ============
export class DummyProvider implements DataProvider {
    // Auth
    auth = {
        async loginGoogle(token?: string): Promise<void | AuthLoginResponse> {
            if (token) {
                // Simulate callback verification
                if (typeof window !== "undefined") {
                    localStorage.setItem("dummy_session", JSON.stringify({ user: mockUser }))
                    document.cookie = "dummy_session=true; path=/"
                }
                return {
                    access_token: "dummy_google_token",
                    user: mockUser
                }
            }

            if (typeof window !== "undefined") {
                localStorage.setItem("dummy_session", JSON.stringify({ user: mockUser }))
                document.cookie = "dummy_session=true; path=/"
            }
        },
        async loginWithRole(role: "user" | "admin" | "superadmin"): Promise<void> {
            if (typeof window !== "undefined") {
                // Find user with matching role or create one
                let userForRole = mockUsers.find(u => u.role === role) || mockUser
                if (role === "superadmin") {
                    userForRole = mockUsers.find(u => u.role === "superadmin") || {
                        ...mockUser,
                        id: "user-superadmin",
                        full_name: "Super Admin",
                        email: "admin@simaorka.id",
                        role: "superadmin",
                    }
                } else if (role === "admin") {
                    userForRole = mockUsers.find(u => u.role === "admin") || {
                        ...mockUser,
                        id: "user-admin",
                        full_name: "Admin User",
                        email: "admin@org.id",
                        role: "admin",
                    }
                }
                localStorage.setItem("dummy_session", JSON.stringify({ user: userForRole }))
                document.cookie = "dummy_session=true; path=/"
            }
        },
        async login(data: { email: string }): Promise<any> {
            if (typeof window !== "undefined") {
                localStorage.setItem("dummy_session", JSON.stringify({ user: mockUser }))
                document.cookie = "dummy_session=true; path=/"
            }
            return {
                access_token: "dummy_jwt_token",
                user: mockUser
            }
        },
        async register(data: { email: string }): Promise<any> {
            if (typeof window !== "undefined") {
                localStorage.setItem("dummy_session", JSON.stringify({ user: mockUser }))
                document.cookie = "dummy_session=true; path=/"
            }
            return {
                access_token: "dummy_jwt_token",
                user: mockUser
            }
        },
        async logout(): Promise<void> {
            if (typeof window !== "undefined") {
                localStorage.removeItem("dummy_session")
                document.cookie = "dummy_session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT"
            }
        },
        async getSession(): Promise<{ user: User } | null> {
            if (typeof window !== "undefined") {
                const session = localStorage.getItem("dummy_session")
                if (session) return JSON.parse(session)
            }
            return null
        },
    }

    // Me
    me = {
        async get(): Promise<User | null> {
            return mockUser
        },
        async getProfile(): Promise<StudentProfile | null> {
            return mockProfile
        },
        async updateProfile(data: Partial<StudentProfile>): Promise<StudentProfile> {
            Object.assign(mockProfile, data)
            return mockProfile
        },
        async getMyOrganizations(): Promise<Array<{
            organization: Organization
            role: string
            position?: string
            is_admin: boolean
        }>> {
            // Return organizations where user is a member
            return [
                {
                    organization: mockOrganizations[0], // HMIF
                    role: "member",
                    position: "Anggota Divisi Tech",
                    is_admin: false,
                },
                {
                    organization: mockOrganizations[1], // BEM
                    role: "admin",
                    position: "Ketua",
                    is_admin: true,
                },
            ]
        },
    }

    // Public
    public = {
        async listOrganizations(params?: {
            search?: string
            faculty?: string
            category?: string
            openMember?: boolean
        }): Promise<Organization[]> {
            let orgs = [...mockOrganizations]
            if (params?.search) {
                const search = params.search.toLowerCase()
                orgs = orgs.filter(
                    (o) => o.name.toLowerCase().includes(search) || o.description?.toLowerCase().includes(search)
                )
            }
            if (params?.category && params.category !== "Semua") {
                orgs = orgs.filter((o) => o.category === params.category)
            }
            if (params?.openMember) {
                orgs = orgs.filter((o) => o.is_open_member)
            }
            return orgs
        },
        async getOrganizationBySlug(slug: string): Promise<Organization | null> {
            return getOrgBySlug(slug) || null
        },
        async getOrganizationMembers(slug: string): Promise<OrganizationMember[]> {
            const org = getOrgBySlug(slug)
            if (!org) return []
            return getMembersByOrgId(org.id).filter((m) => m.roles.includes("admin"))
        },
        async getOrganizationEvents(slug: string): Promise<Event[]> {
            const org = getOrgBySlug(slug)
            if (!org) return []
            return getEventsByOrgId(org.id).filter((e) => e.is_public)
        },
        async getOrganizationNews(slug: string): Promise<NewsPost[]> {
            const org = getOrgBySlug(slug)
            if (!org) return []
            return getNewsByOrgId(org.id).filter((n) => n.status === "published")
        },
        async getPublicNews(): Promise<NewsPost[]> {
            return getPublicNews()
        },
    }

    // Dashboard
    dashboard = {
        async getSummary(): Promise<DashboardSummary> {
            return {
                unread_announcements: mockAnnouncements.filter((a) => !a.is_read).length,
                upcoming_events: getUpcomingEvents(3),
                my_organizations: mockOrganizations.slice(0, 3).map((o) => ({ ...o, role: "Anggota" })),
                pending_applications: 0,
            }
        },
    }

    // Org
    org = {
        async getDashboard(orgId: string): Promise<OrgDashboard> {
            return {
                unread_announcements: getAnnouncementsByOrgId(orgId).filter((a) => !a.is_read).length,
                upcoming_events: getEventsByOrgId(orgId).slice(0, 3),
                recent_feed: [...getAnnouncementsByOrgId(orgId), ...getEventsByOrgId(orgId)].slice(0, 5) as (Announcement | Event)[],
                member_count: getOrgById(orgId)?.member_count || 0,
                pending_applications: 2,
            }
        },
        async getById(orgId: string): Promise<Organization | null> {
            return getOrgById(orgId) || null
        },
        async update(orgId: string, data: Partial<Organization>): Promise<Organization> {
            const org = mockOrganizations.find((o) => o.id === orgId)
            if (!org) throw new Error("Organization not found")
            Object.assign(org, data)
            return org
        },
    }

    // Announcements
    announcements = {
        async list(orgId: string): Promise<Announcement[]> {
            return getAnnouncementsByOrgId(orgId)
        },
        async getById(orgId: string, id: string): Promise<Announcement | null> {
            return mockAnnouncements.find((a) => a.id === id && a.organization_id === orgId) || null
        },
        async create(orgId: string, data: Omit<Announcement, "id" | "created_at">): Promise<Announcement> {
            const newAnn: Announcement = {
                ...data,
                id: `ann-${Date.now()}`,
                created_at: new Date().toISOString(),
            }
            mockAnnouncements.unshift(newAnn)
            return newAnn
        },
        async update(orgId: string, id: string, data: Partial<Announcement>): Promise<Announcement> {
            const ann = mockAnnouncements.find((a) => a.id === id)
            if (!ann) throw new Error("Announcement not found")
            Object.assign(ann, data)
            return ann
        },
        async delete(_orgId: string, id: string): Promise<void> {
            const idx = mockAnnouncements.findIndex((a) => a.id === id)
            if (idx > -1) mockAnnouncements.splice(idx, 1)
        },
    }

    // News
    news = {
        async list(orgId: string): Promise<NewsPost[]> {
            return mockNews.filter((n) => n.organization_id === orgId)
        },
        async getById(_orgId: string, id: string): Promise<NewsPost | null> {
            return mockNews.find((n) => n.id === id) || null
        },
        async create(orgId: string, data: Omit<NewsPost, "id" | "created_at">): Promise<NewsPost> {
            const newPost: NewsPost = {
                ...data,
                id: `news-${Date.now()}`,
                created_at: new Date().toISOString(),
                published_at: data.status === "published" ? new Date().toISOString() : undefined,
            }
            mockNews.unshift(newPost)
            return newPost
        },
        async update(_orgId: string, id: string, data: Partial<NewsPost>): Promise<NewsPost> {
            const post = mockNews.find((n) => n.id === id)
            if (!post) throw new Error("News not found")
            Object.assign(post, data)
            return post
        },
        async delete(_orgId: string, id: string): Promise<void> {
            const idx = mockNews.findIndex((n) => n.id === id)
            if (idx > -1) mockNews.splice(idx, 1)
        },
    }

    // Events
    events = {
        async list(orgId: string): Promise<Event[]> {
            return getEventsByOrgId(orgId)
        },
        async listGlobal(): Promise<Event[]> {
            return getPublicEvents()
        },
        async getById(_orgId: string, id: string): Promise<Event | null> {
            return mockEvents.find((e) => e.id === id) || null
        },
        async create(orgId: string, data: Omit<Event, "id" | "created_at">): Promise<Event> {
            const newEvent: Event = {
                ...data,
                id: `event-${Date.now()}`,
                created_at: new Date().toISOString(),
            }
            mockEvents.push(newEvent)
            return newEvent
        },
        async update(_orgId: string, id: string, data: Partial<Event>): Promise<Event> {
            const event = mockEvents.find((e) => e.id === id)
            if (!event) throw new Error("Event not found")
            Object.assign(event, data)
            return event
        },
        async delete(_orgId: string, id: string): Promise<void> {
            const idx = mockEvents.findIndex((e) => e.id === id)
            if (idx > -1) mockEvents.splice(idx, 1)
        },
        async rsvp(_orgId: string, id: string, status: AttendanceStatus): Promise<void> {
            const event = mockEvents.find((e) => e.id === id)
            if (event) event.my_attendance = status
        },
        async setReminder(_orgId: string, _id: string, _remindAt: string): Promise<void> {
            // No-op for dummy
        },
    }

    // Members
    members = {
        async list(orgId: string): Promise<OrganizationMember[]> {
            return getMembersByOrgId(orgId)
        },
        async updateRole(_orgId: string, memberId: string, roles: string[]): Promise<void> {
            const member = mockMembers.find((m) => m.id === memberId)
            if (member) member.roles = roles
        },
        async updatePosition(_orgId: string, memberId: string, position: string): Promise<void> {
            const member = mockMembers.find((m) => m.id === memberId)
            if (member) member.position = position
        },
        async kick(_orgId: string, memberId: string): Promise<void> {
            const idx = mockMembers.findIndex((m) => m.id === memberId)
            if (idx > -1) mockMembers.splice(idx, 1)
        },
    }

    // Applications
    applications = {
        async list(_orgId: string, _status?: "pending" | "accepted" | "rejected"): Promise<OrgApplication[]> {
            return []
        },
        async apply(orgId: string, note?: string): Promise<OrgApplication> {
            return {
                id: `app-${Date.now()}`,
                organization_id: orgId,
                user_id: mockUser.id,
                user: mockUser,
                note,
                status: "pending",
                created_at: new Date().toISOString(),
            }
        },
        async accept(_orgId: string, _applicationId: string): Promise<void> { },
        async reject(_orgId: string, _applicationId: string, _reason?: string): Promise<void> { },
        async cancel(_orgId: string, _applicationId: string): Promise<void> { },
        async getMyStatus(_orgId: string): Promise<OrgApplication | null> {
            return null
        },
    }

    // Finance
    finance = {
        async getLedger(orgId: string): Promise<FinanceLedger | null> {
            return getLedgerByOrgId(orgId) || null
        },
        async listTransactions(orgId: string): Promise<FinanceTransaction[]> {
            const ledger = getLedgerByOrgId(orgId)
            if (!ledger) return []
            return getTransactionsByLedgerId(ledger.id)
        },
        async createTransaction(
            _orgId: string,
            data: Omit<FinanceTransaction, "id" | "created_by">
        ): Promise<FinanceTransaction> {
            return { ...data, id: `tx-${Date.now()}` }
        },
    }

    // Documents
    documents = {
        async list(orgId: string): Promise<OrgDocument[]> {
            return mockDocuments.filter((d) => d.organization_id === orgId)
        },
        async getById(_orgId: string, docId: string): Promise<OrgDocument | null> {
            return mockDocuments.find((d) => d.id === docId) || null
        },
        async upload(orgId: string, data: Omit<OrgDocument, "id" | "created_at">, _file?: File): Promise<OrgDocument> {
            const newDoc: OrgDocument = {
                ...data,
                id: `doc-${Date.now()}`,
                created_at: new Date().toISOString(),
            }
            mockDocuments.push(newDoc)
            return newDoc
        },
        async uploadVersion(_orgId: string, docId: string, _file: File): Promise<DocumentVersion> {
            return {
                id: `ver-${Date.now()}`,
                document_id: docId,
                version: 2,
                url: "#",
                created_at: new Date().toISOString(),
            }
        },
        async delete(_orgId: string, docId: string): Promise<void> {
            const idx = mockDocuments.findIndex((d) => d.id === docId)
            if (idx > -1) mockDocuments.splice(idx, 1)
        },
        async getSignedUrl(_orgId: string, _docId: string): Promise<string> {
            return "#"
        },
    }

    // Discussions
    discussions = {
        async listThreads(orgId: string): Promise<DiscussionThread[]> {
            return mockDiscussions.filter((t: DiscussionThread) => t.organization_id === orgId)
        },
        async getThread(_orgId: string, threadId: string): Promise<DiscussionThread | null> {
            return mockDiscussions.find((t: DiscussionThread) => t.id === threadId) || null
        },
        async getPosts(_orgId: string, threadId: string): Promise<DiscussionPost[]> {
            return mockDiscussionPosts.filter((p) => p.thread_id === threadId)
        },
        async createThread(orgId: string, data: { title: string; content: string }): Promise<DiscussionThread> {
            return {
                id: `thread-${Date.now()}`,
                organization_id: orgId,
                ...data,
                author_id: mockUser.id,
                author_name: mockUser.full_name || "User",
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                reply_count: 0,
                is_pinned: false,
                is_locked: false,
            }
        },
        async createPost(_orgId: string, threadId: string, content: string, parentId?: string): Promise<DiscussionPost> {
            return {
                id: `post-${Date.now()}`,
                thread_id: threadId,
                content,
                author_id: mockUser.id,
                author_name: mockUser.full_name || "User",
                created_at: new Date().toISOString(),
                parent_id: parentId,
            }
        },
        async lockThread(_orgId: string, _threadId: string): Promise<void> { },
    }

    // Chat
    chat = {
        async listThreads(orgId: string): Promise<ChatThread[]> {
            return mockChatThreads.filter((t) => t.organization_id === orgId)
        },
        async getMessages(threadId: string, _before?: string): Promise<ChatMessage[]> {
            return mockChatMessages.filter((m) => m.thread_id === threadId)
        },
        async sendMessage(threadId: string, content: string): Promise<ChatMessage> {
            return {
                id: `msg-${Date.now()}`,
                thread_id: threadId,
                sender_id: mockUser.id,
                sender_name: mockUser.full_name || "User",
                content,
                created_at: new Date().toISOString(),
            }
        },
    }

    // Votes
    votes = {
        async list(orgId: string): Promise<Vote[]> {
            return mockVotes.filter((v) => v.organization_id === orgId)
        },
        async getById(_orgId: string, voteId: string): Promise<Vote | null> {
            return mockVotes.find((v) => v.id === voteId) || null
        },
        async create(orgId: string, data: Omit<Vote, "id" | "status" | "results">): Promise<Vote> {
            const newVote: Vote = {
                ...data,
                id: `vote-${Date.now()}`,
                status: "draft",
            }
            mockVotes.push(newVote)
            return newVote
        },
        async cast(_orgId: string, voteId: string, optionId: string): Promise<void> {
            const vote = mockVotes.find((v) => v.id === voteId)
            if (vote) vote.my_vote = optionId
        },
        async getResults(_orgId: string, _voteId: string): Promise<Record<string, number>> {
            return { "opt-1": 45, "opt-2": 30, "opt-3": 5 }
        },
    }

    // Notifications
    notifications = {
        async list(): Promise<Notification[]> {
            return mockNotifications
        },
        async markRead(id: string): Promise<void> {
            const notif = mockNotifications.find((n) => n.id === id)
            if (notif) notif.is_read = true
        },
        async markAllRead(): Promise<void> {
            mockNotifications.forEach((n) => (n.is_read = true))
        },
    }

    // Web3
    web3 = {
        connect: async (): Promise<WalletState> => {
            console.log("[DummyProvider] Mock wallet connected")
            return {
                address: "0xDUMMY_ADDRESS_00000000000000000000000000",
                chainId: "1337",
                provider: null,
                signer: null,
            }
        },
        payDues: async (orgId: string, amount: string, ref: string): Promise<any> => {
            console.log(`[DummyProvider] Mock payment of ${amount} ETH for org ${orgId} with ref ${ref}`)
            return { hash: "0xDUMMY_TX_HASH" }
        },
        checkRole: async (address: string): Promise<boolean> => {
            console.log(`[DummyProvider] Checking role for ${address}`)
            return true // Allow all for dummy
        },
        async getWalletNonce(): Promise<string> {
            return `Sign this message to verify: ${Date.now()}`
        },
        async verifyWallet(address: string, _signature: string): Promise<WalletInfo> {
            return { address, is_verified: true, verified_at: new Date().toISOString() }
        },
        async getMyWallet(): Promise<WalletInfo | null> {
            return null
        },
        async getMyCertificates(): Promise<RoleCertificate[]> {
            return []
        },
        async getVotingPower(_orgId: string): Promise<number> {
            return 1
        },
    }

    // Admin
    admin = {
        async listOrgs(): Promise<Organization[]> {
            return mockOrganizations
        },
        async listOrgRequests(): Promise<OrgRequest[]> {
            return [
                {
                    id: "req-1",
                    name: "Komunitas Penulis Kampus",
                    description: "Komunitas untuk mahasiswa yang hobi menulis cerpen, novel, dan puisi.",
                    requester_id: "user-3",
                    requester: mockUsers[2],
                    status: "pending",
                    created_at: "2026-01-10T00:00:00Z",
                },
            ]
        },
        async approveOrgRequest(_id: string): Promise<void> { },
        async rejectOrgRequest(_id: string, _reason?: string): Promise<void> { },
        async getStats(): Promise<{ orgs: number; users: number; events: number }> {
            return { orgs: mockOrganizations.length, users: mockUsers.length * 100, events: mockEvents.length }
        },
        async getAuditLogs(_params?: { action?: string; entity?: string }): Promise<AuditLog[]> {
            return [
                {
                    id: "log-1",
                    action: "create",
                    entity_type: "organization",
                    entity_id: "org-1",
                    actor_id: "user-5",
                    actor_name: "Super Admin",
                    created_at: "2026-01-01T00:00:00Z",
                },
                {
                    id: "log-2",
                    action: "update",
                    entity_type: "event",
                    entity_id: "event-1",
                    actor_id: "user-2",
                    actor_name: "Ahmad Ketua",
                    created_at: "2026-01-15T00:00:00Z",
                },
            ]
        },
    }
}
