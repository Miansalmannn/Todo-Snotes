import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "border border-gray-300 rounded-md px-4 py-2 w-full text-sm",
    "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500", 
    "hover:border-gray-400",
        className
      )}
      {...props}
    />
  )
}

export { Input }
