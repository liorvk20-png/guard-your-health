// Central content file — edit copy, numbers, and links here without touching layout code.

export const site = {
  name: "Guard Your Health",
  tagline: "Fitness Community",
  // No public phone number for now — email + WhatsApp are the contact channels.
  whatsappHref: "https://chat.whatsapp.com/FhCwiIRefF49zCA58afxV7?s=cl&p=i&ilr=0",
  email: "guardyourhealthltd@gmail.com",
};

// Atmosphere photography supplied by Lior (public/images/*.jpg).
// Each photo is placed exactly once across the site — no image is reused.
export const photos = {
  healthyBreakfast: { src: "/images/healthy-breakfast.jpg", alt: "Granola bowl with berries, fruit, walnuts, water and a notebook" },
  gymBike: { src: "/images/gym-bike.jpg", alt: "Man training on a gym machine in low light" },
  teamHighfive: { src: "/images/team-highfive.jpg", alt: "Group of men in a gym joining hands in a high five" },
  fatherChild: { src: "/images/father-child.jpg", alt: "Father and his young child flexing their arms together, both smiling" },
  bikeSunset: { src: "/images/bike-sunset.jpg", alt: "Cyclist standing beside a bike with arms raised against a dusk sky" },
  gymDumbbells: { src: "/images/gym-dumbbells.jpg", alt: "Rack of dumbbells in a gym" },
  gearFlatlay: { src: "/images/gear-flatlay.jpg", alt: "Training shoes, dumbbells and a water bottle" },
  healthMap: { src: "/images/health-map.jpg", alt: "Hand-drawn diagram linking fitness, sleep, nutrition and mindset to health" },
  nutritionFood: { src: "/images/nutrition-food.jpg", alt: "Salmon, avocado, broccoli, nuts and seeds arranged on a dark surface" },
  trailRun: { src: "/images/trail-run.jpg", alt: "Runner on a wooden boardwalk through a green forest" },
  consultation: { src: "/images/consultation.jpg", alt: "Coach and client sitting together reviewing a plan on a clipboard" },
  runnerRoad: { src: "/images/runner-road.jpg", alt: "Runner mid-stride on an open road in morning sunlight" },
  sunsetStrength: { src: "/images/sunset-strength.jpg", alt: "Two silhouettes raising their arms in triumph against a sunset sky" },
  trackingFlatlay: { src: "/images/tracking-flatlay.jpg", alt: "Notebook, measuring tape, apples and a training shoe on a wooden table" },
} as const;

// Background photos for the guide cards on /library, one per category.
export const libraryCategoryBg: Record<LibraryCategory, { src: string; alt: string }> = {
  Fitness: { src: "/images/library/fitness-bg.jpg", alt: "Dumbbells and weight plates on a dark gym floor" },
  Nutrition: { src: "/images/library/nutrition-bg.jpg", alt: "Fresh fruit, vegetables and nuts around a \"Health Tips\" chalkboard sign" },
  "Habits & Tools": { src: "/images/library/habits-bg.jpg", alt: "Wooden signs reading Build Good Habits" },
};

// Branded before/after transformation cards (public/images/transformations/*.jpg),
// each shared with the client's permission. 4:5 portrait.
export const transformations = Array.from({ length: 18 }, (_, i) => ({
  src: `/images/transformations/transformation-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `Client transformation ${i + 1} — before and after`,
}));

// Client testimonial videos (YouTube Shorts).
export const testimonialVideos = [
  { id: "Q5kVVFaPmMM", title: "Client testimonial" },
  { id: "Fy2vjVV-cLU", title: "Client testimonial" },
  { id: "7Zcbpn-_6R0", title: "Client testimonial" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "The 90-Day Challenge", href: "/the-90-day-challenge" },
  {
    label: "The Method",
    href: "/method",
    children: [
      { label: "The Full Protocol", href: "/method" },
      { label: "How It Works", href: "/#process" },
      { label: "Results", href: "/#results" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  { label: "Library", href: "/library" },
  { label: "About", href: "/about" },
];

// Hero
export const hero = {
  overline: "The 90-Day Challenge",
  title: "Change Your Life in 90 Days",
  intro:
    "The structured 90-day path back to energy, focus, and strength — used by 1,000+ men, with a 98% success rate. Built around your schedule, not a generic plan.",
  primaryCta: "Schedule Your Personal Analysis Call",
  secondaryCta: "Join the WhatsApp Community",
  // Short explainers shown under the two CTAs
  callNote:
    "A free one-on-one call to map exactly where you're holding — and what a plan built around your life would look like.",
  whatsappNote:
    "Daily practical tips, guidance, and a community of men walking the same path. Free to join.",
};

export const stats = [
  { value: "1,000+", label: "Satisfied clients" },
  { value: "4.9★", label: "Average satisfaction rating" },
  { value: "12", label: "Years of experience" },
  { value: "98%", label: "Success rate" },
];

// Shown alongside the stats bar, right after the success-rate figure.
export const statsBadge = "Premium 1:1 Online Coaching";

// Onboarding questionnaire — shown right after the contact details are entered,
// so we know the person before the call. Answers are sent with the lead.
export type QuestionType = "choice" | "text" | "scale";

export const onboardingQuestions: {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[];
  placeholder?: string;
  optional?: boolean;
}[] = [
  {
    id: "callTime",
    type: "choice",
    question: "When is the best time to call you back?",
    options: ["10:00 – 14:00", "14:00 – 18:00", "18:00 – 22:00"],
  },
  {
    id: "trainingNow",
    type: "choice",
    question: "Are you training at the moment?",
    options: ["Yes, at a gym", "Yes, at home", "Not at all", "Only in the past"],
  },
  {
    id: "goal",
    type: "text",
    question: "What's your goal?",
    placeholder: "In your own words — what would a real result look like for you?",
  },
  {
    id: "reason",
    type: "text",
    question: "What made you reach out to us now?",
    placeholder: "What changed, or what finally pushed you to do something about it?",
  },
  {
    id: "commitment",
    type: "scale",
    question: "How ready are you to put the work in right now?",
  },
];

export const onboarding = {
  introTitle: "A few quick questions",
  introText:
    "Five short questions so we walk into the call already knowing you. Takes under a minute.",
  scaleLowLabel: "Just exploring",
  scaleHighLabel: "Ready to start",
  submitLabel: "Send My Answers",
  skipLabel: "Skip for now",
  successTitle: "Thank you — we've got everything we need.",
  successText:
    "We'll be in touch shortly to find a time that works for you.",
  consentPrivacy:
    "I agree to the privacy policy and to being contacted about my enquiry.",
  consentMarketing:
    "I'd also like to receive occasional training and nutrition tips by email.",
};

// Lead-capture section
export const lead = {
  title:
    "Always wanted to feel stronger, healthier, and more present for your wife and family — but never knew where to start?",
  intro:
    "It's not willpower you're missing. It's a plan built for your actual life. Start with one honest conversation — we'll map where you're holding, and you'll walk away with clarity, whether or not we end up working together.",
};

// Our Method — the Hormonal Adaptation Protocol (translated from Lior's protocol file).
// `method` powers the homepage summary section; `methodPage` powers the full /method page.
export const method = {
  overline: "Our Approach",
  title: "The Hormonal Adaptation Protocol",
  intro:
    "The diet industry runs on one lie: \"eat less, move more.\" It leads to starvation, lost muscle, and a metabolic crash — you drop weight, your body goes into stress, your hormones fall out of balance, and it all comes back with interest. We work differently. Instead of counting calories blindly, we work with your body's hormonal adaptation — keeping insulin, cortisol, leptin, and thyroid on your side.",
  // The five pillars, summarized. Full detail lives on /method.
  points: [
    {
      title: "Raw-Material Profile",
      text: "Blood-work referral and ongoing bio-feedback — so we start from your real data, not generic assumptions.",
    },
    {
      title: "Biological Clock Sync",
      text: "Simple morning and evening habits that reset cortisol and support sleep, recovery, and growth hormone.",
    },
    {
      title: "Insulin Timing",
      text: "Carbs placed around your training, where your body actually uses them — not eliminated.",
    },
    {
      title: "Strategic Adaptation",
      text: "Planned resets that keep your metabolism from stalling, and anchoring that locks in your result.",
    },
    {
      title: "Initial Adaptation",
      text: "A hormonal reset from day one, so you begin from a stronger base than any generic program allows.",
    },
  ],
  cta: "Read the Full Protocol",
};

export const methodPage = {
  overline: "Our Method",
  title: "The Hormonal Adaptation Protocol",
  philosophyHeading: "Why this works when diets fail",
  philosophy: [
    "The diet industry is built on a lie: \"eat less, move more.\" That approach leads to starvation, loss of lean muscle mass, and a metabolic crash. Most people have lived it — they lose weight, but the body goes into stress, the hormones fall out of balance, and it all comes back with interest.",
    "We don't count calories blindly. We work with hormonal adaptation. The body is a smart machine that adapts to conditions — so instead of fighting it, we work with its code. We build nutrition around your lean body mass and use precise nutritional adjustments to keep the key hormones — insulin, cortisol, leptin, and thyroid — on your side. The result is a complete, dynamic system that adapts to you moment by moment: not only how you look, but how you feel and function.",
  ],
  pillarsHeading: "The five pillars of the protocol",
  pillars: [
    {
      title: "Raw-Material Profile",
      subtitle: "Blood work & bio-feedback",
      principle: "You can't fix an engine without looking under the hood.",
      execution:
        "Every new client brings a blood-test referral to their own doctor (thyroid/TSH, insulin, cortisol, key vitamins). At each bi-weekly check-in, you report bio-feedback markers: energy levels, sleep quality, hunger, and digestion.",
      goal: "Identify energy leaks and imbalances — like an iron or vitamin-D deficiency, or early insulin resistance — and correct them before beginning any intensive phase.",
    },
    {
      title: "Biological Clock Sync",
      subtitle: "Cortisol & melatonin management",
      principle: "The body doesn't perform when it's stressed or exhausted.",
      execution:
        "A simple morning-and-evening protocol becomes part of your routine — morning sunlight, managing blue light at night, smart caffeine timing, and more.",
      goal: "Morning light resets the cortisol curve (the stress hormone). Darkness in the evening supports melatonin (sleep) and growth hormone, which repairs muscle overnight.",
    },
    {
      title: "Insulin Timing",
      subtitle: "Chrono-nutrition",
      principle: "Carbs aren't the enemy — their timing sometimes is.",
      execution:
        "We place complex carbs (rice, potato, oats) in the window when your body needs them most — around strength training, before and after. The rest of the day, especially during desk work, nutrition leans on protein and quality fats.",
      goal: "Maximize insulin sensitivity. Released after training, insulin drives glucose straight into muscle to build lean mass — and keeps fat cells from storing it.",
    },
    {
      title: "Strategic Adaptation",
      subtitle: "Reset & anchoring",
      principle: "Prevent metabolic adaptation — the dreaded plateau.",
      execution:
        "Cortisol Reset Weeks: roughly every 12–16 weeks, when the body stalls under a deficit or overload, we bring calories back to neutral maintenance for about two weeks. This lowers cortisol, calms the hormones, and prepares the body to keep progressing. Hormonal Anchoring: at the end of the process, we use reverse dieting to gradually lock in your metabolism at the new weight — so the result holds.",
      goal: "Keep your metabolism responsive throughout, and make the final result permanent rather than temporary.",
    },
    {
      title: "Initial Adaptation",
      subtitle: "Building your base",
      principle: "Hormonal balance and a strong starting base come first.",
      execution:
        "Right at the start — when the body isn't yet balanced or at its best — we give it exactly what it needs to function at the highest quality and build a strong foundation for everything that follows.",
      goal: "Begin the real work from a stronger, more balanced starting point than any generic program provides.",
    },
  ],
  cta: "Book Your Free Analysis Call",
};

// The 90-Day Challenge — the flagship, standalone entry track. Kept
// deliberately self-contained (not framed as "step one" of something bigger).
export const challengePage = {
  overline: "The 90-Day Challenge",
  title: "What Actually Happens in 90 Days",
  intro:
    "A standalone 90-day track with tight daily support and a plan built around your own hormonal profile — not a theoretical promise, a result you can see and feel.",
  benefitsHeading: "What you actually get",
  benefits: [
    {
      title: "Stable Habits & Routine",
      text: "A routine that holds up against a packed schedule — kollel, work, and family included.",
    },
    {
      title: "Real, Measurable Progress",
      text: "Energy, motivation, and consistency tracked with real data, not a general feeling.",
    },
    {
      title: "Genuinely Personal",
      text: "Built around your own hormonal profile — not a generic menu or calorie count.",
    },
    {
      title: "Results Built to Last",
      text: "Real change you can actually maintain — not a temporary fix that reverses itself.",
    },
    {
      title: "Visible Physical Change",
      text: "Measurable weight loss and real muscle strength — not just a number on a scale.",
    },
    {
      title: "Backed by Your Own Data",
      text: "Every adjustment is based on your personal testing and tracking, start to finish.",
    },
  ],
  phasesHeading: "The three phases",
  phases: [
    {
      range: "Days 1–30",
      name: "Building the Foundation",
      whatHappens: "App access and a plan built around your own hormonal profile.",
      support: "Daily WhatsApp + video guidance.",
      checkIn: "Feedback after two weeks, then a call at the one-month mark.",
      feeling: "“I’m in, and I finally have a system.”",
    },
    {
      range: "Days 31–60",
      name: "Shifting Gears",
      whatHappens: "Your plan is updated and upgraded — new intensity, new gear.",
      support: "Intensive daily WhatsApp guidance.",
      checkIn: "Bi-weekly feedback, then a video call at the two-month mark.",
      feeling: "“I feel a real difference, and it’s getting easier.”",
    },
    {
      range: "Days 61–90",
      name: "Results That Stay",
      whatHappens: "Increased training level and tightened nutrition to lock in the result.",
      support: "Daily WhatsApp with in-depth check-ins.",
      checkIn: "Ongoing, data-driven feedback, and a personal closing call.",
      feeling: "“This is who I am now — and it stays.”",
    },
  ],
  deliverablesHeading: "What you walk away with",
  deliverables: [
    "Your full progress data — energy, motivation, and consistency, tracked weekly from day one.",
    "An updated training and nutrition plan, based on how your body actually responded.",
    "A personal closing call with the team to review everything — and talk about what's next, if you want it.",
  ],
  cta: "Start Your 90-Day Challenge",
};

export const processSteps = [
  {
    title: "Initial Analysis Call",
    text: "A free, in-depth conversation to understand your goals, your history, your schedule, and what's held you back until now. Together we decide whether we're the right fit for each other.",
    photo: photos.trackingFlatlay,
  },
  {
    title: "Onboarding & Assessment",
    text: "Before we build anything: a physiological analysis questionnaire, a blood-test referral you bring to your own doctor, and preliminary learning through our guides — so your plan is based on real data, not guesswork.",
    photo: photos.healthyBreakfast,
  },
  {
    title: "Your Training & Nutrition Plan",
    text: "A fully personalized training and nutrition program, built around your body, your schedule, and your goals — and adjusted continually as you progress.",
    photo: photos.trailRun,
  },
  {
    title: "Daily Coaching & Follow-Up",
    text: "One-on-one daily guidance and accountability, every step of the way, until you reach the result — and know exactly how to hold it for the long term.",
    photo: photos.runnerRoad,
  },
];

export type LibraryCategory = "Fitness" | "Nutrition" | "Habits & Tools";

// Guide catalogue. Each guide is a real PDF (public/guides/<slug>.pdf), with
// its own detail page at /library/<slug>. blurb + readTime are taken straight
// off the PDF's own cover page, so the site copy matches the document.
export const libraryItems: {
  slug: string;
  title: string;
  category: LibraryCategory;
  blurb: string;
  readTime: string;
  pdfHref: string;
}[] = [
  {
    slug: "the-15-minute-no-gym-workout",
    title: "The 15-Minute No-Gym Workout",
    category: "Fitness",
    blurb: "Real strength training in your dining room. No equipment, no membership, no excuses about time.",
    readTime: "6 min read",
    pdfHref: "/guides/the-15-minute-no-gym-workout.pdf",
  },
  {
    slug: "fixing-the-sitting-body",
    title: "Fixing the Sitting Body",
    category: "Fitness",
    blurb: "What years of learning and desk work do to your back, hips, and neck — and the 6 minutes a day that undo it.",
    readTime: "7 min read",
    pdfHref: "/guides/fixing-the-sitting-body.pdf",
  },
  {
    slug: "getting-your-strength-back-after-40",
    title: "Getting Your Strength Back After 40",
    category: "Fitness",
    blurb: "What changes after 40, what doesn't, and how to train so you're stronger at 50 than you were at 40.",
    readTime: "8 min read",
    pdfHref: "/guides/getting-your-strength-back-after-40.pdf",
  },
  {
    slug: "staying-active-during-bein-hazmanim-and-travel",
    title: "Staying Active During Bein Hazmanim & Travel",
    category: "Fitness",
    blurb: "How to come back from three weeks away without having lost three months of progress.",
    readTime: "6 min read",
    pdfHref: "/guides/staying-active-during-bein-hazmanim-and-travel.pdf",
  },
  {
    slug: "getting-shabbos-and-yom-tov-right",
    title: "Getting Shabbos & Yom Tov Right",
    category: "Nutrition",
    blurb: "Three seudos, a kiddush, and cholent — without undoing the whole week. Nothing here changes what's on your table.",
    readTime: "9 min read",
    pdfHref: "/guides/getting-shabbos-and-yom-tov-right.pdf",
  },
  {
    slug: "nutrition-myths-debunked",
    title: "Nutrition Myths, Debunked",
    category: "Nutrition",
    blurb: "Ten things you've been told that aren't true — and what's actually true instead.",
    readTime: "8 min read",
    pdfHref: "/guides/nutrition-myths-debunked.pdf",
  },
  {
    slug: "5-easy-high-protein-recipes",
    title: "5 Easy High-Protein Recipes",
    category: "Nutrition",
    blurb: "Five recipes a man can make himself. Under 20 minutes, kosher, and each one delivers real protein.",
    readTime: "7 min read",
    pdfHref: "/guides/5-easy-high-protein-recipes.pdf",
  },
  {
    slug: "how-to-beat-sudden-hunger-attacks",
    title: "How to Beat Sudden Hunger Attacks",
    category: "Nutrition",
    blurb: "Why hunger hits at 4pm and again at 11pm — and the six causes behind almost every one of them.",
    readTime: "6 min read",
    pdfHref: "/guides/how-to-beat-sudden-hunger-attacks.pdf",
  },
  {
    slug: "the-5-minute-morning-reset",
    title: "The 5-Minute Morning Reset",
    category: "Habits & Tools",
    blurb: "Five minutes between getting up and leaving for Shacharis that change how the entire day runs.",
    readTime: "5 min read",
    pdfHref: "/guides/the-5-minute-morning-reset.pdf",
  },
  {
    slug: "why-youre-tired-no-matter-how-much-you-sleep",
    title: "Why You're Tired No Matter How Much You Sleep",
    category: "Habits & Tools",
    blurb: "Eight causes of persistent fatigue. Most of them are fixable — and one of them needs a doctor.",
    readTime: "8 min read",
    pdfHref: "/guides/why-youre-tired-no-matter-how-much-you-sleep.pdf",
  },
  {
    slug: "tracking-progress-without-a-smartphone",
    title: "Tracking Progress Without a Smartphone",
    category: "Habits & Tools",
    blurb: "No apps, no fitness trackers, no photographs. A paper system that works better than most of them anyway.",
    readTime: "6 min read",
    pdfHref: "/guides/tracking-progress-without-a-smartphone.pdf",
  },
  {
    slug: "building-a-routine-that-survives-a-full-house",
    title: "Building a Routine That Survives a Full House",
    category: "Habits & Tools",
    blurb: "A system built for interruption — because your week will not go according to plan, and the plan has to survive that.",
    readTime: "7 min read",
    pdfHref: "/guides/building-a-routine-that-survives-a-full-house.pdf",
  },
];

export const faqs = [
  {
    q: "Do I need a gym membership?",
    a: "A gym membership is highly recommended if you want significant results — it gives us the full range of tools to work with. That said, in special cases we can build an effective plan you can do from home. We'll figure out what's realistic for you on the analysis call.",
  },
  {
    q: "What is the Hormonal Adaptation Protocol?",
    a: "In short: an approach that works with your body's natural hormonal balance instead of generic calorie counting. We've dedicated a full page to it — see \"The Method\" for the complete protocol.",
  },
  {
    q: "Between work, learning, and family — how much time does this actually take?",
    a: "Less than you'd think. The plan is built around your existing schedule, not on top of it. Most clients train a few focused sessions a week, and the daily guidance happens in short check-ins that take a minute or two.",
  },
  {
    q: "What about Shabbos, kiddushim, and yamim tovim?",
    a: "They're built into the plan from day one, not treated as exceptions. You'll get a clear, practical approach to Shabbos seudos, kiddushim, and yom tov — so you can be fully present at the table without undoing your progress.",
  },
  {
    q: "Do your plans work on a kosher phone?",
    a: "Our plans are built on an app for the best experience. For clients with a kosher phone, we provide everything through advanced files instead, with all ongoing guidance handled over WhatsApp — so nothing gets in your way.",
  },
];

// About page — the brand story, in Lior's own words.
export const about = {
  overline: "About",
  title: "Why we built Guard Your Health",
  lead: "We didn't start a fitness company. We started because we kept meeting the same person — a man carrying real responsibility, running on empty, with no one giving him a plan that fit his actual life.",
  sections: [
    {
      heading: "Where It Started",
      photo: photos.bikeSunset,
      body: [
        "Guard Your Health began in Israel, one client at a time. No marketing budget, no packaged programs, no funnel — just Lior Vaknin sitting across from one person after another, listening before prescribing anything.",
        "The pattern showed up almost immediately. A man would arrive having already tried the standard advice — eat less, move more, cut carbs — and it hadn't held, not because he lacked willpower, but because the plan was never built for his actual day. It didn't account for a seder that runs until late evening, a body running on four hours of sleep after a simcha, or a week where work simply eats every open hour. A plan built in a vacuum breaks the moment it meets a real life.",
        "So the method changed direction. Instead of starting from a generic caloric target, it started from the person: his own bloodwork, his own hormonal picture, his own schedule. Not a template handed to everyone — a plan built around the one man in front of us. That distinction is still the foundation of everything we do.",
      ],
    },
    {
      heading: "Why We Expanded Beyond Israel",
      photo: photos.teamHighfive,
      body: [
        "As results accumulated, word moved the way it always does in this world — not through advertising, but through a friend, a brother, a chavrusa mentioning it in passing. Men from outside Israel began reaching out, describing the exact same struggle in a different country: long hours, heavy responsibility, a body quietly pushed to the bottom of the list for years, and no one ever building a real plan around it.",
        "The problem wasn't local. It was the same man, living the same kind of week, in a different zip code. So the work followed him. Today we coach clients internationally, with steady, local, on-the-ground support in New Jersey — someone who knows the community, not just the client file.",
      ],
    },
    {
      heading: "What We're Aiming At",
      photo: photos.fatherChild,
      body: [
        "We're not interested in helping a man drop weight for a season and drift back to where he started. The goal is narrower and more serious than that: hand him back control of his own health — the energy to actually get through his day, the focus to sit and learn without his body pulling his attention away, and the strength to still be present for his family once the day is finally over.",
        "Health, in this framing, isn't a side project or a vanity pursuit. It's the infrastructure underneath everything else a man is responsible for.",
      ],
    },
    {
      heading: "Where We're Heading",
      photo: null,
      body: [
        "Our aim is to become the place a responsible man turns to the moment he decides his health is no longer optional — a method that holds up under real scrutiny, a standard of coaching that doesn't loosen as we grow, and a community of men who hold each other to it, week after week.",
      ],
    },
  ],
  principlesHeading: "What we believe",
  principles: [
    {
      title: "Start from the body, not the template",
      text: "Every plan begins with your data — a physiological assessment and blood work you bring to your own doctor. We don't guess, and we don't recycle someone else's program.",
    },
    {
      title: "The plan fits your life, or it isn't a plan",
      text: "Work, family, learning, and the calendar you actually live by come first. We build around them rather than pretending they don't exist.",
    },
    {
      title: "Honest expectations over big promises",
      text: "We don't sell dramatic timelines. We tell you what the work requires, what it can realistically produce, and we'd rather turn someone away than oversell them.",
    },
    {
      title: "You're not doing this alone",
      text: "Daily one-on-one contact is the core of the service, not an upsell. Accountability is what turns a good plan into a result.",
    },
    {
      title: "Built to outlast the program",
      text: "Success is what holds a year after we stop. That's why the process ends with anchoring habits and metabolism — not with a finish line.",
    },
  ],
  cta: "Book a Free Analysis Call",
};

export const footerAbout =
  "Personal fitness, nutrition, and mindset coaching for men in New Jersey — built around your real life, your schedule, and your family, with daily one-on-one guidance until you reach the result.";

export const medicalDisclaimer =
  "The content on this site is for general information only and is not a substitute for medical advice, diagnosis, or treatment. Blood test lists are provided as a referral to your own physician only.";
