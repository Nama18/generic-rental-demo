import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const variants = {
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1fb958] focus-visible:outline-[#25D366]",
  dark: "bg-primary text-white hover:bg-neutral-800 focus-visible:outline-primary",
  outline: "border border-neutral-300 bg-white text-primary hover:border-primary hover:bg-surface",
} as const;

export function CtaLink({
  href,
  variant = "dark",
  className,
  children,
  external,
}: {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(base, variants[variant], className)}
    >
      {children}
    </Link>
  );
}

export function WhatsAppLink({
  href,
  variant = "whatsapp",
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(base, variants[variant], className)}
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      {children}
    </a>
  );
}

export function CallLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={`tel:${href}`} className={cn(base, variants.outline, className)}>
      <Phone className="h-5 w-5" aria-hidden />
      {children}
    </a>
  );
}