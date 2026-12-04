import Image from "next/image";
import type { ReactNode } from "react";
import BookingForm from "./BookingForm";

/* ------------------------------------------------------------------ */
/*  Clinic details                                                     */
/* ------------------------------------------------------------------ */
const CLINIC = {
  name: "Aurelia Dental Studio",
  full: "Aurelia Dental Studio & Implant Centre",
  tagline: "Where Science Meets Beautiful Smiles.",
  since: 2015,
  founder: "Dr. Aditi Mehra",
  phoneDisplay: "+91 98160 45678",
  phoneRaw: "919816045678",
  email: "hello@aureliadental.in",
  website: "www.aureliadental.in",
  address: "SCO 12, First Floor, Mall Road, Near Gaiety Theatre, Shimla, Himachal Pradesh 171001, India",
  instagram: "aureliadental",
  facebook: "aureliadental",
  youtube: "@aureliadental",
  hours: [
    ["Monday to Friday", "9 AM – 8 PM"],
    ["Saturday", "9 AM – 7 PM"],
    ["Sunday", "10 AM – 2 PM"],
  ],
};

const WHATSAPP_URL = `https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(
  "Hello Aurelia Dental Studio, I would like to book a consultation."
)}`;
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Aurelia Dental Studio Mall Road Shimla"
)}`;

/* ------------------------------------------------------------------ */
/*  Photos: sab files public/images/ folder mein rakhni hain           */
/* ------------------------------------------------------------------ */
const IMG = {
  hero: "/images/hero-clinic.jpg",
  implant: "/images/implant.jpg",
  veneers: "/images/veneers.jpg",
  aligner: "/images/aligner.jpg",
  rootCanal: "/images/root-canal.jpg",
  gum: "/images/gum-care.jpg",
  kids: "/images/kids-room.jpg",
  whitening: "/images/whitening.jpg",
  dentures: "/images/dentures.jpg",
  aditi: "/images/dr-aditi.jpg",
  rohan: "/images/dr-rohan.jpg",
  nisha: "/images/dr-nisha.jpg",
  arjun: "/images/dr-arjun.jpg",
  meera: "/images/dr-meera.jpg",
};

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */
const NAV = [
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Technology", href: "#technology" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#book" },
];

const STATS = [
  ["10,000+", "Smiles transformed"],
  ["10+", "Years of experience"],
  ["5", "Dental specialists"],
  ["15,000+", "Patient visits"],
  ["4.9/5", "Sample rating"],
];

const FEATURED = [
  {
    title: "Dental Implants",
    desc: "Advanced tooth replacement solutions designed to restore chewing function and natural-looking smiles.",
    price: "₹25,000",
    unit: "per implant",
    duration: "3–6 months",
    img: IMG.implant,
    pos: "object-[50%_50%]",
  },
  {
    title: "Smile Makeover & Veneers",
    desc: "Personalized cosmetic dentistry designed to improve tooth shape, colour and smile aesthetics.",
    price: "₹8,000",
    unit: "per tooth",
    duration: "2–3 visits",
    img: IMG.veneers,
    pos: "object-[50%_40%]",
  },
  {
    title: "Clear Aligners & Braces",
    desc: "Modern orthodontic solutions to correct misaligned teeth and improve your smile.",
    price: "₹35,000",
    unit: "onwards",
    duration: "6–18 months",
    img: IMG.aligner,
    pos: "object-[50%_50%]",
  },
  {
    title: "Teeth Whitening",
    desc: "Professional whitening procedures to reduce stains and enhance the brightness of your smile.",
    price: "₹6,000",
    unit: "onwards",
    duration: "45–60 minutes",
    img: IMG.whitening,
    pos: "object-[50%_50%]",
  },
];

const MORE = [
  {
    title: "Root Canal Treatment",
    desc: "Specialized treatment to remove infected pulp, relieve dental pain and preserve natural teeth.",
    price: "₹4,500",
    duration: "1–2 visits",
    img: IMG.rootCanal,
    pos: "object-[50%_50%]",
  },
  {
    title: "Gum Treatment",
    desc: "Comprehensive gum care including deep cleaning and periodontal treatment.",
    price: "₹2,500",
    duration: "1–3 visits",
    img: IMG.gum,
    pos: "object-[50%_50%]",
  },
  {
    title: "Kids Dentistry",
    desc: "Gentle preventive and restorative dental care for children in a comfortable environment.",
    price: "₹1,000",
    duration: "Depends on treatment",
    img: IMG.kids,
    pos: "object-[50%_50%]",
  },
  {
    title: "Dentures & Crowns",
    desc: "Custom-made tooth replacement and restoration options for improved comfort and function.",
    price: "₹5,000",
    duration: "1–3 weeks",
    img: IMG.dentures,
    pos: "object-[50%_50%]",
  },
];

const TECH = [
  "Digital Dental X-Ray",
  "3D CBCT Imaging",
  "Intraoral Digital Scanner",
  "Laser-Assisted Dentistry",
  "Rotary Endodontic Systems",
  "Digital Smile Design",
  "Advanced Sterilization Equipment",
  "Painless Dentistry Techniques",
];

const FACILITIES = [
  ["5", "Dental chairs"],
  ["4", "Treatment rooms"],
  ["2", "Consultation rooms"],
  ["1", "Digital imaging room"],
  ["Premium", "Waiting lounge"],
  ["Dedicated", "Parking"],
  ["Available", "EMI support"],
  ["Selected", "Insurance providers"],
];

const CERTS = [
  ["2024", "Excellence in Cosmetic Dentistry"],
  ["2022", "Best Emerging Dental Clinic"],
  ["2021", "Advanced Implantology Training Certification"],
];

const DOCTORS = [
  {
    name: "Dr. Aditi Mehra",
    role: "Founder",
    degree: "BDS, MDS – Prosthodontics",
    exp: "14 years",
    spec: "Smile Design, Veneers, Dental Implants",
    reg: "HPDC/2012/04521",
    img: IMG.aditi,
    pos: "object-[50%_20%]",
    zoom: "",
  },
  {
    name: "Dr. Rohan Kapoor",
    role: "Orthodontist",
    degree: "BDS, MDS – Orthodontics",
    exp: "11 years",
    spec: "Braces, Clear Aligners, Bite Correction",
    reg: "HPDC/2014/03819",
    img: IMG.rohan,
    pos: "object-[50%_30%]",
    zoom: "",
  },
  {
    name: "Dr. Nisha Sharma",
    role: "Conservative Dentist",
    degree: "BDS, MDS – Conservative Dentistry",
    exp: "9 years",
    spec: "Root Canal Treatment, Restorative Dentistry",
    reg: "HPDC/2016/05237",
    img: IMG.nisha,
    pos: "object-[50%_0%]",
    zoom: "scale-[1.3] origin-[50%_15%]",
  },
  {
    name: "Dr. Arjun Verma",
    role: "Periodontist",
    degree: "BDS, MDS – Periodontology",
    exp: "10 years",
    spec: "Gum Surgery, Laser Dentistry, Gum Treatment",
    reg: "HPDC/2015/04782",
    img: IMG.arjun,
    pos: "object-[50%_30%]",
    zoom: "",
  },
  {
    name: "Dr. Meera Sood",
    role: "Pediatric Dentist",
    degree: "BDS, MDS – Pedodontics",
    exp: "8 years",
    spec: "Pediatric Dentistry, Preventive Dental Care",
    reg: "HPDC/2017/06194",
    img: IMG.meera,
    pos: "object-[50%_22%]",
    zoom: "",
  },
];

const REVIEWS = [
  {
    quote:
      "An amazing experience from consultation to treatment. The clinic is beautiful, hygienic and the doctors are extremely professional.",
    name: "Priya Malhotra",
    place: "Shimla",
  },
  {
    quote:
      "I visited for dental implants and was impressed by the technology and attention to detail. The entire experience was comfortable.",
    name: "Rahul Mehta",
    place: "Chandigarh",
  },
  {
    quote:
      "Dr. Aditi explained every step of my smile makeover. The results and overall experience were excellent.",
    name: "Neha Thakur",
    place: "Shimla",
  },
  {
    quote:
      "Very professional staff, modern equipment and a beautiful clinic. Highly recommended for quality dental care.",
    name: "Karan Sood",
    place: "Solan",
  },
  {
    quote:
      "My clear aligner journey has been smooth. The team is supportive and always available for follow-ups.",
    name: "Simran Kapoor",
    place: "Shimla",
  },
  {
    quote:
      "Excellent dental care and a very welcoming environment. The clinic maintains high standards of cleanliness.",
    name: "Ankit Verma",
    place: "Kufri",
  },
];

const FAQS = [
  [
    "Is root canal treatment painful?",
    "Modern root canal treatment is performed using local anaesthesia and is generally comfortable. Some mild discomfort may occur afterward.",
  ],
  [
    "How long do dental implants last?",
    "With proper oral hygiene, professional care and regular check-ups, dental implants can last many years.",
  ],
  [
    "Are clear aligners better than braces?",
    "Both options have advantages. The best treatment depends on your dental condition and orthodontic assessment.",
  ],
  [
    "Is teeth whitening safe?",
    "Professional teeth whitening can be safe when performed after a proper dental examination.",
  ],
  [
    "How often should I visit a dentist?",
    "Routine dental check-ups are generally recommended every six months, depending on individual oral health.",
  ],
  [
    "Do you offer emergency dental appointments?",
    "Yes, limited emergency appointments are available during clinic operating hours.",
  ],
  ["Can children visit the clinic?", "Yes, we offer specialized pediatric dental services for children."],
  ["Do you offer EMI options?", "Yes, flexible EMI options are available for selected treatments."],
  ["How can I book an appointment?", "You can book through our website, WhatsApp or phone."],
  [
    "Do you provide cosmetic smile consultations?",
    "Yes, we offer personalized cosmetic smile consultations and treatment planning.",
  ],
];

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */
function Photo({
  src,
  alt,
  sizes,
  className = "",
  imgClass = "",
  pos = "object-center",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClass?: string;
  pos?: string;
  priority?: boolean;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : undefined}
        className={`object-cover ${pos} ${imgClass}`}
      />
    </div>
  );
}

function initials(name: string) {
  return name
    .replace(/^(Dr|Mr|Ms|Mrs)\.?\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Stars({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-0.5 ${className}`} role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 text-[#C9A867]" aria-hidden="true">
          <path d="M10 1.6l2.5 5.6 6.1.6-4.6 4.1 1.3 6-5.3-3.1-5.3 3.1 1.3-6L1.4 7.8l6.1-.6z" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`mb-5 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] ${
        dark ? "text-[#D7C19A]" : "text-[#7A5E2B]"
      }`}
    >
      <span className="h-px w-10 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function Home() {
  const display = "font-[family-name:var(--font-display)]";

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8F6F0] text-[#242A2B] selection:bg-[#D7C19A]/60">
      <style>{`
        @keyframes rise { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
        .rise { animation: rise .9s cubic-bezier(.2,.7,.2,1) both; }
        details > summary { list-style: none; }
        details > summary::-webkit-details-marker { display: none; }
        details[open] .faq-plus { transform: rotate(45deg); }
        @media (prefers-reduced-motion: reduce) { .rise { animation: none; } }
      `}</style>

      {/* ----------------------------- TOP BAR ------------------------------ */}
      <div className="bg-[#0B2027] text-xs text-white/75">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2.5">
          <p>
            <span className="font-semibold text-[#D7C19A]">Mall Road, Shimla.</span>{" "}
            <span className="hidden sm:inline">Mon to Sat 9 AM – 8 PM · Sun 10 AM – 2 PM</span>
          </p>
          <a href={`tel:+${CLINIC.phoneRaw}`} className="font-medium transition hover:text-white">
            Call {CLINIC.phoneDisplay}
          </a>
        </div>
      </div>

      {/* ------------------------------ HEADER ------------------------------ */}
      <header className="sticky top-0 z-50 border-b border-[#D7C19A]/25 bg-[#102C35]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <a href="#top" className="flex items-center gap-3">
            <span
              className={`${display} grid h-11 w-11 place-items-center rounded-full border border-[#D7C19A] text-2xl font-semibold text-[#D7C19A]`}
            >
              A
            </span>
            <span className="leading-tight">
              <span className={`${display} block text-xl font-semibold tracking-[0.18em]`}>AURELIA</span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.3em] text-[#D7C19A]">
                Dental Studio
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 xl:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-sm font-medium text-white/80 transition hover:text-[#D7C19A]">
                {n.label}
              </a>
            ))}
            <a
              href="#book"
              className="rounded-full bg-[#D7C19A] px-6 py-2.5 text-sm font-bold text-[#102C35] transition hover:bg-[#E6D4B2]"
            >
              Book appointment
            </a>
          </nav>

          <details className="relative xl:hidden">
            <summary
              aria-label="Open menu"
              className="flex h-10 cursor-pointer items-center rounded-full border border-[#D7C19A]/60 px-4 text-sm font-medium text-[#D7C19A]"
            >
              Menu
            </summary>
            <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-[#D7C19A]/30 bg-[#102C35] p-3 shadow-2xl">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} className="block rounded-lg px-3 py-2.5 text-sm text-white/90 hover:bg-white/10">
                  {n.label}
                </a>
              ))}
              <a
                href="#book"
                className="mt-2 block rounded-full bg-[#D7C19A] px-3 py-2.5 text-center text-sm font-bold text-[#102C35]"
              >
                Book appointment
              </a>
            </div>
          </details>
        </div>
      </header>

      {/* ------------------------------- HERO ------------------------------- */}
      <section id="top" className="relative overflow-hidden bg-[#102C35] pb-40 pt-16 text-white sm:pt-20">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-[#D7C19A]/15" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[26rem] w-[26rem] rounded-full border border-[#D7C19A]/15" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#1E5A66]/40 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="rise mb-7 inline-flex items-center gap-3 rounded-full border border-[#D7C19A]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D7C19A]">
              Multispeciality and cosmetic dentistry · Shimla
            </p>
            <h1
              className={`${display} rise text-[3.2rem] font-semibold leading-[1] tracking-tight sm:text-7xl lg:text-[5.4rem]`}
              style={{ animationDelay: "80ms" }}
            >
              Redefining Dentistry.
              <br />
              Restoring <span className="italic text-[#D7C19A]">Confidence.</span>
            </h1>
            <p
              className="rise mt-8 max-w-xl text-lg leading-relaxed text-white/75"
              style={{ animationDelay: "160ms" }}
            >
              {CLINIC.tagline} Advanced dental treatments, cosmetic smile transformations and personalized oral
              healthcare, all in one calm, modern studio on Mall Road.
            </p>
            <div className="rise mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "240ms" }}>
              <a
                href="#book"
                className="rounded-full bg-[#D7C19A] px-8 py-4 text-center text-sm font-bold text-[#102C35] transition hover:bg-[#E6D4B2]"
              >
                Book a consultation
              </a>
              <a
                href="#treatments"
                className="rounded-full border border-white/30 px-8 py-4 text-center text-sm font-semibold transition hover:border-[#D7C19A] hover:text-[#D7C19A]"
              >
                Explore treatments
              </a>
            </div>
            <ul className="rise mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/75" style={{ animationDelay: "320ms" }}>
              {["Painless techniques", "Digital smile design", "EMI available"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#D7C19A]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rise relative mx-auto max-w-md" style={{ animationDelay: "200ms" }}>
              <div className="absolute -right-4 -top-4 h-full w-full rounded-t-[999px] rounded-b-[2rem] border border-[#D7C19A]/60" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
                <Photo
                  src={IMG.hero}
                  alt="A modern, calm dental treatment room with a teal chair"
                  sizes="(max-width:1024px) 90vw, 40vw"
                  className="absolute inset-0"
                  pos="object-[58%_50%]"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-[#F8F6F0] px-5 py-4 text-[#102C35] shadow-2xl sm:block">
                <div className={`${display} text-3xl font-semibold`}>Since {CLINIC.since}</div>
                <div className="text-sm text-[#5B6567]">Mall Road, Shimla</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ STATS ------------------------------- */}
      <div className="relative z-10 mx-auto -mt-20 max-w-6xl px-6">
        <dl className="grid grid-cols-2 gap-y-8 rounded-3xl border border-[#D7C19A]/50 bg-white px-6 py-8 shadow-[0_30px_60px_-30px_rgba(16,44,53,0.35)] sm:grid-cols-3 lg:grid-cols-5 lg:px-10">
          {STATS.map(([v, k]) => (
            <div
              key={k}
              className="col-span-1 text-center last:col-span-2 sm:last:col-span-1 lg:border-r lg:border-[#E7E1D2] lg:last:border-r-0"
            >
              <dd className={`${display} text-4xl font-semibold text-[#102C35] sm:text-5xl`}>{v}</dd>
              <dt className="mt-1 text-sm text-[#5B6567]">{k}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-center text-[11px] text-[#8A9294]">Sample figures shown for demo purposes.</p>
      </div>

      {/* ------------------------------- ABOUT ------------------------------ */}
      <section id="about" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12 lg:gap-20">
          <div className="relative mx-auto w-full max-w-md lg:col-span-5">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-t-[999px] rounded-b-[2rem] border border-[#B79B63]/60" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-xl">
              <Photo
                src={IMG.aditi}
                alt="Dr. Aditi Mehra, founder and prosthodontist"
                sizes="(max-width:1024px) 80vw, 35vw"
                className="absolute inset-0"
                pos="object-[50%_22%]"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 rounded-2xl bg-[#102C35] px-6 py-4 text-white shadow-2xl sm:-right-6">
              <div className={`${display} text-xl font-semibold`}>{CLINIC.founder}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#D7C19A]">Founder · Prosthodontist</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>About the clinic</Eyebrow>
            <h2 className={`${display} text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl`}>
              A studio built around <span className="italic text-[#7A5E2B]">your smile.</span>
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-[#4A5456]">
              Aurelia Dental Studio is a premium multispeciality dental clinic dedicated to providing advanced dental
              treatments, cosmetic smile transformations, and personalized oral healthcare.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#4A5456]">
              Established in {CLINIC.since}, our clinic combines modern dental technology, experienced specialists,
              and a patient-first approach to deliver comfortable and high-quality dental care.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {[
                ["Modern technology", "Digital imaging, 3D scans and laser-assisted care."],
                ["Experienced specialists", "Five MDS-qualified doctors under one roof."],
                ["Patient-first approach", "Clear plans, gentle care and honest advice."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl border border-[#E7E1D2] bg-white p-5">
                  <h3 className={`${display} text-xl font-semibold text-[#102C35]`}>{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6567]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------- TREATMENTS --------------------------- */}
      <section id="treatments" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Treatments</Eyebrow>
              <h2 className={`${display} text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl`}>
                Care designed <span className="italic text-[#7A5E2B]">around you.</span>
              </h2>
            </div>
            <p className="max-w-sm text-[#5B6567]">
              From preventive care to complete smile transformations. Prices shown are starting prices; the final plan
              is confirmed after your consultation.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED.map((t) => (
              <article
                key={t.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E7E1D2] bg-[#FBFAF6] transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-square overflow-hidden bg-[#102C35]">
                  <Photo
                    src={t.img}
                    alt={t.title}
                    sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 22vw"
                    className="absolute inset-0"
                    pos={t.pos}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#D7C19A] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#102C35]">
                    Signature
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className={`${display} text-2xl font-semibold leading-tight text-[#102C35]`}>{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6567]">{t.desc}</p>
                  <div className="mt-auto pt-6">
                    <div className="border-t border-[#E7E1D2] pt-5">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-xs uppercase tracking-[0.15em] text-[#8A9294]">From</span>
                        <span className={`${display} text-3xl font-semibold text-[#102C35]`}>{t.price}</span>
                        <span className="whitespace-nowrap text-xs text-[#5B6567]">{t.unit}</span>
                      </div>
                      <p className="mt-1 text-sm text-[#5B6567]">Duration: {t.duration}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className={`${display} mb-8 mt-20 text-3xl font-semibold text-[#102C35]`}>More ways we care for you</h3>
          <div className="grid gap-6 lg:grid-cols-2">
            {MORE.map((t) => (
              <article
                key={t.title}
                className="flex overflow-hidden rounded-3xl border border-[#E7E1D2] bg-[#FBFAF6] transition hover:shadow-lg"
              >
                <div className="relative w-36 shrink-0 sm:w-52">
                  <Photo
                    src={t.img}
                    alt={t.title}
                    sizes="(max-width:640px) 36vw, 15vw"
                    className="absolute inset-0"
                    pos={t.pos}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <h4 className={`${display} text-2xl font-semibold leading-tight text-[#102C35]`}>{t.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6567]">{t.desc}</p>
                  <div className="mt-auto flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-4">
                    <span className={`${display} text-2xl font-semibold text-[#102C35]`}>
                      <span className="mr-1 font-[family-name:var(--font-body)] text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8A9294]">
                        From
                      </span>
                      {t.price}
                    </span>
                    <span className="text-xs text-[#5B6567]">{t.duration}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------- TECHNOLOGY ---------------------------- */}
      <section id="technology" className="scroll-mt-24 bg-[#102C35] py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow dark>Technology and facilities</Eyebrow>
              <h2 className={`${display} text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl`}>
                Precision you can <span className="italic text-[#D7C19A]">feel.</span>
              </h2>
              <ul className="mt-10 space-y-4">
                {TECH.map((t) => (
                  <li key={t} className="flex items-center gap-4 border-b border-white/10 pb-4 text-lg">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#D7C19A] text-[#102C35]">
                      <Check className="h-4 w-4" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-white/45">Technology listed is for the demo clinic.</p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {FACILITIES.map(([v, k]) => (
                  <div key={k} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <div
                      className={`${display} font-semibold text-[#D7C19A] ${v.length > 2 ? "text-2xl" : "text-3xl"}`}
                    >
                      {v}
                    </div>
                    <div className="mt-1 text-sm text-white/70">{k}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-3xl border border-[#D7C19A]/30 bg-[#D7C19A]/[0.06] p-8">
                <h3 className={`${display} text-2xl font-semibold`}>Our commitment to hygiene</h3>
                <p className="mt-3 leading-relaxed text-white/75">
                  We follow instrument sterilization protocols, clinical disinfection procedures, and infection-control
                  practices to maintain a safe treatment environment.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {CERTS.map(([y, c]) => (
                  <div key={c} className="rounded-2xl border border-white/10 p-5">
                    <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#D7C19A]">{y}</div>
                    <div className={`${display} mt-2 text-lg font-semibold leading-snug`}>{c}</div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-white/45">Certifications and recognition shown for demo purposes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ DOCTORS ----------------------------- */}
      <section id="doctors" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <Eyebrow>Our specialists</Eyebrow>
            <h2 className={`${display} text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl`}>
              Five specialists. <span className="italic text-[#7A5E2B]">One standard.</span>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DOCTORS.map((d) => (
              <article
                key={d.name}
                className="overflow-hidden rounded-3xl border border-[#E7E1D2] bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E4D6]">
                  <Photo
                    src={d.img}
                    alt={d.name}
                    sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 30vw"
                    className="absolute inset-0"
                    imgClass={d.zoom}
                    pos={d.pos}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#102C35]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D7C19A]">
                    {d.role}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className={`${display} text-3xl font-semibold text-[#102C35]`}>{d.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#7A5E2B]">{d.degree}</p>
                  <dl className="mt-5 space-y-2.5 border-t border-[#E7E1D2] pt-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#8A9294]">Experience</dt>
                      <dd className="font-semibold">{d.exp}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#8A9294]">Specialization</dt>
                      <dd className="text-right font-semibold">{d.spec}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#8A9294]">Registration</dt>
                      <dd className="font-semibold tabular-nums">{d.reg}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}

            <article className="flex flex-col justify-between rounded-3xl bg-[#102C35] p-8 text-white sm:p-10">
              <div>
                <span
                  className={`${display} grid h-12 w-12 place-items-center rounded-full border border-[#D7C19A] text-2xl text-[#D7C19A]`}
                >
                  A
                </span>
                <h3 className={`${display} mt-8 text-4xl font-semibold leading-[1.05]`}>
                  Not sure who to see?
                </h3>
                <p className="mt-4 text-white/70">
                  Book a consultation and we will guide you to the right specialist for your treatment.
                </p>
              </div>
              <a
                href="#book"
                className="mt-10 rounded-full bg-[#D7C19A] px-6 py-3.5 text-center text-sm font-bold text-[#102C35] transition hover:bg-[#E6D4B2]"
              >
                Book a consultation
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ------------------------------ REVIEWS ----------------------------- */}
      <section id="reviews" className="scroll-mt-24 bg-[#EFEBDF] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Patient reviews</Eyebrow>
              <h2 className={`${display} text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl`}>
                Smiles that <span className="italic text-[#7A5E2B]">speak for us.</span>
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className={`${display} text-6xl font-semibold text-[#102C35]`}>4.9</div>
              <div>
                <Stars />
                <p className="mt-1 text-xs text-[#5B6567]">Sample rating, demo reviews</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="flex flex-col rounded-3xl bg-white p-8 shadow-sm">
                <Stars />
                <blockquote className={`${display} mt-5 flex-1 text-[1.35rem] font-medium leading-snug text-[#242A2B]`}>
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-[#E7E1D2] pt-5">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#102C35] text-xs font-bold text-[#D7C19A]"
                  >
                    {initials(r.name)}
                  </span>
                  <div>
                    <div className="text-sm font-bold">{r.name}</div>
                    <div className="text-xs text-[#5B6567]">{r.place}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------- BOOKING + CONTACT ------------------------ */}
      <section id="book" className="scroll-mt-24 bg-[#102C35] py-24 text-white sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow dark>Book an appointment</Eyebrow>
            <h2 className={`${display} text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl`}>
              Your perfect smile <span className="italic text-[#D7C19A]">starts here.</span>
            </h2>
            <p className="mt-6 text-white/75">
              Schedule your personalized dental consultation with our experienced specialists.
            </p>

            <dl className="mt-10 space-y-7">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D7C19A]">Clinic address</dt>
                <dd className="mt-2 leading-relaxed">{CLINIC.address}</dd>
                <dd className="mt-2">
                  <a href={MAPS_URL} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#D7C19A] underline underline-offset-4">
                    View clinic location
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D7C19A]">Phone and WhatsApp</dt>
                <dd className={`${display} mt-2 text-3xl font-semibold`}>
                  <a href={`tel:+${CLINIC.phoneRaw}`}>{CLINIC.phoneDisplay}</a>
                </dd>
                <dd className="mt-1 text-sm text-white/60">Limited emergency appointments by phone.</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D7C19A]">Email</dt>
                <dd className="mt-2 break-all text-lg">
                  <a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D7C19A]">Clinic timings</dt>
                <dd className="mt-2 space-y-1">
                  {CLINIC.hours.map(([d, t]) => (
                    <div key={d} className="flex justify-between gap-6 border-b border-white/10 py-1.5">
                      <span className="text-white/75">{d}</span>
                      <span className="font-semibold tabular-nums">{t}</span>
                    </div>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D7C19A]">Follow us</dt>
                <dd className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
                  <a href={`https://instagram.com/${CLINIC.instagram}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-4 py-2 transition hover:border-[#D7C19A] hover:text-[#D7C19A]">
                    Instagram
                  </a>
                  <a href={`https://facebook.com/${CLINIC.facebook}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-4 py-2 transition hover:border-[#D7C19A] hover:text-[#D7C19A]">
                    Facebook
                  </a>
                  <a href={`https://youtube.com/${CLINIC.youtube}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-4 py-2 transition hover:border-[#D7C19A] hover:text-[#D7C19A]">
                    YouTube
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#F8F6F0] p-7 text-[#242A2B] shadow-2xl sm:p-10">
              <h3 className={`${display} text-3xl font-semibold text-[#102C35]`}>Request an appointment</h3>
              <p className="mb-7 mt-1 text-sm text-[#5B6567]">Tell us what you need and we will confirm your slot.</p>
              <BookingForm
                whatsappNumber={CLINIC.phoneRaw}
                phoneDisplay={CLINIC.phoneDisplay}
                phoneRaw={CLINIC.phoneRaw}
              />
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------- FAQ ------------------------------- */}
      <section id="faq" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>FAQs</Eyebrow>
            <h2 className={`${display} text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl`}>
              Questions patients <span className="italic text-[#7A5E2B]">ask.</span>
            </h2>
            <p className="mt-5 text-[#5B6567]">
              Cannot find your answer? Message us on WhatsApp and our team will help.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-[#102C35] px-7 py-3.5 text-sm font-bold text-[#D7C19A] transition hover:bg-[#0B2027]"
            >
              Ask on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E7E1D2] rounded-3xl border border-[#E7E1D2] bg-white">
              {FAQS.map(([q, a]) => (
                <details key={q} className="group px-6 py-5 sm:px-8">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 font-semibold text-[#102C35]">
                    {q}
                    <span className="faq-plus grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F1ECDD] text-lg text-[#7A5E2B] transition">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-10 leading-relaxed text-[#5B6567]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ FOOTER ------------------------------ */}
      <footer className="bg-[#0B2027] pb-10 pt-16 text-white/60">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                className={`${display} grid h-11 w-11 place-items-center rounded-full border border-[#D7C19A] text-2xl font-semibold text-[#D7C19A]`}
              >
                A
              </span>
              <span className={`${display} text-lg font-semibold leading-tight tracking-[0.08em] text-white`}>
                AURELIA DENTAL STUDIO
                <span className="block text-[10px] tracking-[0.3em] text-[#D7C19A]">& IMPLANT CENTRE</span>
              </span>
            </div>
            <p className={`${display} mt-6 text-2xl font-medium text-[#D7C19A]`}>{CLINIC.tagline}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed">
              Premium dental care with modern technology and personalized attention.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white">Quick links</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ["Home", "#top"],
                ["About Us", "#about"],
                ["Our Doctors", "#doctors"],
                ["Treatments", "#treatments"],
                ["Patient Reviews", "#reviews"],
                ["Contact Us", "#book"],
              ].map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="transition hover:text-[#D7C19A]">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white">Contact</h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={`tel:+${CLINIC.phoneRaw}`} className="transition hover:text-[#D7C19A]">
                  {CLINIC.phoneDisplay}
                </a>
              </li>
              <li className="break-all">
                <a href={`mailto:${CLINIC.email}`} className="transition hover:text-[#D7C19A]">
                  {CLINIC.email}
                </a>
              </li>
              <li>Mall Road, Shimla, Himachal Pradesh, India.</li>
              <li>{CLINIC.website}</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl px-6">
          <div className="border-t border-white/10 pt-6 text-center text-xs sm:text-left">
            &copy; 2026 Aurelia Dental Studio. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* ------------------------- FLOATING WHATSAPP ------------------------ */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Aurelia Dental Studio on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-[#D7C19A] px-5 text-sm font-bold text-[#102C35] shadow-[0_10px_30px_rgba(11,32,39,0.5)] transition hover:bg-[#E6D4B2]"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.4-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z" />
        </svg>
        <span className="hidden sm:inline">Book on WhatsApp</span>
      </a>
    </main>
  );
}