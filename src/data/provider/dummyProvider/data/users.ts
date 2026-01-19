// Dummy Data - Users
import type { User, StudentProfile } from "../../types"

export const mockUser: User = {
    id: "user-1",
    email: "demo@simaorka.id",
    full_name: "Demo User",
    avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=demo",
    role: "user",
    is_active: true,
}

export const mockUsers: User[] = [
    mockUser,
    {
        id: "user-2",
        email: "ahmad@bem.kampus.ac.id",
        full_name: "Ahmad Fauzi",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad",
        role: "admin",
        is_active: true,
    },
    {
        id: "user-3",
        email: "siti@hmif.kampus.ac.id",
        full_name: "Siti Nurhaliza",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=siti",
        role: "user",
        is_active: true,
    },
    {
        id: "user-4",
        email: "budi@hmif.kampus.ac.id",
        full_name: "Budi Santoso",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=budi",
        role: "user",
        is_active: true,
    },
    {
        id: "user-5",
        email: "admin@simaorka.id",
        full_name: "Super Admin",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
        role: "superadmin",
        is_active: true,
    },
    {
        id: "user-6",
        email: "citra@kampus.ac.id",
        full_name: "Citra Dewi",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=citra",
        role: "user",
        is_active: true,
    },
    {
        id: "user-7",
        email: "dimas@kampus.ac.id",
        full_name: "Dimas Pratama",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=dimas",
        role: "user",
        is_active: true,
    },
    {
        id: "user-8",
        email: "eva@kampus.ac.id",
        full_name: "Eva Safitri",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=eva",
        role: "user",
        is_active: true,
    },
    {
        id: "user-9",
        email: "farhan@kampus.ac.id",
        full_name: "Farhan Ramadhan",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=farhan",
        role: "user",
        is_active: true,
    },
    {
        id: "user-10",
        email: "gina@kampus.ac.id",
        full_name: "Gina Maharani",
        avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=gina",
        role: "user",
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
