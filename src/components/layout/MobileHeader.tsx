import { Bell } from "lucide-react";
import Link from "next/link";

import { BrandMark } from "@/components/icons/BrandMark";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { primaryNavigation } from "@/data/navigation";

import styles from "./MobileHeader.module.css";

export function MobileHeader() {
  return (
    <header className={styles.header}>
      <PageContainer>
        <div className={styles.bar}>
          <Link aria-label="Ir al inicio de Ocasia" className={styles.brand} href="/">
            <BrandMark compact />
          </Link>

          <nav aria-label="Navegacion principal" className={styles.links}>
            {primaryNavigation.slice(0, 3).map((item) => (
              <Link key={item.href} className={styles.link} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              aria-label="Ver notificaciones"
              className={styles.ghostButton}
              type="button"
            >
              <Bell size={18} />
            </button>
            <Button href="/auth" size="sm" variant="secondary">
              Ingresar
            </Button>
          </div>
        </div>
      </PageContainer>
    </header>
  );
}
