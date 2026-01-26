import client from "./client"

export const orgRequestsApi = {
    async create(data: {
        proposed_name: string
        proposed_slug: string
        proposed_description: string
        requester_name: string
        requester_email: string
        requester_phone: string
    }) {
        const response = await client.post("/org-requests/", data)
        return response.data
    },
}
