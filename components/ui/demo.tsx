"use client"

import LanyardBadge from "@/components/ui/lanyard-badge"

export default function Demo() {
  return (
    // w-full: 21st centres demos in a flex wrapper that would shrink this to 0px.
    <div className="relative w-full min-h-screen bg-[var(--color-background)] flex items-center justify-center">
      <LanyardBadge height="100svh" />
    </div>
  )
}
