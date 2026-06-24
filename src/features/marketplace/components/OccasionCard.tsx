import { Card } from "@/components/ui/Card";
import type { HomeOccasion } from "@/data/marketplace";
import { cn } from "@/lib/utils/cn";

import styles from "./OccasionCard.module.css";

type OccasionCardProps = {
  occasion: HomeOccasion;
};

export function OccasionCard({ occasion }: OccasionCardProps) {
  return (
    <Card
      className={cn(styles.card, styles[occasion.tone])}
      interactive
    >
      <h3 className={styles.title}>{occasion.label}</h3>
      <p>{occasion.description}</p>
    </Card>
  );
}
