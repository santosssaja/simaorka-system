// Dummy Data - Users
import type { User, StudentProfile } from "../../types"

export const mockUser: User = {
    id: "user-1",
    email: "demo@simaorka.id",
    full_name: "Demo User",
    avatar_url: "",
    role: "user",
    is_active: true,
}

export const mockUsers: User[] = [
    mockUser,
    {
        id: "user-2",
        email: "ketua@himti.id",
        full_name: "Ahmad Ketua",
        avatar_url: "",
        role: "admin",
        is_active: true,
    },
    {
        id: "user-3",
        email: "sekretaris@himti.id",
        full_name: "Siti Sekretaris",
        avatar_url: "",
        role: "user",
        is_active: true,
    },
    {
        id: "user-4",
        email: "bendahara@himti.id",
        full_name: "Budi Bendahara",
        avatar_url: "",
        role: "user",
        is_active: true,
    },
    {
        id: "user-5",
        email: "admin@simaorka.id",
        full_name: "Super Admin",
        avatar_url: "",
        role: "superadmin",
        is_active: true,
    },
]

export const mockProfile: StudentProfile = {
    user_id: "user-1",
    nim: "12345678",
    full_name: "Demo User",
    faculty: "Fakultas Teknik",
    major: "Teknik Informatika",
    entry_year: 2022,
}
