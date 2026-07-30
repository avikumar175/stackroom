/* ============================================================
   DATA MODEL — AI YouTube Automation Stack Builder (2026)
   All prices verified against official pricing pages, July 2026.
   ============================================================ */

// Baseline manual effort for one ~10-minute long-form video (hours)
export const BASELINE = { script: 3.0, voice: 2.0, video: 5.0, editing: 4.0 };
export const BASELINE_TOTAL = 14.0;

export const STAGES = [
  { id: 'script',  label: 'Script & Research', num: '01', desc: 'Outline, research, hook, SEO title & description' },
  { id: 'voice',   label: 'Voice & Narration', num: '02', desc: 'TTS narration, voice cloning, dubbing' },
  { id: 'video',   label: 'Video Generation',  num: '03', desc: 'B-roll, avatars, scene generation' },
  { id: 'editing', label: 'Edit & Assembly',   num: '04', desc: 'Timeline, thumbnails, captions, render' },
];

export const NICHES = [
  { id: 'faceless',  label: 'Faceless Documentary',  blurb: 'Narrated story channels, no on-camera presence',
    weights: { script: 1.15, voice: 1.30, video: 1.20, editing: 1.00 } },
  { id: 'finance',   label: 'Finance & News Explainer', blurb: 'Market breakdowns, current-affairs analysis',
    weights: { script: 1.35, voice: 1.10, video: 0.85, editing: 1.05 } },
  { id: 'tech',      label: 'Tech Reviews & Tutorials', blurb: 'Product walkthroughs, dev & software demos',
    weights: { script: 1.20, voice: 1.05, video: 0.80, editing: 1.20 } },
  { id: 'education', label: 'Education & How-To',    blurb: 'Courses, study content, step-by-step lessons',
    weights: { script: 1.30, voice: 1.15, video: 0.95, editing: 1.00 } },
  { id: 'shorts',    label: 'Shorts & Viral Clips',  blurb: 'High-volume vertical output, 30–60s each',
    weights: { script: 0.85, voice: 1.10, video: 1.30, editing: 1.30 } },
  { id: 'ugc',       label: 'Product & UGC Ads',     blurb: 'Spokesperson ads, demo reels, brand content',
    weights: { script: 0.95, voice: 1.05, video: 1.35, editing: 1.15 } },
  { id: 'gaming',    label: 'Gaming & Highlights',   blurb: 'Commentary over gameplay, clip compilations',
    weights: { script: 0.85, voice: 1.25, video: 0.55, editing: 1.35 } },
  { id: 'wellness',  label: 'Health & Wellness',     blurb: 'Presenter-led advice, calm talking-head format',
    weights: { script: 1.10, voice: 1.20, video: 1.15, editing: 0.95 } },
];

/* ------------------------------------------------------------
   TOOLS
   price      = monthly-billed USD (null = not sold monthly)
   annual     = annual-billed monthly-equivalent USD
   capacity   = ~10-min long-form videos/month the quota supports
   saves      = hours saved per video vs. the manual baseline
   fit        = niche affinity 0–100
   verified   = false when the vendor page did not show a clean
                monthly sticker price (flagged in the UI)
   ------------------------------------------------------------ */

export const TOOLS = [
  /* ---------------- SCRIPT ---------------- */
  {
    id: 'chatgpt', stage: 'script', name: 'ChatGPT', vendor: 'OpenAI',
    url: 'https://openai.com/chatgpt/pricing/',
    role: 'General scripting engine — outlines, hooks, retention beats, titles, descriptions, SEO tags.',
    strength: 'Fastest blank-page-to-draft. Best for volume and rewriting.',
    weakness: 'Hallucinates specifics. Needs your own sources for factual niches.',
    news: 'The per-seat "Team" plan is now branded Business ($25/user/mo, annual billing).',
    fit: { faceless: 88, finance: 82, tech: 90, education: 86, shorts: 92, ugc: 90, gaming: 88, wellness: 84 },
    tiers: [
      { id: 'chatgpt-free', name: 'Free',     price: 0,   annual: null, capacity: 12,  saves: 1.5,
        quota: 'Unlimited messages under guardrails · limited reasoning + deep research · 16K context' },
      { id: 'chatgpt-plus', name: 'Plus',     price: 20,  annual: null, capacity: 60,  saves: 2.2,
        quota: 'Extended limits · deep research · multiple reasoning models · custom GPTs & tasks' },
      { id: 'chatgpt-pro',  name: 'Pro',      price: 200, annual: null, capacity: 200, saves: 2.5,
        quota: 'Full GPT-5 Pro access · highest limits · early feature access' },
      { id: 'chatgpt-biz',  name: 'Business', price: null, annual: 25,  capacity: 200, saves: 2.5, verified: false,
        quota: '$25/user/mo billed annually · connectors to internal knowledge · SSO · no training on your data' },
    ],
  },
  {
    id: 'notebooklm', stage: 'script', name: 'NotebookLM', vendor: 'Google',
    url: 'https://one.google.com/about/google-ai-plans/',
    role: 'Source-grounded research desk — turns PDFs, papers and transcripts into cited scripts and audio/video overviews.',
    strength: 'Every claim traces to a source you uploaded. Kills fact-check time.',
    weakness: 'Not sold standalone — you buy a Google AI plan. Weaker at punchy creative copy.',
    news: 'Restructured at Google I/O 2026: AI Plus ($7.99), AI Pro ($19.99), AI Ultra ($99.99 / $200).',
    fit: { faceless: 90, finance: 95, tech: 78, education: 94, shorts: 58, ugc: 52, gaming: 45, wellness: 88 },
    tiers: [
      { id: 'nlm-free', name: 'Free',            price: 0,     annual: null, capacity: 20,  saves: 1.8,
        quota: '100 notebooks · 50 sources each · 3 Audio + 3 Video Overviews/day · 10 Deep Research/mo' },
      { id: 'nlm-plus', name: 'Plus (AI Plus)',  price: 7.99,  annual: null, capacity: 45,  saves: 2.2, verified: false,
        quota: '200 notebooks · 100 sources each · 6 Audio + 6 Video Overviews/day · 3 Deep Research/day' },
      { id: 'nlm-pro',  name: 'Pro (AI Pro)',    price: 19.99, annual: null, capacity: 120, saves: 2.6,
        quota: '500 notebooks · 300 sources each · 20 Audio + 20 Video Overviews/day · Gemini Advanced' },
      { id: 'nlm-ultra',name: 'Ultra (AI Ultra)',price: 99.99, annual: null, capacity: 300, saves: 2.8,
        quota: '2,500 chats/day · 100 Audio + 100 Video Overviews/day · watermark-free output' },
    ],
  },

  /* ---------------- VOICE ---------------- */
  {
    id: 'elevenlabs', stage: 'voice', name: 'ElevenLabs', vendor: 'ElevenLabs',
    url: 'https://elevenlabs.io/pricing',
    role: 'Narration engine — TTS, voice cloning, multi-language dubbing.',
    strength: 'Still the quality benchmark in 2026. Clone once, narrate forever.',
    weakness: 'Credits burn fast on retakes. ~1,000 credits ≈ 1 minute of speech.',
    news: 'Now effectively the default choice after PlayHT\'s shutdown.',
    fit: { faceless: 96, finance: 88, tech: 82, education: 90, shorts: 88, ugc: 85, gaming: 80, wellness: 92 },
    tiers: [
      { id: 'el-free',    name: 'Free',    price: 0,   annual: null,   capacity: 1,  saves: 1.2,
        quota: '10,000 credits/mo ≈ 10 min of speech · attribution required' },
      { id: 'el-starter', name: 'Starter', price: 6,   annual: 5,      capacity: 3,  saves: 1.6,
        quota: '30,000 credits/mo ≈ 30 min · instant voice cloning · commercial licence' },
      { id: 'el-creator', name: 'Creator', price: 22,  annual: 18.33,  capacity: 12, saves: 1.9,
        quota: '121,000 credits/mo ≈ 121 min · professional voice cloning · 192kbps audio' },
      { id: 'el-pro',     name: 'Pro',     price: 99,  annual: 82.5,   capacity: 60, saves: 1.95,
        quota: '600,000 credits/mo ≈ 600 min · 44.1kHz PCM · higher concurrency' },
      { id: 'el-scale',   name: 'Scale',   price: 299, annual: 249.17, capacity: 180, saves: 1.95,
        quota: '1,800,000 credits/mo ≈ 1,800 min · multi-seat workspace' },
    ],
  },
  {
    id: 'playht', stage: 'voice', name: 'PlayHT / PlayAI', vendor: 'Meta',
    url: 'https://play.ht/pricing/',
    role: 'Formerly the budget TTS alternative to ElevenLabs.',
    strength: 'Was the cheapest per-minute cloning option.',
    weakness: 'Discontinued. Do not build a 2026 pipeline on it.',
    news: 'Acquired by Meta in July 2025; the standalone service has been shut down. play.ht now returns "We have shut down the service."',
    discontinued: true,
    fit: { faceless: 0, finance: 0, tech: 0, education: 0, shorts: 0, ugc: 0, gaming: 0, wellness: 0 },
    tiers: [
      { id: 'ph-free',    name: 'Free (legacy)',    price: 0,  annual: null, capacity: 0, saves: 0, verified: false, quota: '30 min speech · 1 instant clone — no longer purchasable' },
      { id: 'ph-creator', name: 'Creator (legacy)', price: 49, annual: null, capacity: 0, saves: 0, verified: false, quota: '300 min speech · 50 instant clones — no longer purchasable' },
      { id: 'ph-pro',     name: 'Pro (legacy)',     price: 99, annual: null, capacity: 0, saves: 0, verified: false, quota: '700 min speech · 500 instant clones — no longer purchasable' },
    ],
  },

  /* ---------------- VIDEO ---------------- */
  {
    id: 'runway', stage: 'video', name: 'Runway', vendor: 'Runway',
    url: 'https://runwayml.com/pricing',
    role: 'Cinematic B-roll and shot generation (Gen-4.5, Gen-4 Turbo, Aleph).',
    strength: 'Best motion fidelity and director-level control for atmospheric footage.',
    weakness: 'Credits are the real currency — Gen-4.5 costs ~12 credits/second.',
    news: 'The top self-serve tier was renamed from Unlimited to Max ($95/mo, $76/mo annual).',
    fit: { faceless: 95, finance: 70, tech: 68, education: 74, shorts: 88, ugc: 82, gaming: 55, wellness: 84 },
    tiers: [
      { id: 'rw-free',  name: 'Free',     price: 0,  annual: null, capacity: 0.5, saves: 2.0,
        quota: '125 one-time credits (does not renew) · 3 projects · no Gen-4.5' },
      { id: 'rw-std',   name: 'Standard', price: 15, annual: 12,   capacity: 2,   saves: 2.6,
        quota: '625 credits/mo ≈ 52s Gen-4.5 or 104s Gen-4 Turbo · 100GB · 5 users' },
      { id: 'rw-pro',   name: 'Pro',      price: 35, annual: 28,   capacity: 6,   saves: 3.1,
        quota: '2,250 credits/mo ≈ 187s Gen-4.5 · custom voices for lip-sync · 500GB' },
      { id: 'rw-max',   name: 'Max',      price: 95, annual: 76,   capacity: 26,  saves: 3.5,
        quota: '9,500 credits/mo ≈ 791s Gen-4.5 · 1-month credit rollover · first access to new models' },
    ],
  },
  {
    id: 'pika', stage: 'video', name: 'Pika', vendor: 'Pika Labs',
    url: 'https://pika.art/pricing',
    role: 'Fast, playful clip generation — Pikaffects, Pikascenes, Pikaswaps.',
    strength: 'Cheapest credits per clip. Great for high-volume shorts.',
    weakness: 'Less cinematic than Runway. Tier naming on the official page is inconsistent.',
    news: 'Official page lists Free / Basic / Standard / Pro / Fancy; monthly-billed rates run ~20–25% above the annual rate.',
    fit: { faceless: 78, finance: 58, tech: 55, education: 62, shorts: 94, ugc: 80, gaming: 62, wellness: 70 },
    tiers: [
      { id: 'pk-free',  name: 'Free',     price: 0,  annual: null, capacity: 0.8, saves: 1.8,
        quota: '80 credits/mo · 480p only · watermarked · image-to-video only' },
      { id: 'pk-basic', name: 'Basic',    price: 10, annual: 8,    capacity: 7,   saves: 2.3, verified: false,
        quota: '~700 credits/mo · all resolutions · no watermark · commercial use' },
      { id: 'pk-pro',   name: 'Pro',      price: 35, annual: 28,   capacity: 23,  saves: 2.8,
        quota: '2,300 credits/mo · faster generations · no watermark' },
      { id: 'pk-fancy', name: 'Fancy',    price: 95, annual: 76,   capacity: 60,  saves: 3.0, verified: false,
        quota: '6,000 credits/mo · fastest queue · all resolutions and effects' },
    ],
  },
  {
    id: 'heygen', stage: 'video', name: 'HeyGen', vendor: 'HeyGen',
    url: 'https://www.heygen.com/pricing',
    role: 'AI avatars and digital twins — replaces filming a presenter entirely.',
    strength: 'Highest raw time-saving in the stack: no camera, lighting, or retakes.',
    weakness: 'Avatar-first look. Weak for abstract or cinematic B-roll.',
    news: 'The Team plan was deprecated in January 2026 and replaced by Business ($149 + $20/extra seat).',
    fit: { faceless: 62, finance: 88, tech: 84, education: 90, shorts: 72, ugc: 96, gaming: 40, wellness: 92 },
    tiers: [
      { id: 'hg-free',    name: 'Free',     price: 0,   annual: null, capacity: 0.3, saves: 2.4,
        quota: '3 videos/mo, 1 min each · watermarked · 500+ stock avatars · 1 digital twin' },
      { id: 'hg-creator', name: 'Creator',  price: 29,  annual: 24,   capacity: 6,   saves: 3.6,
        quota: '600 credits/mo · videos up to 30 min · 1080p · unlimited voice cloning' },
      { id: 'hg-pro',     name: 'Pro',      price: 99,  annual: null, capacity: 20,  saves: 4.0, verified: false,
        quota: 'Credit-scaled tier (from $49/1,000 credits) · 4K export · translation script editing' },
      { id: 'hg-biz',     name: 'Business', price: 149, annual: null, capacity: 15,  saves: 4.2,
        quota: '1,500 credits/mo · videos up to 60 min · $20/extra seat · 5 digital twins · brand kit' },
    ],
  },

  /* ---------------- EDITING ---------------- */
  {
    id: 'canva', stage: 'editing', name: 'Canva', vendor: 'Canva',
    url: 'https://www.canva.com/pricing/',
    role: 'Manual-but-fast finishing — thumbnails, lower thirds, captions, channel art.',
    strength: 'Thumbnails alone justify it. Zero learning curve, huge template library.',
    weakness: 'Human-in-the-loop. Does not scale past ~20 videos/month without pain.',
    news: 'Canva Teams was retired in 2026 and replaced by Business ($250/year/person). The pricing page now defaults to annual billing.',
    fit: { faceless: 78, finance: 84, tech: 86, education: 88, shorts: 82, ugc: 88, gaming: 84, wellness: 86 },
    tiers: [
      { id: 'cv-free', name: 'Free',     price: 0,    annual: null,  capacity: 8,  saves: 1.0,
        quota: '1.6M templates · 5GB · up to 200 Standard or 20 Premium AI uses/mo' },
      { id: 'cv-pro',  name: 'Pro',      price: 18,   annual: 15,    capacity: 25, saves: 1.9, verified: false,
        quota: '141M premium assets · 5 Brand Kits · 100GB · 2,000 Standard / 200 Premium AI uses/mo' },
      { id: 'cv-biz',  name: 'Business', price: null, annual: 20.83, capacity: 40, saves: 2.1, verified: false,
        quota: '$250/year per person · 100 Brand Kits · 500GB · team admin & collaboration' },
    ],
  },
  {
    id: 'shotstack', stage: 'editing', name: 'Shotstack', vendor: 'Shotstack',
    url: 'https://shotstack.io/pricing/',
    role: 'Programmatic render API — assemble and export videos from JSON, no timeline.',
    strength: 'The only true automation option here. Wire it to n8n and the edit stage disappears.',
    weakness: 'Requires code. Pointless unless you are building a pipeline.',
    news: 'Priced per render-minute plus credits rather than flat SaaS tiers. No recurring free plan — 10 one-time trial credits.',
    dev: true,
    fit: { faceless: 92, finance: 82, tech: 80, education: 78, shorts: 96, ugc: 84, gaming: 74, wellness: 70 },
    tiers: [
      { id: 'ss-sandbox', name: 'Sandbox',      price: 0,  annual: null, capacity: 1,  saves: 2.4,
        quota: '10 one-time credits valid 30 days · Developer Sandbox always available for testing' },
      { id: 'ss-payg',    name: 'Pay As You Go',price: 25, annual: null, capacity: 8,  saves: 3.0,
        quota: '$75 one-time for 250 credits (≈$25/mo over a year) · $0.30/render-minute · white-label editor' },
      { id: 'ss-sub',     name: 'Subscription', price: 39, annual: null, capacity: 20, saves: 3.4,
        quota: '200 credits/mo at $0.20/render-minute · rollover up to 3× · Director AI editing · team management' },
    ],
  },
];

export const CHANGELOG_2026 = [
  { tag: 'Shut down', tone: 'bad',  text: 'PlayHT / PlayAI — acquired by Meta in July 2025, standalone service discontinued. Replace with ElevenLabs.' },
  { tag: 'Renamed',   tone: 'warn', text: 'HeyGen retired the Team plan in January 2026 in favour of Business ($149 + $20/seat).' },
  { tag: 'Renamed',   tone: 'warn', text: 'Canva Teams was phased out; Business ($250/year/person) is the successor.' },
  { tag: 'Restructured', tone: 'warn', text: 'NotebookLM paid tiers were split across Google AI Plus / Pro / Ultra at I/O 2026. Still not sold standalone.' },
  { tag: 'Renamed',   tone: 'ok',   text: 'Runway\'s top self-serve tier is now Max (formerly Unlimited) — $95/mo, $76/mo annual.' },
];
