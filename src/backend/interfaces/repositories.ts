import { Organization, NewsArticle, Event, Announcement, Notification, User } from "./types"

export interface OrganizationRepository {
    getById(id: string): Promise<Organization | null>
    list(): Promise<Organization[]>
    create(org: Omit<Organization, "id">): Promise<Organization>
}

export interface AuthRepository {
    getUser(): Promise<User | null>
    signIn(): Promise<void>
    signOut(): Promise<void>
}

export interface NewsRepository {
    getById(id: string): Promise<NewsArticle | null>
    getBySlug(slug: string): Promise<NewsArticle | null>
    list(): Promise<NewsArticle[]>
    create(article: Omit<NewsArticle, "id">): Promise<NewsArticle>
}

export interface EventRepository {
    getById(id: string): Promise<Event | null>
    list(): Promise<Event[]>
    create(event: Omit<Event, "id">): Promise<Event>
}

export interface AnnouncementRepository {
    getById(id: string): Promise<Announcement | null>
    list(): Promise<Announcement[]>
    create(announcement: Omit<Announcement, "id">): Promise<Announcement>
}

export interface NotificationRepository {
    list(): Promise<Notification[]>
    markAsRead(id: string): Promise<void>
}

export interface BackendInterface {
    organizations: OrganizationRepository
    auth: AuthRepository
    news: NewsRepository
    events: EventRepository
    announcements: AnnouncementRepository
    notifications: NotificationRepository
}
