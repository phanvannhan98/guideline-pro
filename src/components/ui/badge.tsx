"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils/cn"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary-500 text-white hover:bg-primary-600 dark:bg-primary-600 dark:hover:bg-primary-500",
        secondary:
          "border-transparent bg-muted text-foreground hover:bg-muted/80",
        destructive:
          "border-transparent bg-error-500 text-white hover:bg-error-600 dark:bg-error-600 dark:hover:bg-error-500",
        outline:
          "text-foreground border-border dark:border-gray-600",
        success:
          "border-transparent bg-success-50 text-success-600 dark:bg-success-500/20 dark:text-success-500",
        warning:
          "border-transparent bg-warning-50 text-warning-600 dark:bg-warning-500/20 dark:text-warning-500",
        info:
          "border-transparent bg-info-50 text-info-600 dark:bg-info-500/20 dark:text-info-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
