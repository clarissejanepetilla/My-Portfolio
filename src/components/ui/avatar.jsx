import * as React from "react"
import { cn } from "../../lib/utils"

function Avatar({ src, alt, className }) {
  return (
    <div className={cn("inline-flex h-10 w-10 overflow-hidden rounded-full border", className)}>
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground text-sm">?
        </div>
      )}
    </div>
  )
}

export { Avatar }


