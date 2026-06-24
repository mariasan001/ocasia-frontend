import { Heart } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { HomeProduct } from "@/data/marketplace";

import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: HomeProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className={styles.card} interactive>
      <div className={styles.visual} />
      <div className={styles.meta}>
        <Badge tone="success">{product.badge}</Badge>
        <Heart color="currentColor" size={18} />
      </div>
      <div>
        <span className={styles.vendor}>{product.vendorName}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.summary}>{product.summary}</p>
      </div>
      <div className={styles.footer}>
        <div>
          <strong className={styles.price}>{product.priceLabel}</strong>
          <div className={styles.time}>{product.preparationLabel}</div>
        </div>
        <Button href="/marketplace" size="sm" variant="secondary">
          Ver
        </Button>
      </div>
    </Card>
  );
}
