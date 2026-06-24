import { AppShell } from "@/components/layout/AppShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { homeOccasions } from "@/data/marketplace";

import { FeaturedProducts } from "./FeaturedProducts";
import { FeaturedVendors } from "./FeaturedVendors";
import { MarketplaceHero } from "./MarketplaceHero";
import { OccasionCard } from "./OccasionCard";
import styles from "./MarketplaceHome.module.css";

export function MarketplaceHome() {
  return (
    <AppShell>
      <PageContainer className={styles.page}>
        <Section>
          <MarketplaceHero />
        </Section>

        <Section className={styles.section}>
          <div className={styles.occasionHeader}>
            <span className="eyebrow">Ocasiones</span>
            <h2 className={styles.occasionTitle}>
              Explora por momento, no solo por categoria.
            </h2>
            <p>
              La experiencia se organiza como producto digital: rapida, visual y
              pensada para encontrar algo correcto en pocos toques.
            </p>
          </div>

          <div className={styles.occasionList}>
            {homeOccasions.map((occasion) => (
              <OccasionCard key={occasion.id} occasion={occasion} />
            ))}
          </div>
        </Section>

        <Section>
          <FeaturedVendors />
        </Section>

        <Section>
          <FeaturedProducts />
        </Section>

        <Section>
          <Card className={styles.ctaCard}>
            <span className="eyebrow">Vende en Ocasia</span>
            <h2 className={styles.ctaTitle}>
              Tu negocio local tambien puede sentirse premium.
            </h2>
            <p className={styles.ctaText}>
              La plataforma ya esta preparada para crecer hacia onboarding,
              catalogo, pedidos y panel vendor sin rehacer la base visual.
            </p>
            <div className={styles.ctaActions}>
              <Button href="/vendor" size="lg">
                Quiero vender en Ocasia
              </Button>
              <Button href="/auth" size="lg" variant="secondary">
                Ingresar al panel
              </Button>
            </div>
          </Card>
        </Section>
      </PageContainer>
    </AppShell>
  );
}
