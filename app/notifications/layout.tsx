import { Navbar } from "@/components/navbar"

export default function NotificationsLayout({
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
