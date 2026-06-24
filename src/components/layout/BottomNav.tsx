"use client";

import {
  Compass,
  Home,
  Store,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { PageContainer } from "@/components/layout/PageContainer";
import { bottomNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils/cn";

import styles from "./BottomNav.module.css";

const iconMap: Record<(typeof bottomNavigation)[number]["key"], LucideIcon> = {
  explorar: Compass,
  home: Home,
  ingresar: UserRound,
  vendor: Store,
};

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegacion inferior" className={styles.nav}>
      <PageContainer>
        <div className={styles.bar}>
          {bottomNavigation.map((item) => {
            const Icon = iconMap[item.key];
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                className={cn(styles.link, isActive && styles.active)}
                href={item.href}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </PageContainer>
    </nav>
  );
}
