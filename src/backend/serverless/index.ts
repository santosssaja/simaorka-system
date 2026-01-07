import { BackendInterface } from "../interfaces/repositories"
import { SupabaseOrganizationRepository } from "./organization-repository"
import { SupabaseAuthRepository } from "./auth-repository"
import { SupabaseNewsRepository } from "./news-repository"
import { SupabaseEventRepository } from "./event-repository"

import { SupabaseAnnouncementRepository } from "./announcement-repository"
import { SupabaseNotificationRepository } from "./notification-repository"

export const SupabaseBackend: BackendInterface = {
    organizations: new SupabaseOrganizationRepository(),
    auth: new SupabaseAuthRepository(),
    news: new SupabaseNewsRepository(),
    events: new SupabaseEventRepository(),
    announcements: new SupabaseAnnouncementRepository(),
    notifications: new SupabaseNotificationRepository(),
}
