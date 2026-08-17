// ponytail: no clsx/tailwind-merge dep, template literals are enough here
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}