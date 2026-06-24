import type { ReactNode } from "react";

import { BottomNav } from "@/components/layout/BottomNav";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { cn } from "@/lib/utils/cn";

import styles from "./AppShell.module.css";

type AppShellProps = {
  children: ReactNode;
  className?: string;
  withBottomNav?: boolean;
  withHeader?: boolean;
};

export function AppShell({
  children,
  className,
  withBottomNav = true,
  withHeader = true,
}: AppShellProps) {
  return (
    <div className={cn(styles.shell, className)}>
      {withHeader ? <MobileHeader /> : null}
      <main className={styles.main}>{children}</main>
      {withBottomNav ? <BottomNav /> : null}
    </div>
  );
}
