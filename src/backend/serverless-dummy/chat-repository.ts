import { ChatRepository } from "../interfaces/repositories"
import { ChatThread, ChatMessage } from "../interfaces/types"
import { v4 as uuidv4 } from "uuid"

let THREADS: ChatThread[] = [
    {
        id: "chat-1",
        type: "direct",
        participants: [
            { user_id: "user-1", name: "Budi Santoso" },
            { user_id: "current-user", name: "Me" }
        ],
        updated_at: new Date().toISOString()
    }
]

let MESSAGES: ChatMessage[] = [
    {
        id: "msg-1",
        thread_id: "chat-1",
        sender_id: "user-1",
        content: "Halo, bisa bicara sebentar?",
        created_at: new Date().toISOString()
    }
]

export class DummyChatRepository implements ChatRepository {
    async listThreads(): Promise<ChatThread[]> {
        return THREADS
    }

    async getThread(id: string): Promise<ChatThread | null> {
        return THREADS.find(t => t.id === id) || null
    }

    async createThread(type: 'direct' | 'group', participantIds: string[]): Promise<ChatThread> {
        const newThread: ChatThread = {
            id: uuidv4(),
            type,
            participants: participantIds.map(id => ({ user_id: id, name: "User " + id })), // Mock name logic
            updated_at: new Date().toISOString()
        }
        THREADS.push(newThread)
        return newThread
    }

    async listMessages(threadId: string): Promise<ChatMessage[]> {
        return MESSAGES.filter(m => m.thread_id === threadId)
    }

    async sendMessage(threadId: string, content: string): Promise<ChatMessage> {
        const msg: ChatMessage = {
            id: uuidv4(),
            thread_id: threadId,
            sender_id: "current-user", // Mock
            content,
            created_at: new Date().toISOString()
        }
        MESSAGES.push(msg)
        return msg
    }
}
