import { Sparkles } from 'lucide-react'
import React from 'react'

const SidebarLogo = () => {
  return (
    <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-5 w-5 text-foreground" strokeWidth={2.5} />
          </div>
          <h1 className="font-poppins text-xl font-semibold tracking-tight">
            Talkative.ai
          </h1>
        </div>
  )
}

export default SidebarLogo
