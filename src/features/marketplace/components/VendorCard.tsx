import { ArrowUpRight } from "lucide-react";

import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { HomeVendor } from "@/data/marketplace";

import styles from "./VendorCard.module.css";

type VendorCardProps = {
  vendor: HomeVendor;
};

export function VendorCard({ vendor }: VendorCardProps) {
  return (
    <Card className={styles.card} interactive>
      <div className={styles.cover}>
        <Badge tone="accent">{vendor.deliveryLabel}</Badge>
        <div className={styles.meta}>
          <Avatar
            alt={`Logo de ${vendor.name}`}
            name={vendor.name}
            size="lg"
          />
          <span className={styles.city}>{vendor.city}</span>
        </div>
      </div>

      <div>
        <Badge>{vendor.category}</Badge>
        <h3 className={styles.name}>{vendor.name}</h3>
        <p className={styles.description}>{vendor.description}</p>
      </div>

      <div className={styles.footer}>
        <span className={styles.minimum}>{vendor.minimumOrderLabel}</span>
        <Button href={`/marketplace?vendor=${vendor.slug}`} size="sm">
          Ver negocio
          <ArrowUpRight size={16} />
        </Button>
      </div>
    </Card>
  );
}
