import { BackendInterface } from "../interfaces/repositories"
import { DummyOrganizationRepository } from "./organization-repository"
import { DummyAuthRepository } from "./auth-repository"
import { DummyNewsRepository } from "./news-repository"
import { DummyEventRepository } from "./event-repository"
import { DummyAnnouncementRepository } from "./announcement-repository"
import { DummyNotificationRepository } from "./notification-repository"
import { DummyFinanceRepository } from "./finance-repository"
import { DummyWeb3Repository } from "./web3-repository"
import { DummyOrgPeriodRepository } from "./org-period-repository"
import { DummyGovernanceRepository } from "./governance-repository"
import { DummyDiscussionRepository } from "./discussions-repository"
import { DummyChatRepository } from "./chat-repository"
import { DummyDocumentRepository } from "./document-repository"

export const DummyBackend: BackendInterface = {
    organizations: new DummyOrganizationRepository(),
    auth: new DummyAuthRepository(),
    news: new DummyNewsRepository(),
    events: new DummyEventRepository(),
    announcements: new DummyAnnouncementRepository(),
    notifications: new DummyNotificationRepository(),
    finance: new DummyFinanceRepository(),
    web3: new DummyWeb3Repository(),
    periods: new DummyOrgPeriodRepository(),
    governance: new DummyGovernanceRepository(),
    discussions: new DummyDiscussionRepository(),
    chat: new DummyChatRepository(),
    documents: new DummyDocumentRepository(),
}
