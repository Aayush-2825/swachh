import { AdminDashboard } from "@/components/admin-dashboard"
import { PageShell } from "@/components/page-shell"

export default function AdminPage() {
  return (
    <PageShell
      title="Admin Control Panel"
      metaDescription="Securely manage issue lifecycle with status updates, edits, and moderation actions."
    >
      <AdminDashboard />
    </PageShell>
  )
}
