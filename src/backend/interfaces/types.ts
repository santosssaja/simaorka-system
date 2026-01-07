export interface User {
    id: string
    email: string
    full_name?: string
    avatar_url?: string
    role?: string
}

export interface Member {
    name: string
    role: string
    avatar: string
}

export interface UpcomingEvent {
    title: string
    date: string
    time: string
}

export interface Event {
    id: string
    title: string
    organization: string
    date: string
    time: string
    location: string
    participants: number
    maxParticipants: number
    type: string
    description: string
}

export interface Organization {
    id: string
    name: string
    description: string
    category: string
    memberCount: number
    image: string
    vision: string
    mission: string
    email: string
    phone: string
    location: string
    established: string
    members: Member[]
    upcomingEvents: UpcomingEvent[]
}

export interface NewsArticle {
    id: string
    title: string
    slug: string
    excerpt: string
    content: string
    image: string
    organization: string
    author: string
    authorRole: string
    authorAvatar?: string
    date: string
    category: string
    views: number
    comments: number
    tags?: string[]
}
export interface Announcement {
    id: string
    title: string
    content: string
    is_pinned: boolean
    created_at: string
    organization: string
}

export interface Notification {
    id: string
    title: string
    message: string
    type: "role_request" | "event" | "announcement"
    link: string
    is_read: boolean
    created_at: string
}
