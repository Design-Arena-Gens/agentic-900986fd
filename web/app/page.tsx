import Image from "next/image";

const features = [
  {
    name: "Predictive Diagnostics",
    description:
      "Embedded vibration, temperature, and flow sensors forecast maintenance needs up to 30 days in advance with AI-driven alerts.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6 text-blue-500"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M5 12l3 3 4-6 3 4 4-8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="1.8"
          opacity="0.35"
        />
      </svg>
    ),
  },
  {
    name: "Hyper-Efficient Drive",
    description:
      "IE5-rated permanent magnet motor paired with adaptive frequency control delivers 28% lower energy consumption.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6 text-blue-500"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M12 2v6m0 8v6m4-16l-4 4-4-4m8 8l-4 4-4-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="1.8"
          opacity="0.35"
        />
      </svg>
    ),
  },
  {
    name: "Remote Command Center",
    description:
      "Secure cloud dashboard with API access keeps fleet performance synchronized across municipalities, farms, and plants.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-6 w-6 text-blue-500"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle
          cx="8"
          cy="7"
          r="1.2"
          fill="currentColor"
        />
        <circle
          cx="12"
          cy="12"
          r="1.2"
          fill="currentColor"
        />
        <circle
          cx="16"
          cy="17"
          r="1.2"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

const stats = [
  { label: "Max Duty Cycle", value: "24/7 Continuous", detail: "5000+ hr MTBF" },
  { label: "Flow Rate", value: "1,800 m³/hr", detail: "at 3.4 bar head" },
  { label: "Energy Savings", value: "28%", detail: "vs legacy pumps" },
  { label: "Warranty", value: "10 Years", detail: "Full system coverage" },
];

const specificationGroups = [
  {
    title: "Hydraulics",
    specs: [
      { name: "Impeller", value: "Dual-channel stainless steel, anti-cavitation geometry" },
      { name: "Head Range", value: "1.2 – 6.4 bar configurable" },
      { name: "NPSH Required", value: "1.8 m" },
    ],
  },
  {
    title: "Motor & Drive",
    specs: [
      { name: "Motor", value: "IE5 permanent magnet synchronous, 110 kW" },
      { name: "Speed Range", value: "300 – 3600 RPM adaptive" },
      { name: "Drive", value: "Variable frequency drive with harmonic suppression" },
    ],
  },
  {
    title: "Intelligence",
    specs: [
      { name: "Sensors", value: "9 axis vibration array, dual temperature, inline flowmeter" },
      { name: "Connectivity", value: "5G / LoRaWAN / Ethernet with TLS 1.3" },
      { name: "Integrations", value: "BACnet, Modbus TCP, OPC-UA" },
    ],
  },
];

const testimonials = [
  {
    quote:
      "We modernized four municipal stations with AquaFlow Titan and saw energy usage drop 31% while uptime skyrocketed. The predictive alerts caught a bearing fault before it became critical.",
    author: "Maria Lopez",
    role: "Infrastructure Director, Delta City Utilities",
  },
  {
    quote:
      "The Titan platform gave our growers precise control during drought restrictions. Remote throttling kept pressure balanced across 18 pivot systems without a single trip on the line.",
    author: "Kenji Watanabe",
    role: "Operations Lead, Horizon Agri Cooperative",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-transparent">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-[-10rem] h-[32rem] bg-gradient-to-br from-blue-100 via-white to-transparent blur-3xl opacity-80" />
        <div className="absolute right-[-10rem] top-40 h-80 w-80 rounded-full bg-blue-200 opacity-40 blur-3xl" />
        <div className="absolute left-[-6rem] bottom-[-8rem] h-96 w-96 rounded-full bg-cyan-200 opacity-30 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-24 md:px-10 lg:px-12">
        <section className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-blue-200/80 bg-blue-50 px-5 py-2 text-sm font-medium text-blue-700 shadow-sm shadow-blue-100">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-blue-500" />
              Next-generation municipal & industrial water logistics
            </div>
            <div className="space-y-6">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                AquaFlow Titan
                <span className="block text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text">
                  Intelligent Water Pump Platform
                </span>
              </h1>
              <p className="text-lg leading-relaxed text-slate-600 md:text-xl">
                Titan couples aerospace-grade hydraulics with machine-learning automation.
                Deliver resilient, high-volume water distribution while slashing energy consumption and
                maintenance downtime.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href="#consult"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Book a Design Consultation
              </a>
              <a
                href="#specs"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 px-8 py-3 text-base font-semibold text-slate-800 transition hover:border-blue-300 hover:text-blue-600"
              >
                Download Spec Sheet
              </a>
            </div>
            <div className="grid gap-6 text-sm text-slate-500 sm:grid-cols-3">
              <div>
                <p className="font-semibold text-slate-900">ISO 5199 Certified</p>
                <p>Built to withstand corrosive and abrasive fluid environments.</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Global Support</p>
                <p>24/7 monitoring centers in North America, Europe, and APAC.</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Turnkey Integration</p>
                <p>Commissioned with digital twins and factory acceptance tests.</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-blue-200/60 via-white to-white blur-2xl" />
            <div className="relative z-10 overflow-hidden rounded-[2.5rem] border border-blue-100 bg-white/90 p-6 shadow-2xl shadow-blue-200/40 backdrop-blur">
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-blue-200/30 blur-2xl" />
              <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-cyan-200/30 blur-2xl" />
              <div className="relative">
                <Image
                  src="/pump-hero.svg"
                  alt="AquaFlow Titan water pump illustration"
                  width={720}
                  height={720}
                  className="h-auto w-full"
                  priority
                />
              </div>
              <div className="mt-6 grid gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-6 text-sm text-slate-700">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">Live system health</span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-600">
                    Optimal
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Flow</p>
                    <p className="font-semibold text-slate-900">1,420 m³/hr</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Head</p>
                    <p className="font-semibold text-slate-900">3.1 bar</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Vibration</p>
                    <p className="font-semibold text-slate-900">0.82 mm/s</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-10">
          <p className="section-heading">Why Titan</p>
          <div className="grid gap-6 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/40"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 opacity-0 transition group-hover:opacity-100" />
                <div className="mb-6 inline-flex rounded-full bg-blue-50 p-3">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {feature.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 px-8 py-12 text-white shadow-2xl shadow-blue-500/30 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="section-heading text-white/80">Performance Benchmarks</p>
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
              Proven reliability in the most demanding water missions.
            </h2>
            <p className="text-lg text-blue-100/90">
              From desalination plants to mountain reservoirs, Titan keeps
              operations resilient. Access real-time KPIs, predict load spikes,
              and orchestrate multi-pump arrays with adaptive intelligence.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-blue-100/70">
                  {stat.label}
                </p>
                <p className="mt-3 text-2xl font-semibold">{stat.value}</p>
                <p className="mt-2 text-sm text-blue-100/80">{stat.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="specs" className="space-y-10">
          <p className="section-heading">Engineering Specifications</p>
          <div className="grid gap-6 lg:grid-cols-3">
            {specificationGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {group.title}
                </h3>
                <dl className="mt-6 space-y-4 text-sm text-slate-600">
                  {group.specs.map((spec) => (
                    <div key={spec.name}>
                      <dt className="font-medium text-slate-800">{spec.name}</dt>
                      <dd className="mt-1 leading-relaxed">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <p className="section-heading">Customer Proof</p>
          <div className="grid gap-6 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.author}
                className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-sm"
              >
                <div className="absolute -left-24 top-10 h-40 w-40 rounded-full bg-blue-100 opacity-60 blur-3xl" />
                <blockquote className="relative text-lg leading-relaxed text-slate-700">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="relative mt-6">
                  <p className="text-base font-semibold text-slate-900">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          id="consult"
          className="relative overflow-hidden rounded-3xl border border-blue-200/80 bg-white/95 p-10 shadow-xl shadow-blue-100"
        >
          <div className="absolute right-10 top-0 h-40 w-40 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="absolute -left-16 bottom-0 h-52 w-52 rounded-full bg-cyan-200/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <p className="section-heading">Partner With Us</p>
              <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
                Configure Titan for your network.
              </h2>
              <p className="text-lg text-slate-600">
                Schedule a design session with our fluid dynamics engineers to map your
                infrastructure, simulate energy savings, and define commissioning timelines.
              </p>
              <ul className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-blue-500" />
                  Digital twin and hydraulic modeling
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-blue-500" />
                  Retrofit strategy for existing pipework
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-blue-500" />
                  Financing & performance guarantees
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-blue-500" />
                  Remote monitoring setup and training
                </li>
              </ul>
            </div>
            <div className="relative rounded-3xl border border-blue-200 bg-blue-50/60 p-8 shadow-inner shadow-blue-200/60 backdrop-blur">
              <form className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-slate-700"
                  >
                    Project contact
                  </label>
                  <input
                    id="name"
                    name="name"
                    placeholder="Full name"
                    className="mt-2 w-full rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-slate-700"
                  >
                    Work email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@organization.com"
                    className="mt-2 w-full rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sector"
                    className="text-sm font-medium text-slate-700"
                  >
                    Sector
                  </label>
                  <select
                    id="sector"
                    name="sector"
                    className="mt-2 w-full rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  >
                    <option>Municipal waterworks</option>
                    <option>Agricultural irrigation</option>
                    <option>Industrial processing</option>
                    <option>Desalination</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="timeline"
                    className="text-sm font-medium text-slate-700"
                  >
                    Deployment timeline
                  </label>
                  <input
                    id="timeline"
                    name="timeline"
                    placeholder="e.g. Q3 2024"
                    className="mt-2 w-full rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  Reserve Consultation Slot
                </button>
              </form>
              <p className="mt-6 text-xs text-slate-500">
                By submitting, you agree to the AquaFlow engagement terms. We respond within one business day.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/70 py-8 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p className="font-medium text-slate-600">
            © {new Date().getFullYear()} AquaFlow Dynamics. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="hover:text-blue-600">
              Sustainability Report
            </a>
            <a href="#" className="hover:text-blue-600">
              Documentation
            </a>
            <a href="#" className="hover:text-blue-600">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
