import { Sidebar } from "@/components/dashboard/Sidebar";
import { Navbar } from "@/components/dashboard/Navbar";
import { PipelineOverview } from "@/components/crm/PipelineOverview";
import { LeadTable } from "@/components/crm/LeadTable";

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-8 space-y-8">
          <div>
            <h1 className="text-4xl font-black tracking-tight uppercase">Sales Operations</h1>
            <p className="text-muted-foreground">Intelligence-driven lead management and pipeline scaling.</p>
          </div>

          {/* Real-time Metrics Layer */}
          <PipelineOverview />

          {/* Active Leads Layer */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight">Active Pipeline</h2>
              <div className="flex gap-2">
                <button className="rounded-md border bg-background px-3 py-1 text-sm font-medium shadow-sm hover:bg-muted">
                  Export CSV
                </button>
                <button className="rounded-md bg-primary px-3 py-1 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90">
                  New Lead
                </button>
              </div>
            </div>
            <LeadTable />
          </div>
        </main>
      </div>
    </div>
  );
}
