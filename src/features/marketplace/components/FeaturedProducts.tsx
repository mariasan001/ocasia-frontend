import { Button } from "@/components/ui/Button";
import { featuredProducts } from "@/data/marketplace";

import { ProductCard } from "./ProductCard";
import styles from "./FeaturedProducts.module.css";

export function FeaturedProducts() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.copy}>
          <span className="eyebrow">Productos destacados</span>
          <h2 className={styles.title}>Ideas listas para regalar sin perder tiempo.</h2>
          <p>
            Esta seccion queda preparada para conectarse a futuros endpoints
            globales de producto destacado cuando existan en backend.
          </p>
        </div>

        <Button href="/marketplace" size="sm" variant="ghost">
          Explorar
        </Button>
      </div>

      <div className={styles.grid}>
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
