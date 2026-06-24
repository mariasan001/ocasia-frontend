import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

import styles from "./Input.module.css";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return <input className={cn(styles.field, className)} {...props} />;
}
