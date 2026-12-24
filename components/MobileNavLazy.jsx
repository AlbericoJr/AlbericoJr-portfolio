"use client"
import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

// O menu mobile (Radix Sheet) só é necessário abaixo de xl. Carregar sob
// demanda evita baixar esse JS em toda página no desktop.
const MobileNav = dynamic(() => import("./MobileNav"), { ssr: false })

export default function MobileNavLazy() {
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  useEffect(() => {
    const query = window.matchMedia("(max-width: 1199px)")
    const update = () => setIsSmallScreen(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  if (!isSmallScreen) return <div className="h-12 w-12" aria-hidden="true" />
  return <MobileNav />
}
