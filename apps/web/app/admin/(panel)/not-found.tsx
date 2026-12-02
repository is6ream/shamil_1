import Link from "next/link";

import { AdminPage } from "@/components/admin/AdminPage";
import { EmptyState } from "@/components/admin/ui/StateViews";

export default function AdminNotFound() {
  return (
    <AdminPage title="Раздел не найден">
      <EmptyState title="Откройте нужный раздел из меню.">
        <Link href="/admin" className="btn btn-ghost">На обзор</Link>
      </EmptyState>
    </AdminPage>
  );
}
