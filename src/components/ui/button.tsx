import type { ComponentProps } from "react";

const styles = {
  primary: "bg-electric text-white hover:bg-royal",
  secondary: "border border-white/50 text-white hover:border-white hover:bg-white hover:text-navy",
};

export const buttonClass = (variant: keyof typeof styles = "primary") =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] active:scale-[0.98] ${styles[variant]}`;

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof styles }) {
  return <a className={`${buttonClass(variant)} ${className}`} {...props} />;
}
