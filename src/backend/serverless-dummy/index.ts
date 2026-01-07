import { BackendInterface } from "../interfaces/repositories"
import { DummyOrganizationRepository } from "./organization-repository"
import { DummyAuthRepository } from "./auth-repository"
import { DummyNewsRepository } from "./news-repository"
import { DummyEventRepository } from "./event-repository"
import { DummyAnnouncementRepository } from "./announcement-repository"
import { DummyNotificationRepository } from "./notification-repository"

export const DummyBackend: BackendInterface = {
    organizations: new DummyOrganizationRepository(),
    auth: new DummyAuthRepository(),
    news: new DummyNewsRepository(),
    events: new DummyEventRepository(),
    announcements: new DummyAnnouncementRepository(),
    notifications: new DummyNotificationRepository(),
}
