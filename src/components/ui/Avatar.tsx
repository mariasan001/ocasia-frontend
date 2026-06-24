import { cn } from "@/lib/utils/cn";

import styles from "./Avatar.module.css";

type AvatarProps = {
  alt: string;
  name: string;
  size?: "lg" | "md" | "sm";
  src?: string | null;
};

export function Avatar({ alt, name, size = "md", src }: AvatarProps) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((chunk) => chunk[0]?.toUpperCase())
    .join("");

  return (
    <span className={cn(styles.avatar, styles[size])}>
      {src ? (
        // La media del backend aun no define dominios remotos fijos para next/image.
        // eslint-disable-next-line @next/next/no-img-element
        <img alt={alt} className={styles.image} src={src} />
      ) : (
        initials
      )}
    </span>
  );
}
