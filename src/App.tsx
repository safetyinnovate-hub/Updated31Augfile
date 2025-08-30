import React, { useMemo, useState } from "react";

const BRAND = {
  bg: "bg-white",
  fg: "text-gray-900",
  accent: "bg-black text-white",
  chip: "bg-gray-100 text-gray-800",
  border: "border-gray-200",
};

type Service = {
  id: string;
  name: string;
  summary: string;
  bullets: string[];
  tag: "Platform" | "Compliance" | "Consulting" | "Training" | "Docs";
};

const SERVICES: Service[] = [
  { id: "ai-swms", name: "AI SWMS Generator (SiteSWMS)", summary: "Create site-specific SWMS in under a minute, then tailor and export.", bullets: ["Task libraries & hazards", "Hierarchy-of-controls prompts", "PDF export & share"], tag: "Platform" },
  { id: "contractor-onboarding", name: "Contractor Onboarding & Pre-Qualification", summary: "Collect, verify and approve insurances, licences and SWMS before site access.", bullets: ["Expiry reminders", "Approval workflows", "Shareable access passes"], tag: "Compliance" },
  { id: "inductions", name: "Online Inductions & Training Records", summary: "Role-based inductions with stored evidence, refresher cycles and VoC links.", bullets: ["New starter flows", "Quiz & acknowledgement", "Record of training (VoC)"], tag: "Training" },
  { id: "templates-registers", name: "WHS Templates & Automated Registers", summary: "Plug-and-play templates plus live registers for hazards, incidents, training and chemicals.", bullets: ["Version control", "CSV/XLSX import", "Permissions & sharing"], tag: "Platform" },
  { id: "incidents-corrective", name: "Incident Reporting & Corrective Actions", summary: "Capture events and hazards, investigate root cause and track close-out to evidence.", bullets: ["ICAM / 5-Whys options", "Notifications", "Attachments & photos"], tag: "Platform" },
  { id: "inspections-audits", name: "Inspections & Audits", summary: "Schedule, complete and assign actions from mobile-friendly checklists.", bullets: ["Photo annotation", "CAR tracking", "Recurring schedules"], tag: "Compliance" },
  { id: "sms-build", name: "Safety Management Systems (ISO 45001)", summary: "Design and implement an audit-ready SMS tailored to your operations.", bullets: ["Policy & procedures", "Roles & responsibilities", "Internal audit program"], tag: "Consulting" },
  { id: "dashboards", name: "Compliance Dashboards & Reporting", summary: "Realtime visibility of obligations, actions due, and leading indicators.", bullets: ["Board packs", "Monthly KPI sets", "Export to PDF/XLSX"], tag: "Compliance" },
  { id: "policy-procedure", name: "Policy & Procedure Writing", summary: "Plain-English procedures with embedded forms and checklists.", bullets: ["Change history", "Review cycles", "Multi-site variants"], tag: "Docs" },
  { id: "emergency-prep", name: "Emergency Preparedness", summary: "Site-specific emergency plans, drills and equipment registers.", bullets: ["Warden structure", "Evac maps/posters", "Post-drill reviews"], tag: "Compliance" },
];

const TAGS = ["All", "Platform", "Compliance", "Consulting", "Training", "Docs"] as const;
type Tag = (typeof TAGS)[number];

const Chip: React.FC<{ active?: boolean; onClick?: () => void } & React.HTMLAttributes<HTMLButtonElement>> = ({ active, onClick, children }) => (
  <button onClick={onClick} className={`px-3 py-1 rounded-full text-sm border ${BRAND.border} ${active ? BRAND.accent : BRAND.chip} transition`}>{children}</button>
);

const Card: React.FC<React.PropsWithChildren> = ({ children }) => (
  <div className={`rounded-2xl border ${BRAND.border} bg-white shadow-sm hover:shadow-md transition p-5`}>{children}</div>
);

export default function App() {
  const [route, setRoute] = useState<{ page: "about" | "service"; id?: string }>({ page: "about" });
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<Tag>("All");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const matchesTag = tag === "All" ? true : s.tag === tag;
      const matchesQuery = !query ? true : [s.name, s.summary, ...s.bullets].join(" ").toLowerCase().includes(query);
      return matchesTag && matchesQuery;
    });
  }, [q, tag]);

  const current = SERVICES.find((s) => s.id === route.id);

  if (route.page === "service" && current) {
    return (
      <div className={`${BRAND.bg} ${BRAND.fg} min-h-screen`}>
        <nav className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <a onClick={() => setRoute({ page: "about" })} className="font-semibold cursor-pointer">← Back</a>
          <a href="#contact" className={`px-4 py-2 rounded-xl ${BRAND.accent} font-medium`}>Talk to an Expert</a>
        </nav>
        <header className="max-w-4xl mx-auto px-4 py-6 md:py-10">
          <p className="tracking-wide text-xs font-semibold text-gray-500">SERVICE</p>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mt-2">{current.name}</h1>
          <p className="text-gray-600 mt-3 text-lg">{current.summary}</p>
        </header>
        <main className="max-w-4xl mx-auto px-4 pb-20 space-y-8">
          <section>
            <h2 className="text-xl font-semibold">What’s included</h2>
            <ul className="mt-3 space-y-2 list-disc pl-6 text-sm">
              {current.bullets.map((b) => (<li key={b}>{b}</li>))}
            </ul>
          </section>
          <section className="grid md:grid-cols-3 gap-4">
            {["Discovery & scope", "Configuration / drafting", "Handover & training"].map((s) => (
              <Card key={s}><h3 className="font-semibold">{s}</h3><p className="text-sm text-gray-600 mt-1">We keep it simple with clear steps and visible milestones.</p></Card>
            ))}
          </section>
          <section className="flex gap-3 pt-2">
            <a href="#quote" className={`px-4 py-2 rounded-xl ${BRAND.accent} text-sm`}>Get a quote</a>
            <a href="#demo" className={`px-4 py-2 rounded-xl border ${BRAND.border} text-sm`}>Book a demo</a>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className={`${BRAND.bg} ${BRAND.fg} min-h-screen`}>
      <nav className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
        <div className="font-semibold">PI Portal</div>
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <a className="hover:underline" href="#services">Services</a>
          <a className="hover:underline" href="#approach">Approach</a>
          <a className="hover:underline" href="#contact">Contact</a>
        </div>
        <a href="#contact" className={`px-4 py-2 rounded-xl ${BRAND.accent} font-medium`}>Talk to an Expert</a>
      </nav>

      <header className="max-w-6xl mx-auto px-4 pt-8 pb-10 text-center">
        <p className="tracking-widest text-xs text-gray-500 font-semibold">SHAPING SAFER WORK</p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-2">
          Practical compliance & modern safety platforms
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
          We design audit-ready systems and digital workflows so teams meet obligations with less admin and more confidence.
        </p>
      </header>

      <section className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-4">
        {[{t:"Compliance-first",d:"Grounded in AU OHS/WHS law & ISO 45001."},{t:"Usability",d:"Clear language, minimal clicks, fast onboarding."},{t:"Outcomes",d:"Fewer incidents, better visibility, clean audits."}].map(x=> (
          <Card key={x.t}><h3 className="font-semibold">{x.t}</h3><p className="text-sm text-gray-600 mt-1">{x.d}</p></Card>
        ))}
      </section>

      <section id="services" className="max-w-6xl mx-auto px-4 mt-12">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search services (e.g., SWMS, onboarding, audits)"
            className={`w-full md:flex-1 rounded-xl border ${BRAND.border} bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-black/10`}
          />
          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <Chip key={t} active={tag === t} onClick={() => setTag(t)}>{t}</Chip>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s) => (
            <Card key={s.id}>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-gray-100 flex items-center justify-center text-sm font-semibold">
                  {s.name.split(" ")[0].slice(0,2)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold leading-tight">{s.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{s.summary}</p>
                </div>
              </div>
              <ul className="mt-3 space-y-1 text-sm list-disc pl-6">
                {s.bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs px-2 py-1 rounded-full bg-gray-100">{s.tag}</span>
                <button onClick={() => setRoute({ page: "service", id: s.id })} className="text-sm font-medium underline">View details</button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="approach" className="max-w-6xl mx-auto px-4 mt-12">
        <h2 className="text-xl font-semibold">How we work</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[{n:"01",t:"Discovery",d:"Clarify scope, sites, regulators and current controls."},{n:"02",t:"Build",d:"Configure platform or draft documents and train champions."},{n:"03",t:"Embed",d:"Dashboards, reviews and audit prep with continuous improvement."}].map(x => (
            <Card key={x.n}>
              <div className="text-xs text-gray-500 font-mono">{x.n}</div>
              <h3 className="font-semibold mt-1">{x.t}</h3>
              <p className="text-sm text-gray-600 mt-1">{x.d}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 mt-12 mb-24">
        <div className={`rounded-2xl border ${BRAND.border} bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4`}>
          <div>
            <h3 className="text-lg font-semibold">Ready to shape a safer workplace?</h3>
            <p className="text-sm text-gray-600">Bundle services, lock in a monthly plan, or request a fixed price.</p>
          </div>
          <div className="flex gap-2">
            <a href="#quote" className={`px-4 py-2 rounded-xl ${BRAND.accent}`}>Get a quote</a>
            <a href="#demo" className={`px-4 py-2 rounded-xl border ${BRAND.border}`}>Book a demo</a>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-600 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <span className="font-medium text-gray-800">Questions?</span> Email <a className="underline" href="mailto:hello@example.com">hello@example.com</a>
          </div>
          <div className="flex gap-3">
            <a href="#privacy" className="underline">Privacy</a>
            <a href="#terms" className="underline">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
