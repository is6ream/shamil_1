import Image from "next/image";
import Link from "next/link";

import styles from "./AdminShell.module.css";
import { ExternalIcon } from "./ui/AdminIcons";

export function AdminBrand({ isLogin = false }: { readonly isLogin?: boolean }) {
  return (
    <Link href={isLogin ? "/admin/login" : "/admin"} className={styles.brand}>
      <Image src="/admin/logo-gold.webp" alt="" width={51} height={51} />
      <span>
        <strong>Мечеть «Шамиль»</strong>
        <small>{isLogin ? "Сбор на строительство · Уфа" : "Админка"}</small>
      </span>
    </Link>
  );
}

export function PublicSiteLink() {
  return (
    <a className={styles.siteLink} href="/" target="_blank" rel="noreferrer">
      Открыть сайт <ExternalIcon width={16} height={16} />
    </a>
  );
}
