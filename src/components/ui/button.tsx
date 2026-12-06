import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@/components/ui/slot";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

export const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold transition duration-200 hover:-translate-y-px disabled:pointer-events-none disabled:opacity-60 cursor-pointer",
  {
    variants: {
      variant: {
        gold: "bg-gold text-navy hover:bg-gold-2 hover:shadow-[0_10px_24px_-10px_rgba(197,164,109,.8)]",
        emerald: "bg-emerald text-white hover:bg-emerald-2",
        ghost: "border-[1.5px] border-white/35 text-white hover:border-gold hover:text-gold-2",
        outline: "border-[1.5px] border-line bg-white text-navy hover:border-emerald hover:text-emerald",
        link: "min-h-0 rounded-none px-0 text-emerald underline-offset-4 hover:underline",
        subtle: "bg-mist text-navy hover:bg-line",
        danger: "bg-[#b42318] text-white hover:bg-[#912018]",
      },
      size: { default: "", sm: "min-h-10 px-4 text-sm", lg: "min-h-14 px-8 text-base" },
    },
    defaultVariants: { variant: "emerald", size: "default" },
  },
);

type Props = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: Props) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
