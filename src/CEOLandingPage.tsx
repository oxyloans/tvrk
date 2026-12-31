import React, { useState, useRef, useEffect, type ReactNode } from "react";
import "./landing.css";

import InitiativeHeader from "./InitiativeHeader";
import ceoImg280 from "./assets/opt/ceo-img0-280-opt.webp";
import ceoImg360 from "./assets/opt/ceo-img0-360-opt.webp";
import ceoImg430 from "./assets/opt/ceo-img0-430-opt.webp";
import gold320 from "./assets/opt/gold-320-opt.webp";
import studyabroad320 from "./assets/opt/studyabroad-320.webp";
import studyabroad480 from "./assets/opt/studyabroad-480.webp";
import studyabroad640 from "./assets/opt/studyabroad-640.webp";
import gold480 from "./assets/opt/gold-480-opt.webp";
import hiringBanner320 from "./assets/opt/hiring-banner-320.webp";
import hiringBanner480 from "./assets/opt/hiring-banner-480.webp";
import hiringBanner640 from "./assets/opt/hiring-banner-640.webp";
import kneeGptBanner from "./assets/opt/KneeGPT_ AI-powered knee health.webp";
import hiringFab160 from "./assets/opt/hiring-fab-160.webp";
import hiringFab360 from "./assets/opt/hiring-fab-360.webp";
import tollFreeIcon64 from "./assets/opt/toll-free-64.webp";
import goldOffer480 from "./assets/opt/gold-offer-480.png";
import subash480 from "./assets/opt/subash-480.webp";
import subash640 from "./assets/opt/subash.webp";
import ramadevi480 from "./assets/opt/ramadevi-480.webp";
import ramadevi640 from "./assets/opt/ramadevi.webp";
import l1OxyglobalImg from "./assets/opt/l1-oxyglobal.webp";
import l2OxyloansImg from "./assets/opt/l2-oxyloans.webp";
import l3OxybricksImg from "./assets/opt/l3-oxybricks.webp";
import l5OxychainImg from "./assets/opt/l5-oxychain.webp";
import junLogoImg from "./assets/opt/jun-logo.webp";
import oxyfinservImg from "./assets/opt/oxyfinserv.webp";
import oxygoldImg from "./assets/opt/oxygold.webp";
import askoxyImg from "./assets/opt/askoxy.webp";
import instaCardImg from "./assets/opt/insta-card.webp";
import u1NewsImg from "./assets/opt/u1-news.webp";
import u2JourneysImg from "./assets/opt/u2-journeys.webp";
import u3BlogsImg from "./assets/opt/u3-blogs.webp";
import u4JobsImg from "./assets/opt/u4-jobs.webp";
import aicofounderImg from "./assets/opt/aicofounder.webp";
import arrow1_480 from "./assets/opt/arrow1-480.webp";
import arrow1_640 from "./assets/opt/arrow1.webp";
import partnerImg from "./assets/opt/partner.webp";
import officeImg from "./assets/opt/office.webp";
import tvrk640 from "./assets/opt/tvrk-640.webp";
import tvrk1280 from "./assets/opt/tvrk-1280.webp";
import tvrk1920 from "./assets/opt/tvrk-1920.webp";

const EcosystemModal = React.lazy(() => import("./EcosystemModal"));
const LenderInvestorModal = React.lazy(() => import("./LenderInvestorModal"));
const FourPSection = React.lazy(() => import("./FourPSection"));

const WALKIN_MAP_URL = "https://maps.app.goo.gl/isLGUCdN63q7vG3p7?g_st=iw";
const HERO_IMAGE = ceoImg430;
const INSTAGRAM_URL = "https://www.instagram.com/tvradhakrishna/";
const INSTAGRAM_CARD_IMAGE = "https://i.ibb.co/VWHLDt4q/Updated-3-D-Instagram-profile-card.png";
const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029VbDTFSAHFxOute9NGb1S";
const YOUTUBE_CHANNEL_URL =
  "https://youtube.com/@tvradhakrishna?si=Wlv2yawwGWGQbJ2c";
const CONTACT_EMAIL = "ceo@oxyglobaltech.net";
const TOLL_FREE_NUMBER = "04041897778";
const TOLL_FREE_DISPLAY = "040 4189 7778";
const TOLL_FREE_TEL = `tel:${TOLL_FREE_NUMBER}`;
const OXYFINSERV_LOGO = oxyfinservImg;
const OXYJOURNEYS_LOGO = junLogoImg;
const OFFICE_ADDRESS =
  "CC-02, Block-C, Indu Fortune Fields, The Annexe, Phase 13, KPHB, Hyderabad, Telangana - 500085";
const OFFICE_MAP_URL = "https://maps.app.goo.gl/523J7bUc7KNrsV1B8";
const OFFICE_IMAGE = officeImg;
const HIDDEN_DRIVE_URL =
  "https://drive.google.com/file/d/1z9C1N2MPy16Nns33VjblcOShiJ6_yIvy/view?usp=sharing";
/* =========================================================
   GROUP COMPANIES
========================================================= */
const brandPlatforms = [
  {
    logo: l1OxyglobalImg,
    width: 320,
    height: 88,
    name: "OXYGLOBAL.TECH",
    href: "https://www.oxyglobal.tech/",
    desktopClass:
      "w-[185px] md:w-[205px] lg:w-[200px] xl:w-[225px] 2xl:w-[250px]",
    mobileClass: "w-[195px]",
  },
  {
    logo: l2OxyloansImg,
    width: 320,
    height: 88,
    name: "OXYLOANS",
    href: "https://oxyloans.com/",
    desktopClass:
      "w-[190px] md:w-[210px] lg:w-[205px] xl:w-[230px] 2xl:w-[255px]",
    mobileClass: "w-[200px]",
  },
  {
    logo: OXYJOURNEYS_LOGO,
    width: 320,
    height: 60,
    name: "OXY JOURNEYS",
    href: "https://www.oxyjourneys.com/",
    desktopClass:
      "w-[195px] md:w-[218px] lg:w-[212px] xl:w-[238px] 2xl:w-[265px]",
    mobileClass: "w-[205px]",
  },
  {
    logo: l3OxybricksImg,
    width: 320,
    height: 88,
    name: "OXYBRICKS.WORLD",
    href: "https://oxybricks.world/",
    desktopClass:
      "w-[185px] md:w-[205px] lg:w-[200px] xl:w-[225px] 2xl:w-[250px]",
    mobileClass: "w-[195px]",
  },
  {
    logo: oxygoldImg,
    width: 320,
    height: 98,
    name: "OXYGOLD.AI",
    href: "https://www.oxygold.ai/",
    desktopClass:
      "w-[170px] md:w-[188px] lg:w-[182px] xl:w-[205px] 2xl:w-[230px]",
    mobileClass: "w-[180px]",
  },
  {
    logo: askoxyImg,
    width: 320,
    height: 119,
    name: "ASKOXY.AI",
    href: "https://www.askoxy.ai/",
    desktopClass:
      "w-[170px] md:w-[188px] lg:w-[182px] xl:w-[205px] 2xl:w-[230px]",
    mobileClass: "w-[180px]",
  },
  {
    logo: l5OxychainImg,
    width: 320,
    height: 88,
    name: "OXYCHAIN",
    href: "http://bmv.money:2750/",
    desktopClass:
      "w-[175px] md:w-[195px] lg:w-[188px] xl:w-[212px] 2xl:w-[238px]",
    mobileClass: "w-[185px]",
  },
  {
    logo: OXYFINSERV_LOGO,
    width: 320,
    height: 81,
    name: "OXYFINSERV",
    href: "https://www.oxyfinserv.com/",
    desktopClass:
      "w-[185px] md:w-[205px] lg:w-[200px] xl:w-[225px] 2xl:w-[250px]",
    mobileClass: "w-[195px]",
  },
];
/* =========================================================
   SOCIALS
========================================================= */
const heroSocials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/oxyradhakrishna/",
    hoverBorder: "hover:border-[#0a66c2]",
    hoverBg: "hover:bg-[#0a66c2]/20",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1AcVZzEu7y/",
    hoverBorder: "hover:border-[#1877f2]",
    hoverBg: "hover:bg-[#1877f2]/20",
  },
  {
    name: "X",
    href: "https://x.com/RadhakrishnaIND",
    hoverBorder: "hover:border-white",
    hoverBg: "hover:bg-white/20",
  },
  {
    name: "YouTube",
    href: YOUTUBE_CHANNEL_URL,
    hoverBorder: "hover:border-[#ff0000]",
    hoverBg: "hover:bg-[#ff0000]/20",
  },
];

const footerSocials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/oxyradhakrishna/",
    hoverBorder: "hover:border-[#0a66c2]",
    hoverBg: "hover:bg-[#0a66c2]/20",
  },
  {
    name: "X",
    href: "https://x.com/RadhakrishnaIND",
    hoverBorder: "hover:border-white",
    hoverBg: "hover:bg-white/20",
  },
  {
    name: "Instagram",
    href: INSTAGRAM_URL,
    hoverBorder: "hover:border-[#e1306c]",
    hoverBg: "hover:bg-[#e1306c]/20",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1AcVZzEu7y/",
    hoverBorder: "hover:border-[#1877f2]",
    hoverBg: "hover:bg-[#1877f2]/20",
  },
  {
    name: "YouTube",
    href: YOUTUBE_CHANNEL_URL,
    hoverBorder: "hover:border-[#ff0000]",
    hoverBg: "hover:bg-[#ff0000]/20",
  },
  {
    name: "WhatsApp",
    href: WHATSAPP_CHANNEL_URL,
    hoverBorder: "hover:border-[#25d366]",
    hoverBg: "hover:bg-[#25d366]/20",
  },
];
const footerEcosystemLinks = [
  { label: "ASKOXY.AI", href: "https://www.askoxy.ai/" },
  { label: "BLOGS", href: "https://www.askoxy.ai/myblogs" },

  { label: "JOBS", href: "https://www.askoxy.ai/viewjobdetails/default/ALL" },
  { label: "RADHAI", href: "https://www.askoxy.ai/radhAI" },
  { label: "OXYNEWS", href: "https://www.askoxy.ai/oxynews" },
  { label: "OXYJOURNEYS", href: "https://www.oxyjourneys.com/" },
  { label: "BUY GOLD & SILVER", href: "https://www.oxygold.ai/" },
  { label: "LENDER", href: "https://www.user.oxyloans.com/register" },
  {
    label: "BORROWER",
    href: "https://www.user.oxyloans.com/borrower_register",
  },
  {
    label: "OXYBRICKS",
    href: "https://www.oxybricks.world/interact/register/",
  },
  { label: "STUDY ABROAD", href: "https://www.askoxy.ai/studyabroad" },
  { label: "BHARATH AI STORE", href: "https://www.askoxy.ai/bharath-aistore" },
  { label: "OXYGLOBAL.TECH", href: "https://www.oxyglobal.tech/" },
  { label: "OXYCHAIN", href: "http://bmv.money:2750/" },
  { label: "OXYFINSERV", href: "https://www.oxyfinserv.com/" },
  { label: "OXYLOANS", href: "https://oxyloans.com/" },
  { label: "DRAMA.MONEY", href: "https://drama.money/" },
  { label: "OXYTALENT", href: "https://www.oxytalent.com" },
  { label: "GCCMATE", href: "https://www.askoxy.ai/gccmate" },
  { label: "OXYJET.CLUB", href: "https://www.oxyjet.club/" },
];
const OPPORTUNITY_CARDS = [
  {
    name: "Gold & Silver",
    image: gold480,
    srcSet: `${gold320} 320w, ${gold480} 480w`,
    width: 480,
    height: 227,
    href: "/sell-your-old-gold",
    external: false,
  },
  {
    name: "Buy 5 Grams. Win 5 Grams",
    image: goldOffer480,
    width: 640,
    height: 303,
    href: "https://www.oxygold.ai/",
    external: true,
  },
  {
    name: "Study Abroad",
    image: studyabroad480,
    srcSet: `${studyabroad320} 320w, ${studyabroad480} 480w, ${studyabroad640} 640w`,
    width: 640,
    height: 303,
    href: "https://www.askoxy.ai/main/askoxyjobs",
    external: true,
  },
  {
    name: "We Are Hiring",
    image: hiringBanner480,
    srcSet: `${hiringBanner320} 320w, ${hiringBanner480} 480w, ${hiringBanner640} 640w`,
    width: 640,
    height: 303,
    href: "/wearehiring",
    external: false,
  },
  {
    name: "KneeGPT — AI-powered knee health",
    image: kneeGptBanner,
    width: 640,
    height: 303,
    href: "/knee-gpt",
    external: false,
  },
  
];
/* =========================================================
   VISIT PLATFORMS
========================================================= */
const visitPlatforms = [
  {
    name: "OXY News",
    description: "Latest news, updates and announcements",
    image: u1NewsImg,
    href: "https://www.askoxy.ai/oxynews",
  },
  {
    name: "Our Journeys",
    description: "Explore opportunities, communities and journeys",
    image: u2JourneysImg,
    href: "https://www.askoxy.ai/alljourneys",
  },
  {
    name: "Our Blogs",
    description: "Read ideas, insights and useful articles",
    image: u3BlogsImg,
    href: "https://www.askoxy.ai/myblogs",
  },
  {
    name: "Our Jobs",
    description: "Discover current opportunities and open roles",
    image: u4JobsImg,
    href: "https://www.askoxy.ai/viewjobdetails/default/ALL",
  },
];
/* =========================================================
   ECOSYSTEM
========================================================= */
type EcosystemPlatform = {
  name: string;
  eyebrow: string;
  description: string;
  href: string;
  logo?: string;
};

const ecosystemPlatforms: EcosystemPlatform[] = [
  {
    name: "OxyLoans",
    eyebrow: "Lending",
    description: "RBI-registered NBFC-P2P platform",
    href: "https://oxyloans.com/",
  },
  {
    name: "ASKOXY.AI",
    eyebrow: "AI Ecosystem",
    description: "AI-powered digital ecosystem",
    href: "https://www.askoxy.ai/",
  },
  {
    name: "RBI Master Directions AI Store",
    eyebrow: "RegTech",
    description: "RBI regulatory intelligence and guidance",
    href: "https://www.askoxy.ai/ai-store/rbi-master-directions-ai-store",
  },
  {
    name: "Insurance LLM",
    eyebrow: "InsurTech",
    description: "AI-powered insurance intelligence",
    href: "https://www.askoxy.ai/genoxy/chat?a=insurance-llm",
  },
  {
    name: "OXYBFSAI",
    eyebrow: "BFSI AI",
    description: "AI for banking, financial services & insurance",
    href: "https://www.askoxy.ai/oxybfsai",
  },
  {
    name: "OXYBFSAI Use Case",
    eyebrow: "Use Cases",
    description: "Practical BFSI AI use case",
    href: "https://vibecoding-finvibe.vercel.app/",
  },
  {
    name: "OXYFINSERV",
    eyebrow: "Financial Services",
    // logo: OXYFINSERV_LOGO,
    description: "Financial services ecosystem",
    href: "https://www.oxyfinserv.com/",
  },
  {
    name: "Bharat Sovereign AI",
    eyebrow: "Sovereign AI",
    description: "Building AI for India’s BFSI ecosystem",
    href: "https://www.askoxy.ai/sovereign-ai",
  },
];
const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8a62] focus-visible:ring-offset-2 focus-visible:ring-offset-white";
/* =========================================================
   ICONS
========================================================= */
type SocialIconProps = {
  name: string;
  className?: string;
  style?: React.CSSProperties;
};
function SocialIcon({ name, className = "", style }: SocialIconProps) {
  const props = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    focusable: false,
    className,
    style,
  };
  if (name === "YouTube") {
    return (
      <svg {...props} fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  if (name === "Instagram") {
    return (
      <svg {...props} fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg {...props} fill="currentColor">
        <path d="M5.4 3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.6 9h3.6v12H3.6V9Zm5.8 0h3.5v1.6h.1c.5-1 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.5V21h-3.6v-6c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H9.4V9Z" />
      </svg>
    );
  }
  if (name === "Facebook") {
    return (
      <svg {...props} fill="currentColor">
        <path d="M14 22v-9h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5h2V3.2C17.3 3.1 16.1 3 14.8 3 12 3 10 4.7 10 7.8V10H7v3h3v9h4Z" />
      </svg>
    );
  }
  return (
    <svg {...props} fill="currentColor">
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l8.2-9.4L.8 2h6.5l4.5 6.8L18.9 2ZM17.8 20h1.7L6.3 4H4.5l13.3 16Z" />
    </svg>
  );
}
function WhatsAppIcon({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M20.52 3.48A11.87 11.87 0 0 0 12.05 0C5.47 0 .11 5.35.1 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.93 11.93 0 0 0 5.79 1.48h.01C18.63 23.84 24 18.49 24 11.9c0-3.19-1.24-6.18-3.48-8.42ZM12.05 21.82h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.47 4.46-9.92 9.94-9.92a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.46 9.87-9.98 9.87Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}
function ArrowUpRight({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}
function MailIcon({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}
function BriefcaseIcon({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}
function MapPinIcon({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
/* =========================================================
   EXTERNAL LINK
========================================================= */
type ExternalProps = {
  href: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
};
function External({
  href,
  children,
  className = "",
  ariaLabel,
  style,
}: ExternalProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`${focus} ${className}`}
      style={style}
    >
      {children}
    </a>
  );
}
function ZoomIcon({
  className = "h-4 w-4",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M4.585 6.453A2.46 2.46 0 0 0 2 8.912v6.176a2.46 2.46 0 0 0 2.585 2.459h8.79a2.46 2.46 0 0 0 2.585-2.459V8.912a2.46 2.46 0 0 0-2.585-2.459h-8.79Zm13.2 2.48 3.164-2.164A.72.72 0 0 1 22 7.363v9.274a.72.72 0 0 1-1.051.594l-3.164-2.164V8.933Z" />
    </svg>
  );
}
function PhoneCallIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
      <path d="M14.05 2a9 9 0 0 1 8 7.94" />
      <path d="M14.05 6A5 5 0 0 1 18 10" />
    </svg>
  );
}
function CloseIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
function ArrowUpIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </svg>
  );
}
/* =========================================================
   PORTRAIT
========================================================= */
type PortraitProps = {
  src: string;
  className?: string;
};
function Portrait({ src, className = "" }: PortraitProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className="flex aspect-[4/5] w-full items-center justify-center"
        role="img"
        aria-label="Radhakrishna T monogram"
      >
        <span className="font-display text-8xl font-bold text-white">RK</span>
      </div>
    );
  }
  const isDefaultPortrait = src === ceoImg430;
  return (
    <img
      src={src}
      srcSet={
        isDefaultPortrait
          ? `${ceoImg280} 280w, ${ceoImg360} 360w, ${ceoImg430} 430w`
          : undefined
      }
      sizes={
        isDefaultPortrait
          ? "(max-width: 639px) 280px, (max-width: 1023px) 400px, 430px"
          : undefined
      }
      alt="Radhakrishna T, CEO and Co-Founder"
      width={430}
      height={492}
      fetchPriority="high"
      decoding="async"
      onError={() => setFailed(true)}
      className={`mx-auto block h-auto max-h-[550px] w-full object-contain object-bottom ${className}`}
    />
  );
}

/* =========================================================
   THE BOSS & 10 YEARS OF OXYLOANS — RESPONSIVE VIDEO FEATURES
========================================================= */
const BOSS_LEGACY_VIDEO = "pvHC_cVrfqk";
const BOSS_LEGACY_YOUTUBE_URL = "https://youtu.be/pvHC_cVrfqk";
const OXYLOANS_ANNIVERSARY_VIDEO = "3pdK0_JRXVo";
const OXYLOANS_LENDER_URL =
  "https://www.user.oxyloans.com/register?ref=LR55026";
const JOURNEY_LEGACY_VIDEO = "INIuPOKQMrE";
const JOURNEY_LEGACY_YOUTUBE_URL = "https://youtu.be/INIuPOKQMrE";
const BRIDGITAL_AI_VIDEO = "cm8TC1PGdxQ";
const BRIDGITAL_AI_YOUTUBE_URL = "https://youtu.be/cm8TC1PGdxQ";
const SUBASH_POWERHOUSE_IMG = subash640;
const SUBASH_POWERHOUSE_SRCSET = `${subash480} 480w, ${subash640} 640w`;
const RAMADEVI_SILENTSTORM_IMG = ramadevi640;
const RAMADEVI_SILENTSTORM_SRCSET = `${ramadevi480} 480w, ${ramadevi640} 640w`;

function useSectionVideoReveal(visibleClass: string) {
  const [playVideo, setPlayVideo] = useState(false);
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = blockRef.current;
    if (!block) return;
    if (!("IntersectionObserver" in window)) {
      block.classList.add(visibleClass);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          block.classList.add(visibleClass);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -20px 0px" },
    );
    observer.observe(block);
    return () => observer.disconnect();
  }, [visibleClass]);

  return { blockRef, playVideo, setPlayVideo };
}

function FeatureVideoStyles() {
  return null;
}

type FeatureVideoCardProps = {
  videoId: string;
  title: string;
  alt: string;
  caption: string;
  youtubeUrl: string;
  playVideo: boolean;
  onPlay: () => void;
  className?: string;
};

function FeatureVideoCard({
  videoId,
  title,
  alt,
  caption,
  youtubeUrl,
  playVideo,
  onPlay,
  className = "",
}: FeatureVideoCardProps) {
  return (
    <div className={`oxy-video min-w-0 ${className}`}>
      <div className="oxy-video-gradient">
        <div className="group relative aspect-video overflow-hidden rounded-[17px] bg-[#130f31]">
          {playVideo ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&controls=1&rel=0`}
              title={title}
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={onPlay}
              aria-label={`Play ${title}`}
              className="absolute inset-0 grid h-full w-full place-items-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#ffdbbb]"
            >
              <img
                src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                alt={alt}
                width={480}
                height={360}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-black/30"
              />
              <span
                aria-hidden="true"
                className="relative grid h-14 w-14 place-items-center rounded-full bg-[#ff0033] text-white transition-transform duration-300 group-hover:scale-110"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-7 w-7 translate-x-0.5"
                >
                  <path d="m8 5 12 7-12 7V5Z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
      {/* <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-white/75">{caption}</span>
        <a
          href={youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#ffdbbb] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Watch on YouTube <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div> */}
    </div>
  );
}

type FeaturePhotoCardProps = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  caption?: string;
  badge?: string;
  className?: string;
  width?: number;
  height?: number;
};

function FeaturePhotoCard({
  src,
  srcSet,
  sizes,
  alt,
  caption,
  badge,
  className = "",
  width = 640,
  height = 360,
}: FeaturePhotoCardProps) {
  return (
    <div className={`oxy-video min-w-0 ${className}`}>
      <div className="oxy-video-gradient">
        <div className="group relative aspect-video overflow-hidden rounded-[17px] bg-[#130f31]">
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-50"
          />
          {badge && (
            <div className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-md sm:text-[11px]">
              {badge}
            </div>
          )}
          {caption && (
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
              <p className="text-xs font-bold text-white drop-shadow sm:text-sm">
                {caption}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function OxyLoansAnniversarySection() {
  const bossReveal = useSectionVideoReveal("oxy-anniversary-visible");
  const oxyReveal = useSectionVideoReveal("oxy-anniversary-visible");
  const journeyReveal = useSectionVideoReveal("oxy-anniversary-visible");
  const visionReveal = useSectionVideoReveal("oxy-anniversary-visible");
  const subashReveal = useSectionVideoReveal("oxy-anniversary-visible");
  const ramaReveal = useSectionVideoReveal("oxy-anniversary-visible");

  return (
    <section
      id="the-boss-legacy"
      aria-labelledby="the-boss-legacy-title"
      className="oxy-anniversary perf-section relative isolate scroll-mt-24 overflow-hidden bg-[#241b67] py-10 text-white sm:py-12 lg:py-14"
    >
      <FeatureVideoStyles />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20"
      />
      <div className="tvrk-container relative z-10 space-y-12 sm:space-y-14 lg:space-y-16">
        {/* ROW 1: THE BOSS (Video Left, Content Right) */}
        <div
          ref={bossReveal.blockRef}
          className="grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:gap-9 xl:gap-12"
        >
          <FeatureVideoCard
            videoId={BOSS_LEGACY_VIDEO}
            title="THE BOSS — The Man. The Vision. The Legacy."
            alt="Rtn Radhakrishna Thatavarti — 10 Years of Vision, Leadership, Impact video preview"
            caption="THE BOSS · 10 Years of Vision, Leadership & Impact"
            youtubeUrl={BOSS_LEGACY_YOUTUBE_URL}
            playVideo={bossReveal.playVideo}
            onPlay={() => bossReveal.setPlayVideo(true)}
            className="oxy-video-left"
          />
          <div className="min-w-0">
            <h2
              id="the-boss-legacy-title"
              className="oxy-enter boss-display-title oxy-rate inline-block max-w-full bg-gradient-to-r from-[#ffe2be] via-[#ffffff] to-[#ffbe85] bg-clip-text uppercase text-transparent"
            >
              THE BOSS.
            </h2>
            <p className="oxy-enter oxy-delay-1 mt-2 max-w-[630px] font-display text-[clamp(1.2rem,1.8vw,1.65rem)] font-bold leading-snug tracking-[-.02em] text-white">
              The Man. The Vision.{" "}
              <span className="text-[#ffd5b1]">The Legacy.</span>
            </p>
            <p className="oxy-enter oxy-delay-2 oxy-rate mt-3 bg-gradient-to-r from-[#ffdab4] via-[#ffffff] to-[#ffc394] bg-clip-text font-display text-[clamp(1.35rem,2.4vw,2.15rem)] font-extrabold leading-[1.2] tracking-[-.035em] text-transparent">
              10 Years of Vision. Leadership. Impact.
            </p>
            <p className="oxy-enter oxy-delay-2 mt-3.5 max-w-[630px] text-[13px] leading-relaxed text-white/85 sm:text-[14.5px] sm:leading-7">
              From a bold vision to a decade of building opportunities,{" "}
              <strong className="font-bold text-white">
                Rtn Radhakrishna Thatavarti
              </strong>
              , Founder &amp; CEO of OxyLoans, has led a journey driven by
              innovation, determination and the ambition to empower millions.
            </p>
            <div className="oxy-enter oxy-delay-3 mt-4 inline-flex items-center gap-2 rounded-full border border-[#ffd8b5]/30 bg-white/[0.08] px-4 py-2 text-[12px] font-bold tracking-wide text-[#ffdbb8] sm:text-[13px]">
              <span aria-hidden="true" className="text-sm leading-none">
                ✦
              </span>
              <span>One Vision. Ten Years. A Journey That Continues.</span>
            </div>
          </div>
        </div>
        {/* ROW 2: THE SILENT STORM — RAMADEVI (Content Left, Image Right) */}
        <div
          ref={ramaReveal.blockRef}
          id="the-silent-storm-ramadevi"
          aria-labelledby="ramadevi-silentstorm-title"
          className="grid min-w-0 scroll-mt-24 items-center gap-6 border-t border-white/10 pt-12 sm:pt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-9 lg:pt-16 xl:gap-12"
        >
          <div className="min-w-0">
            <h2
              id="ramadevi-silentstorm-title"
              className="oxy-enter boss-display-title oxy-rate inline-block max-w-full bg-gradient-to-r from-[#ffe2be] via-[#ffffff] to-[#ffbe85] bg-clip-text uppercase text-transparent"
            >
              SILENT STORM.
            </h2>
            <p className="oxy-enter oxy-delay-1 mt-2 max-w-[630px] font-display text-[clamp(1.2rem,1.8vw,1.65rem)] font-bold leading-snug tracking-[-.02em] text-white">
              The Architect. The Technology.{" "}
              <span className="text-[#ffd5b1]">The Innovation.</span>
            </p>
            <p className="oxy-enter oxy-delay-2 oxy-rate mt-3 bg-gradient-to-r from-[#ffdab4] via-[#ffffff] to-[#ffc394] bg-clip-text font-display text-[clamp(1.35rem,2.4vw,2.15rem)] font-extrabold leading-[1.2] tracking-[-.035em] text-transparent">
              10 Years of Dedication. Technology. Scale.
            </p>
            <p className="oxy-enter oxy-delay-2 mt-3.5 max-w-[630px] text-[13px] leading-relaxed text-white/85 sm:text-[14.5px] sm:leading-7">
              Behind every technological leap is quiet dedication and resilient
              engineering.{" "}
              <strong className="font-bold text-white">
                RamaDevi, CTO of OxyLoans
              </strong>
              , spearheads platform architecture, digital security, and fintech
              systems, turning bold vision into seamless, trusted reality.
            </p>
            <div className="oxy-enter oxy-delay-3 mt-4 inline-flex items-center gap-2 rounded-full border border-[#ffd8b5]/30 bg-white/[0.08] px-4 py-2 text-[12px] font-bold tracking-wide text-[#ffdbb8] sm:text-[13px]">
              <span aria-hidden="true" className="text-sm leading-none">
                ✦
              </span>
              <span>
                One Mission. Resilient Technology. A Journey That Continues.
              </span>
            </div>
            <div className="oxy-enter oxy-delay-3 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href="https://oxyloans.com"
                target="_blank"
                rel="noopener noreferrer"
                className="oxy-action inline-flex min-h-10 items-center gap-2 rounded-full bg-[#ffd8b5] px-5 py-2.5 text-xs font-extrabold text-[#251b63] transition-[background,transform] hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#241b67]"
              >
                Explore OxyLoans Platform <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <FeaturePhotoCard
            src={RAMADEVI_SILENTSTORM_IMG}
            srcSet={RAMADEVI_SILENTSTORM_SRCSET}
            sizes="(max-width: 1023px) 92vw, 48vw"
            alt="RamaDevi — Silent Storm, CTO of OxyLoans"
            caption="RamaDevi · Silent Storm · CTO, OxyLoans"
            badge="Silent Storm"
            width={640}
            height={360}
          />
        </div>

        {/* ROW 3: THE POWERHOUSE — SUBASH (Image Left, Content Right) */}
        <div
          ref={subashReveal.blockRef}
          id="the-powerhouse-subash"
          aria-labelledby="subash-powerhouse-title"
          className="grid min-w-0 scroll-mt-24 items-center gap-6 border-t border-white/10 pt-12 sm:pt-14 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:gap-9 lg:pt-16 xl:gap-12"
        >
          <FeaturePhotoCard
            src={SUBASH_POWERHOUSE_IMG}
            srcSet={SUBASH_POWERHOUSE_SRCSET}
            sizes="(max-width: 1023px) 92vw, 48vw"
            alt="Subash — The Powerhouse, Co-Founder of OxyLoans"
            caption="Subash · The Power House · Co-Founder, OxyLoans"
            badge="The Power House"
            className="oxy-video-left"
            width={640}
            height={360}
          />
          <div className="min-w-0">
            <h2
              id="subash-powerhouse-title"
              className="oxy-enter boss-display-title oxy-rate inline-block max-w-full bg-gradient-to-r from-[#ffe2be] via-[#ffffff] to-[#ffbe85] bg-clip-text uppercase text-transparent"
            >
              THE POWERHOUSE.
            </h2>
            <p className="oxy-enter oxy-delay-1 mt-2 max-w-[630px] font-display text-[clamp(1.2rem,1.8vw,1.65rem)] font-bold leading-snug tracking-[-.02em] text-white">
              The Leader. The Strategy.{" "}
              <span className="text-[#ffd5b1]">The Execution.</span>
            </p>
            <p className="oxy-enter oxy-delay-2 oxy-rate mt-3 bg-gradient-to-r from-[#ffdab4] via-[#ffffff] to-[#ffc394] bg-clip-text font-display text-[clamp(1.35rem,2.4vw,2.15rem)] font-extrabold leading-[1.2] tracking-[-.035em] text-transparent">
              10 Years of Dedication. Operations. Growth.
            </p>
            <p className="oxy-enter oxy-delay-2 mt-3.5 max-w-[630px] text-[13px] leading-relaxed text-white/85 sm:text-[14.5px] sm:leading-7">
              Behind every successful business is strong execution.{" "}
              <strong className="font-bold text-white">
                Subash, Co-Founder of OxyLoans
              </strong>
              , leads operations and management, driving teams, strengthening
              processes, and turning vision into results.
            </p>
            <div className="oxy-enter oxy-delay-3 mt-4 inline-flex items-center gap-2 rounded-full border border-[#ffd8b5]/30 bg-white/[0.08] px-4 py-2 text-[12px] font-bold tracking-wide text-[#ffdbb8] sm:text-[13px]">
              <span aria-hidden="true" className="text-sm leading-none">
                ✦
              </span>
              <span>
                One Mission. Strong Execution. A Journey That Continues.
              </span>
            </div>
            <div className="oxy-enter oxy-delay-3 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={OXYLOANS_LENDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="oxy-action inline-flex min-h-10 items-center gap-2 rounded-full bg-[#ffd8b5] px-5 py-2.5 text-xs font-extrabold text-[#251b63] transition-[background,transform] hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#241b67]"
              >
                Join OxyLoans Ecosystem <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* ROW 4: 10 YEARS OF OXYLOANS (Content Left, Video Right) */}
        <div
          ref={oxyReveal.blockRef}
          id="oxyloans-10-years"
          aria-labelledby="oxyloans-anniversary-title"
          className="grid min-w-0 scroll-mt-24 items-center gap-6 border-t border-white/10 pt-12 sm:pt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-9 lg:pt-16 xl:gap-12"
        >
          <div className="min-w-0">
            <div className="oxy-enter flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-[#ffdbb8] sm:text-[11px]">
              <span aria-hidden="true" className="text-base leading-none">
                ✦
              </span>
              Celebrating 10 Years of OXYLOANS
            </div>
            <h2
              id="oxyloans-anniversary-title"
              className="oxy-enter oxy-delay-1 mt-2.5 max-w-[630px] font-display text-[clamp(1.2rem,1.8vw,1.65rem)] font-bold leading-snug tracking-[-.025em]"
            >
              A Decade of Connecting{" "}
              <span className="text-[#ffd5b1]">Lenders &amp; Borrowers</span>
            </h2>
            <p className="oxy-enter oxy-delay-1 mt-2 text-[12px] leading-relaxed text-white/75 sm:text-[13px]">
              RBI-registered NBFC-P2P lending platform.
            </p>
            <div className="oxy-enter oxy-delay-2 mt-4">
              <p className="text-xs font-extrabold uppercase tracking-[.12em] text-white/85">
                Lend &amp; Earn
              </p>
              <p className="oxy-rate mt-1 bg-gradient-to-r from-[#ffdab4] via-[#ffffff] to-[#ffc394] bg-clip-text font-display text-[clamp(1.7rem,3.3vw,3.15rem)] font-extrabold leading-[1.16] tracking-[-.047em] text-transparent">
                Up to 1.75% Monthly
                <span className="block">&amp; 24% Yearly ROI</span>
              </p>
            </div>
            <div className="oxy-enter oxy-delay-3 mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
              <strong className="font-display text-[clamp(1.18rem,1.8vw,1.5rem)] font-extrabold text-white">
                ₹1,800+ Crore
              </strong>
              <span className="text-[11px] font-medium text-white/70 sm:text-xs">
                Cumulative Loan Disbursements
              </span>
            </div>
            <div className="oxy-enter oxy-delay-3 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={OXYLOANS_LENDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="oxy-action inline-flex min-h-10 items-center gap-2 rounded-full bg-[#ffd8b5] px-5 py-2.5 text-xs font-extrabold text-[#251b63] transition-[background,transform] hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#241b67]"
              >
                Start Lending Today <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <FeatureVideoCard
            videoId={OXYLOANS_ANNIVERSARY_VIDEO}
            title="10 Years of OXYLOANS — Celebration Video"
            alt="OXYLOANS anniversary video preview"
            caption="10 Years of OXYLOANS · Our Journey"
            youtubeUrl="https://youtu.be/3pdK0_JRXVo?si=KzvMyJAOeCynIvvt"
            playVideo={oxyReveal.playVideo}
            onPlay={() => oxyReveal.setPlayVideo(true)}
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/15"
      />
    </section>
  );
}

function OpportunityCards() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const lastInteraction = useRef(0);
  const isVisibleRef = useRef(true);
  const isHoveredRef = useRef(false);

  const goTo = (index: number, smooth = true) => {
    const track = trackRef.current;
    const clamped =
      ((index % OPPORTUNITY_CARDS.length) + OPPORTUNITY_CARDS.length) %
      OPPORTUNITY_CARDS.length;
    const card = track?.children[clamped] as HTMLElement | undefined;
    if (!track || !card) return;
    activeRef.current = clamped;
    setActive(clamped);
    track.scrollTo({
      left: card.offsetLeft,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !("IntersectionObserver" in window)) return;

    const trackObserver = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    trackObserver.observe(track);

    const cards = Array.from(track.children) as HTMLElement[];
    const cardObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = cards.indexOf(entry.target as HTMLElement);
            if (idx !== -1) {
              activeRef.current = idx;
              setActive(idx);
            }
          }
        }
      },
      { root: track, threshold: 0.6 },
    );
    cards.forEach((c) => cardObserver.observe(c));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (
        !track ||
        reduced.matches ||
        document.hidden ||
        !isVisibleRef.current ||
        isHoveredRef.current ||
        Date.now() - lastInteraction.current < 6500 ||
        track.contains(document.activeElement)
      )
        return;
      const next = (activeRef.current + 1) % OPPORTUNITY_CARDS.length;
      goTo(next, next !== 0);
    }, 3500);

    return () => {
      trackObserver.disconnect();
      cardObserver.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      className="w-full min-w-0"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      <div
        ref={trackRef}
        role="group"
        aria-label="Explore opportunities"
        className="oxy-opportunity-track relative flex w-full snap-x snap-mandatory items-center gap-3 overflow-x-auto overscroll-x-contain pb-1 sm:gap-3.5 lg:gap-4"
        onPointerDown={() => {
          lastInteraction.current = Date.now();
        }}
      >
        {OPPORTUNITY_CARDS.map((card, index) => (
          <a
            key={card.name}
            href={card.href}
            target={card.external ? "_blank" : undefined}
            rel={card.external ? "noopener noreferrer" : undefined}
            aria-label={card.name}
            className={`${focus} oxy-opportunity-card block w-[84%] min-w-[84%] shrink-0 rounded-xl transition-transform duration-300 sm:w-[calc(48%-6px)] sm:min-w-[calc(48%-6px)] lg:w-[calc(32%-8px)] lg:min-w-[calc(32%-8px)] md:hover:-translate-y-1`}
          >
            <div className="overflow-hidden rounded-xl p-[2px]">
              <img
                src={card.image}
                srcSet={card.srcSet}
                sizes="(max-width: 639px) 84vw, (max-width: 1023px) 48vw, 260px"
                width={card.width}
                height={card.height}
                alt={card.name}
                fetchPriority={index === 0 ? "high" : undefined}
                decoding="async"
                loading={index === 0 ? "eager" : "lazy"}
                className="block h-auto w-[calc(100%+4px)] min-h-[calc(100%+4px)] rounded-xl object-contain shadow-[0_4px_16px_rgba(10,5,30,0.20)]"
              />
            </div>
          </a>
        ))}
      </div>

      {/* Pagination indicators across all devices */}
      <div className="mt-1.5 flex items-center justify-center gap-2">
        {OPPORTUNITY_CARDS.map((card, index) => (
          <button
            key={card.name}
            type="button"
            aria-label={`Show ${card.name}`}
            aria-current={active === index ? "true" : undefined}
            onClick={() => {
              lastInteraction.current = Date.now();
              goTo(index, !reducedMotion);
            }}
            className={`${focus} flex h-7 min-w-7 cursor-pointer items-center justify-center rounded-full`}
          >
            <span
              className={`h-1.5 w-6 origin-center rounded-full transition-[transform,opacity] duration-200 ${active === index ? "scale-x-100 bg-[#ffd5a5] opacity-100" : "scale-x-[0.35] bg-white/40 opacity-75"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

const LOAN_APPLY_URL =
  "https://www.oxyjourneys.com/br-loan-application?utm=TvRadhakrishna";

/* Hero business blocks: plain text columns, no box or border. */
const HERO_CARD_CLASS = "relative flex h-full min-w-0 flex-col text-white";

function LoansHeroCard() {
  const [ecosystemOpen, setEcosystemOpen] = useState(false);

  return (
    <>
      {/* Only keyframes here — Tailwind cannot create @keyframes from className */}
      <style>{`
        @keyframes lhc-shimmer{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-50%,0,0)}}
        @keyframes lhc-dot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}
        @keyframes lhc-pulse-ring{0%{opacity:.75;transform:scale(1,1)}70%,100%{opacity:0;transform:scale(1.07,1.32)}}
      `}</style>

      <div className={HERO_CARD_CLASS}>

        <div className="relative flex flex-1 flex-col">
          <span className="relative inline-flex w-fit items-center gap-[5px] overflow-hidden rounded-full px-2 py-[2.5px] text-[9px] font-extrabold uppercase tracking-[.08em] text-[#1d1550] shadow-[0_0_12px_rgba(168,240,210,.38),inset_0_1px_0_rgba(255,255,255,.6)] sm:gap-1.5 sm:px-2.5 sm:py-[3px] sm:text-[9.5px] sm:tracking-[.09em]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[200%] bg-[linear-gradient(100deg,#a8f0d2,#c9b6ff,#ff9ecd,#89e8ff,#a8f0d2)] animate-[lhc-shimmer_6s_ease-in-out_infinite] motion-reduce:animate-none"
            />
            <span
              aria-hidden="true"
              className="relative z-10 h-[5px] w-[5px] shrink-0 rounded-full bg-[#1d1550] animate-[lhc-dot_1.4s_ease-in-out_infinite] motion-reduce:animate-none sm:h-1.5 sm:w-1.5"
            />
            <span className="relative z-10">Our Primary Business</span>
          </span>

          <h2 className="mt-1.5 block bg-[linear-gradient(100deg,#a8f0d2_0%,#ffffff_48%,#c9b6ff_100%)] bg-clip-text font-['Sora','Segoe_UI',Arial,sans-serif] text-[1.4rem] font-black leading-none tracking-[-.045em] text-transparent sm:text-[1.65rem] xl:text-[1.85rem]">
            Loans
          </h2>

          <p className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-['Sora','Segoe_UI',Arial,sans-serif] text-[0.875rem] font-extrabold leading-tight tracking-[-.02em] text-white/[.88] sm:text-[0.95rem] xl:text-[1rem]">
            <span className="text-[.78em] font-bold text-white/[.72]">From</span>
            <span className="whitespace-nowrap text-[#c9b6ff]">
              <span
                aria-label="Rupees"
                className="mr-[.05em] inline-block font-['Noto_Sans','Segoe_UI','Nirmala_UI',Roboto,Arial,sans-serif] font-extrabold text-[#a8f0d2]"
              >
                &#8377;
              </span>
              5,000
            </span>{" "}
            <span className="text-[.7em]">to</span>
            <span className="whitespace-nowrap text-[#c9b6ff]">
              <span
                aria-label="Rupees"
                className="mr-[.05em] inline-block font-['Noto_Sans','Segoe_UI','Nirmala_UI',Roboto,Arial,sans-serif] font-extrabold text-[#a8f0d2]"
              >
                &#8377;
              </span>
              5,000 Crore
            </span>
          </p>

          {/* Actions — button, with the explore link neatly under it */}
          <div className="mt-auto flex flex-col items-start gap-2.5 pt-3 max-sm:items-stretch">
            <div className="relative w-full sm:w-[195px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[9px] shadow-[0_0_0_2px_rgba(168,240,210,.55)] animate-[lhc-pulse-ring_2.4s_ease-out_infinite] motion-reduce:animate-none"
              />
              <a
                href={LOAN_APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apply now for loans from ₹5,000 to ₹5,000 Crore (opens in a new tab)"
                className="relative flex min-h-[36px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[9px] bg-[#a8f0d2] px-4 py-2 text-[12px] font-extrabold text-[#0b3d2c] no-underline shadow-[0_3px_0_#6fcfa9,0_8px_18px_rgba(8,4,30,.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_5px_0_#6fcfa9,0_12px_22px_rgba(8,4,30,.42)] active:translate-y-[2px] active:shadow-[0_1px_0_#6fcfa9,0_4px_10px_rgba(8,4,30,.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[38px] [&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:shrink-0"
              >
                Apply Now <ArrowUpRight />
              </a>
            </div>

            <a
              href="#oxy-ecosystem"
              onClick={(event) => {
                event.preventDefault();
                setEcosystemOpen(true);
              }}
              aria-label="Open the OXY Global Ecosystem presentation"
              className="inline-flex items-center gap-1.5 whitespace-nowrap border-0 bg-transparent p-0 pl-0.5 text-[11px] font-semibold leading-none text-[#c9b6ff] underline decoration-[#c9b6ff]/60 underline-offset-[3px] shadow-none transition-colors duration-200 hover:text-white hover:decoration-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9b6ff] sm:text-[11.5px] max-sm:self-center"
            >
              <span
                aria-hidden="true"
                className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-current font-serif text-[8.5px] font-extrabold leading-none no-underline"
              >
                i
              </span>
              Explore OXY Global Ecosystem
            </a>
          </div>
        </div>
      </div>

      {ecosystemOpen && (
        <React.Suspense fallback={null}>
          <EcosystemModal
            isOpen={ecosystemOpen}
            onClose={() => setEcosystemOpen(false)}
          />
        </React.Suspense>
      )}
    </>
  );
}

const LENDER_REGISTER_URL = "https://www.user.oxyloans.com/register";

function LendersInvestorsHeroCard() {
  const [optionsOpen, setOptionsOpen] = useState(false);

  return (
    <>
      {/* Only keyframes here — Tailwind cannot create @keyframes from className */}
      <style>{`
        @keyframes lic-shimmer{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-50%,0,0)}}
        @keyframes lic-dot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}
        @keyframes lic-pulse-ring{0%{opacity:.75;transform:scale(1,1)}70%,100%{opacity:0;transform:scale(1.07,1.32)}}
      `}</style>

      <div className={HERO_CARD_CLASS}>

        <div className="relative flex flex-1 flex-col">
          <span className="relative inline-flex w-fit items-center gap-[5px] overflow-hidden rounded-full px-2 py-[2.5px] text-[9px] font-extrabold uppercase tracking-[.08em] text-[#1d1550] shadow-[0_0_12px_rgba(137,232,255,.35),inset_0_1px_0_rgba(255,255,255,.6)] sm:gap-1.5 sm:px-2.5 sm:py-[3px] sm:text-[9.5px] sm:tracking-[.09em]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[200%] bg-[linear-gradient(100deg,#c9b6ff,#89e8ff,#ff9ecd,#c9b6ff)] animate-[lic-shimmer_6s_ease-in-out_infinite] motion-reduce:animate-none"
            />
            <span
              aria-hidden="true"
              className="relative z-10 h-[5px] w-[5px] shrink-0 rounded-full bg-[#1d1550] animate-[lic-dot_1.4s_ease-in-out_infinite] motion-reduce:animate-none sm:h-1.5 sm:w-1.5"
            />
            <span className="relative z-10">Our Investment Business</span>
          </span>

          <h2 className="mt-1.5 block whitespace-nowrap bg-[linear-gradient(100deg,#c9b6ff_0%,#ffffff_48%,#89e8ff_100%)] bg-clip-text font-['Sora','Segoe_UI',Arial,sans-serif] text-[1.4rem] font-black leading-none tracking-[-.045em] text-transparent sm:text-[1.65rem] xl:text-[1.85rem]">
            Lend / Invest
          </h2>

          {/* Returns */}
          <p className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-['Sora','Segoe_UI',Arial,sans-serif] text-[0.875rem] font-extrabold leading-tight tracking-[-.02em] text-white/[.88] sm:text-[0.95rem] xl:text-[1rem]">
            <span className="text-[.78em] font-bold text-white/[.72]">
              Earn up to
            </span>
            <span className="whitespace-nowrap text-[#89e8ff]">
              1.75%{" "}
              <span className="text-[.7em] text-white/[.72]">monthly</span>
            </span>
            <span className="text-[.7em] text-white/40">•</span>
            <span className="whitespace-nowrap text-[#c9b6ff]">
              24%{" "}
              <span className="text-[.7em] text-white/[.72]">yearly</span>
            </span>
          </p>

          {/* Range */}
          <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 font-['Sora','Segoe_UI',Arial,sans-serif] text-[.75rem] font-extrabold text-white/[.72] sm:text-[.8rem]">
            From
            <span className="whitespace-nowrap text-white">&#8377;500</span>
            to
            <span className="whitespace-nowrap text-white">&#8377;500 Crore</span>
          </p>

          {/* Actions — button, with the explore link neatly under it */}
          <div className="mt-auto flex flex-col items-start gap-2.5 pt-3 max-sm:items-stretch">
            <div className="relative w-full sm:w-[195px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[9px] shadow-[0_0_0_2px_rgba(201,182,255,.55)] animate-[lic-pulse-ring_2.4s_ease-out_infinite] motion-reduce:animate-none"
              />
              <a
                href={LENDER_REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Start lending or investing from ₹500 to ₹500 Crore (opens in a new tab)"
                className="relative flex min-h-[36px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[9px] bg-[#c9b6ff] px-4 py-2 text-[12px] font-extrabold text-[#1d1550] no-underline shadow-[0_3px_0_#9b84e8,0_8px_18px_rgba(8,4,30,.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_5px_0_#9b84e8,0_12px_22px_rgba(8,4,30,.42)] active:translate-y-[2px] active:shadow-[0_1px_0_#9b84e8,0_4px_10px_rgba(8,4,30,.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[38px] [&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:shrink-0"
              >
                Start Lend / Invest <ArrowUpRight />
              </a>
            </div>

            <a
              href="#lenders-investors"
              onClick={(event) => {
                event.preventDefault();
                setOptionsOpen(true);
              }}
              aria-label="Open lender and investor types"
              className="inline-flex items-center gap-1.5 whitespace-nowrap border-0 bg-transparent p-0 pl-0.5 text-[11px] font-semibold leading-none text-[#a9ecff] underline decoration-[#a9ecff]/60 underline-offset-[3px] shadow-none transition-colors duration-200 hover:text-white hover:decoration-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a9ecff] sm:text-[11.5px] max-sm:self-center"
            >
              <span
                aria-hidden="true"
                className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-current font-serif text-[8.5px] font-extrabold leading-none no-underline"
              >
                i
              </span>
              Explore Lenders &amp; Investors Ecosystem
            </a>
          </div>
        </div>
      </div>

      {optionsOpen && (
        <React.Suspense fallback={null}>
          <LenderInvestorModal
            isOpen={optionsOpen}
            onClose={() => setOptionsOpen(false)}
          />
        </React.Suspense>
      )}
    </>
  );
}

function LoansStripCard() {
  const [ecosystemOpen, setEcosystemOpen] = useState(false);

  return (
    <>
      <div className="h-full rounded-[18px] bg-[linear-gradient(135deg,#91f1ce,#8ce7e8)] p-[2px] shadow-[0_10px_28px_rgba(8,4,40,.22)]">
        <div className="relative flex h-full min-h-[176px] flex-col overflow-hidden rounded-[16px] bg-[#17105b] px-4 py-3.5 text-white">

          <span className="relative inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-[linear-gradient(100deg,#a8f0d2,#c9b6ff,#ffb5d9,#92eadf)] px-3 py-1 text-[9px] font-black uppercase tracking-[.07em] text-[#21155f] shadow-[0_5px_16px_rgba(120,235,210,.2)]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2b1883]" />
            Our Primary Business
          </span>

          <div className="relative mt-3 flex min-w-0 items-center gap-3">
            <h2 className="shrink-0 font-['Sora','Segoe_UI',Arial,sans-serif] text-[1.75rem] font-black leading-none tracking-[-.045em] text-white 2xl:text-[2rem]">
              Loans
            </h2>
            <span aria-hidden="true" className="h-12 w-px shrink-0 bg-white/65" />
            <a
              href={LOAN_APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Apply now for loans from ₹5,000 to ₹5,000 Crore (opens in a new tab)"
              className="flex min-h-11 min-w-0 flex-1 cursor-default items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#a8f0d2] px-3 py-2 text-[14px] font-black text-[#0b3d2c] no-underline shadow-[0_4px_0_#6fcfa9] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Apply Now <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </div>

          <p className="relative mt-2.5 whitespace-nowrap font-['Sora','Segoe_UI',Arial,sans-serif] text-[.78rem] font-extrabold text-white/80 2xl:text-sm">
            From <span className="text-[#c9b6ff]">₹5,000</span> to{" "}
            <span className="text-[#c9b6ff]">₹5,000 Crore</span>
          </p>

          <button
            type="button"
            onClick={() => setEcosystemOpen(true)}
            aria-label="Open the OXY Global Ecosystem presentation"
            style={{ cursor: "pointer" }}
            className="relative mt-auto inline-flex items-center justify-center gap-2 self-center border-0 bg-transparent pt-1.5 text-[8px] font-semibold leading-none text-[#d7ceff] underline decoration-[#d7ceff]/70 underline-offset-[3px] transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white 2xl:text-[9px]"
          >
            <span aria-hidden="true" className="grid h-2 w-2 shrink-0 place-items-center rounded-full border border-current font-serif text-[5px] font-black no-underline">i</span>
            <span style={{ fontSize: "11px" }}>Explore OXY Global Ecosystem</span>
          </button>
        </div>
      </div>

      {ecosystemOpen && (
        <React.Suspense fallback={null}>
          <EcosystemModal
            isOpen={ecosystemOpen}
            onClose={() => setEcosystemOpen(false)}
          />
        </React.Suspense>
      )}
    </>
  );
}

function LendersInvestorsStripCard() {
  const [optionsOpen, setOptionsOpen] = useState(false);

  return (
    <>
      <div className="h-full rounded-[18px] bg-[linear-gradient(135deg,#bda8ff,#8ae9dd)] p-[2px] shadow-[0_10px_28px_rgba(8,4,40,.22)]">
        <div className="relative flex h-full min-h-[152px] flex-col overflow-hidden rounded-[16px] bg-[#17105b] px-3.5 py-3 text-white sm:px-4 sm:py-3.5">

          <span className="relative inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full bg-[linear-gradient(100deg,#c9b6ff,#8ae9dd)] px-2.5 py-0.5 text-[8.5px] font-black uppercase tracking-[.065em] text-[#21155f] shadow-[0_5px_16px_rgba(189,168,255,.2)] sm:gap-2 sm:px-3 sm:py-1 sm:text-[9px]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2b1883]" />
            Our Investment Business
          </span>

          <div className="relative mt-2.5 flex min-w-0 flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
            <h2 className="shrink-0 whitespace-nowrap font-['Sora','Segoe_UI',Arial,sans-serif] text-[1.08rem] font-black leading-none tracking-[-.045em] text-white sm:text-[1.2rem] 2xl:text-[1.35rem]">
              Lend / Invest
            </h2>
            <span aria-hidden="true" className="hidden h-9 w-px shrink-0 bg-white/65 sm:block" />
            <a
              href={LENDER_REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Start lending or investing (opens in a new tab)"
              className="flex min-h-[34px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-[#bda8ff] px-2.5 py-1.5 text-[11.5px] font-black text-[#21155f] no-underline shadow-[0_3px_0_#8f78dc] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[38px] sm:rounded-xl sm:text-[12.5px] 2xl:text-[13.5px]"
            >
              Start Lend / Invest <ArrowUpRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
            </a>
          </div>

          <p className="relative mt-2 font-['Sora','Segoe_UI',Arial,sans-serif] text-[10.5px] font-black text-[#8ae9dd] sm:whitespace-nowrap sm:text-[.67rem] 2xl:text-xs">
            Earn up to 1.75% monthly <span className="text-white/50">•</span>{" "}
            24% yearly
          </p>
          <p className="relative mt-1 font-['Sora','Segoe_UI',Arial,sans-serif] text-[11px] font-extrabold text-white/85 sm:whitespace-nowrap sm:text-[.72rem] 2xl:text-[.8rem]">
            Start from ₹500 to ₹500 Crore
          </p>

          <button
            type="button"
            onClick={() => setOptionsOpen(true)}
            aria-label="Explore lender and investor types"
            className="relative mt-auto inline-flex cursor-pointer items-center justify-center gap-1.5 self-center border-0 bg-transparent pt-2 text-[10.5px] font-semibold leading-none text-[#d7ceff] underline decoration-[#d7ceff]/70 underline-offset-[3px] transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[11px]"
          >
            <span aria-hidden="true" className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-current font-serif text-[8.5px] font-black no-underline">i</span>
            <span>Explore Lenders &amp; Investors</span>
          </button>
        </div>
      </div>

      {optionsOpen && (
        <React.Suspense fallback={null}>
          <LenderInvestorModal
            isOpen={optionsOpen}
            onClose={() => setOptionsOpen(false)}
          />
        </React.Suspense>
      )}
    </>
  );
}

type FloatingSupportWidgetProps = {
  onWriteToUs: () => void;
};

function FloatingSupportWidget({ onWriteToUs }: FloatingSupportWidgetProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const rowClass =
    "group flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-left text-white transition duration-150 hover:border-[#ffd8b5]/45 hover:bg-white/[0.11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd8b5]";

  return (
    <aside
      ref={containerRef}
      aria-label="Quick Support Options"
      className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      {open && (
        <div
          id="floating-support-menu"
          role="region"
          aria-label="Quick Support Menu"
          className="w-[min(calc(100vw-32px),296px)] overflow-hidden rounded-2xl border border-white/20 bg-[#181140]/95 text-white shadow-[0_22px_54px_rgba(8,5,28,0.52)] ring-1 ring-black/20 backdrop-blur-xl"
        >
          <div className="space-y-1.5 p-2.5">
            <a
              href={TOLL_FREE_TEL}
              onClick={() => setOpen(false)}
              aria-label={`Call Toll Free Helpline ${TOLL_FREE_DISPLAY} — Free 24/7 Support`}
              className={rowClass}
            >
              <span className="flex min-w-0 flex-col">
                <span className="text-[12.5px] font-bold leading-tight text-white">
                  Call Toll Free Helpline
                </span>
                <span className="mt-0.5 font-mono text-[11px] font-semibold leading-tight text-[#ffd8b5]">
                  {TOLL_FREE_DISPLAY} · Free 24/7
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm transition-transform duration-150 group-hover:scale-105">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#2b1f73] to-[#5a3cb8] text-[#ffd8b5]">
                    <PhoneCallIcon className="h-3.5 w-3.5" />
                  </span>
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onWriteToUs();
              }}
              aria-label="Open Write to Us dialog"
              className={`${rowClass} cursor-pointer`}
            >
              <span className="flex min-w-0 flex-col">
                <span className="text-[12.5px] font-bold leading-tight text-white">
                  Write to Us
                </span>
                <span className="mt-0.5 text-[11px] font-medium leading-tight text-white/75">
                  Send a question or inquiry
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm transition-transform duration-150 group-hover:scale-105">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#ffd8b5] to-[#f4977b] text-[#241b67]">
                    <MailIcon className="h-3.5 w-3.5" />
                  </span>
                </span>
              </span>
            </button>
          </div>

          <div className="border-t border-white/10 bg-white/[0.02] px-4 py-2 text-center text-[10px] font-medium text-white/60">
            Available 365 days · Direct Support
          </div>
        </div>
      )}

      <div className="group/fab relative flex items-center gap-2.5">
        {!open && (
          <span
            aria-hidden="true"
            className="pointer-events-none hidden translate-x-1 select-none rounded-full border border-violet-100 bg-white px-3 py-1.5 text-[11px] font-semibold opacity-0 shadow-lg transition-[transform,opacity] duration-200 group-hover/fab:translate-x-0 group-hover/fab:opacity-100 group-focus-within/fab:translate-x-0 group-focus-within/fab:opacity-100 sm:inline-block"
          >
            <span className="bg-gradient-to-r from-[#2a1d70] via-[#452ea1] to-[#653ec4] bg-clip-text text-transparent">
              Need help? 24/7 Support
            </span>
          </span>
        )}
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="floating-support-menu"
          aria-label={
            open ? "Close quick support options" : "Open quick support options"
          }
          className="relative grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-violet-100 bg-white shadow-[0_8px_22px_rgba(16,10,52,0.24)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-[52px] sm:w-[52px]"
        >
          {open ? (
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#2a1d70] via-[#452ea1] to-[#653ec4] text-white">
              <CloseIcon className="h-4 w-4" />
            </span>
          ) : (
            <img
              src={tollFreeIcon64}
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              decoding="async"
              className="h-[30px] w-[30px] object-contain sm:h-8 sm:w-8"
            />
          )}
          {!open && (
            <>
              <span
                aria-hidden="true"
                className="absolute top-0.5 right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white"
              />
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
/* =========================================================
   MAIN PAGE
========================================================= */
type CEOLandingPageProps = {
  portraitUrl?: string;
};
export default function CEOLandingPage({
  portraitUrl = HERO_IMAGE,
}: CEOLandingPageProps) {
  const writeToUsDialogRef = useRef<HTMLDialogElement>(null);
  const [ecosystemOpen, setEcosystemOpen] = useState(false);
  const [showBelowFold, setShowBelowFold] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      React.startTransition(() => setShowBelowFold(true));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Smooth scroll to anchor on initial mount
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const headerOffset = 84;
          const y =
            el.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      }, 180);
      return () => clearTimeout(timer);
    }
  }, []);

  // Instagram art and text reveal only once the section is visible.
  useEffect(() => {
    if (!showBelowFold) return;
    const section = document.getElementById("instagram");
    if (
      !section ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        section.classList.add("ig-in-view");
        observer.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -25px 0px" },
    );
    section.classList.add("ig-motion-enabled");
    observer.observe(section);
    return () => {
      observer.disconnect();
      section.classList.remove("ig-motion-enabled", "ig-in-view");
    };
  }, [showBelowFold]);

  // A single observer handles staggered entrance motion without synchronous getBoundingClientRect reflows.
  // Elements remain visible when IntersectionObserver is unavailable.
  useEffect(() => {
    if (!showBelowFold) return;
    const root = document.querySelector<HTMLElement>(".ceo-modern");
    if (
      !root ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const items = Array.from(
      root.querySelectorAll<HTMLElement>(
        "#platforms .logo-link, #instagram .instagram-showcase, " +
          "#platforms ~ section h2, #platforms ~ section .glass-card, " +
          "#platforms ~ section .vision-card, #platforms ~ section .platform-visual, " +
          "#platforms ~ section article, #platforms ~ section .liquid-glass",
      ),
    );
    const initialized = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (!initialized.has(el)) {
            initialized.add(el);
            const viewportThreshold = (entry.rootBounds?.height ?? 800) * 0.95;
            if (
              entry.isIntersecting ||
              entry.boundingClientRect.top < viewportThreshold
            ) {
              observerInstance.unobserve(el);
              return;
            }
            el.classList.add("motion-ready");
            el.style.setProperty(
              "--motion-delay",
              `${(items.indexOf(el) % 3) * 45}ms`,
            );
            return;
          }
          if (!entry.isIntersecting) return;
          el.classList.add("motion-in");
          observerInstance.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      items.forEach((el) => {
        el.classList.remove(
          "motion-ready",
          "motion-in",
          "motion-from-left",
          "motion-from-right",
        );
        el.style.removeProperty("--motion-delay");
      });
    };
  }, [showBelowFold]);

  return (
    <div className="ceo-page ceo-modern min-h-screen overflow-x-clip text-[#171525] selection:bg-[#f6c2ae] selection:text-[#211b67]">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-bold"
      >
        Skip to content
      </a>
      <dialog
        ref={writeToUsDialogRef}
        id="write-to-us-dialog"
        aria-labelledby="write-to-us-title"
        aria-describedby="write-to-us-description"
        className="m-auto w-[calc(100%-32px)] max-w-[480px] rounded-2xl border-0 bg-white p-0 text-[#241b67] shadow-2xl"
        style={{
          width: "calc(100% - 32px)",
          maxHeight: "calc(100dvh - 32px)",
          overflowY: "auto",
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const rect = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < rect.left ||
              event.clientX > rect.right ||
              event.clientY < rect.top ||
              event.clientY > rect.bottom
            ) {
              event.currentTarget.close();
            }
          }
        }}
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="write-to-us-title"
                className="font-display text-xl font-bold sm:text-2xl"
              >
                Write to Us
              </h2>
              <p
                id="write-to-us-description"
                className="mt-2 text-sm leading-6 text-[#565064]"
              >
                Share your questions or feedback using the Write to Radhakrishna inquiry form on ASKOXY.AI.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close Write to Us instructions"
              onClick={() => writeToUsDialogRef.current?.close()}
              className={`${focus} grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f3f0f8] text-xl hover:bg-[#e8e2f1]`}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-6 text-[#565064]">
            <li>
              Click <strong className="text-[#241b67]">Continue to Write to Us</strong>{" "}
              and register or log in to ASKOXY.AI, if required.
            </li>
            <li>
              In <strong className="text-[#241b67]">Write to Radhakrishna</strong>,
              select Jobs, Loans, Gold, Real Estate or Other.
            </li>
            <li>
              Enter your query and submit your message.
            </li>
          </ol>
          <a
            href="https://www.askoxy.ai/main/writetous?source=tvradhakrishna"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Continue to Write to Us (opens in a new tab)"
            className={`${focus} mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#241b67] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#3a2875]`}
          >
            Continue to Write to Us
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="mt-3 text-center text-xs leading-5 text-[#766e84]">
            You may need to register or log in first.
          </p>
        </div>
      </dialog>
      <InitiativeHeader active="home" />
      {ecosystemOpen && (
        <React.Suspense fallback={null}>
          <EcosystemModal
            isOpen={ecosystemOpen}
            onClose={() => setEcosystemOpen(false)}
          />
        </React.Suspense>
      )}
      <main>
        {/* =====================================================
            HERO
        ===================================================== */}
        <section
          id="about"
          aria-labelledby="hero-heading"
          className="relative overflow-hidden pt-[90px] text-white sm:pt-[100px]"
        >
          <div className="tvrk-container mx-auto grid items-center gap-6 pb-7 pt-6 sm:pb-9 sm:pt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-10 lg:pb-8 lg:pt-4 min-[1180px]:grid-cols-[minmax(0,1.55fr)_minmax(380px,.45fr)] min-[1180px]:gap-5 xl:gap-7">
            <div className="min-w-0 self-center">
              <p className="hero-kicker text-[9px] font-extrabold uppercase tracking-[0.18em] sm:text-[11px]">
                FinTech · BFSI · Artificial Intelligence
              </p>
              <h1
                id="hero-heading"
                className="ceo-gradient-heading hero-journey-gradient font-display mt-3.5 max-w-[760px] text-[clamp(1.875rem,4.5vw,4.075rem)] font-extrabold leading-[0.96] tracking-[-0.05em] sm:mt-4 sm:text-[clamp(2.375rem,4vw,3.475rem)] lg:mt-3"
              >
                <span className="block">Every Journey,</span>
                <span className="mt-1 block sm:mt-1.5">One AI Partner.</span>
              </h1>
              <p className="mt-5 max-w-[680px] text-[15px] font-semibold leading-7 text-white sm:mt-6 lg:mt-4 sm:text-[17px] lg:text-[18px]">
                From birth to legacy, we’re with you at every turn.
              </p>
              <p className="hero-copy mt-3 max-w-[640px] text-[13px] font-medium leading-6 sm:mt-3.5 sm:text-[15px] sm:leading-7">
                Jobs, Skills, Study Abroad, Gold &amp; Silver, AI, Funding, Real
                Estate and Loans for Education, Marriage &amp; Home.
              </p>
              <div className="mt-5 grid w-full max-w-[752px] items-stretch gap-6 sm:mt-6 md:max-w-[840px] md:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] md:gap-7 lg:gap-8 min-[1180px]:max-w-[1000px] min-[1180px]:gap-9">
                <LoansHeroCard />
                <span
                  aria-hidden="true"
                  className="block h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent md:hidden"
                />
                <span
                  aria-hidden="true"
                  className="hidden w-px self-stretch bg-gradient-to-b from-transparent via-white/25 to-transparent md:block"
                />
                <LendersInvestorsHeroCard />
              </div>
              {/* Walk-in Interview Hero Banner (borderless) */}
              <div className="hero-opportunity-placement mt-6 max-w-[752px] sm:mt-7 lg:mt-5">
                <OpportunityCards />
              </div>
              <div className="hero-action-grid mt-6 sm:mt-7 lg:mt-5">
                <External
                  href="https://us06web.zoom.us/j/83426047733?pwd=BKaIwjmah7iidb2s9F1bPK8uv9tMDg.1"
                  ariaLabel="Join daily Zoom session at 08:00 PM IST (opens in a new tab)"
                  className="hero-gloss-button hero-meet-button"
                  style={{
                    background: "linear-gradient(135deg, #dbeafe, #93c5fd)",
                    color: "#123b72",
                    border: "1px solid #60a5fa",
                    fontWeight: 700,
                  }}
                >
                  <span
                    className="hero-meet-icon"
                    aria-hidden="true"
                    style={{
                      background: "rgba(255,255,255,0.85)",
                      color: "#0b5cff",
                    }}
                  >
                    <ZoomIcon
                      className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]"
                      style={{ color: "#0b5cff" }}
                    />
                  </span>
                  <span
                    className="hero-meet-label"
                    style={{ color: "#123b72" }}
                  >
                    <span className="hero-meet-line1 block whitespace-nowrap font-bold">
                      Live Q&amp;A · Daily Zoom
                    </span>
                    <span
                      className="hero-meet-line2 block whitespace-nowrap font-extrabold"
                      style={{ color: "#0b5cff" }}
                    >
                      8:00 PM IST
                    </span>
                  </span>
                  <ArrowUpRight
                    className="hero-meet-arrow h-3.5 w-3.5 shrink-0"
                    style={{ color: "#1d4ed8" }}
                  />
                </External>
                <button
                  type="button"
                  onClick={() => writeToUsDialogRef.current?.showModal()}
                  aria-haspopup="dialog"
                  aria-controls="write-to-us-dialog"
                  className={`${focus} hero-gloss-button hero-gloss-peach`}
                >
                  <MailIcon />
                  <span>Write to Us</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </button>

                <External
                  href="https://youtu.be/INIuPOKQMrE"
                  ariaLabel="Watch Birth to Legacy Journey on YouTube (opens in a new tab)"
                  className="hero-gloss-button hero-gloss-purple hero-video-button"
                >
                  <span className="flex items-center justify-center gap-1.5">
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                    >
                      <path d="M6 3.5v13l10-6.5L6 3.5Z" />
                    </svg>
                    Watch Video
                  </span>
                </External>

                {/* <a
                  href={TOLL_FREE_TEL}
                  aria-label={`Call Toll Free Helpline ${TOLL_FREE_DISPLAY} (24/7 Available)`}
                  className={`${focus} hero-gloss-button hero-gloss-helpline`}
                  style={{
                    background:
                      "linear-gradient(135deg, #1b1248 0%, #291b68 50%, #352184 100%)",
                    border: "1px solid rgba(255, 216, 181, 0.45)",
                    color: "#ffffff",
                  }}
                >
                  <span className="flex items-center justify-center gap-1.5 sm:gap-2">
                    <span className="relative flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ffd5b1] to-[#ffaa64] text-[#241b67] shadow-sm">
                      <PhoneCall className="h-2.5 w-2.5 sm:h-3 sm:w-3 animate-pulse" />
                      <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-emerald-400 ring-1 ring-[#1b1248]" />
                    </span>
                    <span className="flex flex-col text-left leading-tight whitespace-nowrap">
                      <span className="flex items-center gap-1 text-[7.5px] sm:text-[8.5px] font-extrabold uppercase tracking-tight text-[#ffd5b1] whitespace-nowrap">
                        <span className="whitespace-nowrap">
                          Toll Free Helpline
                        </span>
                        <span className="h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                        <span className="text-[7px] sm:text-[7.5px] font-bold text-emerald-300 lowercase whitespace-nowrap">
                          24/7
                        </span>
                      </span>
                      <span className="font-mono text-[10.5px] sm:text-xs font-extrabold tracking-tight text-white whitespace-nowrap">
                        {TOLL_FREE_DISPLAY}
                      </span>
                    </span>
                  </span>
                </a> */}
              </div>
            </div>
            <div
              className="ceo-portrait-stage relative mx-auto flex w-full max-w-[490px] flex-col items-center justify-center self-center lg:mx-0 lg:justify-self-end"
              aria-label="CEO portrait"
            >
              {/* Subtle ambient lighting aura behind the portrait */}
              <div
                className="ceo-aura-anim pointer-events-none absolute inset-x-6 top-8 bottom-12 -z-0 rounded-full bg-gradient-to-tr from-[#7c3aed]/25 via-[#3b82f6]/20 to-[#f43f5e]/15 blur-3xl"
                aria-hidden="true"
              />

              {/* Gently floating portrait with slight breathing motion */}
              <div className="ceo-portrait-float relative z-10 flex w-full justify-center">
                <Portrait
                  key={portraitUrl}
                  src={portraitUrl}
                  className="ceo-portrait-image relative z-10 max-w-[345px] self-end drop-shadow-[0_16px_36px_rgba(10,5,40,0.35)] transition-transform duration-300 hover:scale-[1.015] sm:max-w-[400px] lg:max-w-[445px]"
                />
              </div>

              {/* Social logos displayed at the bottom of the right-side CEO image across all devices */}
              <div
                className="relative z-20 mt-3.5 flex items-center justify-center gap-2.5 sm:gap-3.5 pb-0 pt-1"
                role="group"
                aria-label="Connect with TV Radhakrishna on social media"
              >
                <External
                  href={WHATSAPP_CHANNEL_URL}
                  ariaLabel="Join TV Radhakrishna WhatsApp Channel"
                  className="hero-social-circle gloss-link transition-all duration-200 hover:scale-110 hover:border-[#25d366] hover:bg-[#25d366]/20"
                >
                  <WhatsAppIcon className="h-5 w-5 text-white" />
                  <span className="sr-only">WhatsApp Channel</span>
                </External>

                <External
                  href={INSTAGRAM_URL}
                  ariaLabel="Follow @tvradhakrishna on Instagram"
                  className="hero-social-circle gloss-link transition-all duration-200 hover:scale-110 hover:border-[#e1306c] hover:bg-[#e1306c]/20"
                >
                  <SocialIcon name="Instagram" className="h-5 w-5 text-white" />
                  <span className="sr-only">Instagram</span>
                </External>

                {heroSocials.map((item) => (
                  <External
                    key={item.name}
                    href={item.href}
                    ariaLabel={`Visit ${item.name} profile`}
                    className={`hero-social-circle gloss-link transition-all duration-200 hover:scale-110 ${item.hoverBorder || "hover:border-white"} ${item.hoverBg || "hover:bg-white/20"}`}
                  >
                    <SocialIcon name={item.name} className="h-5 w-5" />
                    <span className="sr-only">{item.name}</span>
                  </External>
                ))}
              </div>
            </div>
          </div>
        </section>
        {showBelowFold && (
          <>
        {/* =====================================================
            OXY COMPANY LOGOS (Scrolling Marquee)
        ===================================================== */}
        <section
          id="platforms"
          aria-label="OXY Group Companies"
          className="logo-strip relative z-10 scroll-mt-24 overflow-hidden bg-white border-y border-slate-100 py-4 sm:py-5 lg:py-6"
        >
          {/* Continuous scrolling marquee with increased width and height across all devices */}
          <div className="relative w-full overflow-hidden">
            {/* Elegant fade edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 lg:w-28 bg-gradient-to-r from-white via-white/80 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 lg:w-28 bg-gradient-to-l from-white via-white/80 to-transparent" />

            <div className="logo-marquee flex items-center py-1 sm:py-2">
              {[...brandPlatforms, ...brandPlatforms].map((item, index) => (
                <External
                  key={`${item.name}-${index}`}
                  href={item.href}
                  ariaLabel={`Visit ${item.name}`}
                  className="
                    mobile-logo-item
                    logo-link
                    group
                    flex
                    h-[118px]
                    w-[238px]
                    shrink-0
                    items-center
                    justify-center
                    overflow-visible
                    px-4
                    py-2
                    sm:h-[132px]
                    sm:w-[270px]
                    lg:h-[145px]
                    lg:w-[305px]
                    xl:h-[155px]
                    xl:w-[330px]
                  "
                >
                  <img
                    src={item.logo}
                    alt={item.name}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    className={`
                      ${item.desktopClass}
                      block
                      h-auto
                      max-h-[88px]
                      max-w-[210px]
                      object-contain
                      transition-transform
                      duration-300
                      ease-out
                      group-hover:scale-105
                      sm:max-h-[98px]
                      sm:max-w-[240px]
                      lg:max-h-[110px]
                      lg:max-w-[275px]
                      xl:max-h-[120px]
                      xl:max-w-[300px]
                    `}
                  />
                </External>
              ))}
            </div>
          </div>
        </section>

        <OxyLoansAnniversarySection />
        {/* =====================================================
            TVRK ECOSYSTEM BANNER
        ===================================================== */}
        <section
          aria-label="Rtn Radhakrishna Thatavarti — Empowering Every Journey"
          className="tvrk-banner-section perf-section bg-white"
        >
          <div className="tvrk-banner-frame">
            <img
              src={tvrk1280}
              srcSet={`${tvrk640} 640w, ${tvrk1280} 1280w, ${tvrk1920} 1920w`}
              sizes="(max-width: 639px) calc(100vw - 20px), (max-width: 1023px) calc(100vw - 48px), min(1720px, calc(100vw - 96px))"
              alt="Rtn Radhakrishna Thatavarti — CEO & Founder | tvradhakrishna.com — Empowering Every Journey across OXYLOANS, OXY FINSERV, ASKOXY, OXYGOLD, OXYBRICKS, OXYGLOBAL, Celeb Shield, AI MATE, and OXYJOURNEYS"
              width={1920}
              height={525}
              loading="lazy"
              decoding="async"
              className="tvrk-banner-image"
            />
          </div>
        </section>
        {/* =====================================================
            INSTAGRAM
        ===================================================== */}
        <section
          id="instagram"
          aria-labelledby="instagram-heading"
          className="scroll-mt-24 py-8 sm:py-12 lg:py-14"
        >
          <div className="tvrk-container mx-auto">
            <style>{`
              #instagram .ig-open-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-items:center}
              #instagram .ig-open-visual{min-width:0;position:relative;display:flex;align-items:center;justify-content:center;min-height:250px;overflow:visible;perspective:900px}
              #instagram .ig-open-visual img{max-height:430px;width:100%;object-fit:contain;transform-origin:50% 58%;transition:transform .75s cubic-bezier(.19,1,.22,1);will-change:transform}
              #instagram .ig-open-visual:hover img{transform:translate3d(0,-8px,0) scale(1.055) rotate(-1deg)}
              #instagram .ig-copy{min-width:0;padding:12px 0 18px}
              /* Light typography on the existing dark purple page background. */
              #instagram .ig-kicker{color:#ffd5ec}
              #instagram .ig-heading{color:#fff2fb;background:linear-gradient(105deg,#fff8ff 0%,#ffc0e6 32%,#ff91bd 57%,#ffffff 82%,#fff8ff 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
              #instagram .ig-description{color:rgba(255,255,255,.9)}
              #instagram .ig-description strong{color:#ffe0f1}
              /* Reveal is enabled only by JS after the section is observed. */
              #instagram.ig-motion-enabled .ig-open-visual img{opacity:0;transform:translate3d(-22px,24px,0) scale(.89) rotate(-3deg);transition:transform 1.1s cubic-bezier(.19,1,.22,1),opacity .85s ease}
              #instagram.ig-motion-enabled .ig-copy>*{opacity:0;transform:translate3d(16px,18px,0);transition:transform .8s cubic-bezier(.19,1,.22,1),opacity .7s ease}
              #instagram.ig-motion-enabled.ig-in-view .ig-open-visual img{opacity:1;transform:none}
              #instagram.ig-motion-enabled.ig-in-view .ig-copy>*{opacity:1;transform:none}
              #instagram.ig-motion-enabled.ig-in-view .ig-copy>*:nth-child(2){transition-delay:100ms}
              #instagram.ig-motion-enabled.ig-in-view .ig-copy>*:nth-child(3){transition-delay:180ms}
              #instagram.ig-motion-enabled.ig-in-view .ig-copy>*:nth-child(4){transition-delay:260ms}
              #instagram.ig-motion-enabled.ig-in-view .ig-open-visual:hover img{transform:translate3d(0,-8px,0) scale(1.055) rotate(-1deg)}
              @media(min-width:1024px){#instagram .ig-open-layout{grid-template-columns:minmax(0,1fr) minmax(0,.95fr);gap:clamp(24px,4vw,90px)}#instagram .ig-open-visual{min-height:390px}#instagram .ig-copy{padding:0}}
              @media(max-width:639px){#instagram .ig-open-layout{gap:0}#instagram .ig-open-visual{min-height:0}#instagram .ig-open-visual img{max-height:330px}#instagram .ig-copy{padding:4px 2px 14px}#instagram .ig-copy h2{font-size:clamp(1.7rem,7vw,2.2rem);line-height:1.12}#instagram .ig-copy p{line-height:1.7}#instagram .ig-copy .insta-follow-cta{width:100%;justify-content:center}}
              @media(prefers-reduced-motion:reduce){#instagram .ig-heading{animation:none!important}#instagram.ig-motion-enabled .ig-open-visual img,#instagram.ig-motion-enabled .ig-copy>*{opacity:1!important;transform:none!important;transition:none!important}#instagram .ig-open-visual:hover img{transform:none!important}}
            `}</style>
            <div className="ig-open-layout">
              <External
                href={INSTAGRAM_URL}
                ariaLabel="Open @tvradhakrishna on Instagram"
                className="ig-open-visual group"
              >
                <img
                  src={INSTAGRAM_CARD_IMAGE}
                  alt="@tvradhakrishna Instagram profile illustration"
                  width={500}
                  height={380}
                  loading="lazy"
                  decoding="async"
                />
              </External>
              <div className="ig-copy flex flex-col justify-center">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[linear-gradient(145deg,#833ab4,#e1306c,#f77737)] text-white">
                    <SocialIcon name="Instagram" className="h-4 w-4" />
                  </span>
                  <p className="ig-kicker text-[10px] font-extrabold uppercase tracking-[.12em] sm:text-xs">
                    Instagram · @tvradhakrishna
                  </p>
                </div>
                <h2
                  id="instagram-heading"
                  className="ig-heading font-display mt-4 max-w-xl text-[clamp(1.85rem,3.3vw,3.05rem)] font-extrabold leading-[1.12] tracking-[-.045em]"
                >
                  Connect. Discover. Stay inspired.
                </h2>
                <p className="ig-description mt-4 max-w-xl text-sm font-medium leading-7 sm:text-[15px]">
                  Explore practical ideas across AI, financial services,
                  technology, and entrepreneurial journeys. Follow{" "}
                  <strong>@tvradhakrishna</strong> on Instagram.
                </p>
                <External
                  href={INSTAGRAM_URL}
                  className="insta-follow-cta mt-6 inline-flex min-h-[50px] w-fit max-w-full items-center justify-center gap-3 rounded-xl px-6 py-3 text-sm font-extrabold text-white sm:text-[15px]"
                  ariaLabel="Follow @tvradhakrishna on Instagram"
                >
                  <SocialIcon name="Instagram" className="h-5 w-5" />
                  Follow on Instagram
                  <ArrowUpRight className="h-4 w-4" />
                </External>
              </div>
            </div>
          </div>
        </section>
        {/* =====================================================
            KNEEGPT SHOWCASE
        ===================================================== */}
        <section
          id="knee-gpt"
          aria-labelledby="knee-gpt-heading"
          className="perf-section scroll-mt-24 py-10 text-white sm:py-14 lg:py-16"
        >
          <div className="tvrk-container mx-auto">
            <div className="vision-panel overflow-hidden rounded-[28px] border border-white/15 bg-[radial-gradient(circle_at_top_right,rgba(127,211,200,0.16),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(132,100,236,0.22),transparent_50%),rgba(255,255,255,0.04)] p-5 sm:rounded-[34px] sm:p-8 lg:p-10 xl:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 xl:gap-14">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#7fd3c8]/35 bg-[#0b7a70]/25 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#9ff0e5] sm:text-[11px]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#5eead4] animate-pulse motion-reduce:animate-none"
                    />
                    <span>Healthcare AI · ASKOXY.AI</span>
                  </div>

                  <h2
                    id="knee-gpt-heading"
                    className="font-display mt-3.5 bg-[linear-gradient(100deg,#7fd3c8_0%,#ffffff_48%,#c9b6ff_100%)] bg-clip-text text-[clamp(2rem,5vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-transparent"
                  >
                    KneeGPT
                  </h2>

                  <p className="mt-2.5 text-base font-bold leading-snug text-white sm:text-xl">
                    A <span className="text-[#7fd3c8]">surgery legend</span>{" "}
                    meets an{" "}
                    <span className="text-[#c9b6ff]">AI visionary</span>. Two
                    worlds. One mission.
                  </p>

                  <p className="mt-3 max-w-2xl text-sm font-medium leading-6 text-white/80 sm:text-[15px] sm:leading-7">
                    Explore AI-powered knee health and robotic joint replacement
                    insights—built to make expert orthopedic knowledge clear,
                    accessible, and interactive.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#7fd3c8]/25 bg-white/[0.06] p-4 backdrop-blur-sm">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#7fd3c8]">
                        10,000+ Surgeries
                      </p>
                      <h3 className="font-display mt-1 text-sm font-bold text-white sm:text-base">
                        Dr. Kishore Karumuri
                      </h3>
                      <p className="mt-1 text-xs font-medium leading-5 text-white/75">
                        Trains surgeons in robotic joint replacement
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#c9b6ff]/25 bg-white/[0.06] p-4 backdrop-blur-sm">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#c9b6ff]">
                        ₹1,800+ Crore Disbursed
                      </p>
                      <h3 className="font-display mt-1 text-sm font-bold text-white sm:text-base">
                        Rtn. Radhakrishna Thatavarti
                      </h3>
                      <p className="mt-1 text-xs font-medium leading-5 text-white/75">
                        Founder &amp; CEO of OxyLoans and ASKOXY.AI
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href="/knee-gpt"
                      className={`${focus} inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7fd3c8] to-[#5eead4] px-6 py-3 text-sm font-extrabold text-[#12263a] shadow-[0_12px_28px_-10px_rgba(94,234,212,0.55)] transition duration-200 hover:-translate-y-0.5 hover:from-[#9ff0e5] hover:to-[#7fd3c8] sm:w-auto`}
                    >
                      <span>Explore KneeGPT Page</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </a>
                    <External
                      href="https://www.askoxy.ai/8f1ece7c-48b4-43bc-a99c-5a7407052d61/8f1ece7c-48b4-43bc-a99c-5a7407052d61/kneegpt"
                      ariaLabel="Chat with KneeGPT on ASKOXY.AI (opens in a new tab)"
                      className={`${focus} inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.08] px-6 py-3 text-sm font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.15] sm:w-auto`}
                    >
                      <span>Chat with KneeGPT</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </External>
                  </div>

                  <p className="mt-3 text-[11px] font-medium text-white/65 sm:text-xs">
                    For education only. Not a substitute for medical advice.
                  </p>
                </div>

                <a
                  href="/knee-gpt"
                  aria-label="Open KneeGPT page to watch reel and start chatting"
                  className={`${focus} group relative block overflow-hidden rounded-[24px] border border-white/20 bg-[linear-gradient(155deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.04)_100%)] p-5 shadow-[0_24px_50px_-20px_rgba(10,6,36,0.65)] transition duration-300 hover:-translate-y-1 hover:border-[#7fd3c8]/50 sm:p-6`}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#16a596,#5b3cc4)] text-sm font-extrabold text-white shadow-md">
                        KG
                      </span>
                      <div>
                        <p className="text-sm font-extrabold text-white">
                          KneeGPT Assistant
                        </p>
                        <p className="text-[11px] font-medium text-[#9ff0e5]">
                          Interactive Knee Health Guide
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#7fd3c8]/35 bg-[#0b7a70]/35 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#9ff0e5]">
                      Live
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {[
                      "What is robotic joint replacement surgery?",
                      "How does recovery work after knee replacement?",
                      "Key questions to ask an orthopedic specialist",
                    ].map((prompt) => (
                      <div
                        key={prompt}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs font-semibold text-white/90 transition group-hover:border-white/20 group-hover:bg-white/[0.1] sm:text-[13px]"
                      >
                        <span className="min-w-0 truncate">{prompt}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#7fd3c8]" />
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-[#1b2f6b]/90 px-4 py-3 text-xs font-extrabold text-white transition group-hover:bg-[#13224f] sm:text-sm">
                    <span>Watch Reel &amp; Start Chat</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* =====================================================
            VISIT PLATFORMS
        ===================================================== */}
        <section
          id="visit-platforms"
          aria-labelledby="visit-platforms-heading"
          className="perf-section scroll-mt-24 pb-10 pt-2 sm:pb-14 sm:pt-4 lg:pb-16"
        >
          <div className="tvrk-container mx-auto">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/[0.78] sm:text-xs">
                  Explore ASKOXY.AI
                </p>
                <h2
                  id="visit-platforms-heading"
                  className="font-display mt-2.5 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-[2.55rem] lg:text-[2.8rem]"
                >
                  Visit My Platforms
                </h2>
              </div>
              <p className="max-w-xl text-sm font-semibold leading-6 text-white/[0.82] sm:text-right sm:text-[15px] sm:leading-7">
                Explore journeys, blogs, jobs and the latest OXY News.
              </p>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4 lg:gap-6">
              {visitPlatforms.map((item) => (
                <External
                  key={item.name}
                  href={item.href}
                  ariaLabel={`Visit ${item.name}`}
                  className="platform-visual gloss-tile group block min-w-0"
                >
                  <div className="flex aspect-[5/3] w-full items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={500}
                      height={300}
                      loading="lazy"
                      decoding="async"
                      className="block h-full w-full rounded-[18px] object-contain transition duration-300 ease-out group-hover:-translate-y-1 sm:rounded-[22px]"
                    />
                  </div>
                </External>
              ))}
            </div>
          </div>
        </section>
        {/* =====================================================
            ECOSYSTEM
        ===================================================== */}
        <section
          id="ecosystem"
          aria-labelledby="ecosystem-heading"
          className="perf-section scroll-mt-24 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
        >
          <div className="tvrk-container mx-auto">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] lg:items-end">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/[0.76] sm:text-xs">
                  Our ecosystem
                </p>
                <h2
                  id="ecosystem-heading"
                  className="font-display mt-3 max-w-xl text-[2rem] font-bold leading-[1.08] tracking-[-0.045em] text-white sm:text-[2.75rem]"
                >
                  Building across AI, lending & financial platforms.
                </h2>
              </div>
              <p className="max-w-2xl text-sm font-semibold leading-7 text-white/[0.78] sm:text-[15px] lg:justify-self-end lg:text-right">
                Discover connected work across lending, financial services,
                regulatory intelligence, insurance, and AI.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {ecosystemPlatforms.map((item, index) => (
                <External
                  key={item.href}
                  href={item.href}
                  className="glass-card gloss-tile group flex min-h-[235px] min-w-0 flex-col rounded-[26px] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(47,35,111,.13)] sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-full border border-white/[0.6] bg-white/[0.46] px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.13em] text-[#654782] backdrop-blur">
                      {item.eyebrow}
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/[0.65] bg-white/[0.44] text-[#5a3b87] backdrop-blur transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-[#211b67] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  {item.logo ? (
                    <div className="mt-7 flex h-14 w-fit items-center rounded-[16px] bg-white px-3">
                      <img
                        src={item.logo}
                        alt={`${item.name} logo`}
                        width={190}
                        height={44}
                        loading="lazy"
                        decoding="async"
                        className="max-h-11 w-auto max-w-[190px] object-contain"
                      />
                    </div>
                  ) : (
                    <h3 className="font-display mt-7 text-lg font-bold leading-6 tracking-[-0.025em] text-[#2b2150] sm:text-xl">
                      {item.name}
                    </h3>
                  )}
                  <p className="dark-body mt-3 text-sm font-medium leading-6">
                    {item.description}
                  </p>
                  <div className="mt-auto flex items-end justify-end gap-3 pt-7">
                    <span className="font-display dark-muted text-[11px] font-bold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </External>
              ))}
            </div>
          </div>
        </section>
        <React.Suspense
          fallback={<div className="min-h-[380px] w-full" aria-hidden="true" />}
        >
          <FourPSection />
        </React.Suspense>
        {/* =====================================================
            VISION
        ===================================================== */}
        <section
          id="vision"
          aria-labelledby="vision-heading"
          className="perf-section scroll-mt-24 pb-16 pt-14 text-white sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
        >
          <div className="vision-panel tvrk-container mx-auto overflow-hidden rounded-[30px] p-5 sm:rounded-[34px] sm:p-8 lg:p-10 xl:p-12">
            <div className="grid gap-9 lg:grid-cols-[minmax(0,.88fr)_minmax(0,1.12fr)] lg:items-center lg:gap-14 xl:gap-16">
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#e6d8f6] sm:text-xs">
                  Vision & AI
                </p>
                <h2
                  id="vision-heading"
                  className="font-display mt-3 max-w-xl text-[clamp(2.15rem,6vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.05em] text-white"
                >
                  Making AI useful.
                  <span className="mt-1 block text-[#ffc09f]">
                    Creating opportunities.
                  </span>
                </h2>
                <p className="mt-5 max-w-xl text-sm font-medium leading-7 text-white/[0.84] sm:text-[15px]">
                  Our ecosystem brings together finance, technology, and
                  artificial intelligence. The focus is simple: make information
                  easier to understand, simplify everyday work, and help people
                  explore new opportunities.
                </p>
                <p className="mt-4 max-w-xl text-sm font-medium leading-7 text-white/[0.72] sm:text-[15px]">
                  Across connected platforms, we are exploring practical ways to
                  apply AI to banking, financial services, insurance,
                  regulation, and business workflows.
                </p>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  {
                    number: "01",
                    title: "AI for everyday work",
                    text: "Use AI to answer questions, organize information, and support everyday business tasks.",
                  },
                  {
                    number: "02",
                    title: "A focus on financial services",
                    text: "Discover work around BFSI AI, insurance knowledge, and access to RBI regulatory information.",
                  },
                  {
                    number: "03",
                    title: "Building for Bharat",
                    text: "Develop useful AI experiences shaped by local needs, practical adoption, and people at the center.",
                  },
                ].map((item) => (
                  <article
                    key={item.title}
                    className="vision-card gloss-tile group flex items-start gap-4 rounded-[22px] p-[18px] transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.13] sm:p-5 lg:p-6"
                  >
                    <span className="font-display grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border border-white/[0.1] bg-white/[0.09] text-[11px] font-extrabold text-[#ffc09f]">
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold leading-6 text-white sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium leading-6 text-white/[0.72]">
                        {item.text}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* =====================================================
            JOIN / EARN / LEARN
        ===================================================== */}
        <section
          id="join-earn-learn"
          aria-labelledby="join-earn-learn-heading"
          className="perf-section relative scroll-mt-24 py-3 sm:py-4 lg:py-5"
        >
          <div className="tvrk-container mx-auto">
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="join-earn-learn-heading"
                className="font-display text-[clamp(1.9rem,5vw,3.5rem)] font-extrabold leading-[1] tracking-[-0.05em]"
              >
                <span className="text-[#d96b4f]">#JOIN</span>{" "}
                <span className="text-[#211b4b]">#EARN</span>{" "}
                <span className="text-[#5b3d83]">#LEARN</span>
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-[13px] font-semibold leading-5 text-[#463e56] sm:text-sm sm:leading-6 lg:text-[15px]">
                Learn with AI, build meaningful partnerships and grow through a
                connected ecosystem of people, ideas and opportunities.
              </p>
            </div>
            <div className="mt-3 sm:mt-4 lg:mt-5">
              {/* AI Co-Founder */}
              <article className="grid items-center gap-2 sm:gap-3 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-5 xl:gap-7">
                <div className="order-1 min-w-0 text-center lg:order-1 lg:text-left">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#c95e43] sm:text-[11px]">
                    #01
                  </p>
                  <h3 className="font-display mt-1.5 text-[clamp(1.65rem,4vw,2.85rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-[#211b4b]">
                    Join as{" "}
                    <span className="text-[#d96b4f]">AI Co-Founder</span>
                  </h3>
                  <p className="mx-auto mt-2 max-w-[560px] text-[13px] font-semibold leading-5 text-[#4c445b] sm:text-sm sm:leading-6 lg:mx-0 lg:text-[15px]">
                    Learn, collaborate and grow with AI-powered knowledge,
                    practical innovation and real-world opportunities.
                  </p>
                  <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 lg:justify-start">
                    {["Learn", "Collaborate", "Build"].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#5b3d83]/25 bg-white/45 px-3.5 py-1.5 text-[10px] font-extrabold text-[#35285f] backdrop-blur-sm sm:text-[11px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="order-2 hidden justify-center lg:order-2 lg:flex lg:justify-end">
                  <img
                    src={aicofounderImg}
                    alt="AI Co-Founder collaboration ecosystem"
                    width={565}
                    height={402}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full max-w-[330px] object-contain sm:max-w-[410px] md:max-w-[450px] lg:max-w-[520px] xl:max-w-[565px]"
                  />
                </div>
              </article>
              {/* Desktop connector */}
              <div className="-my-1 hidden justify-center lg:flex xl:-my-2">
                <img
                  src={arrow1_640}
                  alt=""
                  aria-hidden="true"
                  width={640}
                  height={198}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-[66%] max-w-[920px] object-contain opacity-95 xl:w-[70%]"
                />
              </div>
              {/* Mobile / tablet visual flow: AI image -> arrow PNG -> Partner image */}
              <div className="mt-3 flex flex-col items-center lg:hidden sm:mt-4">
                <img
                  src={aicofounderImg}
                  alt="AI Co-Founder collaboration ecosystem"
                  width={565}
                  height={402}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full max-w-[330px] object-contain sm:max-w-[390px] md:max-w-[430px]"
                />
                <img
                  src={arrow1_480}
                  alt=""
                  aria-hidden="true"
                  width={480}
                  height={149}
                  loading="lazy"
                  decoding="async"
                  className="-my-1 block h-auto w-[86%] max-w-[360px] object-contain opacity-95 sm:w-[78%] sm:max-w-[410px] md:w-[72%]"
                />
                <img
                  src={partnerImg}
                  alt="Partner collaboration and growth ecosystem"
                  width={565}
                  height={402}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full max-w-[330px] object-contain sm:max-w-[390px] md:max-w-[430px]"
                />
              </div>
              {/* Partner */}
              <article className="grid items-center gap-2 sm:gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-5 xl:gap-7">
                <div className="hidden justify-center lg:flex lg:justify-start">
                  <img
                    src={partnerImg}
                    alt="Partner collaboration and growth ecosystem"
                    width={565}
                    height={402}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full max-w-[330px] object-contain sm:max-w-[410px] md:max-w-[450px] lg:max-w-[520px] xl:max-w-[565px]"
                  />
                </div>
                <div className="mt-2 min-w-0 text-center sm:mt-3 lg:mt-0 lg:text-left">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#5b3d83] sm:text-[11px]">
                    #02
                  </p>
                  <h3 className="font-display mt-1.5 text-[clamp(1.65rem,4vw,2.85rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-[#211b4b]">
                    Join as <span className="text-[#5b3d83]">Partner</span>
                  </h3>
                  <p className="mx-auto mt-2 max-w-[560px] text-[13px] font-semibold leading-5 text-[#4c445b] sm:text-sm sm:leading-6 lg:mx-0 lg:text-[15px]">
                    Build partnerships, expand your network and unlock new
                    business and earning opportunities across the ecosystem.
                  </p>
                  <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 lg:justify-start">
                    {["Partner", "Connect", "Earn"].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#5b3d83]/25 bg-white/45 px-3.5 py-1.5 text-[10px] font-extrabold text-[#35285f] backdrop-blur-sm sm:text-[11px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* =====================================================
            CONTACT
        ===================================================== */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="perf-section scroll-mt-24 border-t border-white/[0.12] py-12 text-white sm:py-14 lg:py-16"
        >
          <div className="tvrk-container mx-auto">
            <div className="mx-auto grid max-w-[1120px] items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(220px,.62fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
              <div className="flex justify-center lg:justify-start">
                <img
                  src={OFFICE_IMAGE}
                  alt="Miyapur office location illustration"
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full max-w-[210px] object-contain sm:max-w-[245px] lg:max-w-[270px] xl:max-w-[285px]"
                />
              </div>
              <div className="min-w-0 text-center lg:text-left">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.20em] text-white/[0.60] sm:text-[11px]">
                  Office Address
                </p>
                <h2
                  id="contact-heading"
                  className="font-display mt-3 text-[2rem] font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-[2.35rem] lg:text-[2.7rem]"
                >
                  Visit us in Hyderabad
                </h2>
                <p className="mx-auto mt-4 max-w-[720px] text-[14px] font-semibold leading-7 text-white/[0.82] sm:text-[15px] sm:leading-8 lg:mx-0 lg:max-w-[650px]">
                  {OFFICE_ADDRESS}
                </p>
                <div className="mt-5 flex flex-col items-center gap-2.5 sm:flex-row sm:flex-wrap lg:items-start">
                  <a
                    href={TOLL_FREE_TEL}
                    aria-label={`Call Toll Free Helpline ${TOLL_FREE_DISPLAY} — 24/7, 365 Days Available`}
                    className={`group inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full border border-[#ffd8b5]/50 bg-gradient-to-r from-[#ffd8b5] to-[#ffbe85] px-3.5 py-1.5 text-[11px] font-extrabold text-[#211b67] shadow-[0_8px_18px_rgba(255,180,100,.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-white sm:text-xs ${focus}`}
                  >
                    <PhoneCallIcon className="h-3.5 w-3.5 text-[#211b67]" />
                    <span>Toll Free: {TOLL_FREE_DISPLAY}</span>
                    <span className="rounded-full bg-[#211b67]/15 px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#211b67]">
                      24/7 · 365 Days
                    </span>
                  </a>
                  <a
                    href={OFFICE_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open office address in Google Maps"
                    className={`group inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full border border-white/[0.22] bg-white px-4 py-1.5 text-[11px] font-extrabold text-[#211b67] shadow-[0_8px_18px_rgba(15,10,50,.10)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#fff8f4] sm:text-xs ${focus}`}
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  {/* <a
                    href={WALKIN_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Walk-In Interview location for Nov 13 & 14 in Google Maps"
                    className={`group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-pink-200/45 bg-gradient-to-r from-pink-500/25 to-violet-500/25 px-5 py-2.5 text-[12px] font-extrabold text-white shadow-[0_10px_24px_rgba(15,10,50,.10)] transition duration-200 hover:-translate-y-0.5 hover:border-pink-200/75 hover:from-pink-500/40 hover:to-violet-500/40 sm:text-[13px] ${focus}`}
                  >
                    <MapPinIcon className="h-4 w-4 text-pink-200" />
                    <span>Walk-In Map (Nov 13 &amp; 14)</span>
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a> */}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    aria-label={`Email ${CONTACT_EMAIL}`}
                    className={`group inline-flex min-h-[36px] max-w-full items-center justify-center gap-2 rounded-full border border-white/[0.20] bg-white/[0.08] px-4 py-1.5 text-[11px] font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/[0.38] hover:bg-white/[0.14] sm:text-xs ${focus}`}
                  >
                    <MailIcon className="h-4 w-4 shrink-0" />
                    <span className="break-all">{CONTACT_EMAIL}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
          </>
        )}
      </main>
      {/* =====================================================
          FOOTER
      ===================================================== */}
      {showBelowFold && (
      <footer className="border-t border-white/[0.12] bg-transparent py-8 text-white">
        <div className="tvrk-container mx-auto space-y-5 text-center">
          <nav aria-label="OXY Ecosystem and Platform Links">
            <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-5">
              {footerEcosystemLinks.map((item) => (
                <li key={item.href}>
                  <External
                    href={item.href}
                    className="inline-block text-[11px] font-medium leading-5 text-white/[0.76] transition-colors duration-150 hover:text-white sm:text-xs"
                  >
                    {item.label}
                  </External>
                </li>
              ))}
            </ul>
          </nav>

          {/* TOLL FREE HELPLINE SUPPORT IN FOOTER */}
          {/* <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-sm sm:flex-row sm:p-5">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ffd5b1] to-[#ffaa64] text-[#241b67] shadow-sm">
                <PhoneCall className="h-5 w-5 animate-pulse" />
                <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#241b67]" />
              </span>
              <div>
                <div className="flex items-center justify-center gap-2 sm:justify-start">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#ffd5b1]">
                    Toll Free Helpline
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 text-[9px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    24/7 Active
                  </span>
                </div>
                <a
                  href={TOLL_FREE_TEL}
                  aria-label={`Call Toll Free Number ${TOLL_FREE_DISPLAY}`}
                  className="mt-0.5 block font-mono text-base font-extrabold tracking-wide text-white transition hover:text-[#ffd5b1] sm:text-lg"
                >
                  {TOLL_FREE_DISPLAY}
                </a>
                <p className="text-[11px] font-medium text-white/75">
                  24/7 · 365 Days Available
                </p>
              </div>
            </div>
            <a
              href={TOLL_FREE_TEL}
              aria-label={`Call Toll Free Number ${TOLL_FREE_DISPLAY}`}
              className={`${focus} inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ffd8b5] to-[#ffbe85] px-5 py-2.5 text-xs font-extrabold text-[#241b67] shadow-sm transition-all hover:scale-105 hover:bg-white active:scale-95`}
            >
              <Phone className="h-4 w-4" /> Call Helpline Now
            </a>
          </div> */}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label="Connect on social media"
            >
              {footerSocials.map((item) => (
                <External
                  key={item.name}
                  href={item.href}
                  ariaLabel={`Visit ${item.name}`}
                  className={`grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition-all duration-200 hover:scale-110 ${item.hoverBorder} ${item.hoverBg} hover:text-white active:scale-95`}
                >
                  {item.name === "WhatsApp" ? (
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                  ) : (
                    <SocialIcon name={item.name} className="h-3.5 w-3.5" />
                  )}
                  <span className="sr-only">{item.name}</span>
                </External>
              ))}
            </div>
            <span className="text-white/30" aria-hidden="true">
              •
            </span>
            {/* <a
              href={TOLL_FREE_TEL}
              aria-label={`Call Toll Free Helpline ${TOLL_FREE_DISPLAY} — 24/7 Available`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd8b5]/35 bg-[#ffd8b5]/10 px-3 py-1 text-[11px] font-semibold leading-4 text-[#ffd8b5] transition-colors duration-150 hover:border-[#ffd8b5]/60 hover:bg-[#ffd8b5]/20 hover:text-white sm:text-xs"
            >
              <PhoneCall className="h-3 w-3 shrink-0" />
              <span>Toll Free: {TOLL_FREE_DISPLAY}</span>
              <span className="text-[10px] font-bold text-emerald-300">
                24/7
              </span>
            </a>
            <span className="text-white/30" aria-hidden="true">
              •
            </span> */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium leading-5 text-white/[0.76] transition-colors duration-150 hover:text-white sm:text-xs"
              title="Scroll to top of page"
              aria-label="Scroll to top of page"
            >
              <ArrowUpIcon className="h-3 w-3" /> Back to Top
            </button>
          </div>

          <div className="flex items-center justify-center gap-2">
            <p className="text-[11px] font-medium leading-5 text-white/[0.72]">
              © {new Date().getFullYear()} Radhakrishna T. All rights reserved.
            </p>
            <External
              href={HIDDEN_DRIVE_URL}
              ariaLabel="Open shared Drive file"
              className="group grid h-5 w-5 shrink-0 place-items-center rounded-full opacity-[0.16] transition hover:opacity-60 focus:opacity-100"
            >
              <span
                aria-hidden="true"
                className="block h-[3px] w-[3px] rounded-full bg-white"
              />
            </External>
          </div>
        </div>
      </footer>
      )}
      <a
        href="/wearehiring"
        aria-label="Explore career opportunities at TVRadhakrishna"
        title="We're hiring"
        className={`${focus} fixed bottom-5 left-4 z-40 block w-32 transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-6 sm:left-6 sm:w-48`}
      >
        <img
          src={hiringFab160}
          srcSet={`${hiringFab160} 160w, ${hiringFab360} 360w`}
          sizes="(max-width: 639px) 128px, 192px"
          alt="We're hiring — explore open positions"
          width={160}
          height={50}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </a>
      <FloatingSupportWidget
        onWriteToUs={() => writeToUsDialogRef.current?.showModal()}
      />
    </div>
  );
}