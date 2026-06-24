import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

import { Card } from "@/components/ui/Card";

import styles from "./EmptyState.module.css";

type EmptyStateProps = {
  action?: ReactNode;
  description: string;
  title: string;
};

export function EmptyState({ action, description, title }: EmptyStateProps) {
  return (
    <Card className={styles.state}>
      <span className={styles.icon}>
        <Inbox size={24} />
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p>{description}</p>
      {action}
    </Card>
  );
}
