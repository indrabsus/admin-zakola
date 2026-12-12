"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { getDefaultRoute, getUser, isAllowedAdmin, isRouteAllowed } from "@/lib/auth"

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const user = getUser()

    if (!user || !isAllowedAdmin(user)) {
      router.replace("/login")
      return
    }

    if (!isRouteAllowed(user, pathname)) {
      router.replace(getDefaultRoute(user))
      return
    }

    setReady(true)
  }, [router, pathname])

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Memuat...
      </div>
    )
  }

  return <>{children}</>
}
