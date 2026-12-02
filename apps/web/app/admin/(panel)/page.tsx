import { AdminPage } from "@/components/admin/AdminPage";
import { DashboardOverview } from "@/components/admin/dashboard/DashboardOverview";

export default function AdminHomePage() {
  return (
    <AdminPage title="Обзор" lead="Как идёт сбор на строительство мечети." isWide>
      <DashboardOverview />
    </AdminPage>
  );
}
