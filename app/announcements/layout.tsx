import { Navbar } from "@/components/navbar"

export default function AnnouncementsLayout({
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
