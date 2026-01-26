"use client"

import type React from "react"

import { Button } from "@/components/shared/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, Suspense } from "react"
import { BACKEND_MODE } from "@/lib/config"
import { dataProvider } from "@/data/provider"

function SignUpForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [nim, setNim] = useState("")
  const [faculty, setFaculty] = useState("")
  const [major, setMajor] = useState("")
  const [entryYear, setEntryYear] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")

  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setFieldErrors({})

    if (password !== repeatPassword) {
      setError("Password tidak cocok")
      setIsLoading(false)
      return
    }

    try {
      if (BACKEND_MODE === "supabase") {
        // ... (supabase logic)
        throw new Error("Supabase signup not fully implemented in this view")
      } else {
        // Dummy or API mode
        if (BACKEND_MODE === "api") {
          await dataProvider.auth.register({
            email,
            password,
            full_name: fullName,
            nim,
            faculty,
            major,
            entry_year: parseInt(entryYear) || 0
          })
        } else {
          await dataProvider.auth.loginGoogle()
        }
        router.push("/dashboard")
      }
    } catch (error: any) {
      console.error("Register Error:", error)
      if (error?.name === "ApiRequestError" && error?.details) {
        // Map API details to field errors
        // details: { field: [ { string: "msg", code: "code" } ] }
        const newFieldErrors: Record<string, string[]> = {}
        Object.keys(error.details).forEach(key => {
          const msgs = error.details[key]
          if (Array.isArray(msgs)) {
            newFieldErrors[key] = msgs.map((m: any) => m.string || m.message || JSON.stringify(m))
          }
        })
        setFieldErrors(newFieldErrors)
        setError(error.message || "Terdapat kesalahan validasi")
      } else {
        setError(error instanceof Error ? error.message : "An error occurred")
      }
    } finally {
      setIsLoading(false)
    }
  }

  // Helper to render error message
  const renderError = (field: string) => {
    if (!fieldErrors[field]) return null
    return (
      <p className="text-xs text-destructive mt-1">
        {fieldErrors[field][0]}
      </p>
    )
  }

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true)
    setError(null)

    try {
      if (BACKEND_MODE === "supabase") {
        // Supabase OAuth logic (handled in Login, reusing similar flow if desired)
        // Or just redirect to Login for Google
        window.location.href = "/auth/login"
        return
      }

      // API or Dummy
      await dataProvider.auth.loginGoogle()

      if (BACKEND_MODE === "dummy") {
        router.push("/dashboard")
      }
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
      setIsGoogleLoading(false)
    }
  }

  // ... (google handler) ...

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-md">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Daftar Akun Mahasiswa</CardTitle>
              <CardDescription>Lengkapi data diri untuk bergabung dengan SIMAORKA</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignUp}>
                <div className="flex flex-col gap-4">

                  {/* ... (Google Button) ... */}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={handleGoogleSignUp}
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
                    {isGoogleLoading ? "Menghubungkan..." : "Daftar dengan Google"}
                  </Button>

                  <div className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">Atau isi data manual</span>
                    </div>
                  </div>

                  {/* Personal Info */}
                  <div className="grid gap-2">
                    <Label htmlFor="fullName">Nama Lengkap</Label>
                    <Input
                      id="fullName"
                      placeholder="Contoh: Budi Santoso"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                    {renderError("full_name")}
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="nim">NIM (Nomor Induk Mahasiswa)</Label>
                    <Input
                      id="nim"
                      placeholder="Contoh: 210601..."
                      type="number"
                      required
                      value={nim}
                      onChange={(e) => setNim(e.target.value)}
                    />
                    {renderError("nim")}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="faculty">Fakultas</Label>
                      <Input
                        id="faculty"
                        placeholder="Teknik"
                        required
                        value={faculty}
                        onChange={(e) => setFaculty(e.target.value)}
                      />
                      {renderError("faculty")}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="entryYear">Angkatan</Label>
                      <Input
                        id="entryYear"
                        placeholder="2023"
                        type="number"
                        required
                        value={entryYear}
                        onChange={(e) => setEntryYear(e.target.value)}
                      />
                      {renderError("entry_year")}
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="major">Program Studi (Jurusan)</Label>
                    <Input
                      id="major"
                      placeholder="Informatika"
                      required
                      value={major}
                      onChange={(e) => setMajor(e.target.value)}
                    />
                    {renderError("major")}
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="email">Email Kampus / Pribadi</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {renderError("email")}
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    {renderError("password")}
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="repeat-password">Ulangi Password</Label>
                    <Input
                      id="repeat-password"
                      type="password"
                      required
                      value={repeatPassword}
                      onChange={(e) => setRepeatPassword(e.target.value)}
                    />
                  </div>

                  {error && <p className="text-sm text-destructive font-medium bg-destructive/10 p-2 rounded text-center">{error}</p>}

                  <Button type="submit" className="w-full mt-2" disabled={isLoading || isGoogleLoading}>
                    {isLoading ? "Memproses Data..." : "Buat Akun"}
                  </Button>
                </div>
                <div className="mt-4 text-center text-sm">
                  Sudah punya akun?{" "}
                  <Link href="/auth/login" className="underline underline-offset-4">
                    Masuk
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

export default function SignUpPage() {
  return (
    <Suspense>
      <SignUpForm />
    </Suspense>
  )
}
