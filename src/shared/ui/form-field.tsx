import type * as React from "react"

import { cn } from "@/shared/lib/utils"
import { Label } from "@/shared/ui/label"

type FormFieldProps = {
  id: string
  label: string
  error?: string
  hint?: string
  optional?: boolean
  className?: string
  children: React.ReactNode
}

/**
 * Agrupa label, controle, dica e erro com os atributos de acessibilidade
 * corretos. O controle filho deve receber `aria-invalid` e
 * `aria-describedby={`${id}-message`}`.
 */
function FormField({
  id,
  label,
  error,
  hint,
  optional,
  className,
  children,
}: FormFieldProps) {
  const message = error ?? hint
  return (
    <div className={cn("grid gap-1.5", className)}>
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {optional && (
          <span className="font-normal text-muted-foreground"> (opcional)</span>
        )}
      </Label>
      {children}
      {message && (
        <p
          id={`${id}-message`}
          role={error ? "alert" : undefined}
          className={cn(
            "text-xs",
            error ? "text-destructive" : "text-muted-foreground"
          )}
        >
          {message}
        </p>
      )}
    </div>
  )
}

function fieldA11y(id: string, error?: string, hint?: string) {
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error || hint ? `${id}-message` : undefined,
  } as const
}

export { FormField, fieldA11y }
