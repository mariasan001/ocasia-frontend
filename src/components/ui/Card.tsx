import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

import styles from "./Card.module.css";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
};

export function Card({
  children,
  className,
  interactive = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(styles.card, interactive && styles.interactive, className)}
      {...props}
    >
      {children}
    </div>
  );
}
