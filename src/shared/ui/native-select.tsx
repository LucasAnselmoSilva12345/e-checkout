import { ChevronDown } from "lucide-react"
import type * as React from "react"

import { cn } from "@/shared/lib/utils"

/**
 * Select nativo estilizado. Preferido em formulários de checkout porque
 * suporta autofill do navegador (cc-exp-month, cc-exp-year) e usa o seletor
 * nativo no celular, sem JavaScript extra.
 */
function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        data-slot="native-select"
        className={cn(
          "border-input h-11 w-full appearance-none rounded-md border bg-card pl-3 pr-9 text-base shadow-xs outline-none transition-[color,box-shadow] md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  )
}

export { NativeSelect }
