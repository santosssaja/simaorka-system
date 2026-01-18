// API Provider - Calls REST API backend
import type { DataProvider } from "./interface"
import type {
    User,
    StudentProfile,
    Organization,
    OrganizationMember,
    OrgApplication,
    Announcement,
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
    NewsPost,
} from "./types"

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api"

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options?.headers,
        },
        credentials: "include",
    })
    if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`)
    }
    return res.json()
}

// Stub implementation - will be completed when backend is ready
export class ApiProvider implements DataProvider {
    auth = {
        async loginGoogle(): Promise<void> {
            window.location.href = `${API_BASE}/auth/google`
        },
        async logout(): Promise<void> {
            await apiFetch("/auth/logout", { method: "POST" })
        },
        async getSession(): Promise<{ user: User } | null> {
            try {
                return await apiFetch("/auth/session")
            } catch {
                return null
            }
        },
    }

    me = {
        async get(): Promise<User | null> {
            try {
                return await apiFetch("/me")
            } catch {
                return null
            }
        },
        async getProfile(): Promise<StudentProfile | null> {
            try {
                return await apiFetch("/me/profile")
            } catch {
                return null
            }
        },
        async updateProfile(data: Partial<StudentProfile>): Promise<StudentProfile> {
            return apiFetch("/me/profile", { method: "PUT", body: JSON.stringify(data) })
        },
    }

    public = {
        async listOrganizations(params?: { search?: string; openMember?: boolean }): Promise<Organization[]> {
            const query = new URLSearchParams()
            if (params?.search) query.set("search", params.search)
            if (params?.openMember) query.set("open_member", "true")
            return apiFetch(`/public/organizations?${query}`)
        },
        async getOrganizationBySlug(slug: string): Promise<Organization | null> {
            try {
                return await apiFetch(`/public/organizations/${slug}`)
            } catch {
                return null
            }
        },
        async getOrganizationMembers(slug: string): Promise<OrganizationMember[]> {
            return apiFetch(`/public/organizations/${slug}/members`)
        },
        async getOrganizationEvents(slug: string): Promise<Event[]> {
            return apiFetch(`/public/organizations/${slug}/events`)
        },
        async getOrganizationNews(slug: string): Promise<NewsPost[]> {
            return apiFetch(`/public/organizations/${slug}/news`)
        },
    }

    dashboard = {
        async getSummary(): Promise<DashboardSummary> {
            return apiFetch("/dashboard")
        },
    }

    org = {
        async getDashboard(orgId: string): Promise<OrgDashboard> {
            return apiFetch(`/orgs/${orgId}/dashboard`)
        },
        async getById(orgId: string): Promise<Organization | null> {
            try {
                return await apiFetch(`/orgs/${orgId}`)
            } catch {
                return null
            }
        },
        async update(orgId: string, data: Partial<Organization>): Promise<Organization> {
            return apiFetch(`/orgs/${orgId}`, { method: "PUT", body: JSON.stringify(data) })
        },
    }

    announcements = {
        async list(orgId: string): Promise<Announcement[]> {
            return apiFetch(`/orgs/${orgId}/announcements`)
        },
        async getById(orgId: string, id: string): Promise<Announcement | null> {
            try {
                return await apiFetch(`/orgs/${orgId}/announcements/${id}`)
            } catch {
                return null
            }
        },
        async create(orgId: string, data: Omit<Announcement, "id" | "created_at">): Promise<Announcement> {
            return apiFetch(`/orgs/${orgId}/announcements`, { method: "POST", body: JSON.stringify(data) })
        },
        async update(orgId: string, id: string, data: Partial<Announcement>): Promise<Announcement> {
            return apiFetch(`/orgs/${orgId}/announcements/${id}`, { method: "PUT", body: JSON.stringify(data) })
        },
        async delete(orgId: string, id: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/announcements/${id}`, { method: "DELETE" })
        },
    }

    events = {
        async list(orgId: string): Promise<Event[]> {
            return apiFetch(`/orgs/${orgId}/events`)
        },
        async listGlobal(): Promise<Event[]> {
            return apiFetch("/events")
        },
        async getById(orgId: string, id: string): Promise<Event | null> {
            try {
                return await apiFetch(`/orgs/${orgId}/events/${id}`)
            } catch {
                return null
            }
        },
        async create(orgId: string, data: Omit<Event, "id" | "created_at">): Promise<Event> {
            return apiFetch(`/orgs/${orgId}/events`, { method: "POST", body: JSON.stringify(data) })
        },
        async update(orgId: string, id: string, data: Partial<Event>): Promise<Event> {
            return apiFetch(`/orgs/${orgId}/events/${id}`, { method: "PUT", body: JSON.stringify(data) })
        },
        async delete(orgId: string, id: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/events/${id}`, { method: "DELETE" })
        },
        async rsvp(orgId: string, id: string, status: AttendanceStatus): Promise<void> {
            await apiFetch(`/orgs/${orgId}/events/${id}/rsvp`, { method: "POST", body: JSON.stringify({ status }) })
        },
        async setReminder(orgId: string, id: string, remindAt: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/events/${id}/reminder`, { method: "POST", body: JSON.stringify({ remind_at: remindAt }) })
        },
    }

    members = {
        async list(orgId: string): Promise<OrganizationMember[]> {
            return apiFetch(`/orgs/${orgId}/members`)
        },
        async updateRole(orgId: string, memberId: string, roles: string[]): Promise<void> {
            await apiFetch(`/orgs/${orgId}/members/${memberId}/role`, { method: "PUT", body: JSON.stringify({ roles }) })
        },
        async updatePosition(orgId: string, memberId: string, position: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/members/${memberId}/position`, { method: "PUT", body: JSON.stringify({ position }) })
        },
        async kick(orgId: string, memberId: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/members/${memberId}`, { method: "DELETE" })
        },
    }

    applications = {
        async list(orgId: string, status?: "pending" | "accepted" | "rejected"): Promise<OrgApplication[]> {
            const query = status ? `?status=${status}` : ""
            return apiFetch(`/orgs/${orgId}/applications${query}`)
        },
        async apply(orgId: string, note?: string): Promise<OrgApplication> {
            return apiFetch(`/orgs/${orgId}/applications`, { method: "POST", body: JSON.stringify({ note }) })
        },
        async accept(orgId: string, applicationId: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/applications/${applicationId}/accept`, { method: "POST" })
        },
        async reject(orgId: string, applicationId: string, reason?: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/applications/${applicationId}/reject`, { method: "POST", body: JSON.stringify({ reason }) })
        },
        async cancel(orgId: string, applicationId: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/applications/${applicationId}`, { method: "DELETE" })
        },
        async getMyStatus(orgId: string): Promise<OrgApplication | null> {
            try {
                return await apiFetch(`/orgs/${orgId}/applications/me`)
            } catch {
                return null
            }
        },
    }

    finance = {
        async getLedger(orgId: string): Promise<FinanceLedger | null> {
            try {
                return await apiFetch(`/orgs/${orgId}/finance/ledger`)
            } catch {
                return null
            }
        },
        async listTransactions(orgId: string): Promise<FinanceTransaction[]> {
            return apiFetch(`/orgs/${orgId}/finance/transactions`)
        },
        async createTransaction(orgId: string, data: Omit<FinanceTransaction, "id" | "created_by">): Promise<FinanceTransaction> {
            return apiFetch(`/orgs/${orgId}/finance/transactions`, { method: "POST", body: JSON.stringify(data) })
        },
    }

    documents = {
        async list(orgId: string): Promise<OrgDocument[]> {
            return apiFetch(`/orgs/${orgId}/documents`)
        },
        async getById(orgId: string, docId: string): Promise<OrgDocument | null> {
            try {
                return await apiFetch(`/orgs/${orgId}/documents/${docId}`)
            } catch {
                return null
            }
        },
        async upload(orgId: string, data: Omit<OrgDocument, "id" | "created_at">, file?: File): Promise<OrgDocument> {
            const formData = new FormData()
            Object.entries(data).forEach(([k, v]) => formData.append(k, String(v)))
            if (file) formData.append("file", file)
            const res = await fetch(`${API_BASE}/orgs/${orgId}/documents`, {
                method: "POST",
                body: formData,
                credentials: "include",
            })
            return res.json()
        },
        async uploadVersion(orgId: string, docId: string, file: File): Promise<DocumentVersion> {
            const formData = new FormData()
            formData.append("file", file)
            const res = await fetch(`${API_BASE}/orgs/${orgId}/documents/${docId}/versions`, {
                method: "POST",
                body: formData,
                credentials: "include",
            })
            return res.json()
        },
        async delete(orgId: string, docId: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/documents/${docId}`, { method: "DELETE" })
        },
        async getSignedUrl(orgId: string, docId: string): Promise<string> {
            const res = await apiFetch<{ url: string }>(`/orgs/${orgId}/documents/${docId}/download`)
            return res.url
        },
    }

    discussions = {
        async listThreads(orgId: string): Promise<DiscussionThread[]> {
            return apiFetch(`/orgs/${orgId}/discussions`)
        },
        async getThread(orgId: string, threadId: string): Promise<DiscussionThread | null> {
            try {
                return await apiFetch(`/orgs/${orgId}/discussions/${threadId}`)
            } catch {
                return null
            }
        },
        async getPosts(orgId: string, threadId: string): Promise<DiscussionPost[]> {
            return apiFetch(`/orgs/${orgId}/discussions/${threadId}/posts`)
        },
        async createThread(orgId: string, data: { title: string; content: string }): Promise<DiscussionThread> {
            return apiFetch(`/orgs/${orgId}/discussions`, { method: "POST", body: JSON.stringify(data) })
        },
        async createPost(orgId: string, threadId: string, content: string, parentId?: string): Promise<DiscussionPost> {
            return apiFetch(`/orgs/${orgId}/discussions/${threadId}/posts`, { method: "POST", body: JSON.stringify({ content, parent_id: parentId }) })
        },
        async lockThread(orgId: string, threadId: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/discussions/${threadId}/lock`, { method: "POST" })
        },
    }

    chat = {
        async listThreads(orgId: string): Promise<ChatThread[]> {
            return apiFetch(`/orgs/${orgId}/chat`)
        },
        async getMessages(threadId: string, before?: string): Promise<ChatMessage[]> {
            const query = before ? `?before=${before}` : ""
            return apiFetch(`/chat/${threadId}/messages${query}`)
        },
        async sendMessage(threadId: string, content: string): Promise<ChatMessage> {
            return apiFetch(`/chat/${threadId}/messages`, { method: "POST", body: JSON.stringify({ content }) })
        },
    }

    votes = {
        async list(orgId: string): Promise<Vote[]> {
            return apiFetch(`/orgs/${orgId}/votes`)
        },
        async getById(orgId: string, voteId: string): Promise<Vote | null> {
            try {
                return await apiFetch(`/orgs/${orgId}/votes/${voteId}`)
            } catch {
                return null
            }
        },
        async create(orgId: string, data: Omit<Vote, "id" | "status" | "results">): Promise<Vote> {
            return apiFetch(`/orgs/${orgId}/votes`, { method: "POST", body: JSON.stringify(data) })
        },
        async cast(orgId: string, voteId: string, optionId: string): Promise<void> {
            await apiFetch(`/orgs/${orgId}/votes/${voteId}/cast`, { method: "POST", body: JSON.stringify({ option_id: optionId }) })
        },
        async getResults(orgId: string, voteId: string): Promise<Record<string, number>> {
            return apiFetch(`/orgs/${orgId}/votes/${voteId}/results`)
        },
    }

    notifications = {
        async list(): Promise<Notification[]> {
            return apiFetch("/notifications")
        },
        async markRead(id: string): Promise<void> {
            await apiFetch(`/notifications/${id}/read`, { method: "POST" })
        },
        async markAllRead(): Promise<void> {
            await apiFetch("/notifications/read-all", { method: "POST" })
        },
    }

    web3 = {
        async getWalletNonce(): Promise<string> {
            const res = await apiFetch<{ nonce: string }>("/web3/nonce")
            return res.nonce
        },
        async verifyWallet(address: string, signature: string): Promise<WalletInfo> {
            return apiFetch("/web3/verify", { method: "POST", body: JSON.stringify({ address, signature }) })
        },
        async getMyWallet(): Promise<WalletInfo | null> {
            try {
                return await apiFetch("/web3/wallet")
            } catch {
                return null
            }
        },
        async getMyCertificates(): Promise<RoleCertificate[]> {
            return apiFetch("/web3/certificates")
        },
        async getVotingPower(orgId: string): Promise<number> {
            const res = await apiFetch<{ power: number }>(`/orgs/${orgId}/web3/voting-power`)
            return res.power
        },
    }

    admin = {
        async listOrgs(): Promise<Organization[]> {
            return apiFetch("/admin/orgs")
        },
        async listOrgRequests(): Promise<OrgRequest[]> {
            return apiFetch("/admin/org-requests")
        },
        async approveOrgRequest(id: string): Promise<void> {
            await apiFetch(`/admin/org-requests/${id}/approve`, { method: "POST" })
        },
        async rejectOrgRequest(id: string, reason?: string): Promise<void> {
            await apiFetch(`/admin/org-requests/${id}/reject`, { method: "POST", body: JSON.stringify({ reason }) })
        },
        async getStats(): Promise<{ orgs: number; users: number; events: number }> {
            return apiFetch("/admin/stats")
        },
        async getAuditLogs(params?: { action?: string; entity?: string }): Promise<AuditLog[]> {
            const query = new URLSearchParams()
            if (params?.action) query.set("action", params.action)
            if (params?.entity) query.set("entity", params.entity)
            return apiFetch(`/admin/audit-logs?${query}`)
        },
    }
}
