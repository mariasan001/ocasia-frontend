import { Button } from "@/components/ui/Button";
import { featuredVendors } from "@/data/marketplace";

import { VendorCard } from "./VendorCard";
import styles from "./FeaturedVendors.module.css";

export function FeaturedVendors() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.copy}>
          <span className="eyebrow">Negocios destacados</span>
          <h2 className={styles.title}>Negocios locales listos para impresionar.</h2>
          <p>
            Una curaduria inicial para mostrar como respirara el marketplace
            publico cuando conectemos catalogo real.
          </p>
        </div>

        <Button href="/marketplace" size="sm" variant="ghost">
          Ver todos
        </Button>
      </div>

      <div className={styles.grid}>
        {featuredVendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
  );
}
