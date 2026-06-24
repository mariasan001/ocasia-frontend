import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

import styles from "./Section.module.css";

type SectionProps = HTMLAttributes<HTMLElement> & {
  muted?: boolean;
};

export function Section({
  children,
  className,
  muted = false,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(styles.section, muted && styles.muted, className)}
      {...props}
    >
      {children}
    </section>
  );
}
