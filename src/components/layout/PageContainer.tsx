import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

import styles from "./PageContainer.module.css";

type PageContainerProps = HTMLAttributes<HTMLDivElement>;

export function PageContainer({
  children,
  className,
  ...props
}: PageContainerProps) {
  return (
    <div className={cn(styles.container, className)} {...props}>
      {children}
    </div>
  );
}
