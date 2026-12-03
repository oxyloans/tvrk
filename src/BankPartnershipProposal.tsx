import React, { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  CONFIG – change only these values                                  */
/* ------------------------------------------------------------------ */
const CONTACT = {
  name: "Radhakrishna Thatavarti",
  email: "radhakrishna.t@oxyloans.com",
  whatsappDisplay: "+971 52 989 2877",
  whatsappNumber: "971529892877", // digits only, used in the wa.me link
};

// OxyLoans logo
const LOGO_SRC =
  "https://user.oxyloans.com/static/media/oxylogodashboard.e3941c2f7006412abfd7.png";

// Google Drive file IDs (the part between /d/ and /view in the share link)
const DOCS = [
  {
    id: "1uh-zIvQOn1se9u8Nf7BGpRL9VDGi-q-G",
    lang: "English",
    code: "EN",
    title: "Banking Partnership Proposal",
    sub: "Bulk Opening of Individual Savings Accounts",
    te: false,
    cover: "bg-violet-900",
  },
  {
    id: "1Wz8UMWYj94C5H0R6NWjoOMg3OtoYGbXy",
    lang: "తెలుగు",
    code: "TE",
    title: "బ్యాంకింగ్ భాగస్వామ్య ప్రతిపాదన",
    sub: "వ్యక్తిగత సేవింగ్స్ ఖాతాలు పెద్ద సంఖ్యలో తెరవడం",
    te: true,
    cover: "bg-slate-800",
  },
] as const;

type Doc = (typeof DOCS)[number];

const previewUrl = (id: string) =>
  `https://drive.google.com/file/d/${id}/preview`;
const downloadUrl = (id: string) =>
  `https://drive.google.com/uc?export=download&id=${id}`;

type Lang = "en" | "te";

const TEXT = {
  en: {
    switchLabel: "English",
    tag: "To RBI Approved Banks and NBFCs",
    title1: "Account Opening Opportunity",
    title2: "for 4.5 Lakh+ Borrowers",
    brand: "OxyLoans (RBI Approved P2P NBFC)",
    partner1: "Samarth Enterprises",
    partner2: "AIV Financial Services",
    role: "Founder & CEO, OxyLoans",
    preview: "Preview",
    download: "Download",
    pageTitle: "Account Opening Opportunity for 4.5 Lakh+ Borrowers | OxyLoans",
    stats: [
      { value: "4.5+ Lakh", label: "Pre-verified farmers" },
      { value: "34", label: "Districts in Maharashtra" },
      { value: "Zero", label: "Credit exposure for the bank" },
    ],
  },
  te: {
    switchLabel: "తెలుగు",
    tag: "RBI ఆమోదిత బ్యాంకులు మరియు NBFCలకు",
    title1: "4.5 లక్షలకు పైగా రుణగ్రహీతలకు",
    title2: "ఖాతాలు తెరిచే అవకాశం",
    brand: "OxyLoans (RBI ఆమోదిత P2P NBFC)",
    partner1: "సమర్థ్ ఎంటర్‌ప్రైజెస్",
    partner2: "AIV ఫైనాన్షియల్ సర్వీసెస్",
    role: "వ్యవస్థాపకులు & CEO, OxyLoans",
    preview: "ప్రివ్యూ",
    download: "డౌన్‌లోడ్",
    pageTitle: "4.5 లక్షలకు పైగా రుణగ్రహీతలకు ఖాతాలు తెరిచే అవకాశం | OxyLoans",
    stats: [
      { value: "4.5+ లక్షలు", label: "ముందే ధృవీకరించబడిన రైతులు" },
      { value: "34", label: "మహారాష్ట్రలోని జిల్లాలు" },
      { value: "సున్నా", label: "బ్యాంకుకు క్రెడిట్ రిస్క్" },
    ],
  },
} as const;

const TELUGU_FONT = { fontFamily: "'Noto Sans Telugu', sans-serif" };

/* Keyframes used by this page only (kept inside the page file) */
const PAGE_STYLES = `
@keyframes bp-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
@keyframes bp-rise { from { opacity:0; transform: translateY(24px) rotateX(14deg) } to { opacity:1; transform: translateY(0) rotateX(0) } }
@keyframes bp-shine { from { transform: translateX(-120%) skewX(-20deg) } to { transform: translateX(220%) skewX(-20deg) } }
@keyframes bp-pop { from { opacity:0; transform: scale(.94) translateY(16px) } to { opacity:1; transform: scale(1) translateY(0) } }
`;

/* ------------------------------------------------------------------ */
/*  3D DOCUMENT CARD – tilts with the mouse                            */
/* ------------------------------------------------------------------ */
const DocCard: React.FC<{
  doc: Doc;
  delay: number;
  onPreview: (d: Doc) => void;
  lang: Lang;
}> = ({ doc, delay, onPreview, lang }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 8, y: px * 10 });
  };

  return (
    <div
      className="h-full opacity-0 [perspective:1200px]"
      style={{
        animation: `bp-rise .8s cubic-bezier(.2,.8,.2,1) ${delay}ms forwards`,
      }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.25)] transition-transform duration-300 ease-out"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        {/* 3D paper stack */}
        <div className="relative mx-auto h-48 w-36 transition-transform duration-500 [transform-style:preserve-3d] [transform:perspective(900px)_rotateY(-14deg)_rotateX(6deg)] group-hover:[transform:perspective(900px)_rotateY(0deg)_rotateX(0deg)_scale(1.04)] sm:h-56 sm:w-44 lg:h-[min(30vh,15rem)] lg:w-[min(23vh,11.5rem)]">
          <div className="absolute inset-0 rounded-xl bg-white shadow-md [transform:translateZ(-30px)_translate(14px,10px)_rotate(4deg)]" />
          <div className="absolute inset-0 rounded-xl bg-slate-100 shadow-md [transform:translateZ(-15px)_translate(7px,5px)_rotate(2deg)]" />
          <div
            className="absolute inset-0 overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-slate-200 [transform:translateZ(30px)]"
            style={{ animation: "bp-float 5s ease-in-out infinite" }}
          >
            <div
              className={`h-[42%] ${doc.cover} border-b-4 border-violet-300 p-3`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-widest text-white/90">
                  OXYLOANS
                </span>
                <span className="rounded bg-white/25 px-1.5 py-0.5 text-[9px] font-bold text-white">
                  {doc.code}
                </span>
              </div>
              <p
                className="mt-2 text-[11px] font-bold leading-tight text-white sm:text-xs"
                style={doc.te ? TELUGU_FONT : undefined}
              >
                {doc.title}
              </p>
            </div>
            <div className="space-y-1.5 p-3">
              {[90, 75, 85, 60, 80, 70].map((w, i) => (
                <div
                  key={i}
                  className="h-1.5 rounded-full bg-slate-100"
                  style={{ width: `${w}%` }}
                />
              ))}
              <div className="mt-2 grid grid-cols-3 gap-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-5 rounded bg-slate-100" />
                ))}
              </div>
            </div>
            {/* moving shine */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 group-hover:opacity-100 group-hover:[animation:bp-shine_1.1s_ease-in-out]" />
          </div>
        </div>

        {/* Info + buttons */}
        <div className="mt-5 flex flex-1 flex-col items-center text-center">
          <span className="inline-block rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-slate-900">
            {doc.lang}
          </span>
          <h3
            className="mt-1.5 text-base font-bold text-slate-900 sm:text-lg"
            style={doc.te ? TELUGU_FONT : undefined}
          >
            {doc.title}
          </h3>
          <p
            className="text-xs text-slate-700 sm:text-sm"
            style={doc.te ? TELUGU_FONT : undefined}
          >
            {doc.sub}
          </p>

          <div className="mt-auto grid w-full grid-cols-2 gap-2.5 pt-4">
            <button
              onClick={() => onPreview(doc)}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-900 hover:text-violet-900"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
                />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {TEXT[lang].preview}
            </button>
            <a
              href={downloadUrl(doc.id)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-violet-900 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-violet-950 hover:shadow-md"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
                />
              </svg>
              {TEXT[lang].download}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
const BankPartnershipProposal: React.FC = () => {
  const [preview, setPreview] = useState<Doc | null>(null);
  const [lang, setLang] = useState<Lang>(() =>
    new URLSearchParams(window.location.search).get("lang") === "te" ? "te" : "en",
  );
  const t = TEXT[lang];

  // Keep ?lang= in the URL so a shared link opens in the same language
  useEffect(() => {
    document.title = t.pageTitle;
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url.toString());
  }, [lang, t.pageTitle]);

  useEffect(() => {
    const id = "noto-sans-telugu-font";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu:wght@400;600;700&display=swap";
      document.head.appendChild(link);
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900"
      style={lang === "te" ? TELUGU_FONT : undefined}
    >
      <style>{PAGE_STYLES}</style>

      <div className="absolute inset-x-0 top-0 h-1 bg-violet-900" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-8">
        <div className="flex flex-wrap-reverse items-center justify-between gap-3 pt-5 sm:gap-4 lg:pt-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-blue-800 shadow-sm">
            <span className="h-2 w-2 flex-none rounded-full bg-blue-600" />
            {t.tag}
          </span>
          <div className="ml-auto flex items-center gap-3 sm:gap-4">
          <div className="flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
            {(["en", "te"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                style={l === "te" ? TELUGU_FONT : undefined}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                  lang === l ? "bg-violet-900 text-white shadow-sm" : "text-slate-900 hover:bg-slate-100"
                }`}
              >
                {TEXT[l].switchLabel}
              </button>
            ))}
          </div>
          <img
            src={LOGO_SRC}
            alt="OxyLoans"
            className="h-12 w-auto max-w-[45vw] object-contain sm:h-14 lg:h-16 xl:h-20"
          />
          </div>
        </div>

        <div className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-[1fr_1.25fr] lg:gap-12 lg:py-1">
        {/* ---------------- LEFT: INTRO ---------------- */}
        <section
          className="opacity-0"
          style={{ animation: "bp-pop .7s ease-out forwards" }}
        >

          <h1 className="tracking-tight">
            <span className="block text-xl font-bold leading-snug text-slate-900 sm:text-2xl xl:text-[1.75rem]">
              {t.title1}
            </span>
            <span className="mt-1 block text-2xl font-extrabold leading-tight text-violet-900 sm:text-3xl xl:text-[2.4rem]">
              {t.title2}
            </span>
          </h1>

          <p
            className={`mt-4 max-w-xl font-medium leading-relaxed text-slate-900 ${
              lang === "te" ? "text-sm" : "text-sm sm:text-base"
            }`}
          >
            {lang === "en" ? (
              <>
                We invite a Partner Bank to open Individual Savings Accounts in bulk for 4.5 lakh+ pre-verified
                farmers across 34 districts of Maharashtra.{" "}
                <span className="font-semibold text-violet-900">{t.brand}</span>, with{" "}
                <span className="font-semibold text-slate-900">{t.partner1}</span> and{" "}
                <span className="font-semibold text-slate-900">{t.partner2}</span>, will disburse subsidy loans
                and recover them through escrow accounts.
              </>
            ) : (
              <>
                మహారాష్ట్రలోని 34 జిల్లాల్లో ముందే ధృవీకరించబడిన 4.5 లక్షలకు పైగా రైతుల కోసం వ్యక్తిగత సేవింగ్స్ ఖాతాలను పెద్ద
                సంఖ్యలో తెరవడానికి భాగస్వామ్య బ్యాంకును ఆహ్వానిస్తున్నాము.{" "}
                <span className="font-semibold text-violet-900">{t.brand}</span>,{" "}
                <span className="font-semibold text-slate-900">{t.partner1}</span> మరియు{" "}
                <span className="font-semibold text-slate-900">{t.partner2}</span> భాగస్వామ్యంతో సబ్సిడీ రుణాలను
                పంపిణీ చేసి, ఎస్క్రో ఖాతాల ద్వారా రికవరీ చేస్తుంది.
              </>
            )}
          </p>

          {/* Stats */}
          <div className="mt-4 grid max-w-xl grid-cols-3 gap-3 [perspective:800px]">
            {t.stats.map((s, i) => (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)] transition-transform duration-300 hover:[transform:rotateX(10deg)_translateY(-4px)] opacity-0"
                style={{
                  animation: `bp-rise .7s ease-out ${250 + i * 120}ms forwards`,
                }}
              >
                <p
                  className={`font-extrabold text-violet-900 ${
                    lang === "te" ? "text-sm sm:text-lg" : "text-base sm:text-2xl"
                  }`}
                >
                  {s.value}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-700 sm:text-xs">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div
            className="mt-4 max-w-xl rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)] opacity-0"
            style={{ animation: "bp-rise .7s ease-out 650ms forwards" }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-violet-900 text-sm font-bold text-white shadow-md">
                RT
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {CONTACT.name}
                </p>
                <p className="truncate text-xs text-slate-700">
                  {t.role}
                </p>
              </div>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Banking Partnership Proposal – OxyLoans")}`}
                title={CONTACT.email}
                className="flex h-10 min-w-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-900 hover:text-violet-900 hover:shadow-md"
              >
                <svg className="h-4 w-4 flex-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l8.9 5.9a2 2 0 002.2 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="truncate">{CONTACT.email}</span>
              </a>
              <a
                href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent("Hello, I am writing regarding the OxyLoans Banking Partnership Proposal.")}`}
                target="_blank"
                rel="noreferrer"
                title={`WhatsApp ${CONTACT.whatsappDisplay}`}
                className="flex h-10 min-w-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600 hover:text-emerald-700 hover:shadow-md"
              >
                <svg className="h-4 w-4 flex-none text-emerald-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.81 11.81 0 0012.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.31-1.65a11.88 11.88 0 005.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.49-8.41" />
                </svg>
                <span className="truncate">{CONTACT.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------------- RIGHT: DOCUMENTS ---------------- */}
        <section className="grid gap-6 sm:grid-cols-2">
          {DOCS.map((d, i) => (
            <DocCard
              key={d.id}
              doc={d}
              delay={300 + i * 180}
              onPreview={setPreview}
              lang={lang}
            />
          ))}
        </section>
        </div>
      </div>

      {/* ---------------- PREVIEW MODAL ---------------- */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 sm:p-6"
          onClick={() => setPreview(null)}
        >
          <div
            className="flex h-full max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            style={{ animation: "bp-pop .35s ease-out" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3">
              <div className="min-w-0">
                <p
                  className="truncate font-bold text-slate-900"
                  style={preview.te ? TELUGU_FONT : undefined}
                >
                  {preview.title}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  {preview.lang}
                </p>
              </div>
              <div className="flex flex-none items-center gap-2">
                <a
                  href={downloadUrl(preview.id)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-violet-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-950"
                >
                  {t.download}
                </a>
                <button
                  onClick={() => setPreview(null)}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-900 transition hover:bg-violet-100"
                >
                  ✕
                </button>
              </div>
            </div>
            <iframe
              title={preview.title}
              src={previewUrl(preview.id)}
              className="w-full flex-1 border-0"
              allow="autoplay"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default BankPartnershipProposal;