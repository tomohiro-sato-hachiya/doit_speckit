import * as React from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-clay-strong text-sand shadow-sm hover:bg-clay focus-visible:ring-clay",
  secondary:
    "bg-sand-deep text-ink shadow-sm hover:bg-sand focus-visible:ring-clay",
  ghost: "bg-transparent text-ink hover:bg-sand",
  destructive:
    "bg-ember text-sand shadow-sm hover:bg-ember/90 focus-visible:ring-ember",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-sand",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button };
