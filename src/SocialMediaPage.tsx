import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import InitiativeHeader from "./InitiativeHeader";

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
    pillBg:
      "bg-[linear-gradient(90deg,#c13584_0%,#e1306c_48%,#f56040_100%)]",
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
    circleBg: "bg-[linear-gradient(135deg,#27272a_0%,#09090b_100%)]",
    pillBg: "bg-[linear-gradient(90deg,#09090b_0%,#27272a_100%)]",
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

export default function SocialMediaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_15%_12%,rgba(124,58,237,0.28),transparent_42%),radial-gradient(circle_at_85%_18%,rgba(59,130,246,0.22),transparent_40%),linear-gradient(180deg,#120842_0%,#0a0526_55%,#07031c_100%)] text-white">
      <InitiativeHeader active="links" />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-36">
        <div className="text-center">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Connect on Social Media
          </h1>
        </div>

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
                className={`group relative flex items-center rounded-full transition-transform duration-200 hover:-translate-y-1 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd8b5] ${item.glow}`}
              >
                {/* Overlapping circular brand emblem */}
                <span
                  aria-hidden="true"
                  className={`relative z-10 -mr-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] border-white shadow-[0_8px_20px_rgba(0,0,0,0.38)] transition-transform duration-200 group-hover:scale-105 sm:-mr-6 sm:h-[72px] sm:w-[72px] ${item.circleBg}`}
                >
                  <Icon className="h-6 w-6 text-white sm:h-8 sm:w-8" />
                </span>

                {/* Horizontal pill banner */}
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
                    className="h-4 w-4 shrink-0 text-white/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  />
                </span>
              </a>
            );
          })}
        </section>
      </main>

      <footer className="border-t border-white/12 bg-white/[0.03] py-6 text-center backdrop-blur-sm sm:py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="font-display text-sm font-extrabold tracking-wide text-white sm:text-base">
            TV Radhakrishna <span className="text-[#ffd8b5]">·</span> OXYGROUP
          </p>
          <p className="mt-1 text-xs font-medium text-white/75 sm:text-sm">
            Every journey, one AI partner.
          </p>
          <p className="mt-3 text-[11px] font-medium text-white/60">
            © {new Date().getFullYear()} Radhakrishna T · OXYGROUP. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
