"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/shared/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/ui/select"
import { Badge } from "@/components/shared/ui/badge"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, Suspense } from "react"
import { BACKEND_MODE } from "@/lib/config"
import { dataProvider } from "@/data/provider"
import { User, Shield, GraduationCap } from "lucide-react"

const demoRoles = [
  { value: "user", label: "Mahasiswa", icon: GraduationCap, description: "Pengguna biasa" },
  { value: "admin", label: "Admin Organisasi", icon: User, description: "Admin organisasi" },
  { value: "superadmin", label: "Super Admin", icon: Shield, description: "Admin sistem" },
]

function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [selectedRole, setSelectedRole] = useState("user")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const router = useRouter()

  const supabase = createClient()
  const isDummy = BACKEND_MODE === "dummy"

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      if (BACKEND_MODE === "supabase") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
      } else {
        // Dummy or API modes
        if (isDummy) {
          await dataProvider.auth.loginWithRole?.(selectedRole as "user" | "admin" | "superadmin")
        } else {
          // API Mode - Password login (not implemented in manual fallback before, assuming authApi.login)
          // If API provider has login method, we call it
          await dataProvider.auth.login({ email, password })
        }
      }

      const loginCard = document.querySelector(".login-card")
      if (loginCard) {
        loginCard.classList.add("animate-fade-out")
        await new Promise((resolve) => setTimeout(resolve, 300))
      }

      router.push("/dashboard")
      router.refresh()
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true)
    setError(null)

    try {
      if (BACKEND_MODE === "supabase") {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: `${window.location.origin}/auth/callback`,
          },
        })
        if (error) throw error
        return
      }

      // API or Dummy Mode
      // For API, this triggers redirect. For Dummy, it mocks login.
      await dataProvider.auth.loginGoogle()

      if (isDummy) {
        router.push("/dashboard")
        router.refresh()
      }

    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
      setIsGoogleLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm login-card animate-fade-in">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Masuk</CardTitle>
              <CardDescription>Masukkan email dan password untuk masuk ke akun Anda</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin}>
                <div className="flex flex-col gap-6">
                  {/* Demo Role Selector (only for dummy backend) */}
                  {isDummy && (
                    <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-amber-600 border-amber-500">
                          Demo Mode
                        </Badge>
                        <span className="text-xs text-muted-foreground">Pilih role untuk login</span>
                      </div>
                      <Select value={selectedRole} onValueChange={setSelectedRole}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {demoRoles.map((role) => (
                            <SelectItem key={role.value} value={role.value}>
                              <div className="flex items-center gap-2">
                                <role.icon className="h-4 w-4" />
                                <span>{role.label}</span>
                                <span className="text-xs text-muted-foreground">- {role.description}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={handleGoogleLogin}
                    disabled={isGoogleLoading || isLoading}
                  >
                    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                      />
                    </svg>
                    {isGoogleLoading ? "Menghubungkan..." : isDummy ? `Masuk sebagai ${demoRoles.find(r => r.value === selectedRole)?.label}` : "Masuk dengan Google"}
                  </Button>

                  {!isDummy && (
                    <>
                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-background px-2 text-muted-foreground">Atau lanjutkan dengan</span>
                        </div>
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="m@example.com"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <div className="flex items-center">
                          <Label htmlFor="password">Password</Label>
                          <Link
                            href="/auth/forgot-password"
                            className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                          >
                            Lupa password?
                          </Link>
                        </div>
                        <Input
                          id="password"
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                      <Button type="submit" className="w-full" disabled={isLoading || isGoogleLoading}>
                        {isLoading ? "Masuk..." : "Masuk"}
                      </Button>
                    </>
                  )}

                  {error && <p className="text-sm text-destructive">{error}</p>}
                </div>
                <div className="mt-4 text-center text-sm">
                  Belum punya akun?{" "}
                  <Link href="/auth/register" className="underline underline-offset-4">
                    Daftar
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
