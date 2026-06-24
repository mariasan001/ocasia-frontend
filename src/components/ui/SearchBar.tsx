import { Search } from "lucide-react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import styles from "./SearchBar.module.css";

type SearchBarProps = {
  buttonLabel?: string;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  placeholder: string;
};

export function SearchBar({
  buttonLabel = "Explorar",
  onSubmit,
  placeholder,
}: SearchBarProps) {
  return (
    <form className={styles.search} onSubmit={onSubmit} role="search">
      <span className={styles.icon}>
        <Search size={18} />
      </span>
      <Input
        aria-label={placeholder}
        className={styles.input}
        name="search"
        placeholder={placeholder}
      />
      <div className={styles.submit}>
        <Button size="sm" type="submit">
          <span>{buttonLabel}</span>
        </Button>
      </div>
    </form>
  );
}
