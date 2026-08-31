import {
  Bot,
  CheckCircle2,
  FileSearch,
  Inbox,
  LayoutGrid,
  ListChecks,
  Settings,
  Terminal,
  UserCheck,
  Wifi,
  Search,
} from "lucide-react";
import { Reveal, SectionHead } from "./primitives";
import { BRAND } from "./content";

const SIDEBAR = [
  { icon: LayoutGrid, label: "Runs", active: true },
  { icon: ListChecks, label: "Workflows" },
  { icon: Bot, label: "Agents" },
  { icon: Terminal, label: "Logs" },
  { icon: Settings, label: "Settings" },
];

const STEPS = [
  { icon: Inbox, label: "Request in", detail: "Storefront, help desk, form, or CRM", status: "input" },
  { icon: FileSearch, label: "Gather context", detail: "Pulls approved context from your systems", status: "context" },
  { icon: Bot, label: "Prepare the action", detail: "Drafts the next step against your rules", status: "draft" },
  { icon: UserCheck, label: "Human review", detail: "Approve, edit, or reject", status: "review" },
  { icon: CheckCircle2, label: "Write back", detail: "Completes the handoff and logs the run", status: "logged" },
];

const TAGS = ["logged", "retryable", "auditable"];

export function AgentFlow() {
  return (
    <section className="glow-bottom relative overflow-hidden pt-[13vh]">
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <SectionHead
          eyebrow="Inside the build"
          title="Important actions stay visible"
          subtitle="The workflow handles repeatable steps, pauses where judgment matters, and leaves a record your team can inspect."
        />

        <Reveal delay={200}>
          <div className="mt-14 overflow-hidden rounded-t-2xl border border-b-0 border-line bg-[#08080b]/90 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-black/60 px-4 py-2 text-[11.5px] text-white/60">
              <div className="flex items-center gap-4">
                <span className="font-brand text-[12px] font-black text-white">{BRAND.wordmark}</span>
                <span>File</span>
                <span>Edit</span>
                <span>View</span>
                <span>Window</span>
              </div>
              <div className="flex items-center gap-3">
                <Wifi className="size-3.5" />
                <Search className="size-3.5" />
                <span className="font-mono text-[10.5px]">Agent console</span>
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0a10]">
                <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>

                <div className="grid md:grid-cols-[168px_1fr]">
                  <aside className="border-b border-white/[0.06] px-4 py-5 md:border-b-0 md:border-r">
                    <p className="font-brand text-[13px] font-black tracking-wide text-white">
                      {BRAND.wordmark}
                    </p>
                    <nav className="mt-5 flex flex-wrap gap-1 md:flex-col">
                      {SIDEBAR.map((item) => (
                        <span
                          key={item.label}
                          className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[12px] ${
                            item.active ? "bg-white/[0.07] text-white" : "text-white/45"
                          }`}
                        >
                          <item.icon className="size-3" />
                          {item.label}
                        </span>
                      ))}
                    </nav>
                  </aside>

                  <div className="flex min-h-[380px] flex-col">
                    <div className="flex items-baseline justify-between border-b border-white/[0.06] px-5 py-3.5">
                      <div className="flex items-baseline gap-2">
                        <p className="text-[12.5px] text-white">Example run — customer request</p>
                        <span className="font-mono text-[10px] text-white/35">illustrative</span>
                      </div>
                      <span className="flex items-center gap-1.5 font-mono text-[10px] text-blue-soft">
                        <span className="size-[4px] animate-pulse-dot rounded-full bg-blue-soft" />
                        live
                      </span>
                    </div>

                    <div className="flex-1 px-5 py-6">
                      <ol className="relative space-y-4 pl-6">
                        <span className="absolute left-[7px] top-2 h-[calc(100%-24px)] w-px bg-gradient-to-b from-[#7c4dff] via-white/15 to-transparent" />
                        {STEPS.map((s, i) => (
                          <li key={s.label} className="relative">
                            <span
                              className="absolute -left-6 top-1.5 size-[9px] rounded-full border border-white/20 bg-[#7c4dff]"
                              style={{ opacity: 1 - i * 0.12 }}
                            />
                            <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5">
                              <span className="flex items-center gap-2 text-[12.5px] text-white">
                                <s.icon className="size-3 text-blue-soft" />
                                {s.label}
                              </span>
                              <span className="text-[11.5px] text-white/45">{s.detail}</span>
                              <span className="font-mono text-[10px] text-white/30">{s.status}</span>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] px-5 py-4">
                      {TAGS.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
