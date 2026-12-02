import type { ReactNode } from "react";

import { AlertIcon, InboxIcon } from "./AdminIcons";
import { Button } from "./Button";
import styles from "./StateViews.module.css";

/** Три состояния любого экрана с данными: загрузка, пусто, ошибка. */

export function LoadingState({ label = "Загружаем…" }: { readonly label?: string }) {
  return (
    <div className={styles.state} role="status">
      <span className={styles.skeleton} aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export function EmptyState({ title, children }: { readonly title: string; readonly children?: ReactNode }) {
  return (
    <div className={styles.state}>
      <InboxIcon width={28} height={28} />
      <p className={styles.title}>{title}</p>
      {children}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { readonly message: string; readonly onRetry: () => void }) {
  return (
    <div className={`${styles.state} ${styles.error}`} role="alert">
      <AlertIcon width={24} height={24} />
      <p className={styles.title}>{message}</p>
      <Button variant="ghost" isSmall onClick={onRetry}>
        Повторить
      </Button>
    </div>
  );
}
