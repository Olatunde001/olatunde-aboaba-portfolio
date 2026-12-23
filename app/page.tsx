const projects = [
  {
    number: "01",
    category: "Institutional web development",
    title: "Federal Training Centre Enugu",
    description: "Designed and deployed a responsive institutional website for FTC Enugu, with a modern public information presence covering the Centre and its programmes. The original proposal also outlined an online admissions and screening workflow, credential uploads, confirmation receipts, and a Remita payment link; those items are proposal scope and are not claimed here as deployed features.",
    status: "Live website",
    href: "https://ftcenugu.edu.ng/",
    accent: "border-teal"
  },
  {
    number: "02",
    category: "Examination technology",
    title: "National Secretarial Examination Portal",
    description: "A live demonstration prototype accompanying a proposal for a dedicated National Secretarial Examination website under the OHCSF domain. The proposal outlines scheme information, learning resources, examination guidance, centre listings, announcements, candidate support, and an authorised content dashboard. Official subdomain deployment and future registration, payment, results, and certificate workflows remain subject to technical review and approval.",
    status: "Live demonstration",
    href: "https://nse-portal-five.vercel.app/",
    accent: "border-amber"
  },
  {
    number: "03",
    category: "Digital product",
    title: "ChopFit",
    description: "A meal-preparation and fitness platform concept bringing together meal logging, calorie awareness and wellness tools.",
    status: "Live website",
    href: "https://www.chopfit.com.ng",
    accent: "border-orange-400"
  },
  {
    number: "04",
    category: "Business website redesign",
    title: "FAK Limited",
    description: "A strategic website revamp proposal for Fast Approach Konstruction Limited. It outlines a shift from a static project showcase toward stronger B2B lead capture, deep-dive project case studies, interactive project visuals and mapping, and potential client and partner value features. These are proposed directions, not implemented features.",
    status: "Proposal",
    href: "https://fast-approach-konstruction-prime-logic.base44.app",
    accent: "border-teal"
  },
  {
    number: "05",
    category: "E-commerce transition",
    title: "Zassh Zobo Drinks",
    description: "A proposal to move Zassh from offline door-to-door sales toward a digital ordering flow. Options include an online storefront or WhatsApp-native ordering, with pre-orders, group orders, inventory visibility, and desk-delivery details. These are proposed approaches, not implemented features.",
    status: "Proposal",
    accent: "border-amber"
  },
  {
    number: "06",
    category: "Institutional redesign",
    title: "Federal Training Centre Lagos",
    description: "A proposed complete website revamp and digital portal redesign for FTC Lagos. The plan covers a mobile-first institutional site, academic programmes and public notices, plus proposed online admissions and course registration workflows with submission tracking and an administrator dashboard. These are proposal scope items; the project is not presented as an approved deployment.",
    status: "Proposal / demo",
    href: "https://ftc-lagos-institutional-site.vercel.app/",
    accent: "border-blue-500"
  }
];

const expertise = [
  ["Public-sector administration", "Examination operations, records processing, official correspondence and reporting."],
  ["Digital development", "Next.js, GitHub, Vercel, institutional websites and digital service concepts."],
  ["Transformation & strategy", "Workflow mapping, service digitisation, e-commerce strategy and implementation planning."],
  ["Communication & learning", "Public relations, research, professional writing, teaching and technology facilitation."]
];

export default function Home() {
  return (
    <main>
      <header className="absolute inset-x-0 top-0 z-20 text-white">
        <div className="container-wide flex h-20 items-center justify-between">
          <a href="#home" aria-label="Olatunde Aboaba home" className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal/50 bg-navy text-sm font-black tracking-tight shadow-lg transition hover:border-amber hover:bg-ink"><span className="text-teal">O</span><span className="text-amber">A</span></a>
          <nav className="hidden items-center gap-8 text-sm text-white/75 md:flex">
            <a className="hover:text-white" href="#about">About</a>
            <a className="hover:text-white" href="#experience">Experience</a>
            <a className="hover:text-white" href="#work">Selected work</a>
            <a className="hover:text-white" href="#expertise">Expertise</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>
          <a href="mailto:olatundeaboaba@yahoo.com" className="rounded-full border border-white/30 px-5 py-2.5 text-xs font-bold transition hover:bg-white hover:text-ink">Let’s connect</a>
        </div>
      </header>

      <section id="home" className="grid-pattern relative overflow-hidden bg-ink pb-24 pt-36 text-white md:pb-32 md:pt-48">
        <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-teal/20 blur-3xl" />
        <div className="container-wide relative grid items-center gap-14 md:grid-cols-[1.3fr_.7fr]">
          <div>
            <p className="eyebrow mb-6">Public service · Digital innovation · Strategy</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-tight md:text-7xl">Turning ideas into <span className="text-teal">useful</span> digital experiences.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">I’m Olatunde Aboaba — a public-sector professional, educator and digital solutions developer interested in making institutional services clearer, more accessible and more effective.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#work" className="rounded-full bg-amber px-7 py-3.5 text-sm font-extrabold text-ink transition hover:bg-white">Explore my work</a>
              <a href="#about" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">More about me</a>
              <a href="/Olatunde_Aboaba_Professional_Portfolio.pdf" download className="rounded-full border border-teal/60 px-7 py-3.5 text-sm font-bold text-teal transition hover:bg-teal hover:text-ink">Download portfolio</a>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-7 text-xs text-white/55">
              <span><b className="text-white">01</b> Public-sector experience</span>
              <span><b className="text-white">02</b> Independent web projects</span>
              <span><b className="text-white">03</b> Transformation proposals</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="aspect-[4/5] rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/15 via-white/5 to-teal/20 p-5 shadow-2xl">
              <div className="flex h-full flex-col justify-between rounded-[1.4rem] border border-white/10 bg-ink/35 p-7">
                <div className="flex items-center justify-between"><span className="eyebrow">Portfolio / 2026</span><span className="h-2 w-2 rounded-full bg-teal" /></div>
                <div>
                  <div aria-label="OA" className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-teal/50 bg-navy text-2xl font-black tracking-tight shadow-lg"><span className="text-teal">O</span><span className="text-amber">A</span></div>
                  <p className="text-3xl font-semibold leading-tight">People.<br/>Process.<br/><span className="text-teal">Possibility.</span></p>
                </div>
                <p className="text-xs leading-6 text-white/55">A multidisciplinary approach to public service and digital problem-solving.</p>
              </div>
            </div>
            <div className="ml-auto mt-4 w-fit rounded-2xl bg-white px-5 py-4 text-ink shadow-soft">
              <p className="text-2xl font-black">03</p><p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Live projects &amp; demos</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="container-wide grid gap-10 py-24 md:grid-cols-[.7fr_1.3fr] md:py-32">
        <div><p className="eyebrow">A little about me</p><h2 className="mt-4 text-4xl font-semibold tracking-tight text-ink md:text-5xl">Grounded in service. Driven by improvement.</h2></div>
        <div className="max-w-3xl">
          <p className="text-xl leading-9 text-slate-600">My work sits at the intersection of public administration, education, communication and technology. Through my public-service responsibilities and independent projects, I explore practical ways to improve how organisations communicate, manage information and deliver services.</p>
          <div className="mt-6 rounded-2xl border-l-4 border-teal bg-[#e9f3f3] p-5 md:p-6">
            <p className="eyebrow">Federal public service</p>
            <p className="mt-2 leading-8 text-slate-600">I currently serve in the Federal Public Service and have undertaken a <span className="font-semibold text-ink">LEAD-P posting</span> at the Office of the Head of the Civil Service of the Federation, within the Learning and Development Department’s Examinations Branch. My experience informs a practical interest in digitising administrative processes and designing accessible institutional services.</p>
          </div>
          <a href="https://www.linkedin.com/in/olatunde-aboaba-98ba333ba/" target="_blank" rel="noreferrer" className="mt-7 inline-flex font-bold text-teal hover:text-ink">Connect on LinkedIn</a>
        </div>
      </section>

      <section id="experience" className="bg-white py-24 md:py-28" aria-labelledby="experience-title">
        <div className="container-wide">
          <div className="grid gap-8 md:grid-cols-[.7fr_1.3fr]">
            <div><p className="eyebrow">Professional experience</p><h2 id="experience-title" className="mt-3 text-4xl font-semibold tracking-tight text-ink md:text-5xl">Service, education and practical technology.</h2></div>
            <p className="max-w-3xl text-lg leading-8 text-slate-600">My experience combines public administration, examination operations, teaching and technology facilitation. Across these settings, I focus on clear communication, careful information handling and useful improvements to everyday work.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-paper p-7 md:p-9">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-teal">Federal Public Service · Education Officer</p>
              <h3 className="mt-3 text-2xl font-semibold text-ink">Public administration and examination services</h3>
              <p className="mt-4 leading-7 text-slate-600">Undertook a LEAD-P posting at the Office of the Head of the Civil Service of the Federation, in the Learning and Development Department’s Examinations Branch.</p>
              <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-500"><li>Examination administration and coordination</li><li>Processing transcripts, statements of results and authentication letters</li><li>Preparing official correspondence, reports and memoranda</li><li>Exploring administrative workflow improvement and digital transformation proposals</li></ul>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-paper p-7 md:p-9">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-teal">Education · ICT · Robotics</p>
              <h3 className="mt-3 text-2xl font-semibold text-ink">Teaching and technology facilitation</h3>
              <p className="mt-4 leading-7 text-slate-600">Approximately ten years of teaching experience, with particular focus on ICT and robotics instruction.</p>
              <p className="mt-4 leading-7 text-slate-500">This background informs a practical approach to explaining technology, supporting learning and shaping digital services around the people who use them.</p>
            </article>
          </div>
          <div className="mt-8 rounded-3xl bg-ink p-7 text-white md:p-9">
            <p className="eyebrow">Qualifications</p>
            <div className="mt-5 grid gap-4 text-sm leading-6 text-white/75 md:grid-cols-2"><p><strong className="text-white">B.A.Ed. Adult Education</strong><br/>Geography major · English minor</p><p><strong className="text-white">Postgraduate Diploma</strong><br/>Public Relations</p><p><strong className="text-white">M.Sc. Mass Communication</strong><br/>Public Relations and Advertising</p><p><strong className="text-white">Procurement</strong><br/>Course completed</p></div>
          </div>
        </div>
      </section>

      <section id="work" className="bg-white py-24 md:py-28">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="eyebrow">Selected work</p><h2 className="mt-3 text-4xl font-semibold tracking-tight text-ink md:text-5xl">Ideas made tangible.</h2></div>
            <p className="max-w-md leading-7 text-slate-500">Three live websites or demos and three proposals, each clearly labelled by status.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.number} className={`project-card group rounded-3xl border border-slate-200 border-t-4 ${project.accent} bg-gradient-to-br from-white via-paper to-white p-7 shadow-soft md:p-9`}>
                <div className="flex items-center justify-between"><span className="text-xs font-black tracking-widest text-slate-400">{project.number} / {project.status.includes("Proposal") ? "PROPOSAL" : "PROJECT"}</span><span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${project.status === "Proposal" || project.status.includes("Proposal") ? "bg-amber/15 text-ink" : "bg-teal/10 text-teal"}`}>{project.status === "Proposal" ? "Proposed" : project.status === "Proposal / demo" ? "Demo available" : project.status}</span></div>
                <p className="mt-8 text-xs font-bold uppercase tracking-[.14em] text-teal">{project.category}</p>
                <h3 className="mt-2 text-2xl font-semibold text-ink">{project.title}</h3>
                <p className="mt-4 min-h-20 leading-7 text-slate-500">{project.description}</p>
                {project.href && <a href={project.href} target="_blank" rel="noreferrer" className="mt-7 inline-flex text-sm font-extrabold text-ink hover:text-teal">{project.status === "Live website" ? "Visit website" : project.status === "Live demonstration" ? "View demo" : project.status === "Proposal / demo" ? "View proposal demo" : "View proposal demo"}</a>}
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-3xl bg-ink p-8 text-white md:flex md:items-center md:justify-between md:p-10">
            <div><p className="eyebrow">Beyond the browser</p><h3 className="mt-3 text-2xl font-semibold">Strategy, systems & public-sector innovation</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">Including an OHCSF performance-management automation proposal, a digital academic-records service concept, business transformation proposals and CivicTrust exploration.</p></div>
            <a href="mailto:olatundeaboaba@yahoo.com?subject=Portfolio%20enquiry" className="mt-6 inline-flex shrink-0 rounded-full bg-teal px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-ink md:ml-8 md:mt-0">Discuss a project</a>
          </div>
        </div>
      </section>

      <section id="expertise" className="container-wide py-24 md:py-28">
        <p className="eyebrow">What I bring</p><h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-ink md:text-5xl">A blend of operational insight and digital thinking.</h2>
        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {expertise.map(([title, description], index) => <div key={title} className="rounded-2xl border border-slate-200/80 bg-white/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-teal/50 hover:bg-white hover:shadow-soft focus-within:border-teal/50 focus-within:shadow-soft"><span className="text-xs font-black text-teal">0{index + 1}</span><h3 className="mt-3 text-xl font-bold text-ink">{title}</h3><p className="mt-2 max-w-md leading-7 text-slate-500">{description}</p></div>)}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500"><span className="mr-2 uppercase tracking-widest text-slate-400">Tools & technologies</span>{["Next.js","TypeScript","GitHub","Vercel","Tailwind CSS","Digital workflow design"].map(item => <span key={item} className="rounded-full border border-slate-200 bg-white px-4 py-2">{item}</span>)}</div>
      </section>

      <section className="bg-[#e9f3f3] py-20">
        <div className="container-wide grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="eyebrow">A little more context</p><h2 className="mt-3 text-3xl font-semibold text-ink">Education shaped my perspective.</h2><p className="mt-4 max-w-2xl leading-7 text-slate-600">B.A.Ed. Adult Education · Postgraduate Diploma in Public Relations · M.Sc. Mass Communication (Public Relations and Advertising) · Procurement course completed.</p></div>
          <a href="https://www.linkedin.com/in/olatunde-aboaba-98ba333ba/" target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 px-6 py-3 text-sm font-bold text-ink hover:bg-ink hover:text-white">Professional background</a>
        </div>
      </section>

      <footer id="contact" className="bg-ink py-16 text-white md:py-20">
        <div className="container-wide">
          <p className="eyebrow">Have an idea in mind?</p>
          <div className="mt-4 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div><h2 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-6xl">Let’s make something meaningful.</h2><a className="mt-6 inline-block text-xl text-amber hover:text-white" href="mailto:olatundeaboaba@yahoo.com">olatundeaboaba@yahoo.com</a></div>
            <div className="space-y-3 text-sm text-white/60"><p>Abuja, Nigeria</p><a href="https://wa.me/2348156002313" className="inline-flex rounded-full border border-teal/40 bg-teal/10 px-4 py-2.5 font-semibold text-white transition hover:border-teal hover:bg-teal hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal" target="_blank" rel="noreferrer">WhatsApp · +234 815 600 2313</a><a className="block hover:text-white" href="https://www.linkedin.com/in/olatunde-aboaba-98ba333ba/" target="_blank" rel="noreferrer">LinkedIn</a></div>
          </div>
          <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/35 md:flex-row"><span>© {new Date().getFullYear()} Olatunde Aboaba. All rights reserved.</span><span>Public service · Digital innovation · Strategy</span></div>
        </div>
      </footer>
    </main>
  );
}
