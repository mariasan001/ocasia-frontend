import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

import styles from "./Container.module.css";

type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <div className={cn(styles.container, className)} {...props}>
      {children}
    </div>
  );
}
