import { SectionHeading, Card, Badge } from "@/components/ui";
import { Stepper } from "@/components/stepper";

export const metadata = {
  title: "H2ALL/FastLink Case Study"
};

const toc = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "lifecycle", label: "Request Lifecycle" },
  { id: "contexts", label: "Bounded Contexts" },
  { id: "flows", label: "Core Business Flows" },
  { id: "contributions", label: "Key Engineering Contributions" },
  { id: "security", label: "Security & Governance" },
  { id: "outcomes", label: "Outcomes & Lessons" },
  { id: "nda", label: "NDA Disclaimer" }
];

export default function CaseStudyPage() {
  return (
    <div className="section-padding">
      <div className="container-base grid gap-10 lg:grid-cols-[1fr_280px]">
        <div className="space-y-12">
          <SectionHeading
            eyebrow="Case Study"
            title="H2ALL/FastLink"
            subtitle="Enterprise logistics platform covering Warehouse V3, Checkpoint, Finance, HR, GPS, and reporting."
          />

          <section id="overview" className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Overview</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              H2ALL/FastLink is a multi-module logistics platform supporting warehouse operations, finance, HR, GPS tracking,
              and reporting. The system serves multiple branches and integrates with e-commerce and external carrier
              ecosystems.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Logistics",
                "Warehouse V3",
                "Finance",
                "HR",
                "GPS",
                "Reporting",
                "E-commerce"
              ].map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </section>

          <section id="architecture" className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Architecture</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              The solution uses a WinForms client with server-side tiers (DataTier, MessageTier, NetworkTier). Shared
              libraries provide DTO contracts, logging, and reusable BL/DL patterns. Data is persisted in SQL Server
              databases with strict indexing and stored procedure discipline.
            </p>
            <Card>
              <svg viewBox="0 0 600 220" role="img" aria-label="Architecture diagram" className="w-full">
                <rect x="20" y="40" width="150" height="60" rx="12" fill="#0f172a" />
                <text x="95" y="75" textAnchor="middle" fill="#ffffff" fontSize="14">WinForms Client</text>
                <rect x="220" y="20" width="160" height="60" rx="12" fill="#1e293b" />
                <text x="300" y="55" textAnchor="middle" fill="#ffffff" fontSize="12">NetworkTier</text>
                <rect x="220" y="90" width="160" height="60" rx="12" fill="#1e293b" />
                <text x="300" y="125" textAnchor="middle" fill="#ffffff" fontSize="12">MessageTier</text>
                <rect x="220" y="160" width="160" height="50" rx="12" fill="#1e293b" />
                <text x="300" y="190" textAnchor="middle" fill="#ffffff" fontSize="12">DataTier</text>
                <rect x="430" y="70" width="150" height="80" rx="12" fill="#0f172a" />
                <text x="505" y="115" textAnchor="middle" fill="#ffffff" fontSize="12">SQL Server DBs</text>
                <line x1="170" y1="70" x2="220" y2="50" stroke="#94a3b8" strokeWidth="2" />
                <line x1="170" y1="70" x2="220" y2="120" stroke="#94a3b8" strokeWidth="2" />
                <line x1="170" y1="70" x2="220" y2="185" stroke="#94a3b8" strokeWidth="2" />
                <line x1="380" y1="50" x2="430" y2="90" stroke="#94a3b8" strokeWidth="2" />
                <line x1="380" y1="120" x2="430" y2="110" stroke="#94a3b8" strokeWidth="2" />
                <line x1="380" y1="185" x2="430" y2="130" stroke="#94a3b8" strokeWidth="2" />
              </svg>
            </Card>
          </section>

          <section id="lifecycle" className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Request Lifecycle</h2>
            <Stepper
              steps={[
                "WinForms UI initiates the transaction",
                "Network call is created with authentication context",
                "Handler applies auth/policy/session checks",
                "Business layer orchestrates domain rules",
                "Data layer executes SP/SQL/BulkCopy",
                "DTO response returned to UI for rendering"
              ]}
            />
          </section>

          <section id="contexts" className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Bounded Contexts</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "Checkpoint",
                  details:
                    "Check-in/out, customs, handover, DRS/POD, tracking, reconciliation, and integrations with Amazon/USPS/OCS/NinjaVan-style carriers."
                },
                {
                  title: "Warehouse V3",
                  details:
                    "Inbound/outbound, location/cell, packing, transfer, stock counting, PO reconciliation; key entities: Inbound, Outbound, Inventory, Location."
                },
                {
                  title: "Finance & DailySales",
                  details: "Pricing tables, invoicing, AR, revenue/cost workflows, and KPI reporting."
                },
                {
                  title: "HR/HRFramework",
                  details: "Employee profile, attendance, payroll, and approvals."
                },
                {
                  title: "Add-ons",
                  details: "GPS, reports, SMS, and scheduler services for operational visibility."
                }
              ].map((item) => (
                <Card key={item.title}>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.details}</p>
                </Card>
              ))}
            </div>
          </section>

          <section id="flows" className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Core Business Flows</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "Inbound",
                  steps: "Create inbound request → map location/cell → write inbound + update inventory → logs/reports"
                },
                {
                  title: "Outbound",
                  steps: "Create outbound → pick/pack (FIFO/lot) → write outbound + subtract inventory → handover"
                },
                {
                  title: "Checkpoint",
                  steps: "Booking/manifest → check-in/out → customs → handover → DRS/POD → reconciliation"
                },
                {
                  title: "Finance",
                  steps: "Pricing → invoice → AR settlement → closing/KPI reporting"
                }
              ].map((flow) => (
                <Card key={flow.title}>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{flow.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{flow.steps}</p>
                </Card>
              ))}
            </div>
          </section>

          <section id="contributions" className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Key Engineering Contributions</h2>
            <ul className="list-disc space-y-3 pl-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Performance tuning on reports and queries (batching, indexing, execution plans) with ~40% runtime reduction and ~30% query cost reduction.</li>
              <li>Reusable reporting templates and parameterized query patterns to accelerate Ops insights.</li>
              <li>Cross-module integrations using DTO contracts + transactional BL/DL.</li>
              <li>Improved logging/audit and error handling across Warehouse V3 and Checkpoint flows.</li>
            </ul>
          </section>

          <section id="security" className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Security & Governance</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Requests pass through an OAuth2-inspired session and policy gate at the handler level, ensuring role-based access,
              tenant scoping, and audit-ready logs before business logic executes.
            </p>
          </section>

          <section id="outcomes" className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Outcomes & Lessons Learned</h2>
            <ul className="list-disc space-y-3 pl-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Standardization across branches reduces operational variance and support load.</li>
              <li>SQL execution plan reviews are essential for long-running DevExpress reports.</li>
              <li>DTO-driven contracts made integrations safer and easier to extend.</li>
              <li>Incremental refactoring enables legacy WinForms modernization without downtime.</li>
              <li>Observability (logs/audit trails) accelerates incident response.</li>
              <li>Cross-team alignment is vital when finance and warehouse data converge.</li>
            </ul>
          </section>

          <section id="nda" className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">NDA Disclaimer</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              This case study describes architecture and results without sharing proprietary source code.
            </p>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Table of Contents</p>
            <nav className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {toc.map((item) => (
                <a key={item.id} className="focus-ring block" href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
          </Card>
          <Card>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Impact Metrics</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>~40% faster heavy reporting.</li>
              <li>~30% lower DB query cost.</li>
              <li>Standardized warehouse workflows across branches.</li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
