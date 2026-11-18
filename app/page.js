import Image from "next/image";
import Script from "next/script";
import CalendlyEmbed from "./components/CalendlyEmbed";



export default function Home() {
  const walkthroughVideoSrc = process.env.NEXT_PUBLIC_REEL_VIDEO_URL || "/Reel%232.mp4";

  // Icons for How it works
  const IconClipboard = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.5" {...props}>
      <rect x="6" y="5" width="12" height="15" rx="2" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
      <path d="M9 11h6M9 14h6M9 17h4" strokeLinecap="round" />
    </svg>
  );

  const IconFile = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M7 3h7l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z" />
      <path d="M14 3v5h5" />
    </svg>
  );

  const IconFloorPlan = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.5" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 12h8v9M11 3v6h10M14 12h7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const IconCheck = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M5 13.5 9.5 18 19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const verticals = [
    {
      title: "Commercial Development",
      summary:
        "Bring complex commercial projects into focus long before ground is broken. WalkThru NY allows teams to step inside their plans, eliminating guesswork and accelerating decision-making.",
      supportLabel: "We support:",
      bullets: [
        "Architects & Design Studios — Validate spatial flow, refine concepts, and deliver more compelling presentations.",
        "Commercial Builders & Developers — Identify issues early, reducing costly revisions and improving field coordination.",
        "Retail, Office & Hospitality Designers — Optimize customer experience, brand expression, and operational flow.",
        "Kitchen & Food Service Designers — Perfect back-of-house efficiency and front-of-house layout with true-to-life accuracy.",
        "Landscape Designers — Preview outdoor environments and fine-tune the placement of paths, hardscapes, and greenscapes.",
        "Renovation & Fit-Out Teams — Walk the redesigned space before demolition begins to create certainty and avoid surprises.",
      ],
      closing: "WalkThru NY helps commercial teams reduce friction, shorten timelines, and build with unparalleled clarity.",
      accent: "from-[#5bc8f7]/20 via-[#0b3f73]/20 to-[#0a2f4d]/10",
    },
    {
      title: "Residential Development",
      summary:
        "For homeowners and residential professionals, WalkThru NY transforms a traditional home plan into a full-scale experience—bringing peace of mind, clarity, and excitement to the design and build process.",
      supportLabel: "We support:",
      bullets: [
        "Homeowners — Experience your future home as if it were already built. Understand room sizes, flow, and layout instantly.",
        "Custom Home Builders — Prevent change orders by giving clients total confidence in the plans before construction.",
        "Architects & Interior Designers — Elevate presentations and help clients make decisions faster and more accurately.",
        "Kitchen, Bath & Finish Specialists — Preview cabinetry, layout, fixtures, and material choices in real-world context.",
        "Remodeling & Addition Teams — Explore reimagined spaces before structural work begins to ensure every detail is right.",
      ],
      closing: "WalkThru NY empowers homeowners and builders to start every project with certainty.",
      accent: "from-[#5bc8f7]/20 via-[#0b3f73]/10 to-white/40",
    },
    {
      title: "Digital Development",
      summary:
        "Turn digital designs into unforgettable, full-scale experiences. Whether you're producing 3D models, virtual renders, or conceptual visualizations, WalkThru NY allows clients to step inside your digital world—driving faster approvals and more confident engagement.",
      bullets: [],
      closing: "Bring digital assets to life and shorten review cycles with immersive visualization.",
      accent: "from-[#0b3f73]/15 via-[#5bc8f7]/20 to-white/35",
    },
    {
      title: "Event Execution",
      summary:
        "Design elevated experiences with unmatched foresight. WalkThru NY allows event professionals to preview layouts, test flow, and fine-tune staging—all in a life-size environment. The result: smoother production, more efficient planning, and events that exceed expectations.",
      bullets: [],
      closing: "",
      accent: "from-[#5bc8f7]/20 via-[#0b3f73]/15 to-white/45",
    },
    {
      title: "Healthcare",
      summary:
        "Healthcare environments thrive on precision, safety, and seamless workflow. WalkThru NY offers a rare opportunity to validate clinical space planning with real-world clarity.",
      supportLabel: "We support:",
      bullets: [
        "Healthcare Facility Planners — Optimize treatment rooms, corridors, and patient flow patterns.",
        "Healthcare Architects & Designers — Ensure compliance, functionality, and comfort are built into every corner.",
        "Medical Office Developers — Evaluate layouts to improve tenant fit-out, operational flow, and staff efficiency.",
      ],
      closing: "WalkThru NY helps healthcare teams design spaces that support both patient experience and clinical excellence.",
      accent: "from-[#0a2f4d]/15 via-[#5bc8f7]/20 to-white/45",
    },
  ];

  return (
    <div className="font-sans bg-[#f5f9ff] text-[#0a2f4d]">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
              <Image
                src="/walkthru.jpg"
            alt="Guests exploring a WalkThru full-scale projection"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a2f4d]/85 via-[#0b3f73]/70 to-transparent" aria-hidden="true" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28 lg:py-36">
          <div className="max-w-3xl mx-auto text-center text-white">
            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] justify-center">
              Full-scale visualization
            </span>
            <h1 className="mt-6 text-4xl/tight sm:text-5xl/tight md:text-6xl/tight font-semibold tracking-tight">
              Experience your space at 1:1 scale
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/80 max-w-xl mx-auto">
              WalkThru brings your project to life from residential to commercial and anything in between.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[#0b3f73] px-5 py-3 text-white font-semibold shadow-[0_14px_36px_rgba(11,63,115,0.28)] hover:bg-[#0a355f] transition-colors"
              >
                Get started
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-white/60 px-5 py-3 font-semibold text-white hover:bg-white/10"
              >
                How it works
              </a>
              <a
                href="#verticals"
                className="inline-flex items-center justify-center rounded-full border border-white/0 px-5 py-3 font-semibold text-white/85 hover:text-white underline-offset-4 hover:underline"
              >
                Explore verticals
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Media showcase */}
      <section className="py-16 md:py-20 border-t border-[#d7e8f8] bg-gradient-to-b from-white via-[#eef5fb] to-[#f5f9ff] text-[#0a2f4d]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
            <video
              src={walkthroughVideoSrc}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="order-2 lg:order-1 w-full max-w-[360px] justify-self-center lg:justify-self-start overflow-hidden rounded-2xl bg-black shadow-[0_24px_58px_rgba(11,63,115,0.12)]"
              aria-label="WalkThru walkthrough reel"
            />

            <div className="order-1 lg:order-2 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="inline-flex w-fit items-center rounded-full bg-[#e7f2fb] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b3f73]">
                  Experience WalkThru
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                  See your space before it is built.
                </h2>
                <p className="text-[#1c4167] text-base sm:text-lg leading-relaxed">
                  Explore your plans make confident, build-ready decisions.
                </p>
              </div>

              <article className="overflow-hidden rounded-3xl border border-[#d7e8f8] bg-white shadow-[0_24px_58px_rgba(11,63,115,0.12)]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/Img-20.jpg"
                    alt="WalkThru projection setup in a large-format environment"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 60vw, 100vw"
                  />
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Verticals */}
      <section
        id="verticals"
        className="relative border-t border-[#d7e8f8] bg-gradient-to-b from-white via-[#eef5fb] to-[#f5f9ff] text-[#0a2f4d] scroll-mt-16"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-16 top-10 h-72 w-72 rounded-full bg-[#5bc8f7]/20 blur-3xl" aria-hidden="true" />
          <div className="absolute right-[-10%] bottom-[-5%] h-80 w-80 rounded-full bg-[#0b3f73]/15 blur-3xl" aria-hidden="true" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 md:py-24 space-y-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-[#e7f2fb] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#0a2f4d]">
              Verticals
            </span>
            <h2 className="mt-6 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0a2f4d]">
              Where Vision Becomes Reality
            </h2>
            <p className="mt-4 text-[#1c4167] text-base sm:text-lg leading-relaxed">
              WalkThru redefines how projects are planned, presented, and brought to life. Our full-scale projection environment transforms traditional blueprints and digital models into an immersive, walkable experience—giving clients, designers, and builders an unprecedented level of clarity before construction begins.
            </p>
            <p className="mt-3 text-[#2c5478] text-base sm:text-lg leading-relaxed">
              Whether you&apos;re developing a commercial property, designing a home, or planning an event, WalkThru NY empowers you to make decisions with confidence, precision, and complete alignment across every stakeholder.
            </p>
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a2f4d]">Who We Work With</h3>

          <div className="grid gap-6 md:gap-8 md:grid-cols-2">
            {verticals.map((vertical) => (
              <article
                key={vertical.title}
                className="relative overflow-hidden rounded-3xl border border-[#d7e8f8] bg-white/90 p-6 sm:p-8 shadow-[0_20px_45px_rgba(11,63,115,0.12)]"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${vertical.accent} opacity-80`}
                  aria-hidden="true"
                />
                <div className="relative space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#c7ddf2] bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#0b3f73] shadow-[0_10px_24px_rgba(11,63,115,0.08)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0b3f73]" />
                    {vertical.title}
                  </div>
                  <p className="text-[#0a2f4d] text-base leading-relaxed">{vertical.summary}</p>
                  {vertical.supportLabel && (
                    <p className="text-[#1c4167] text-sm font-semibold uppercase tracking-[0.12em]">{vertical.supportLabel}</p>
                  )}
                  {vertical.bullets?.length > 0 && (
                    <ul className="space-y-3 text-[#1c4167]">
                      {vertical.bullets.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#0a2f4d]">
                          <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e7f2fb] ring-1 ring-[#d7e8f8] shadow-[0_6px_18px_rgba(11,63,115,0.12)]">
                            <IconCheck className="h-3.5 w-3.5 text-[#0b3f73]" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {vertical.closing && <p className="text-[#1c4167] text-sm leading-relaxed">{vertical.closing}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured news */}
      <section className="py-16 border-t border-[#d7e8f8] bg-gradient-to-b from-white to-[#f5f9ff] text-[#0a2f4d]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#d7e8f8] bg-white p-8 sm:p-12 shadow-[0_22px_60px_rgba(11,63,115,0.12)]">
            <span className="inline-flex items-center rounded-full bg-[#e7f2fb] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b3f73]">
              In the news
            </span>
            <h2 className="mt-6 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a2f4d]">
              WalkThru Colonie project featured by Albany Business Review
            </h2>
            <p className="mt-4 text-base text-[#1c4167] max-w-3xl">
              The Albany Business Review spotlights how WalkThru helps Colonie leaders and developers visualize future spaces to build community alignment before ground is broken.
            </p>
            <a
              href="https://www.bizjournals.com/albany/news/2025/10/19/walk-thru-colonie-plans-visualize.html"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[#0b3f73] font-semibold hover:text-[#0a355f] transition-colors"
            >
              Read the article
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                <path d="M12.293 3.293a1 1 0 011.414 0l4 4a1 1 0 01.083 1.32l-.083.094-4 4a1 1 0 01-1.497-1.32l.083-.094L14.585 9H7a1 1 0 01-.993-.883L6 8a1 1 0 011-1h7.585l-2.292-2.293a1 1 0 01-.083-1.32l.083-.094z" />
                <path d="M5 5a1 1 0 01.993.883L6 6v9h9a1 1 0 01.993.883L16 16a1 1 0 01-.883.993L15 17H5a1 1 0 01-.993-.883L4 16V6a1 1 0 011-1z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="instagram-heading" className="py-16 border-t border-[#d7e8f8] bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 id="instagram-heading" className="mb-6 text-2xl sm:text-3xl font-semibold tracking-tight">
            WalkThru on Instagram
          </h2>
          <iframe
            src="https://snapwidget.com/embed/857f4fda-00d5-4859-9076-c1e696d427a8"
            className="snapwidget-widget block w-full aspect-[930/519] border-0 overflow-hidden"
            scrolling="no"
            loading="lazy"
            title="Posts from Instagram"
          />
          <Script src="https://snapwidget.com/js/snapwidget.js" />
        </div>
      </section>

      {/* Value props */}
      <section id="services" className="py-16 md:py-24 scroll-mt-16 border-t border-white/15 bg-gradient-to-b from-[#0a355f] via-[#0b3f73] to-[#0a2f4d] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-3">
            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
              What you get
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Every walk delivers value</h2>
            <p className="max-w-3xl text-white/80 text-base">
              Consistent, full-scale walkthroughs mean faster approvals, fewer revisions, and teams that stay aligned from day one.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "See it before you build",
                desc: "Test room sizes, furniture layouts, and circulation at 1:1 scale.",
              },
              {
                title: "Make faster decisions",
                desc: "Align stakeholders quickly with a shared, full‑scale experience.",
              },
              {
                title: "Reduce costly changes",
                desc: "Catch issues early and avoid surprises during construction.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-white/15 bg-white/10 p-6 shadow-[0_18px_40px_rgba(0,0,0,0.25)] backdrop-blur"
              >
                <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                <p className="mt-2 text-white/85">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 md:py-24 scroll-mt-16 border-t border-[#d7e8f8] bg-gradient-to-b from-white via-[#eef5fb] to-[#f5f9ff] text-[#0a2f4d]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center rounded-full bg-[#e7f2fb] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b3f73]">
              How it works
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">From file to full-scale walk</h2>
            <p className="text-[#1c4167] text-base max-w-2xl mx-auto">
              A guided, repeatable process that keeps every project on rails and every stakeholder aligned.
            </p>
          </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <div className="text-center bg-white/90 border border-[#d7e8f8] rounded-2xl p-8 shadow-[0_18px_45px_rgba(11,63,115,0.1)]">
                <IconClipboard className="mx-auto h-16 w-16 md:h-20 md:w-20 text-[#0b3f73]" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">Tell us about your project</h3>
              <p className="mt-3 text-[#1c4167] text-sm leading-relaxed">
                Schedule a 15-30 minute discovery call so we can learn more about your project. We&apos;ll understand your goals, process, and timeline to maximize efficiency.
              </p>
            </div>

            <div className="text-center bg-white/90 border border-[#d7e8f8] rounded-2xl p-8 shadow-[0_18px_45px_rgba(11,63,115,0.1)]">
              <IconFile className="mx-auto h-16 w-16 md:h-20 md:w-20 text-[#0b3f73]" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">Send Us Your Plans</h3>
              <p className="mt-3 text-[#1c4167] text-sm leading-relaxed">
                Upload your blueprints and we&apos;ll prepare them for full-scale projection.
              </p>
            </div>

            <div className="text-center bg-white/90 border border-[#d7e8f8] rounded-2xl p-8 shadow-[0_18px_45px_rgba(11,63,115,0.1)]">
              <IconFloorPlan className="mx-auto h-16 w-16 md:h-20 md:w-20 text-[#0b3f73]" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">WalkThru Your Design</h3>
              <p className="mt-3 text-[#1c4167] text-sm leading-relaxed">
                Step inside your future space, explore every room, and make confident decisions before building.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Confidence CTA */}
      <section className="py-16 md:py-20 border-t border-[#d7e8f8] bg-[#0b3f73] text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-r from-[#0a355f] via-[#0b3f73] to-[#0a2f4d] p-8 sm:p-10 shadow-[0_26px_60px_rgba(0,0,0,0.28)]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-3xl">
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight">Design With Confidence. Build With Certainty.</h3>
                <p className="mt-3 text-white/80 text-base leading-relaxed">
                  WalkThru NY is where imagination meets reality—long before construction begins. Experience your project the way it&apos;s meant to be experienced: full scale, full clarity, fully informed.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#5bc8f7] text-[#0a2f4d] px-5 py-3 font-semibold shadow-[0_12px_32px_rgba(91,200,247,0.35)] hover:shadow-[0_12px_40px_rgba(91,200,247,0.45)] transition-all"
                >
                  Get started
                </a>
                <a
                  href="#verticals"
                  className="inline-flex items-center justify-center rounded-full border border-white/70 px-5 py-3 font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  View all verticals
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact - Calendly embed (full-bleed) */}
      <section id="contact" className="py-0 scroll-mt-16 border-t border-[#d7e8f8] bg-gradient-to-b from-white via-[#eef5fb] to-[#d9ecfa] text-[#0a2f4d]">
        <h2 className="sr-only">Get started</h2>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="rounded-2xl border border-[#d7e8f8] bg-white/90 px-6 py-6 sm:px-8 sm:py-8 shadow-[0_24px_60px_rgba(11,63,115,0.1)]">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Talk with our team</h2>
            <p className="mt-3 text-[#1c4167] text-sm sm:text-base max-w-2xl">
              Prefer to talk to a person first? Call us at{" "}
              <a href="tel:5188613454" className="font-semibold text-[#0b3f73] hover:text-[#0a355f] transition-colors">518.861.3454</a>{" "}
              or email{" "}
              <a href="mailto:gabe@walkthruny.com" className="font-semibold text-[#0b3f73] hover:text-[#0a355f] transition-colors">gabe@walkthruny.com</a>.
              You can also book time directly below.
            </p>
          </div>
        </div>
        <div className="w-full">
          <CalendlyEmbed url={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/"} />
        </div>
      </section>
    </div>
  );
}
