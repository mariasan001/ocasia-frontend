import type { LucideIcon } from "lucide-react";
import { Sparkles } from "lucide-react";

import { AppShell } from "@/components/layout/AppShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";

import styles from "./ComingSoonView.module.css";

type ComingSoonViewProps = {
  description: string;
  icon?: LucideIcon;
  title: string;
};

export function ComingSoonView({
  description,
  icon: Icon = Sparkles,
  title,
}: ComingSoonViewProps) {
  return (
    <AppShell className={styles.wrapper}>
      <Section>
        <PageContainer>
          <Card className={styles.panel}>
            <span className={styles.icon}>
              <Icon size={28} />
            </span>
            <span className="eyebrow">En construccion</span>
            <h1 className={`text-balance ${styles.title}`}>{title}</h1>
            <p className={`text-balance ${styles.description}`}>
              {description}
            </p>
            <div className={styles.actions}>
              <Button href="/">Volver al inicio</Button>
              <Button href="/marketplace" variant="secondary">
                Ver base publica
              </Button>
            </div>
          </Card>
        </PageContainer>
      </Section>
    </AppShell>
  );
}
