// Provider Types - DTOs and Interfaces
// This file defines the shape of data used across all providers
import { ethers } from "ethers"

// ============ User & Auth ============
export interface User {
    id: string
    email: string
    full_name?: string
    avatar_url?: string
    role?: string // "superadmin" | "org_admin" | "student"
    is_active: boolean
    is_superuser?: boolean
    is_staff?: boolean
}

export interface AuthLoginRequest {
    email: string
    password: string
}

export interface AuthRegisterRequest {
    email: string
    password: string
    full_name: string
    nim?: string
    faculty: string
    major: string
    entry_year: number
}

export interface AuthChangePasswordRequest {
    old_password?: string
    new_password: string
    confirm_password?: string
    password?: string // fallback if API differs
    password_confirm?: string // fallback
}

export interface AuthLoginResponse {
    access_token: string
    refresh_token?: string
    user: User
}

export interface GoogleLoginRequest {
    token: string
}

export interface EmailPreferences {
    announcements: boolean
    events: boolean
    news: boolean
    discussions: boolean
    marketing: boolean
}

// ============ API Client Types ============
export interface ApiError {
    success: false
    error: {
        code: string
        message: string
        details?: Record<string, unknown>
    }
}

export interface PaginatedResponse<T> {
    count?: number
    next?: string | null
    previous?: string | null
    results?: T[]
    data?: T[]
    meta?: {
        count: number
        next: string | null
        previous: string | null
        page_size: number
        current_page: number
        total_pages: number
    }
}

export interface ListOrganizationsParams {
    search?: string
    category?: string
    faculty?: string
    openMember?: boolean
    page?: number
    pageSize?: number
}

export interface StudentProfile {
    user_id: string
    nim: string
    full_name: string
    faculty: string
    major: string
    entry_year: number
    profile_photo_url?: string
    bio?: string
}

// ============ Organization ============
export type OrgStatus = "draft" | "active" | "suspended"
export type MembershipStatus = "pending" | "active" | "rejected" | "removed"

export interface Organization {
    id: string
    slug: string
    name: string
    description?: string
    vision?: string
    mission?: string
    logo_url?: string
    banner_url?: string
    contact_email?: string
    contact_phone?: string
    category?: string // "Himpunan" | "UKM" | "BEM" | "Komunitas"
    location?: string
    is_private: boolean
    open_member?: boolean // API response uses open_member
    is_open_member?: boolean // Keeping for compatibility if needed, or remove
    open_member_start_at?: string
    open_member_end_at?: string
    status?: OrgStatus
    member_count?: number
    created_at?: string
    finance_transparency?: "public" | "private"
    finance_transparency_note?: string
    contact_socials?: Record<string, string>
}

export interface OrganizationMember {
    id: string
    organization_id: string
    user_id: string
    user?: User
    status: MembershipStatus
    roles: string[]
    position?: string // jabatan inti
    joined_at?: string
}

export interface OrgApplication {
    id: string
    organization_id: string
    user_id: string
    user?: User
    note?: string
    status: "pending" | "accepted" | "rejected"
    created_at: string
    reviewed_at?: string
    reviewed_by?: string
}

// ============ Content ============
export type PostStatus = "draft" | "published" | "archived"

export interface Announcement {
    id: string
    organization_id: string
    title: string
    content: string
    is_pinned: boolean
    created_by?: string
    author_name?: string
    created_at: string
    is_read?: boolean
}

export interface NewsPost {
    id: string
    organization_id: string
    title: string
    slug: string
    summary?: string
    content: string
    cover_image_url?: string
    status: PostStatus
    published_at?: string
    author_name?: string
    created_at: string
}

// ============ Events ============
export type AttendanceStatus = "going" | "interested" | "not_going"

export interface Event {
    id: string
    organization_id: string
    title: string
    description?: string
    location?: string
    start_at: string
    end_at: string
    is_public: boolean
    max_attendees?: number
    attendees_count?: number
    my_attendance?: AttendanceStatus
    created_at?: string
}

export interface EventReminder {
    event_id: string
    user_id: string
    remind_at: string
}

// ============ Finance ============
export type FinanceTxType = "income" | "expense"

export interface FinanceLedger {
    id: string
    organization_id: string
    name: string
    currency: string
    balance?: number
}

export interface FinanceTransaction {
    id: string
    ledger_id: string
    type: FinanceTxType
    category?: string
    amount: number
    description?: string
    occurred_at: string
    created_by?: string
    attachment_url?: string
}

// ============ Documents ============
export type DocumentAccessLevel = "all_members" | "admin" | "admin_only" | "role_based"

export interface OrgDocument {
    id: string
    organization_id: string
    title: string
    type: "file" | "link"
    url: string
    size_bytes?: number
    access_level: DocumentAccessLevel
    required_roles?: string[]
    uploaded_by?: string
    created_at: string
    versions?: DocumentVersion[]
}

export interface DocumentVersion {
    id: string
    document_id: string
    version: number
    url: string
    uploaded_by?: string
    created_at: string
}

// ============ Discussions ============
export interface DiscussionThread {
    id: string
    organization_id: string
    title: string
    content: string
    author_id: string
    author_name?: string
    author_avatar?: string
    created_at: string
    updated_at: string
    reply_count: number
    is_pinned: boolean
    is_locked: boolean
}

export interface DiscussionPost {
    id: string
    thread_id: string
    content: string
    author_id: string
    author_name?: string
    author_avatar?: string
    created_at: string
    parent_id?: string
}

// ============ Chat ============
export interface ChatThread {
    id: string
    organization_id?: string
    name?: string // for group chats
    type: "direct" | "group"
    participants: { user_id: string; name: string; avatar?: string }[]
    last_message?: ChatMessage
    updated_at: string
}

export interface ChatMessage {
    id: string
    thread_id: string
    sender_id: string
    sender_name?: string
    content: string
    created_at: string
}

// ============ Voting ============
export type VoteStatus = "draft" | "active" | "closed" | "completed"

export interface Vote {
    id: string
    organization_id: string
    title: string
    description?: string
    start_at: string
    end_at: string
    status: VoteStatus
    options: VoteOption[]
    results?: Record<string, number>
    my_vote?: string
}

export interface VoteOption {
    id: string
    label: string
}

// ============ Notifications ============
export type NotificationType = "announcement" | "event" | "org_application" | "system" | "member" | "finance" | "vote"

export interface Notification {
    id: string
    user_id: string
    type: NotificationType
    title: string
    message?: string
    link?: string
    is_read: boolean
    created_at: string
}

// ============ Web3 ============
export interface WalletState {
    address: string | null
    chainId: string | null
    provider: ethers.BrowserProvider | null
    signer: ethers.JsonRpcSigner | null
}

export interface WalletInfo {
    address: string
    is_verified: boolean
    verified_at?: string
}

export interface RoleCertificate {
    token_id: string
    role: string
    position?: string
    issued_at: string
    expires_at?: string
    status: "active" | "expired" | "revoked"
    tx_hash?: string
}

// ============ Admin ============
export interface OrgRequest {
    id: string
    proposed_name: string
    proposed_slug: string
    proposed_description: string
    requester_name: string
    requester_email: string
    requester_phone: string
    status: "pending" | "approved" | "rejected" | "submitted"
    admin_note?: string
    created_at: string
    updated_at: string
    requester_user?: string
    handled_by?: string
}

export interface AuditLog {
    id: string
    action: string
    entity_type: string
    entity_id: string
    actor_id: string
    actor_name?: string
    details?: Record<string, unknown>
    created_at: string
}

// ============ Dashboard ============
export interface DashboardSummary {
    unread_announcements: number
    upcoming_events: Event[]
    my_organizations: (Organization & { role?: string })[]
    pending_applications?: number
}

export interface OrgDashboard {
    unread_announcements: number
    upcoming_events: Event[]
    recent_feed: (Announcement | Event)[]
    member_count: number
    pending_applications?: number
}
