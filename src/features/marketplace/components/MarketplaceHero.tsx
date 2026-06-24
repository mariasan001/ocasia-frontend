import { marketplaceHero } from "@/data/marketplace";
import { SearchBar } from "@/components/ui/SearchBar";

import styles from "./MarketplaceHero.module.css";

export function MarketplaceHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.panel}>
        <span className="eyebrow">{marketplaceHero.eyebrow}</span>
        <h1 className={`text-balance ${styles.title}`}>{marketplaceHero.title}</h1>
        <p className={`text-balance ${styles.description}`}>
          {marketplaceHero.description}
        </p>

        <SearchBar placeholder={marketplaceHero.searchPlaceholder} />

        <div className={styles.quickFilters}>
          {marketplaceHero.quickFilters.map((item) => (
            <span key={item} className={styles.chip}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Experiencia</span>
          <span className={styles.statValue}>Mobile-first real</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Base tecnica</span>
          <span className={styles.statValue}>Lista para API</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Sensacion</span>
          <span className={styles.statValue}>App calida y premium</span>
        </div>
      </div>
    </section>
  );
}
