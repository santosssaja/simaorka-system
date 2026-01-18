import { BackendInterface } from "../interfaces/repositories"
import { SupabaseOrganizationRepository } from "./organization-repository"
import { SupabaseAuthRepository } from "./auth-repository"
import { SupabaseNewsRepository } from "./news-repository"
import { SupabaseEventRepository } from "./event-repository"
import { SupabaseAnnouncementRepository } from "./announcement-repository"
import { SupabaseNotificationRepository } from "./notification-repository"
import { DummyGovernanceRepository } from "../serverless-dummy/governance-repository"
import { DummyDiscussionRepository } from "../serverless-dummy/discussions-repository"
import { DummyChatRepository } from "../serverless-dummy/chat-repository"
import { SupabaseDocumentRepository } from "./document-repository"

export const SupabaseBackend: BackendInterface = {
    organizations: new SupabaseOrganizationRepository(),
    auth: new SupabaseAuthRepository(),
    news: new SupabaseNewsRepository(),
    events: new SupabaseEventRepository(),
    announcements: new SupabaseAnnouncementRepository(),
    notifications: new SupabaseNotificationRepository(),
    finance: {} as any, // Stub for now or needs porting from dummy to real if table ready
    web3: {} as any,
    periods: {} as any,
    governance: new DummyGovernanceRepository(),
    discussions: new DummyDiscussionRepository(),
    chat: new DummyChatRepository(),
    documents: new SupabaseDocumentRepository(),
}
