import { Navbar } from "@/components/navbar"

export default function OrganizationsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      {children}
    </>
  )
}
