const phases = [
  {
    title: "01 · Define Your Brand DNA",
    summary:
      "Clarify the problem you solve, the audience you serve, and the story that will make your label memorable.",
    steps: [
      "Interview potential customers to validate pain points around fit, price, occasion, and values.",
      "Craft a positioning statement that frames your unique angle in a single sentence.",
      "Translate the positioning into brand pillars: aesthetic, values, tone, and emotional promise.",
      "Name your brand and secure matching domains, social handles, and trademarks early."
    ]
  },
  {
    title: "02 · Design Your First Capsule",
    summary:
      "Start small with a tight collection of hero pieces that prove demand and simplify production.",
    steps: [
      "Moodboard silhouettes, fabrics, and trims to lock in visual direction.",
      "Develop tech packs or spec sheets for 4–8 core styles that share trims/colors to lower MOQ.",
      "Source fabric swatches and trims that deliver your brand promise without wrecking margins.",
      "Fit samples on multiple body types, refining patterns until the garments match your standards."
    ]
  },
  {
    title: "03 · Build Supply + Ops",
    summary:
      "Secure reliable partners who can scale with you, and build the systems that keep production on track.",
    steps: [
      "Shortlist manufacturers via Maker’s Row, Common Objective, or local production rooms.",
      "Request quotes, MOQ, and lead times; negotiate staggered deliveries to reduce cash strain.",
      "Line up fulfillment (3PL or self-ship) and QC processes before placing purchase orders.",
      "Set up simple cashflow model covering COGS, sampling, logistics, marketing, and runway."
    ]
  },
  {
    title: "04 · Craft the Digital Experience",
    summary:
      "Every touchpoint must feel cohesive—from lookbook to checkout—to justify premium pricing.",
    steps: [
      "Design brand identity assets (logo, typography, color, iconography) ready for packaging and web.",
      "Build a high-converting site on Shopify or Next.js Commerce with strong storytelling.",
      "Produce editorial content: campaign shoot, product detail shots, behind-the-scenes, founder story.",
      "Implement pre-launch waitlist and email flows (welcome, story drip, launch notification)."
    ]
  },
  {
    title: "05 · Market, Launch, Learn",
    summary:
      "Launch iteratively—test drop sizes, gather data, and reinvest in the products and channels that resonated.",
    steps: [
      "Run a 6-week warm-up: tease concepts, share prototypes, capture feedback, grow your list.",
      "Secure micro-influencer seeding, stylists, and community partners aligned with your narrative.",
      "Host a digital or pop-up launch event with limited inventory to drive urgency.",
      "Track sell-through, returns, reviews; use insights to refine product roadmap and reorders."
    ]
  }
];

const sprints = [
  {
    label: "Week 1–2",
    focus: "Research & positioning",
    deliverables: ["Customer interviews", "Brand pillars", "Name shortlist", "Competitor matrix"],
    tip: "Record interviews and tag pain points—you'll reuse exact customer language in marketing copy."
  },
  {
    label: "Week 3–5",
    focus: "Capsule development",
    deliverables: ["Moodboard", "Tech packs", "Sample plan", "Budget tracker"],
    tip: "Design with modularity: shared fabrics and trims slash minimums and keep inventory tight."
  },
  {
    label: "Week 6–8",
    focus: "Supplier pipeline",
    deliverables: ["Factory shortlist", "Quote comparison", "QC checklist", "Production timeline"],
    tip: "Visit factories virtually or in person; culture fit and communication cadence matter as much as cost."
  },
  {
    label: "Week 9–10",
    focus: "Digital experience",
    deliverables: ["Brand kit", "Lookbook shoot", "Shopify theme", "Email flows"],
    tip: "Build a shared asset library so designers, devs, and social can pull on-brand visuals instantly."
  },
  {
    label: "Week 11–12",
    focus: "Launch runway",
    deliverables: ["Launch campaign", "Influencer pipeline", "Pop-up plan", "KPIs dashboard"],
    tip: "Define success metrics pre-launch (sell-through %, CAC, list growth) to evaluate channel performance."
  }
];

const startupStack = [
  {
    title: "Product & Production",
    items: [
      { name: "Clo 3D or Browzwear", description: "Prototype garments digitally to reduce sample rounds." },
      { name: "Techpacker", description: "Create shareable tech packs with version control for factories." },
      { name: "Notion", description: "Centralize timelines, supplier CRM, and sample tracking." }
    ]
  },
  {
    title: "Commerce & Marketing",
    items: [
      { name: "Shopify + Next.js Frontend", description: "Blend Shopify backend with custom shopping experience." },
      { name: "Klaviyo", description: "Automate flows for waitlist, onboarding, abandon cart, and post-purchase." },
      { name: "Showroom or Faire", description: "Test wholesale with boutiques once DTC traction proves demand." }
    ]
  },
  {
    title: "Finance & Ops",
    items: [
      { name: "Fonoa or Loop Returns", description: "Automate taxes and post-purchase logistics." },
      { name: "Futrli or Causal", description: "Forecast cashflow and simulate production scenarios." },
      { name: "Gusto + Deel", description: "Handle payroll for local staff and international contractors." }
    ]
  }
];

const quickWins = [
  {
    title: "Validate before you spend",
    detail:
      "Run Instagram story polls and private fittings with prototypes to gauge interest per size and color. Confirm people will pre-order, not just compliment."
  },
  {
    title: "Design for margin early",
    detail:
      "Aim for 65%+ gross margin on DTC. Work backwards: retail price → keystone → target FOB cost. Use this to negotiate with mills and factories."
  },
  {
    title: "Build community, not just demand",
    detail:
      "Share the founder journey, your values, and manufacturing transparency. A loyal micro-community will outspend broad, cold audiences."
  }
];

export default function Page(): JSX.Element {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 md:px-10">
      <section className="grid gap-12 rounded-3xl bg-white/70 p-10 shadow-[0_40px_120px_-70px_rgba(188,91,53,0.6)] backdrop-blur">
        <div className="space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1 text-sm font-semibold text-brand-700">
            Build your label
          </span>
          <h1 className="font-display text-4xl leading-tight tracking-tight text-stone-900 sm:text-5xl">
            Launch a modern fashion brand in 12 focused weeks.
          </h1>
          <p className="max-w-2xl text-lg text-stone-600">
            Follow this playbook to go from napkin sketch to Shopify checkout. It blends brand strategy,
            product development, supply chain, and marketing into a single, accountable roadmap.
          </p>
        </div>

        <div className="grid gap-6 rounded-2xl border border-white/60 bg-stone-50/80 p-6 text-sm text-stone-600 shadow-inner md:grid-cols-3">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-stone-500">North star</p>
            <p className="font-medium text-stone-800">
              Deliver a tight, profitable capsule that proves demand and creates a waitlist for the next drop.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-stone-500">KPIs</p>
            <ul className="space-y-1">
              <li>• 65%+ gross margin on hero SKU</li>
              <li>• 1.5x sell-through within 30 days</li>
              <li>• 2,000 engaged subscribers pre-launch</li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-stone-500">Guardrails</p>
            <ul className="space-y-1">
              <li>• Cap prototype spend at 20% of cash on hand</li>
              <li>• Keep SKU count under 10</li>
              <li>• Reinvest only after feedback loops close</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-10">
        <header className="space-y-3">
          <h2 className="font-display text-3xl text-stone-900">The 5-phase fashion brand roadmap</h2>
          <p className="max-w-2xl text-base text-stone-600">
            Each phase ends with real deliverables you can share with suppliers, partners, or investors.
            Run this sequentially or stack phases if you already have traction.
          </p>
        </header>
        <div className="space-y-6">
          {phases.map((phase) => (
            <article
              key={phase.title}
              className="rounded-3xl border border-stone-200 bg-white/80 p-8 shadow-[0_25px_80px_-60px_rgba(115,50,31,0.6)] transition hover:border-brand-200"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="space-y-2">
                  <h3 className="font-display text-2xl text-stone-900">{phase.title}</h3>
                  <p className="max-w-2xl text-base text-stone-600">{phase.summary}</p>
                </div>
              </div>
              <ul className="mt-6 grid gap-3">
                {phase.steps.map((step) => (
                  <li key={step} className="flex gap-3 rounded-xl bg-stone-50/70 p-4 text-sm text-stone-700">
                    <span className="mt-1 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-semibold text-white">
                      ✓
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-8">
        <header className="space-y-3">
          <h2 className="font-display text-3xl text-stone-900">12-week launch sprints</h2>
          <p className="max-w-2xl text-base text-stone-600">
            Time-box the work so you know exactly what “done” looks like every fortnight. Use these sprints as
            templates for your project tool.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {sprints.map((sprint) => (
            <article key={sprint.label} className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white/80 p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                  {sprint.label}
                </span>
                <span className="text-xs uppercase tracking-wide text-stone-500">{sprint.focus}</span>
              </div>
              <ul className="space-y-2 text-sm text-stone-700">
                {sprint.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-brand-400" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
              <p className="rounded-xl bg-stone-100/70 px-4 py-3 text-xs text-stone-600">
                <span className="font-semibold text-stone-700">Operator tip:</span> {sprint.tip}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-3xl border border-stone-200 bg-white/70 p-8">
        <header className="space-y-2">
          <h2 className="font-display text-3xl text-stone-900">Founder quick wins</h2>
          <p className="text-base text-stone-600">
            Prioritize these habits and guardrails from day zero to stay capital efficient and customer obsessed.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {quickWins.map((win) => (
            <article key={win.title} className="flex flex-col gap-3 rounded-2xl border border-transparent bg-stone-50/70 p-5">
              <h3 className="font-display text-xl text-stone-900">{win.title}</h3>
              <p className="text-sm text-stone-700">{win.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-8">
        <header className="space-y-3">
          <h2 className="font-display text-3xl text-stone-900">The modern founder stack</h2>
          <p className="max-w-2xl text-base text-stone-600">
            Tools the best indie fashion founders lean on to keep focus on product and community, not busywork.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {startupStack.map((bucket) => (
            <article
              key={bucket.title}
              className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white/80 p-6 shadow-[0_25px_80px_-70px_rgba(188,91,53,0.45)]"
            >
              <h3 className="font-display text-xl text-stone-900">{bucket.title}</h3>
              <ul className="space-y-3 text-sm text-stone-700">
                {bucket.items.map((item) => (
                  <li key={item.name}>
                    <p className="font-semibold text-stone-800">{item.name}</p>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl bg-gradient-to-br from-brand-500 via-brand-600 to-stone-900 p-10 text-stone-100 shadow-[0_35px_120px_-60px_rgba(47,18,12,0.8)]">
        <h2 className="font-display text-3xl text-white">Next best steps</h2>
        <ul className="space-y-2 text-sm">
          <li>1. Schedule customer interviews and synthesize insights in a shared doc.</li>
          <li>2. Finalize capsule sketches, then line up sample makers to hit your Week 6 sprint.</li>
          <li>3. Draft your launch KPI dashboard so you can steer spend with live numbers.</li>
        </ul>
        <p className="text-sm text-stone-200/90">
          Share this playbook with collaborators, update it weekly, and treat every drop as an experiment.
          The brands that win ship fast, learn faster, and stay radically close to their community.
        </p>
      </section>
    </main>
  );
}
