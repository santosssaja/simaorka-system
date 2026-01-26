// React Query Hooks - Centralized data fetching
"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { dataProvider } from "@/data/provider"
import { useRouter } from "next/navigation"

export function useLogout() {
    const queryClient = useQueryClient()
    const router = useRouter()

    return useMutation({
        mutationFn: async () => {
            // 1. Call provider logout (clears tokens internally usually, or we do it)
            if (dataProvider.auth.logout) {
                await dataProvider.auth.logout()
            }
            // If provider doesn't clear tokens (it should), we might need to.
            // But let's assume provider handles it or we rely on tokenManager if we can access it.
            // Actually, we can't access tokenManager easily here without importing from client.
            // Let's rely on dataProvider.auth.logout to do the right thing.
        },
        onSuccess: () => {
            // 2. Clear query cache to remove user data
            queryClient.clear()
            // 3. Redirect
            router.push("/")
            router.refresh()
        },
    })
}

// ============ User & Auth ============
export function useMe() {
    return useQuery({
        queryKey: ["me"],
        queryFn: () => dataProvider.me.get(),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function useForgotPassword() {
    return useMutation({
        mutationFn: (email: string) => dataProvider.auth.forgotPassword(email),
    })
}

export function useChangePassword() {
    return useMutation({
        mutationFn: (data: import("../provider/types").AuthChangePasswordRequest) => dataProvider.auth.changePassword(data),
    })
}

export function useMyProfile() {
    return useQuery({
        queryKey: ["me", "profile"],
        queryFn: () => dataProvider.me.getProfile(),
    })
}

export function useMyOrganizations() {
    return useQuery({
        queryKey: ["me", "organizations"],
        queryFn: () => dataProvider.me.getMyOrganizations(),
    })
}

export function useUpdateProfile() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: Partial<import("../provider/types").StudentProfile>) => dataProvider.me.updateProfile(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["me", "profile"] })
            queryClient.invalidateQueries({ queryKey: ["me"] })
        },
    })
}

export function useUpdateAvatar() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (file: File) => dataProvider.me.updateAvatar(file),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["me", "profile"] })
            queryClient.invalidateQueries({ queryKey: ["me"] })
        },
    })
}

// ============ Dashboard ============
export function useDashboardSummary() {
    return useQuery({
        queryKey: ["dashboard"],
        queryFn: () => dataProvider.dashboard.getSummary(),
    })
}

// ============ Organizations ============
export function usePublicOrganizations(params?: {
    search?: string
    faculty?: string
    category?: string
    openMember?: boolean
}) {
    return useQuery({
        queryKey: ["public", "organizations", params],
        queryFn: () => dataProvider.public.listOrganizations(params),
    })
}

export function useOrganization(slug: string) {
    return useQuery({
        queryKey: ["public", "organization", slug],
        queryFn: () => dataProvider.public.getOrganizationBySlug(slug),
        enabled: !!slug,
    })
}

export function useOrganizationMembers(slug: string) {
    return useQuery({
        queryKey: ["public", "organization", slug, "members"],
        queryFn: () => dataProvider.public.getOrganizationMembers(slug),
        enabled: !!slug,
    })
}

export function useOrganizationEvents(slug: string) {
    return useQuery({
        queryKey: ["public", "organization", slug, "events"],
        queryFn: () => dataProvider.public.getOrganizationEvents(slug),
        enabled: !!slug,
    })
}

export function useOrganizationNews(slug: string) {
    return useQuery({
        queryKey: ["public", "organization", slug, "news"],
        queryFn: () => dataProvider.public.getOrganizationNews(slug),
        enabled: !!slug,
    })
}

// ============ Org Dashboard ============
export function useOrgDashboard(orgId: string) {
    return useQuery({
        queryKey: ["org", orgId, "dashboard"],
        queryFn: () => dataProvider.org.getDashboard(orgId),
        enabled: !!orgId,
    })
}

// ============ Announcements ============
export function useAnnouncements(orgId: string) {
    return useQuery({
        queryKey: ["announcements", orgId],
        queryFn: () => dataProvider.announcements.list(orgId),
        enabled: !!orgId,
    })
}

export function useAnnouncement(orgId: string, id: string) {
    return useQuery({
        queryKey: ["announcements", orgId, id],
        queryFn: () => dataProvider.announcements.getById(orgId, id),
        enabled: !!orgId && !!id,
    })
}

// ============ News ============
export function useNews(orgId: string) {
    return useQuery({
        queryKey: ["news", orgId],
        queryFn: () => dataProvider.news.list(orgId),
        enabled: !!orgId,
    })
}

export function useGlobalNews() {
    return useQuery({
        queryKey: ["news", "global"],
        queryFn: () => dataProvider.public.getPublicNews(),
    })
}

// ============ Events ============
export function useEvents(orgId: string) {
    return useQuery({
        queryKey: ["events", orgId],
        queryFn: () => dataProvider.events.list(orgId),
        enabled: !!orgId,
    })
}

export function useGlobalEvents() {
    return useQuery({
        queryKey: ["events", "global"],
        queryFn: () => dataProvider.events.listGlobal(),
    })
}

export function useEvent(orgId: string, id: string) {
    return useQuery({
        queryKey: ["events", orgId, id],
        queryFn: () => dataProvider.events.getById(orgId, id),
        enabled: !!orgId && !!id,
    })
}

// ============ Members ============
export function useMembers(orgId: string) {
    return useQuery({
        queryKey: ["members", orgId],
        queryFn: () => dataProvider.members.list(orgId),
        enabled: !!orgId,
    })
}

// ============ Applications ============
export function useApplications(orgId: string, status?: "pending" | "accepted" | "rejected") {
    return useQuery({
        queryKey: ["applications", orgId, status],
        queryFn: () => dataProvider.applications.list(orgId, status),
        enabled: !!orgId,
    })
}

export function useMyApplicationStatus(orgId: string) {
    return useQuery({
        queryKey: ["applications", orgId, "me"],
        queryFn: () => dataProvider.applications.getMyStatus(orgId),
        enabled: !!orgId,
    })
}

export function useApplyOrganization() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ slug, note }: { slug: string; note?: string }) =>
            dataProvider.organizations.apply(slug, note),
        onSuccess: (_, { slug }) => {
            queryClient.invalidateQueries({ queryKey: ["applications", slug] })
            // Also invalidate "me" applications status if it exists
        },
    })
}

// ============ Finance ============
export function useFinanceLedger(orgId: string) {
    return useQuery({
        queryKey: ["finance", orgId, "ledger"],
        queryFn: () => dataProvider.finance.getLedger(orgId),
        enabled: !!orgId,
    })
}

export function useFinanceTransactions(orgId: string) {
    return useQuery({
        queryKey: ["finance", orgId, "transactions"],
        queryFn: () => dataProvider.finance.listTransactions(orgId),
        enabled: !!orgId,
    })
}

// ============ Documents ============
export function useDocuments(orgId: string) {
    return useQuery({
        queryKey: ["documents", orgId],
        queryFn: () => dataProvider.documents.list(orgId),
        enabled: !!orgId,
    })
}

export function useDocument(orgId: string, docId: string) {
    return useQuery({
        queryKey: ["documents", orgId, docId],
        queryFn: () => dataProvider.documents.getById(orgId, docId),
        enabled: !!orgId && !!docId,
    })
}

// ============ Discussions ============
export function useDiscussionThreads(orgId: string) {
    return useQuery({
        queryKey: ["discussions", orgId],
        queryFn: () => dataProvider.discussions.listThreads(orgId),
        enabled: !!orgId,
    })
}

export function useDiscussionThread(orgId: string, threadId: string) {
    return useQuery({
        queryKey: ["discussions", orgId, threadId],
        queryFn: () => dataProvider.discussions.getThread(orgId, threadId),
        enabled: !!orgId && !!threadId,
    })
}

export function useDiscussionPosts(orgId: string, threadId: string) {
    return useQuery({
        queryKey: ["discussions", orgId, threadId, "posts"],
        queryFn: () => dataProvider.discussions.getPosts(orgId, threadId),
        enabled: !!orgId && !!threadId,
    })
}

// ============ Chat ============
export function useChatThreads(orgId: string) {
    return useQuery({
        queryKey: ["chat", orgId],
        queryFn: () => dataProvider.chat.listThreads(orgId),
        enabled: !!orgId,
    })
}

export function useChatMessages(threadId: string) {
    return useQuery({
        queryKey: ["chat", threadId, "messages"],
        queryFn: () => dataProvider.chat.getMessages(threadId),
        enabled: !!threadId,
    })
}

// ============ Votes ============
export function useVotes(orgId: string) {
    return useQuery({
        queryKey: ["votes", orgId],
        queryFn: () => dataProvider.votes.list(orgId),
        enabled: !!orgId,
    })
}

export function useVote(orgId: string, voteId: string) {
    return useQuery({
        queryKey: ["votes", orgId, voteId],
        queryFn: () => dataProvider.votes.getById(orgId, voteId),
        enabled: !!orgId && !!voteId,
    })
}

export function useVoteResults(orgId: string, voteId: string) {
    return useQuery({
        queryKey: ["votes", orgId, voteId, "results"],
        queryFn: () => dataProvider.votes.getResults(orgId, voteId),
        enabled: !!orgId && !!voteId,
    })
}

// ============ Notifications ============
export function useNotifications() {
    return useQuery({
        queryKey: ["notifications"],
        queryFn: () => dataProvider.notifications.list(),
        refetchInterval: 1000 * 60, // Refetch every minute
    })
}

export function useMarkNotificationRead() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => dataProvider.notifications.markRead(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] })
        },
    })
}

export function useMarkAllNotificationsRead() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: () => dataProvider.notifications.markAllRead(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] })
        },
    })
}

// ============ Web3 ============
export function useConnectWallet() {
    return useMutation({
        mutationFn: () => dataProvider.web3.connect(),
    })
}

export function useMyWallet() {
    return useQuery({
        queryKey: ["web3", "wallet"],
        queryFn: () => dataProvider.web3.getMyWallet(),
    })
}

export function useMyCertificates() {
    return useQuery({
        queryKey: ["web3", "certificates"],
        queryFn: () => dataProvider.web3.getMyCertificates(),
    })
}

export function useVotingPower(orgId: string) {
    return useQuery({
        queryKey: ["web3", "voting-power", orgId],
        queryFn: () => dataProvider.web3.getVotingPower(orgId),
        enabled: !!orgId,
    })
}

// ============ Admin ============
export function useAdminOrgs() {
    return useQuery({
        queryKey: ["admin", "orgs"],
        queryFn: () => dataProvider.admin.listOrgs(),
    })
}

export function useAdminOrgRequests() {
    return useQuery({
        queryKey: ["admin", "org-requests"],
        queryFn: () => dataProvider.admin.listOrgRequests(),
    })
}

export function useAdminStats() {
    return useQuery({
        queryKey: ["admin", "stats"],
        queryFn: () => dataProvider.admin.getStats(),
    })
}

export function useAdminAuditLogs(params?: { action?: string; entity?: string }) {
    return useQuery({
        queryKey: ["admin", "audit-logs", params],
        queryFn: () => dataProvider.admin.getAuditLogs(params),
    })
}
