import type React from "react"
import { cn } from "@/app/lib/utils/utils"
import { cva, type VariantProps } from "class-variance-authority"

const badgeVariants = cva("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors", {
  variants: {
    variant: {
      default: "bg-neutral-100 text-neutral-900",
      urgent: "bg-red-100 text-red-800",
      premium: "bg-amber-100 text-amber-800",
      nouveau: "bg-white border border-[#255DEE] py-2 px-3 text-blue-800",
      category: "bg-neutral-200 text-neutral-700",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}
