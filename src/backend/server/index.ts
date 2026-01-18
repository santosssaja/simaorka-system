import { BackendInterface } from "../interfaces/repositories"
import { ServerOrganizationRepository } from "./organization-repository"
import { ServerAuthRepository } from "./auth-repository"
import { ServerNewsRepository } from "./news-repository"
import { ServerEventRepository } from "./event-repository"

import { ServerAnnouncementRepository } from "./announcement-repository"
import { ServerNotificationRepository } from "./notification-repository"
import { ServerDocumentRepository } from "./document-repository"

export const ServerBackend: BackendInterface = {
    organizations: new ServerOrganizationRepository(),
    auth: new ServerAuthRepository(),
    news: new ServerNewsRepository(),
    events: new ServerEventRepository(),
    announcements: new ServerAnnouncementRepository(),
    notifications: new ServerNotificationRepository(),
    finance: {} as any,
    web3: {} as any,
    periods: {} as any,
    governance: {} as any,
    discussions: {} as any,
    chat: {} as any,
    documents: new ServerDocumentRepository(),
}
