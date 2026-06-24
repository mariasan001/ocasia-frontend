import Image from "next/image";

import { cn } from "@/lib/utils/cn";

import styles from "./BrandMark.module.css";

type BrandMarkProps = {
  compact?: boolean;
};

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <div className={cn(styles.brand, compact && styles.compact)}>
      <span className={styles.frame}>
        <Image
          alt="Logo de Ocasia"
          className={styles.logo}
          fill
          priority
          sizes="(max-width: 640px) 128px, 160px"
          src="/img/logo.png"
        />
      </span>
    </div>
  );
}
