/* matches simaorkacoreddl.sql */

export type UUID = string
export type ISODate = string

/* Enums */
export type OrgStatus = 'draft' | 'active' | 'suspended'
export type RoleScope = 'SYSTEM' | 'ORG'
export type MembershipStatus = 'pending' | 'active' | 'rejected' | 'removed'
export type PostStatus = 'draft' | 'published' | 'archived'
export type AttendanceStatus = 'going' | 'interested' | 'not_going'
export type ReminderChannel = 'in_app' | 'email'
export type NotificationType = 'announcement' | 'event' | 'org_application' | 'system'
export type FinanceTxType = 'income' | 'expense'
export type FinanceVisibility = 'members_only' | 'public_summary'
export type FinanceSource = 'manual' | 'web3'
export type DocumentType = 'file' | 'link'
export type Web3Chain = 'sepolia' | 'ethereum' | 'polygon' | 'bsc' | 'other'
export type Web3PaymentStatus = 'pending' | 'confirmed' | 'failed'

/* User & Profile */
export interface User {
    id: UUID
    email: string
    full_name?: string
    avatar_url?: string
    role?: string // simplified global role (e.g. 'superadmin')
    is_active: boolean
    last_login_at?: ISODate
}

export interface StudentProfile {
    user_id: UUID
    nim: string
    full_name: string
    faculty: string
    major: string
    entry_year: number
    profile_photo_url?: string
    mini_photo_url?: string
    bio?: string
}

/* Organization */
export interface Organization {
    id: UUID
    slug: string
    name: string
    description?: string
    vision?: string
    mission?: string
    logo_url?: string
    banner_url?: string
    contact_email?: string
    contact_phone?: string
    location?: string
    is_private: boolean
    status: OrgStatus
    member_count?: number
    created_at: ISODate
}

export interface OrgDocument {
    id: UUID
    organization_id: UUID
    title: string
    url: string
    type: DocumentType
    size_bytes?: number
    uploaded_by?: UUID
    created_at: ISODate
}

export interface OrganizationMember {
    id: UUID
    organization_id: UUID
    user_id: UUID
    user?: User
    status: MembershipStatus
    roles: string[] // role codes
    joined_at?: ISODate
}

export interface OrganizationRole {
    code: string
    name: string
}

/* Content (Announcements, News) */
export interface Announcement {
    id: UUID
    organization_id: UUID
    title: string
    content: string
    is_pinned: boolean
    created_by?: UUID
    created_at: ISODate
    author_name?: string
}

export interface NewsPost {
    id: UUID
    organization_id: UUID
    title: string
    slug: string
    summary?: string
    content: string
    cover_image_url?: string
    status: PostStatus
    published_at?: ISODate
    author_name?: string
    created_at: ISODate
}

/* Events */
export interface Event {
    id: UUID
    organization_id: UUID
    title: string
    description?: string
    location?: string
    start_at: ISODate
    end_at: ISODate
    is_public: boolean
    max_attendees?: number
    attendees_count?: number
    my_attendance?: AttendanceStatus
    status?: 'draft' | 'published' | 'cancelled' | 'active' // Simplified for now or use generic string
    created_at?: ISODate
}

/* Finance & Web3 */
export interface FinanceLedger {
    id: UUID
    organization_id: UUID
    name: string
    currency: string
    balance?: number // computed
}

export interface FinanceTransaction {
    id: UUID
    ledger_id: UUID
    type: FinanceTxType
    category?: string
    amount: number
    description?: string
    occurred_at: ISODate
    created_by?: UUID
    attachment_url?: string
    visibility: FinanceVisibility
    source: FinanceSource
    web3_payment?: Web3Payment
}

export interface Web3Payment {
    id: UUID
    wallet_address: string
    chain: Web3Chain
    tx_hash: string
    amount: number
    token_symbol?: string
    status: Web3PaymentStatus
    confirmed_at?: ISODate
}

/* Notifications */
export interface Notification {
    id: UUID
    user_id: UUID
    type: NotificationType
    title: string
    message?: string
    data?: any
    link?: string
    is_read: boolean
    created_at: ISODate
    read_at?: ISODate
}

/* Web3 Addon (Roles & Voting) */
export interface OrgPeriod {
    id: UUID
    organization_id: UUID
    name: string
    start_at: ISODate
    end_at: ISODate
    is_active: boolean
}

export interface RoleAssignment {
    id: UUID
    period_id: UUID
    user_id: UUID
    role_code: string
    wallet_address: string
    nft_token_id: string
    status: 'active' | 'revoked' | 'expired'
    tx_hash?: string
}

export interface Vote {
    id: UUID
    organization_id: UUID
    title: string
    description?: string
    start_at: ISODate
    end_at: ISODate
    status: 'draft' | 'active' | 'closed'
    options: { id: string; label: string }[]
    results?: Record<string, number>
}

/* Discussions */
export interface DiscussionThread {
    id: UUID
    organization_id: UUID
    title: string
    content: string
    author_id: UUID
    author_name?: string
    author_avatar?: string
    created_at: ISODate
    updated_at: ISODate
    reply_count: number
    is_pinned: boolean
}

export interface DiscussionPost {
    id: UUID
    thread_id: UUID
    content: string
    author_id: UUID
    author_name?: string
    author_avatar?: string
    created_at: ISODate
    parent_id?: UUID
}

/* Chat */
export interface ChatThread {
    id: UUID
    organization_id?: UUID // if group chat
    type: 'direct' | 'group'
    participants: { user_id: UUID; name: string; avatar?: string }[]
    last_message?: ChatMessage
    updated_at: ISODate
}

export interface ChatMessage {
    id: UUID
    thread_id: UUID
    sender_id: UUID
    content: string
    created_at: ISODate
    read_by?: UUID[]
}

export interface SignUpInput {
    email: string
    password: string
    full_name: string
    nim: string
    faculty: string
    major: string
    entry_year: number
}
