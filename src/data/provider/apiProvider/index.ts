// API Provider - Modular REST API implementation
// Assembles all domain modules into a single DataProvider compatible interface

import type { DataProvider } from "../interface"
import { tokenManager } from "./client"

// Import domain modules
import { authApi } from "./auth"
import { meApi } from "./me"
import { organizationsApi } from "./organizations"
import { eventsApi } from "./events"
import { announcementsApi } from "./announcements"
import { newsApi } from "./news"
import { notificationsApi } from "./notifications"
import { membersApi, applicationsApi } from "./members"
import { documentsApi } from "./documents"
import { discussionsApi } from "./discussions"
import { chatsApi } from "./chats"
import { votesApi } from "./votes"
import { financeApi } from "./finance"
import { adminApi } from "./admin"
import { web3Api } from "./web3"
import { orgRequestsApi } from "./orgRequests"

/**
 * API Provider implementation
 * Uses modular domain files that call the REST API
 */
export const apiProvider: DataProvider = {
    // ============ Auth ============
    auth: {
        async loginGoogle(token?: string) {
            if (token) {
                return authApi.loginGoogle(token)
            }
            authApi.redirectToGoogle()
        },
        async login(data) {
            return authApi.login(data)
        },
        async register(data) {
            return authApi.register(data)
        },
        async logout() {
            await authApi.logout()
        },
        async getSession() {
            return authApi.getSession()
        },
        async forgotPassword(email) {
            return authApi.forgotPassword(email)
        },
        async changePassword(data) {
            return authApi.changePassword(data)
        },
    },

    // ============ Me ============
    me: {
        async get() {
            return meApi.get()
        },
        async getProfile() {
            return meApi.getProfile()
        },
        async updateProfile(data) {
            return meApi.updateProfile(data)
        },
        async updateAvatar(file) {
            return meApi.updateAvatar(file)
        },
        async getMyOrganizations() {
            return meApi.getMyOrganizations()
        },
    },

    // ============ Public ============
    public: {
        async listOrganizations(params) {
            return organizationsApi.list(params)
        },
        async getOrganizationBySlug(slug) {
            return organizationsApi.getBySlug(slug)
        },
        async getOrganizationMembers(slug) {
            return organizationsApi.getMembers(slug)
        },
        async getOrganizationEvents(slug) {
            return organizationsApi.getEvents(slug)
        },
        async getOrganizationNews(slug) {
            return organizationsApi.getNews(slug)
        },
        async getPublicNews() {
            return newsApi.listPublic()
        },
    },

    // ============ Dashboard ============
    dashboard: {
        async getSummary() {
            // Aggregate from multiple endpoints
            const [orgs, notifications] = await Promise.all([
                organizationsApi.list(),
                notificationsApi.list(),
            ])
            const unreadAnnouncements = notifications.filter(
                (n) => n.type === "announcement" && !n.is_read
            ).length

            return {
                unread_announcements: unreadAnnouncements,
                upcoming_events: [],
                my_organizations: orgs.slice(0, 5),
                pending_applications: 0,
            }
        },
    },

    // ============ Organizations ============
    organizations: {
        async apply(slug, note) {
            return organizationsApi.apply(slug, note)
        },
    },

    // ============ Organization ============
    org: {
        async getDashboard(orgId) {
            const [announcements, events, members] = await Promise.all([
                announcementsApi.list(orgId),
                eventsApi.list(orgId),
                membersApi.list(orgId),
            ])

            const now = new Date()
            const upcomingEvents = events.filter((e) => new Date(e.start_at) > now)

            return {
                unread_announcements: announcements.filter((a) => !a.is_read).length,
                upcoming_events: upcomingEvents.slice(0, 5),
                recent_feed: [...announcements, ...events]
                    .sort((a, b) => new Date(b.created_at || "").getTime() - new Date(a.created_at || "").getTime())
                    .slice(0, 10),
                member_count: members.length,
                pending_applications: 0,
            }
        },
        async getById(orgId) {
            return organizationsApi.getById(orgId)
        },
        async update(orgId, data) {
            return organizationsApi.update(orgId, data)
        },
    },

    // ============ Announcements ============
    announcements: {
        async list(orgId) {
            return announcementsApi.list(orgId)
        },
        async getById(orgId, id) {
            return announcementsApi.getById(orgId, id)
        },
        async create(orgId, data) {
            return announcementsApi.create(orgId, data)
        },
        async update(orgId, id, data) {
            return announcementsApi.update(orgId, id, data)
        },
        async delete(orgId, id) {
            return announcementsApi.delete(orgId, id)
        },
    },

    // ============ News ============
    news: {
        async list(orgId) {
            return newsApi.list(orgId)
        },
        async getById(orgId, id) {
            return newsApi.getById(orgId, id)
        },
        async create(orgId, data) {
            return newsApi.create(orgId, data)
        },
        async update(orgId, id, data) {
            return newsApi.update(orgId, id, data)
        },
        async delete(orgId, id) {
            return newsApi.delete(orgId, id)
        },
    },

    // ============ Events ============
    events: {
        async list(orgId) {
            return eventsApi.list(orgId)
        },
        async listGlobal() {
            return eventsApi.listGlobal()
        },
        async getById(orgId, id) {
            return eventsApi.getById(orgId, id)
        },
        async create(orgId, data) {
            return eventsApi.create(orgId, data)
        },
        async update(orgId, id, data) {
            return eventsApi.update(orgId, id, data)
        },
        async delete(orgId, id) {
            return eventsApi.delete(orgId, id)
        },
        async rsvp(orgId, id, status) {
            return eventsApi.rsvp(orgId, id, status)
        },
        async setReminder(orgId, id, remindAt) {
            return eventsApi.setReminder(orgId, id, remindAt)
        },
    },

    // ============ Members ============
    members: {
        async list(orgId) {
            return membersApi.list(orgId)
        },
        async updateRole(orgId, memberId, roles) {
            return membersApi.updateRole(orgId, memberId, roles)
        },
        async updatePosition(orgId, memberId, position) {
            return membersApi.updatePosition(orgId, memberId, position)
        },
        async kick(orgId, memberId) {
            return membersApi.kick(orgId, memberId)
        },
    },

    // ============ Applications ============
    applications: {
        async list(orgId, status) {
            return applicationsApi.list(orgId, status)
        },
        async apply(orgId, note) {
            return applicationsApi.apply(orgId, note)
        },
        async accept(orgId, applicationId) {
            return applicationsApi.accept(orgId, applicationId)
        },
        async reject(orgId, applicationId, reason) {
            return applicationsApi.reject(orgId, applicationId, reason)
        },
        async cancel(orgId, applicationId) {
            return applicationsApi.cancel(orgId, applicationId)
        },
        async getMyStatus(orgId) {
            return applicationsApi.getMyStatus(orgId)
        },
    },

    // ============ Finance ============
    finance: {
        async getLedger(orgId) {
            return financeApi.getLedger(orgId)
        },
        async listTransactions(orgId) {
            return financeApi.listTransactions(orgId)
        },
        async createTransaction(orgId, data) {
            return financeApi.createTransaction(orgId, data)
        },
    },

    // ============ Documents ============
    documents: {
        async list(orgId) {
            return documentsApi.list(orgId)
        },
        async getById(orgId, docId) {
            return documentsApi.getById(orgId, docId)
        },
        async upload(orgId, data, file) {
            return documentsApi.upload(orgId, data, file)
        },
        async uploadVersion(orgId, docId, file) {
            return documentsApi.uploadVersion(orgId, docId, file)
        },
        async delete(orgId, docId) {
            return documentsApi.delete(orgId, docId)
        },
        async getSignedUrl(orgId, docId) {
            return documentsApi.getSignedUrl(orgId, docId)
        },
    },

    // ============ Discussions ============
    discussions: {
        async listThreads(orgId) {
            return discussionsApi.listThreads(orgId)
        },
        async getThread(orgId, threadId) {
            return discussionsApi.getThread(orgId, threadId)
        },
        async getPosts(orgId, threadId) {
            return discussionsApi.getPosts(orgId, threadId)
        },
        async createThread(orgId, data) {
            return discussionsApi.createThread(orgId, data)
        },
        async createPost(orgId, threadId, content, parentId) {
            return discussionsApi.createPost(orgId, threadId, content, parentId)
        },
        async lockThread(orgId, threadId) {
            return discussionsApi.lockThread(orgId, threadId)
        },
    },

    // ============ Chat ============
    chat: {
        async listThreads(orgId) {
            return chatsApi.listThreads(orgId)
        },
        async getMessages(threadId, before) {
            return chatsApi.getMessages(threadId, before)
        },
        async sendMessage(threadId, content) {
            return chatsApi.sendMessage(threadId, content)
        },
    },

    // ============ Votes ============
    votes: {
        async list(orgId) {
            return votesApi.list(orgId)
        },
        async getById(orgId, voteId) {
            return votesApi.getById(orgId, voteId)
        },
        async create(orgId, data) {
            return votesApi.create(orgId, data)
        },
        async cast(orgId, voteId, optionId) {
            return votesApi.cast(orgId, voteId, optionId)
        },
        async getResults(orgId, voteId) {
            return votesApi.getResults(orgId, voteId)
        },
    },

    // ============ Notifications ============
    notifications: {
        async list() {
            return notificationsApi.list()
        },
        async markRead(id) {
            return notificationsApi.markRead(id)
        },
        async markAllRead() {
            return notificationsApi.markAllRead()
        },
    },

    // ============ Web3 ============
    web3: {
        // Client-side
        connect: web3Api.connect,
        payDues: web3Api.payDues,
        checkRole: web3Api.checkRole,

        // Server-side
        async getWalletNonce() {
            // Get connected wallet address first
            return web3Api.getWalletNonce("")
        },
        async verifyWallet(address, signature) {
            return web3Api.verifyWallet(address, signature)
        },
        async getMyWallet() {
            return web3Api.getMyWallet()
        },
        async getMyCertificates() {
            return web3Api.getMyCertificates()
        },
        async getVotingPower(orgId) {
            return web3Api.getVotingPower(orgId)
        },
    },

    // ============ Admin ============
    admin: {
        async listOrgs() {
            return adminApi.listOrgs()
        },
        async listOrgRequests() {
            return adminApi.listOrgRequests()
        },
        async approveOrgRequest(id) {
            return adminApi.approveOrgRequest(id)
        },
        async rejectOrgRequest(id, reason) {
            return adminApi.rejectOrgRequest(id, reason)
        },
        async getStats() {
            const stats = await adminApi.getStats()
            return {
                orgs: stats.total_organizations || stats.orgs || 0,
                users: stats.total_users || stats.users || 0,
                events: stats.total_events || stats.events || 0,
            }
        },
        async getAuditLogs(params) {
            return adminApi.getAuditLogs(params)
        },
    },

    // ============ Org Requests ============
    orgRequests: {
        async create(data) {
            await orgRequestsApi.create(data)
        },
    },
}

// Export individual modules for direct use
export {
    authApi,
    meApi,
    organizationsApi,
    eventsApi,
    announcementsApi,
    newsApi,
    notificationsApi,
    membersApi,
    applicationsApi,
    documentsApi,
    discussionsApi,
    chatsApi,
    votesApi,
    financeApi,
    adminApi,
    web3Api,
    orgRequestsApi,
    tokenManager,
}

export default apiProvider
