import { useState } from "react";
import type { IconType } from "react-icons";
import {
  FaAndroid,
  FaApple,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import {
  ArrowUpRight,
  Globe,
  Phone,
  PhoneCall,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import InitiativeHeader from "./InitiativeHeader";
import oxyloansLogo from "./assets/opt/l2-oxyloans.webp";
import askoxyLogo from "./assets/opt/askoxy.webp";
import oxybricksLogo from "./assets/opt/l3-oxybricks.webp";
import oxyglobalLogo from "./assets/opt/l1-oxyglobal.webp";
import oxyjourneysLogo from "./assets/opt/jun-logo.webp";
import oxygoldLogo from "./assets/opt/oxygold.webp";
import oxychainLogo from "./assets/opt/l5-oxychain.webp";
import oxyfinservLogo from "./assets/opt/oxyfinserv.webp";

/* ---------- CONSTANTS ---------- */

const TOLL_FREE_NUMBER = "04041897778";
const TOLL_FREE_DISPLAY = "040 4189 7778";
const TOLL_FREE_TEL = `tel:${TOLL_FREE_NUMBER}`;

const URL = {
  lender: "https://www.user.oxyloans.com/register?ref=LR55026",
  borrower: "https://www.user.oxyloans.com/borrower_register?ref=LR55026",
  partner: "https://www.askoxy.ai/Partner",
  advocate: "https://www.askoxy.ai/main/services/5388/start-your-legal-partner-advoc",
  recovery: "https://www.askoxy.ai/main/services/08c3/start-your-recovery-agent-part",
  whatsapp: "https://chat.whatsapp.com/GO99fD0qxawCgDY1QDhdxg?s=sw&p=a&mlu=4&ilr=4",
  instagram: "https://www.instagram.com/tvradhakrishna/",
  x: "https://x.com/RadhakrishnaIND",
  youtube: "https://www.youtube.com/@tvradhakrishna",
} as const;

const focus =
  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-300/70 focus-visible:ring-offset-2";

/* ---------- SOCIAL CHANNELS ---------- */

type SocialChannel = {
  platform: string;
  handle: string;
  href: string;
  icon: IconType;
  circleBg: string;
  pillBg: string;
  glow: string;
};

const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    platform: "Instagram",
    handle: "@tvradhakrishna",
    href: "https://www.instagram.com/tvradhakrishna/",
    icon: FaInstagram,
    circleBg:
      "bg-[linear-gradient(135deg,#f58529_0%,#dd2a7b_52%,#8134af_100%)]",
    pillBg: "bg-[linear-gradient(90deg,#c13584_0%,#e1306c_48%,#f56040_100%)]",
    glow: "hover:shadow-[0_14px_30px_rgba(225,48,108,0.42)]",
  },
  {
    platform: "YouTube",
    handle: "@tvradhakrishna",
    href: "https://youtube.com/@tvradhakrishna?si=Wlv2yawwGWGQbJ2c",
    icon: FaYoutube,
    circleBg: "bg-[linear-gradient(135deg,#ff1f1f_0%,#c40000_100%)]",
    pillBg: "bg-[linear-gradient(90deg,#d90000_0%,#ff1a1a_100%)]",
    glow: "hover:shadow-[0_14px_30px_rgba(255,0,0,0.38)]",
  },
  {
    platform: "Facebook",
    handle: "Radhakrishna T",
    href: "https://www.facebook.com/share/1AcVZzEu7y/",
    icon: FaFacebookF,
    circleBg: "bg-[linear-gradient(135deg,#1b74e4_0%,#0b4aa2_100%)]",
    pillBg: "bg-[linear-gradient(90deg,#0d47a1_0%,#1877f2_100%)]",
    glow: "hover:shadow-[0_14px_30px_rgba(24,119,242,0.4)]",
  },
  {
    platform: "LinkedIn",
    handle: "in/oxyradhakrishna",
    href: "https://www.linkedin.com/in/oxyradhakrishna/",
    icon: FaLinkedinIn,
    circleBg: "bg-[linear-gradient(135deg,#0a66c2_0%,#004182_100%)]",
    pillBg: "bg-[linear-gradient(90deg,#004182_0%,#0a66c2_100%)]",
    glow: "hover:shadow-[0_14px_30px_rgba(10,102,194,0.42)]",
  },
  {
    platform: "X (Twitter)",
    handle: "@RadhakrishnaIND",
    href: "https://x.com/RadhakrishnaIND",
    icon: FaXTwitter,
    circleBg: "bg-[linear-gradient(135deg,#52525b_0%,#18181b_100%)]",
    pillBg: "bg-[linear-gradient(90deg,#27272a_0%,#52525b_100%)]",
    glow: "hover:shadow-[0_14px_30px_rgba(255,255,255,0.18)]",
  },
  {
    platform: "WhatsApp Channel",
    handle: "TV Radhakrishna",
    href: "https://whatsapp.com/channel/0029VbDTFSAHFxOute9NGb1S",
    icon: FaWhatsapp,
    circleBg: "bg-[linear-gradient(135deg,#25d366_0%,#128c7e_100%)]",
    pillBg: "bg-[linear-gradient(90deg,#0f7a5c_0%,#25d366_100%)]",
    glow: "hover:shadow-[0_14px_30px_rgba(37,211,102,0.38)]",
  },
];

/* ---------- OXY PLATFORMS ---------- */

type Platform = {
  name: string;
  href: string;
  tagline: string;
  logo?: string;
  fallbackLogo?: string;
  icon?: LucideIcon;
  androidUrl?: string;
  iosUrl?: string;
  iosStatus?: "live" | "under_process";
};

const platforms: Platform[] = [
  {
    name: "OXYLOANS — Lender",
    href: URL.lender,
    logo: oxyloansLogo,
    tagline: "Lender · Explore Lending Opportunities",
    androidUrl: "https://play.google.com/store/apps/details?id=com.oxyloans.lender",
    iosUrl: "https://apps.apple.com/in/app/oxyloans-lender/id6444208708",
    iosStatus: "live",
  },
  {
    name: "OXYLOANS — Borrower",
    href: URL.borrower,
    logo: oxyloansLogo,
    tagline: "Borrower · Discover Loan Solutions",
    androidUrl: "https://play.google.com/store/apps/details?id=com.oxyloans.borrowers",
    iosStatus: "under_process",
  },
  {
    name: "ASKOXY.AI",
    href: "https://www.askoxy.ai/",
    logo: askoxyLogo,
    tagline: "An AI-powered assistant and career/ATS scoring portal",
    androidUrl: "https://play.google.com/store/apps/details?id=com.oxyrice.oxyrice_customer",
    iosUrl: "https://apps.apple.com/in/app/askoxy-ai-ai-z-marketplace/id6738732000",
    iosStatus: "live",
  },
  {
    name: "OXYBRICKS.WORLD",
    href: "https://oxybricks.world/",
    logo: oxybricksLogo,
    tagline:
      "A fractional real estate and property technology platform focused on democratized real estate investments",
    androidUrl: "https://play.google.com/store/apps/details?id=com.oxybricks.world",
    iosUrl: "https://apps.apple.com/in/app/oxybricks-world/id6526489604",
    iosStatus: "live",
  },
  {
    name: "OXYGLOBAL.TECH",
    href: "https://www.oxyglobal.tech/",
    logo: oxyglobalLogo,
    tagline: "Scaling global innovation by uniting people, platforms, products, and capital",
  },
  {
    name: "OXY JOURNEYS",
    href: "https://www.oxyjourneys.com/",
    logo: oxyjourneysLogo,
    tagline: "Mapping your path across life, career, and global destinations.",
  },
  {
    name: "OXYGOLD.AI",
    href: "https://www.oxygold.ai/",
    logo: oxygoldLogo,
    tagline: "Pure Gold. Fine Silver. Real Trust",
    androidUrl: "https://play.google.com/store/apps/details?id=com.oxygold.ai",
    iosStatus: "under_process",
  },
  {
    name: "OXYCHAIN",
    href: "http://bmv.money:2750/",
    logo: oxychainLogo,
    tagline: "A high-throughput distributed consensus blockchain solutions provider",
  },
  {
    name: "OXYFINSERV",
    href: "https://www.oxyfinserv.com/",
    logo: oxyfinservLogo,
    tagline: "Strategic Financial Solutions & Advisory",
  },
  {
    name: "OXYLOANS — Partner",
    href: URL.partner,
    logo: oxyloansLogo,
    tagline: "Collaborate, expand, and scale your earnings with OXYLOANS.",
  },
  {
    name: "Advocate Partner",
    href: URL.advocate,
    icon: Scale,
    tagline: "Empowering legal professionals within a trusted partnership network.",
  },
  {
    name: "Recovery Agent",
    href: URL.recovery,
    icon: ShieldCheck,
    tagline: "Join our professional network dedicated to accountable asset recovery",
  },
];

/* ---------- LOGO WITH FALLBACK ---------- */

function PlatformLogo({
  src,
  fallback,
  alt,
  className = "",
}: {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-16 w-full items-center justify-center px-4 py-2 sm:h-20">
      {!failed ? (
        <img
          src={currentSrc}
          alt={alt}
          width={200}
          height={56}
          loading="lazy"
          decoding="async"
          onError={() => {
            if (fallback && currentSrc !== fallback) {
              setCurrentSrc(fallback);
            } else {
              setFailed(true);
            }
          }}
          className={`max-h-12 w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-14 ${className}`}
        />
      ) : (
        <div className="flex items-center gap-2 text-sm font-bold tracking-wide text-slate-800">
          <Globe className="h-5 w-5 text-violet-600" />
          <span>{alt}</span>
        </div>
      )}
    </div>
  );
}

/* ---------- PAGE ---------- */

export default function SocialMediaPage() {
  const [platformTab, setPlatformTab] = useState<"web" | "android" | "ios">("web");

  const displayedPlatforms = platforms.filter((p) => {
    if (platformTab === "android") return !!p.androidUrl;
    if (platformTab === "ios") return !!p.iosUrl;
    return true;
  });

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[radial-gradient(circle_at_15%_12%,rgba(124,58,237,0.28),transparent_42%),radial-gradient(circle_at_85%_18%,rgba(59,130,246,0.22),transparent_40%),linear-gradient(180deg,#120842_0%,#0a0526_55%,#07031c_100%)] text-white">
      <InitiativeHeader active="links" />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-8">
        <div className="text-center">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Connect on Social Media
          </h1>
        </div>

        {/* SOCIAL PILLS */}
        <section
          aria-label="Official social media profiles"
          className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-7"
        >
          {SOCIAL_CHANNELS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.platform}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.platform} — ${item.handle} (opens in a new tab)`}
                className={`group relative flex items-center rounded-full transition-transform duration-200 hover:-translate-y-1 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 ${item.glow}`}
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 -mr-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] border-white shadow-[0_8px_20px_rgba(0,0,0,0.38)] transition-transform duration-200 group-hover:scale-105 sm:-mr-6 sm:h-[72px] sm:w-[72px] ${item.circleBg}`}
                >
                  <Icon className="h-6 w-6 text-white sm:h-8 sm:w-8" />
                </span>

                <span
                  className={`flex min-w-0 flex-1 items-center justify-between gap-2 rounded-r-full border-2 border-l-0 border-white/95 py-2.5 pl-8 pr-4 shadow-[0_8px_24px_rgba(0,0,0,0.34)] sm:py-3 sm:pl-10 sm:pr-5 ${item.pillBg}`}
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[11px] font-semibold leading-tight text-white/90 sm:text-xs">
                      {item.platform}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-extrabold leading-tight tracking-tight text-white sm:text-base">
                      {item.handle}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-white/85 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </span>
              </a>
            );
          })}
        </section>

        {/* REACH OUT & FOLLOW */}
        <section aria-labelledby="social-heading" className="mt-12 sm:mt-16">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.15em] text-emerald-300 sm:text-sm">
                Stay Connected
              </p>
              <h2
                id="social-heading"
                className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl"
              >
                Reach Out &amp; Follow TVRadhakrishna
              </h2>
            </div>
            <p className="text-xs font-semibold text-teal-300 sm:text-sm">
              Official Helpline &amp; Community Channels
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
            <article className="group flex min-w-0 items-center gap-3 rounded-2xl border border-slate-600 bg-slate-800 p-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-slate-700">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-sm">
                <PhoneCall size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-extrabold uppercase tracking-[.1em] text-emerald-300 sm:text-[11px]">
                  Toll Free Helpline
                </p>
                <h3 className="mt-0.5 font-mono text-lg font-extrabold text-white sm:text-2xl">
                  {TOLL_FREE_DISPLAY}
                </h3>
                <p className="mt-0.5 text-xs text-slate-300">Call our advisory desk</p>
              </div>
              <a
                href={TOLL_FREE_TEL}
                aria-label={`Call ${TOLL_FREE_DISPLAY}`}
                className={`${focus} inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 text-sm font-bold sm:min-h-12 sm:px-5 sm:text-base text-white transition-opacity hover:opacity-90`}
              >
                <Phone size={17} /> Call
              </a>
            </article>

            <nav
              aria-label="TVRadhakrishna social channels"
              className="flex items-center justify-center gap-2 rounded-2xl border border-slate-600 bg-slate-800 p-3 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md sm:gap-3 md:px-4"
            >
              <a
                href={URL.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join the WhatsApp Community"
                title="WhatsApp Community"
                className={`${focus} inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#16a765] text-white transition-transform hover:scale-105 hover:bg-[#128c55]`}
              >
                <FaWhatsapp size={25} aria-hidden="true" />
              </a>
              <a
                href={URL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow TVRadhakrishna on Instagram"
                title="Instagram"
                className={`${focus} inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#f7a438] via-[#e02f7b] to-[#783dc0] text-white transition-transform hover:scale-105`}
              >
                <FaInstagram size={24} aria-hidden="true" />
              </a>
              <a
                href={URL.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow TVRadhakrishna on X"
                title="X / Twitter"
                className={`${focus} inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-white/60 bg-black text-white transition-transform hover:scale-105 hover:bg-slate-800`}
              >
                <FaXTwitter size={21} aria-hidden="true" />
              </a>
              <a
                href={URL.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit TVRadhakrishna on YouTube"
                title="YouTube"
                className={`${focus} inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white transition-transform hover:scale-105 hover:bg-red-700`}
              >
                <FaYoutube size={25} aria-hidden="true" />
              </a>
            </nav>
          </div>
        </section>

        {/* CHOOSE YOUR OXY JOURNEY */}
        <section
          id="oxy-ecosystem"
          aria-labelledby="ecosystem-heading"
          className="mt-12 scroll-mt-20 sm:mt-16 sm:scroll-mt-24"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/70 bg-pink-500/20 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-pink-200">
              <Globe size={14} className="text-pink-300" />
              <span>Explore Opportunities</span>
            </div>
            <h2
              id="ecosystem-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[34px]"
            >
              Choose your OXY journey
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-200 sm:text-base">
              Find the right path across our group web platforms, Android apps, and iOS
              applications.
            </p>
          </div>

          {/* TABS */}
          <div className="mt-6 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-600 bg-slate-800 p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md sm:inline-flex">
            <button
              type="button"
              onClick={() => setPlatformTab("web")}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                platformTab === "web"
                  ? "bg-gradient-to-r from-pink-500 to-pink-400 text-white shadow-[0_4px_14px_rgba(236,72,153,0.45)]"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Globe size={17} strokeWidth={2.2} aria-hidden="true" />
              <span>Web</span>
            </button>

            <button
              type="button"
              onClick={() => setPlatformTab("android")}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                platformTab === "android"
                  ? "bg-gradient-to-r from-emerald-400 to-green-400 text-slate-900 shadow-[0_4px_14px_rgba(52,211,153,0.4)]"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <FaAndroid size={17} aria-hidden="true" />
              <span>Android App</span>
            </button>

            <button
              type="button"
              onClick={() => setPlatformTab("ios")}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                platformTab === "ios"
                  ? "bg-white text-slate-900 shadow-[0_4px_14px_rgba(255,255,255,0.3)]"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <FaApple size={17} aria-hidden="true" />
              <span>iOS App</span>
            </button>
          </div>

          {/* CARDS */}
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {displayedPlatforms.map((platform) => {
              let targetUrl = platform.href;
              if (platformTab === "android" && platform.androidUrl) {
                targetUrl = platform.androidUrl;
              } else if (platformTab === "ios" && platform.iosUrl) {
                targetUrl = platform.iosUrl;
              }
              const PlatformIcon = platform.icon;

              return (
                <a
                  key={platform.name}
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${platform.name} — ${platform.tagline}`}
                  className={`${focus} group flex flex-col justify-between rounded-2xl border border-slate-600 bg-slate-800 p-4 text-center shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/60 hover:bg-slate-700 hover:shadow-[0_18px_36px_rgba(34,211,238,0.25)] active:scale-[0.99] sm:p-5`}
                >
                  <div className="flex h-20 w-full items-center justify-center rounded-xl bg-white p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                    {platform.logo ? (
                      <PlatformLogo
                        src={platform.logo}
                        fallback={platform.fallbackLogo}
                        alt={`${platform.name} logo`}
                      />
                    ) : (
                      PlatformIcon && (
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100/70 text-violet-700 transition-transform duration-200 group-hover:scale-110">
                          <PlatformIcon className="h-6 w-6" strokeWidth={1.8} />
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-3.5 flex flex-1 flex-col items-center justify-start">
                    <h3 className="line-clamp-1 text-base font-bold tracking-tight text-white transition-colors group-hover:text-cyan-300 sm:text-lg">
                      {platform.name}
                    </h3>
                    <p
                      title={platform.tagline}
                      className="mt-2 line-clamp-2 min-h-[3rem] text-sm font-medium leading-6 text-white sm:text-[15px]"
                    >
                      {platform.tagline}
                    </p>
                  </div>

                  <div className="mt-3.5 flex w-full items-center justify-center gap-1.5 border-t border-slate-600 pt-3 text-sm font-bold text-emerald-300 transition-colors group-hover:text-cyan-300 sm:text-xs">
                    <span>Explore</span>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-700 bg-slate-900 py-6 text-center backdrop-blur-sm sm:py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="font-display text-sm font-extrabold tracking-wide text-white sm:text-base">
            TV Radhakrishna <span className="text-pink-300">·</span> OXYGROUP
          </p>
          <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">
            Every journey, one AI partner.
          </p>
          <p className="mt-3 text-[11px] font-medium text-slate-400">
            © {new Date().getFullYear()} Radhakrishna T · OXYGROUP. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}