// Single source of portfolio content (verbatim from Aishwarya_Lad_PMM_Portfolio_Content).
// Every design reads from here so copy stays identical across directions.

const PROFILE = {
  name: 'Aishwarya Lad',
  title: 'Beyond the Product: From insight to impact',
  roles: ['Strategist', 'Marketer', 'Storyteller'],
  roleLine: 'Strategist by thinking. Marketer by craft. Storyteller by instinct.',
  hero: 'I make healthcare innovation matter.',
  intro:
    'I work at the intersection of product, marketing and healthcare, turning complex technologies into compelling value propositions, go-to-market strategies and experiences that drive adoption.',
  tagline: 'Turning complex healthcare innovations into compelling stories, meaningful adoption and measurable business growth.',
  tags: ['Product Strategy', 'Go-to-Market', 'Brand Storytelling', 'Commercial Growth'],
  linkedin: 'https://www.linkedin.com/in/aishwarya-lad',
  footer: 'Aishwarya Lad | Product Marketing | Healthcare | MedTech | Digital Health',
};

const PILLARS = [
  { name: 'Strategist', body: 'Market insights, positioning, go-to-market planning and growth.' },
  { name: 'Marketer', body: 'Campaigns, launches, KOL engagement and sales enablement.' },
  { name: 'Storyteller', body: 'Translating complex healthcare products into meaningful, human-centred stories.' },
];

const METRICS = [
  { value: 10, prefix: '', suffix: '×', label: 'Revenue increase', context: 'At-home NST commercial scale-up' },
  { value: 30, prefix: '+', suffix: '%', label: 'MQL growth', context: 'Campaign-led demand generation' },
  { value: 40, prefix: '', suffix: '%', label: 'Revenue contribution', context: 'Scientific sessions and CME initiatives' },
  { value: 5, prefix: '', suffix: '+', label: 'Years of experience', context: 'Healthcare, MedTech and diagnostics' },
];

const ABOUT = {
  lead: 'I believe good marketing starts with understanding, not selling.',
  paras: [
    'My work has taken me across diagnostics, medical devices and AI-powered digital health. Each industry has taught me something different: how clinicians make decisions, how hospitals evaluate technology, how sales teams communicate value and how customers respond to a meaningful story.',
    'At Dōtō Health, I worked on bringing maternal and fetal monitoring technologies closer to clinical adoption. At Reach Global, I worked on product strategy and commercialization for hospital infection-prevention solutions. At Suburban Diagnostics, I gained experience in diagnostic marketing, customer engagement and consumer health campaigns.',
    'What connects these experiences is my interest in translating complex products into simple, relevant and commercially meaningful stories. I enjoy both sides of marketing: developing the strategy and getting involved in the execution.',
  ],
};

const CHAPTERS = [
  'Product strategy & GTM',
  'Commercial enablement & influence',
  'Demand generation & storytelling',
  'Product launches & consumer marketing',
];

const CASES = [
  {
    n: '01', ch: 0, title: 'Bringing AI into the labour room', short: 'Nurtura maternal, fetal, labour and postpartum monitoring.',
    tag: 'Product strategy & GTM', product: 'CareMother Nurtura', company: 'Dōtō Health',
    question: 'How do you take a complex AI-powered clinical monitoring platform and turn it into a compelling hospital adoption story?',
    challenge: 'Labour rooms often rely on multiple monitoring devices, manual observations and fragmented documentation. Introducing a connected monitoring platform required more than explaining its technology. It required communicating why the solution mattered to obstetricians, nurses and hospital decision-makers.',
    approach: [
      'Studied clinical workflows, hospital requirements and clinician feedback.',
      'Developed positioning around the complete maternal and fetal care continuum: antepartum, intrapartum and postpartum.',
      'Translated AI capabilities into clinical value propositions, including timely alerts, labour progression tracking, digital partograph and postpartum monitoring.',
      'Developed audience-specific messaging for obstetricians, nursing teams and hospital management.',
      'Supported GTM execution through product demos, training, sales enablement, conferences and clinician engagement.',
    ],
    story: 'Not another monitoring device. A connected clinical co-pilot for the childbirth journey.',
    role: 'Product positioning, GTM strategy, clinical messaging, sales enablement, KOL engagement and adoption support.',
    metric: null,
  },
  {
    n: '02', ch: 0, title: 'Scaling at-home fetal monitoring', short: 'Commercial scale-up of an at-home NST device.',
    tag: 'Commercial growth strategy', product: 'At-home NST device', company: 'Dōtō Health',
    question: 'How do you turn an at-home fetal monitoring device into a scalable commercial opportunity?',
    challenge: 'At-home NST monitoring required a clear value proposition for doctors and patients, a strong trust-building narrative and a repeatable commercial approach.',
    approach: [
      'Worked on positioning around at-home fetal monitoring and remote doctor supervision.',
      'Developed communication that explained the clinical use case and convenience of remote monitoring.',
      'Supported doctor engagement, product education and sales enablement.',
      'Aligned marketing activities with commercial opportunities and customer feedback.',
      "Helped strengthen the product's market presence and commercial scale-up.",
    ],
    story: "Fetal monitoring doesn't have to stop at the hospital. Care can extend to the home, with doctors remaining connected.",
    role: 'Product positioning, commercial marketing, customer communication, sales support and growth initiatives.',
    metric: { value: '10×', label: 'Revenue increase' },
  },
  {
    n: '03', ch: 1, title: 'Equipping sales to tell a better story', short: 'Private and corporate hospital sales enablement.',
    tag: 'Sales enablement', product: 'Private and corporate hospital segments', company: 'Dōtō Health',
    question: 'How do you make one product relevant to different hospital decision-makers?',
    challenge: "A product's value can look different to an obstetrician, a nursing head, a hospital administrator and a procurement team. A generic product presentation cannot always address their priorities.",
    approach: [
      'Developed sales pitch decks for private and corporate hospital audiences.',
      'Translated product features into clinical, operational and business benefits.',
      'Created product collaterals, brochures, one-pagers and demo communication.',
      'Supported competitive positioning and sales conversations.',
      'Aligned messaging across marketing, product, clinical and sales teams.',
    ],
    story: 'Different stakeholders. Different priorities. One consistent value proposition.',
    role: 'Sales pitch decks, product brochures, one-pagers, demo flows and competitive messaging.',
    metric: null,
  },
  {
    n: '04', ch: 1, title: 'Turning clinical experts into advocates', short: 'KOL advocacy for AI-powered maternal and fetal monitoring.',
    tag: 'KOL advocacy', product: 'Maternal and fetal monitoring', company: 'Dōtō Health',
    question: 'In healthcare, trust is built through clinical credibility, not advertising alone.',
    challenge: 'AI-powered fetal and maternal monitoring is a complex category. Clinicians need to understand its relevance, assess its capabilities and see how it fits into their clinical workflows.',
    approach: [
      'Engaged with obstetricians and gynaecologists across different hospital settings.',
      'Identified clinician interests and clinical communication opportunities.',
      'Supported KOL engagement around digital CTG, AI-assisted monitoring and connected maternal care.',
      'Developed scientific communication and product narratives for expert audiences.',
      'Supported clinician demonstrations, discussions and advocacy initiatives.',
    ],
    story: 'Let clinical voices explain the value of clinical innovation.',
    role: 'KOL engagement, scientific communication, clinician demonstrations and advocacy initiatives.',
    metric: null,
  },
  {
    n: '05', ch: 2, title: 'Turning scientific engagement into business', short: 'Scientific sessions and CMEs across India.',
    tag: 'Demand generation & revenue contribution', product: 'Scientific sessions and CMEs across India', company: 'Dōtō Health',
    question: 'How can scientific engagement become more than a brand-awareness activity?',
    challenge: 'Medical conferences and CMEs offer access to clinicians, but their business value depends on relevant conversations, product demonstrations, lead follow-up and commercial conversion.',
    approach: [
      'Strategically planned and organised scientific sessions and CMEs across India.',
      'Identified relevant clinical topics and speaker opportunities.',
      'Coordinated event communication, promotional materials and execution.',
      'Integrated product demonstrations and clinician engagement.',
      'Connected event participation with lead generation and sales follow-up.',
    ],
    story: 'From scientific conversations to meaningful commercial relationships.',
    role: 'CME planning, scientific session coordination, event communication, clinician engagement and lead-generation support.',
    metric: { value: '40%', label: 'Contribution to overall revenue' },
  },
  {
    n: '06', ch: 2, title: 'Mothers are born in the labour room', short: 'Brand storytelling and MQL generation.',
    tag: 'Brand storytelling & demand generation', product: 'Campaign ideation', company: 'Dōtō Health / CareMother',
    question: 'What if we told the story of motherhood from the moment it begins, not just the moment a baby arrives?',
    challenge: 'Pregnancy communication often focuses on the baby and the journey before birth. The labour room is where a woman experiences a defining transition into motherhood, yet this emotional and clinical moment can be overlooked.',
    approach: [
      'Ideated the central campaign thought and narrative.',
      "Connected emotional storytelling with CareMother's maternal and fetal care positioning.",
      'Developed the campaign communication direction.',
      "Aligned the story with the brand's larger purpose of supporting safer motherhood.",
      'Supported campaign execution and demand generation.',
    ],
    story: 'Every birth welcomes a baby. It also welcomes a mother.',
    role: 'Campaign ideation, central narrative, creative direction, brand alignment and execution support.',
    metric: { value: '+30%', label: 'Increase in MQLs' },
  },
  {
    n: '07', ch: 3, title: 'Making sterilization quality visible', short: 'CSSD chemical indicator product launch.',
    tag: 'Product launch & commercialization', product: 'Sterilization chemical indicator', company: 'Reach Global India',
    question: 'How do you market a technical product that plays a critical role in hospital infection prevention?',
    challenge: 'Chemical indicators used in Central Sterile Supply Departments (CSSD) are technical products. Their value needs to be communicated through reliability, process monitoring and the importance of sterilization quality.',
    approach: [
      'Supported product strategy and market research.',
      'Studied customer requirements and competitor offerings.',
      'Worked on product positioning and launch communication.',
      'Collaborated with R&D, clinical, regulatory and sales teams.',
      'Developed product communication and sales enablement materials.',
    ],
    story: 'Making an invisible process easier to monitor and understand.',
    role: 'Product strategy, market research, product positioning, launch communication and sales enablement.',
    metric: null,
  },
  {
    n: '08', ch: 3, title: 'Making prevention personal', short: 'Breast cancer awareness B2C campaign at Suburban Diagnostics.',
    tag: 'B2C campaign execution', product: 'Breast Cancer Awareness Month', company: 'Suburban Diagnostics',
    question: 'How do you make a healthcare message relevant enough for people to act on it?',
    challenge: 'Breast cancer awareness requires communication that goes beyond information. It needs to encourage awareness, timely screening and conversations around preventive health.',
    approach: [
      'Supported the ideation and execution of a B2C awareness campaign.',
      'Developed customer-facing communication around breast cancer awareness.',
      'Supported campaign activities and health communication.',
      'Worked on making diagnostic services more accessible and relevant to consumers.',
    ],
    story: 'Awareness is the first step towards early action.',
    role: 'B2C campaign execution, customer-facing communication and healthcare awareness initiatives.',
    metric: null,
  },
];

const STEPS = [
  { name: 'Understand the market', body: 'Start with customer conversations, clinical workflows, competitor analysis and market opportunities. Understand what the customer actually needs, not just what the product can do.' },
  { name: 'Find the story', body: 'Translate product capabilities into meaningful value propositions. Define the audience, problem, differentiation and reason to believe.' },
  { name: 'Build the strategy', body: 'Develop the GTM approach, launch plan, channel strategy, stakeholder alignment and sales enablement.' },
  { name: 'Bring it to life', body: 'Execute campaigns, launches, scientific sessions, content, KOL initiatives and customer engagement.' },
  { name: 'Measure what matters', body: 'Track adoption, qualified leads, engagement, revenue contribution and customer feedback. Learn, refine and scale.' },
];

const EXPERIENCE = [
  { company: 'Dōtō Health', role: 'Product Marketing Manager', dates: 'Sep 2025 – Nov 2026', sector: 'Digital Health / MedTech', body: 'Product marketing, GTM strategy, maternal and fetal monitoring, KOL engagement, sales enablement, campaigns and commercial adoption.' },
  { company: 'Reach Global India', role: 'Product Manager', dates: 'Nov 2022 – Feb 2025', sector: 'Medical Devices', body: 'Product strategy, market intelligence, product launches, infection prevention and sterilization solutions, cross-functional collaboration and sales enablement.' },
  { company: 'Suburban Diagnostics', role: 'Assistant Manager – Retail Sales', dates: 'May 2021 – Oct 2022', sector: 'Diagnostics', body: 'Diagnostic marketing, B2C campaigns, customer engagement, market intelligence, healthcare awareness initiatives and business development.' },
];

const EDUCATION = [
  { degree: 'MBA, Pharmaceutical Management', school: 'NMIMS Mumbai' },
  { degree: 'Bachelor of Pharmacy', school: 'St. John Institute of Pharmacy & Research' },
];

const CLOSING = {
  h1: 'Good products deserve great stories.',
  h2: "Let's make something meaningful.",
  body: "I'm always interested in conversations around product marketing, healthcare innovation, brand strategy and growth.",
};

// ---------- helpers ----------

// Deterministic CTG-like trace (fetal heart rate): baseline variability + accelerations.
function ctgPath(w, h, seed = 1, pts = 160) {
  let s = seed * 9973;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const bumps = [0.18, 0.47, 0.78].map((c) => (c + (rnd() - 0.5) * 0.08) * pts);
  let d = '';
  for (let i = 0; i <= pts; i++) {
    const acc = bumps.reduce((a, c) => a + Math.exp(-((i - c) ** 2) / 28), 0);
    const y = h * 0.58 + (rnd() - 0.5) * h * 0.16 - acc * h * 0.34;
    d += `${i ? 'L' : 'M'}${((i / pts) * w).toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

// Doubled trace so a CSS translateX(-50%) loop is seamless.
function ctgLoopSvg({ w = 1200, h = 120, seed = 3, stroke = '#5FC3BC', width = 1.6, cls = '' } = {}) {
  const d = ctgPath(w, h, seed);
  return `<svg viewBox="0 0 ${w * 2} ${h}" preserveAspectRatio="none" class="${cls}" aria-hidden="true">
    <path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" vector-effect="non-scaling-stroke"/>
    <path d="${d}" transform="translate(${w} 0)" fill="none" stroke="${stroke}" stroke-width="${width}" vector-effect="non-scaling-stroke"/>
  </svg>`;
}

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- illustrative artifacts (stand-ins for real project visuals) ----------
const MOCK_NOTE = '<p class="mt-3 text-[10px] uppercase tracking-[0.2em] opacity-50">Illustrative mock · real visual to come</p>';

const ARTIFACTS = [
  // 01 Nurtura ward dashboard
  () => `<div class="rounded-2xl bg-ink p-4 text-ivory shadow-2xl ring-1 ring-white/10">
    <div class="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-ivory/50"><span>Nurtura · Labour ward</span><span class="flex items-center gap-1.5 text-coral"><span class="size-1.5 rounded-full bg-coral animate-blink"></span>1 alert</span></div>
    <div class="mt-3 grid grid-cols-3 gap-2">${['Bed 04', 'Bed 07', 'Bed 11'].map((b, i) => `
      <div class="rounded-lg bg-white/5 p-2 ${i === 1 ? 'ring-1 ring-coral/70' : ''}">
        <div class="flex justify-between text-[9px] text-ivory/60"><span>${b}</span><span>FHR</span></div>
        <div class="text-lg font-bold tabular-nums ${i === 1 ? 'text-coral' : 'text-teal-300'}">${[142, 168, 136][i]}</div>
        <svg viewBox="0 0 120 40" class="h-8 w-full"><path d="${ctgPath(120, 40, i + 2, 60)}" fill="none" stroke="${i === 1 ? '#D98270' : '#5FC3BC'}" stroke-width="1.2"/></svg>
      </div>`).join('')}
    </div>
    <div class="mt-2 rounded-lg bg-white/5 p-2">
      <div class="flex justify-between text-[9px] uppercase tracking-widest text-ivory/50"><span>Digital partograph</span><span>Cervical dilatation</span></div>
      <svg viewBox="0 0 240 70" class="mt-1 h-16 w-full"><g stroke="#ffffff14">${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 20}" y1="0" x2="${i * 20}" y2="70"/>`).join('')}</g>
        <line x1="20" y1="62" x2="160" y2="6" stroke="#168C85" stroke-dasharray="3 3"/><line x1="80" y1="62" x2="220" y2="6" stroke="#D98270" stroke-dasharray="3 3"/>
        <polyline points="20,60 50,52 80,40 110,30 140,18" fill="none" stroke="#F7F5F0" stroke-width="1.6"/>${[[20, 60], [50, 52], [80, 40], [110, 30], [140, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#F7F5F0"/>`).join('')}</svg>
    </div>
    <div class="mt-2 flex gap-1.5 text-[9px]">${['Antepartum', 'Intrapartum', 'Postpartum'].map((t, i) => `<span class="rounded-full px-2 py-0.5 ${i === 1 ? 'bg-teal text-ivory' : 'bg-white/10 text-ivory/70'}">${t}</span>`).join('')}</div>
  </div>`,

  // 02 At-home NST phone + growth bars
  () => `<div class="flex items-end justify-center gap-5">
    <div class="w-40 rounded-[1.6rem] bg-ink p-2 shadow-2xl ring-1 ring-black/10"><div class="rounded-[1.2rem] bg-ivory p-3">
      <div class="mx-auto mb-2 h-1 w-10 rounded-full bg-ink/15"></div>
      <div class="text-[9px] uppercase tracking-widest text-ink/50">Home NST · Week 34</div>
      <div class="mt-1 flex items-baseline gap-1"><span class="text-2xl font-bold tabular-nums text-ink">138</span><span class="text-[10px] text-ink/50">bpm</span><span class="ml-auto size-2 rounded-full bg-teal animate-beat"></span></div>
      <svg viewBox="0 0 120 44" class="mt-1 h-10 w-full"><path d="${ctgPath(120, 44, 7, 60)}" fill="none" stroke="#168C85" stroke-width="1.3"/></svg>
      <div class="mt-2 rounded-md bg-teal/10 px-2 py-1.5 text-[9px] font-semibold text-teal-700">✓ Shared with your obstetrician</div>
      <div class="mt-1.5 rounded-md bg-ink px-2 py-1.5 text-center text-[9px] font-semibold text-ivory">Start 20-min session</div>
    </div></div>
    <div class="flex h-48 items-end gap-2">${[1, 1.6, 2.6, 4.2, 6.8, 10].map((v, i, a) => `<div class="flex flex-col items-center gap-1"><div class="h-[${v * 15}px] w-6 rounded-t ${i === a.length - 1 ? 'bg-coral' : 'bg-teal/70'}"></div></div>`).join('')}
      <div class="-ml-1 self-start text-3xl font-extrabold text-coral">10×</div></div>
  </div>`,

  // 03 Feature-led vs value-led slides + messaging matrix
  () => `<div class="space-y-3">
    <div class="grid grid-cols-2 gap-3">
      <div class="aspect-video rounded-lg bg-white p-3 shadow-md ring-1 ring-ink/10"><div class="text-[8px] font-bold uppercase tracking-widest text-ink/40">Before · feature-led</div><div class="mt-1.5 text-[11px] font-bold leading-tight text-ink/50 line-through decoration-coral">Wireless CTG with AI-based analytics and cloud dashboard</div><div class="mt-2 space-y-1">${[80, 65, 72].map((w) => `<div class="h-1 w-[${w}%] rounded bg-ink/10"></div>`).join('')}</div></div>
      <div class="aspect-video rounded-lg bg-ink p-3 shadow-md"><div class="text-[8px] font-bold uppercase tracking-widest text-teal-300">After · value-led</div><div class="mt-1.5 font-serif text-[13px] leading-tight text-ivory">Earlier alerts for your team. Less paperwork for every delivery.</div><div class="mt-2 flex gap-1">${['Clinical', 'Operational', 'Business'].map((t) => `<span class="rounded bg-white/10 px-1.5 py-0.5 text-[7px] text-ivory/80">${t}</span>`).join('')}</div></div>
    </div>
    <div class="overflow-hidden rounded-lg bg-white text-[10px] shadow-md ring-1 ring-ink/10">
      <div class="grid grid-cols-[1.1fr_1.4fr] bg-ink/5 px-3 py-1.5 text-[8px] font-bold uppercase tracking-widest text-ink/50"><span>Stakeholder</span><span>What they need to hear</span></div>
      ${[['Obstetrician', 'Timely alerts, clinical confidence'], ['Nursing head', 'Simpler monitoring, less manual charting'], ['Administrator', 'Quality of care, efficiency'], ['Procurement', 'Value, support, total cost']].map(([a, b], i) => `<div class="grid grid-cols-[1.1fr_1.4fr] border-t border-ink/5 px-3 py-1.5"><span class="font-semibold text-ink">${a}</span><span class="text-ink/70">${b}</span></div>`).join('')}
    </div>
  </div>`,

  // 04 KOL panel / scientific session card
  () => `<div class="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-ink/10">
    <div class="flex items-center justify-between"><span class="rounded-full bg-teal/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-teal-700">Clinician panel</span><span class="text-[9px] text-ink/40">Scientific session</span></div>
    <div class="mt-2 font-serif text-xl leading-tight text-ink">Digital CTG in everyday obstetric practice</div>
    <div class="mt-3 grid grid-cols-3 gap-2">${['Obstetrician', 'Gynaecologist', 'Nursing lead'].map((r, i) => `<div class="rounded-lg bg-ivory p-2 text-center"><div class="mx-auto grid size-8 place-items-center rounded-full ${['bg-teal', 'bg-coral', 'bg-ink'][i]} text-[10px] font-bold text-ivory">KOL</div><div class="mt-1 text-[9px] font-semibold text-ink/70">${r}</div></div>`).join('')}</div>
    <div class="mt-3 flex flex-wrap gap-1">${['Digital CTG', 'AI-assisted monitoring', 'Connected maternal care'].map((t) => `<span class="rounded-full border border-ink/15 px-2 py-0.5 text-[9px] text-ink/70">${t}</span>`).join('')}</div>
  </div>`,

  // 05 CME funnel
  () => `<div class="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-ink/10">
    <div class="text-[9px] font-bold uppercase tracking-widest text-ink/40">From session to revenue</div>
    <div class="mt-3 space-y-1.5">${[['Scientific sessions & CMEs', 100], ['Clinician conversations', 82], ['Product demonstrations', 62], ['Qualified leads', 44], ['Sales follow-up', 30]].map(([t, w], i) => `<div class="flex items-center gap-2"><div class="flex-1"><div class="h-6 w-[${w}%] rounded-md ${i === 4 ? 'bg-coral' : ['bg-teal', 'bg-teal/90', 'bg-teal/75', 'bg-teal/60'][i]}"></div></div><span class="w-36 shrink-0 text-[10px] font-medium text-ink/70">${t}</span></div>`).join('')}</div>
    <div class="mt-3 flex items-baseline gap-2 border-t border-ink/10 pt-3"><span class="text-3xl font-extrabold text-ink">40%</span><span class="text-[11px] text-ink/60">contribution to overall revenue</span></div>
  </div>`,

  // 06 Campaign poster
  () => `<div class="relative mx-auto aspect-[4/5] max-w-xs overflow-hidden rounded-xl bg-ink p-6 shadow-2xl">
    <div class="absolute -right-16 -top-16 size-56 rounded-full bg-coral/25 blur-2xl"></div>
    <div class="relative text-[9px] font-bold uppercase tracking-[0.3em] text-coral-300">CareMother</div>
    <div class="relative mt-10 font-serif text-4xl leading-[1.02] text-ivory">Mothers are born in the <em class="text-coral">labour room.</em></div>
    <div class="relative mt-6 text-[11px] leading-relaxed text-ivory/70">Every birth welcomes a baby.<br>It also welcomes a mother.</div>
    <div class="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[9px] text-ivory/50"><span>Safer motherhood</span><span class="rounded-full bg-ivory px-2.5 py-1 font-bold text-ink">Learn more</span></div>
  </div>`,

  // 07 CSSD chemical indicator strip
  () => `<div class="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-ink/10">
    <div class="flex justify-between text-[9px] font-bold uppercase tracking-widest text-ink/40"><span>Chemical indicator · CSSD</span><span>Process check</span></div>
    <div class="mt-3 space-y-2">${['Before cycle', 'After cycle'].map((t, i) => `<div class="flex items-center gap-3"><span class="w-20 text-[10px] text-ink/60">${t}</span><div class="flex h-9 flex-1 items-center gap-2 rounded-md border border-ink/15 bg-ivory px-2"><div class="h-5 w-16 rounded-sm ${i ? 'animate-indicator' : 'bg-coral'}"></div><div class="flex-1 space-y-1"><div class="h-1 w-3/4 rounded bg-ink/15"></div><div class="h-1 w-1/2 rounded bg-ink/15"></div></div></div></div>`).join('')}</div>
    <div class="mt-3 flex items-center gap-2 rounded-md bg-teal/10 px-3 py-2 text-[11px] font-semibold text-teal-700"><span class="grid size-4 place-items-center rounded-full bg-teal text-[9px] text-white">✓</span>Colour change confirms sterilization conditions were met</div>
  </div>`,

  // 08 B2C social post
  () => `<div class="mx-auto max-w-xs overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-ink/10">
    <div class="flex items-center gap-2 px-3 py-2"><div class="grid size-6 place-items-center rounded-full bg-teal text-[8px] font-bold text-white">SD</div><div class="text-[10px] font-bold text-ink">Suburban Diagnostics</div><span class="ml-auto text-[9px] text-ink/40">October</span></div>
    <div class="relative aspect-square bg-coral-300/40 p-6"><div class="absolute bottom-0 right-0 size-40 rounded-tl-full bg-coral/40"></div>
      <div class="relative text-[9px] font-bold uppercase tracking-[0.3em] text-coral-700">Breast Cancer Awareness Month</div>
      <div class="relative mt-6 font-serif text-3xl leading-[1.05] text-ink">Awareness is the first step towards early action.</div></div>
    <div class="flex items-center justify-between px-3 py-2.5"><span class="text-[10px] text-ink/60">Talk to us about screening</span><span class="rounded-full bg-ink px-3 py-1 text-[9px] font-bold text-ivory">Book a screening</span></div>
  </div>`,
];
