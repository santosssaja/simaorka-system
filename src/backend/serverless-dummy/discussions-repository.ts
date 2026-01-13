import { DiscussionRepository } from "../interfaces/repositories"
import { DiscussionThread, DiscussionPost } from "../interfaces/types"
import { v4 as uuidv4 } from "uuid"

let THREADS: DiscussionThread[] = [
    {
        id: "1",
        organization_id: "org-1",
        title: "Ide Proker Tahun Depan",
        content: "Halo teman-teman, yuk kumpulkan ide proker untuk periode mendatang disini.",
        author_id: "user-1",
        author_name: "Budi Santoso",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        reply_count: 2,
        is_pinned: true
    }
]

let POSTS: DiscussionPost[] = [
    {
        id: "101",
        thread_id: "1",
        content: "Gimana kalau kita adakan workshop AI?",
        author_id: "user-2",
        author_name: "Siti Aminah",
        created_at: new Date().toISOString(),
    },
    {
        id: "102",
        thread_id: "1",
        content: "Setuju! Bisa kolaborasi dengan dosen.",
        author_id: "user-3",
        author_name: "Joko",
        created_at: new Date().toISOString(),
    }
]

export class DummyDiscussionRepository implements DiscussionRepository {
    async listThreads(orgId: string): Promise<DiscussionThread[]> {
        return THREADS.filter(t => t.organization_id === orgId)
    }

    async getThread(id: string): Promise<DiscussionThread | null> {
        return THREADS.find(t => t.id === id) || null
    }

    async createThread(thread: Omit<DiscussionThread, "id" | "created_at" | "updated_at" | "reply_count">): Promise<DiscussionThread> {
        const newThread: DiscussionThread = {
            id: uuidv4(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            reply_count: 0,
            ...thread
        }
        THREADS.push(newThread)
        return newThread
    }

    async listPosts(threadId: string): Promise<DiscussionPost[]> {
        return POSTS.filter(p => p.thread_id === threadId)
    }

    async createPost(post: Omit<DiscussionPost, "id" | "created_at">): Promise<DiscussionPost> {
        const newPost: DiscussionPost = {
            id: uuidv4(),
            created_at: new Date().toISOString(),
            ...post
        }
        POSTS.push(newPost)

        // Update reply count
        const threadIndex = THREADS.findIndex(t => t.id === post.thread_id)
        if (threadIndex >= 0) {
            THREADS[threadIndex].reply_count += 1
            THREADS[threadIndex].updated_at = new Date().toISOString()
        }

        return newPost
    }
}
