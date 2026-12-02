import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  BadgeIndianRupee,
  Banknote,
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  Gem,
  HandCoins,
  Landmark,
  Network,
  Rocket,
  ShieldCheck,
  TrendingUp,
  UserRound,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";

interface LenderInvestorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PartnerType = { title: string; copy: string; icon: LucideIcon };

const LENDER_REGISTER_URL = "https://www.user.oxyloans.com/register";

const lendingTypes: PartnerType[] = [
  { title: "Individual Lenders", copy: "Eligible individuals lending through the OxyLoans P2P platform.", icon: UserRound },
  { title: "HNI Lenders", copy: "High-net-worth individuals lending larger amounts across loans.", icon: Gem },
  { title: "Corporate Lenders", copy: "Companies deploying surplus treasury funds into structured lending.", icon: Building2 },
  { title: "Banks", copy: "Banking partners supporting eligible retail and business requirements.", icon: Landmark },
  { title: "NBFCs", copy: "Non-banking finance companies seeking lending partnerships.", icon: Banknote },
  { title: "Institutional Lenders", copy: "Funds and institutions deploying capital through structured routes.", icon: BriefcaseBusiness },
];

const investorTypes: PartnerType[] = [
  { title: "Angel Investors", copy: "Early-stage investors backing promising founders and ideas.", icon: HandCoins },
  { title: "Venture Capital", copy: "VC firms funding scalable, technology-led businesses.", icon: TrendingUp },
  { title: "Private Equity", copy: "PE firms investing in established, growing businesses.", icon: CircleDollarSign },
  { title: "Family Offices", copy: "Family-managed capital seeking long-term opportunities.", icon: UsersRound },
  { title: "Strategic Investors", copy: "Industry partners bringing capital, expertise and market access.", icon: Network },
  { title: "Corporate Venture Capital", copy: "Corporate investment arms backing aligned startups.", icon: Rocket },
];

export default function LenderInvestorModal({ isOpen, onClose }: LenderInvestorModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (isOpen && event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    },
    [isOpen, onClose],
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(timer);
    };
  }, [handleKeyDown, isOpen]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] grid place-items-center p-2 font-['Manrope','Inter',system-ui,sans-serif] sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lender-investor-modal-title"
    >
      {/* Only keyframes here — Tailwind cannot create @keyframes from className */}
      <style>{`
        @keyframes lim-fade{from{opacity:0}to{opacity:1}}
        @keyframes lim-in{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
      `}</style>

      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lender and investor options"
        className="absolute inset-0 h-full w-full cursor-pointer border-0 bg-[#111827]/65 animate-[lim-fade_.22s_ease-out] motion-reduce:animate-none"
      />

      {/* Card */}
      <section className="relative z-[1] flex max-h-[96dvh] w-full max-w-[1180px] flex-col overflow-hidden rounded-[20px] border border-[#dcdff0] bg-white text-[#1f2942] shadow-[0_32px_100px_rgba(15,23,42,.34)] animate-[lim-in_.3s_cubic-bezier(.2,.8,.2,1)] motion-reduce:animate-none sm:rounded-[26px]">
        {/* Header — light filled */}
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#dfe3ec] bg-[#eef1f6] px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[13px] border border-[#d5d9e6] bg-white text-[#3b2f8f] shadow-[0_6px_16px_rgba(40,45,90,.1)] sm:h-11 sm:w-11">
              <BadgeIndianRupee className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="hidden text-[10px] font-extrabold uppercase tracking-[.11em] text-[#4b5578] sm:block">
                Capital partners across the OXY ecosystem
              </p>
              <h2
                id="lender-investor-modal-title"
                className="font-['Sora','Segoe_UI',sans-serif] text-base font-extrabold leading-tight tracking-[-.02em] text-[#172033] sm:text-[22px]"
              >
                Lend or invest with us
              </h2>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close lender and investor options"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-[13px] border border-[#d5d9e6] bg-white text-[#44506a] transition duration-150 hover:border-[#b9b0f0] hover:bg-[#f3f0ff] hover:text-[#3b2f8f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b2f8f]"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
            <PartnerGroup
              number="01"
              eyebrow="Lending partners"
              title="Provide capital for eligible loans"
              items={lendingTypes}
              accent="teal"
            />
            <PartnerGroup
              number="02"
              eyebrow="Investment partners"
              title="Back businesses and growth opportunities"
              items={investorTypes}
              accent="lavender"
            />
          </div>

          {/* CTA band */}
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#e0dcf5] bg-[linear-gradient(120deg,#f4f1ff,#ffffff_55%,#ecfaff)] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ebe6ff] text-[#4a3cb8]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#211a4e] sm:text-base">
                  ₹500 to ₹500 Crore opportunities
                </h3>
                <p className="mt-0.5 text-[11px] font-bold text-[#69647c] sm:text-xs">
                  Earn up to 1.75% monthly or up to 24% yearly.
                </p>
              </div>
            </div>
            <a
              href={LENDER_REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Start lending or investing (opens in a new tab)"
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-[#c9b6ff] px-5 py-2 text-xs font-extrabold text-[#1d1550] no-underline shadow-[0_4px_0_#9b84e8,0_8px_18px_rgba(45,35,98,.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d9ccff] hover:shadow-[0_6px_0_#9b84e8,0_12px_22px_rgba(45,35,98,.22)] active:translate-y-[3px] active:shadow-[0_1px_0_#9b84e8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b2f8f]"
            >
              Start Lend / Invest <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}

type PartnerGroupProps = {
  number: string;
  eyebrow: string;
  title: string;
  items: PartnerType[];
  accent: "teal" | "lavender";
};

function PartnerGroup({ number, eyebrow, title, items, accent }: PartnerGroupProps) {
  const theme =
    accent === "teal"
      ? {
          badge: "border-[#bfe6df] bg-[#e6f8f4] text-[#14796f]",
          eyebrow: "text-[#14796f]",
          line: "from-[#4fcdbc] to-[#89e8ff]",
          icon: "bg-[#e0f6f2] text-[#14796f] group-hover:bg-[#14796f] group-hover:text-white",
          hover: "hover:border-[#9fdcd2]",
        }
      : {
          badge: "border-[#d9d3fa] bg-[#f0edff] text-[#4a3cb8]",
          eyebrow: "text-[#4a3cb8]",
          line: "from-[#8c77ee] to-[#ff9ecd]",
          icon: "bg-[#eeeaff] text-[#4a3cb8] group-hover:bg-[#4a3cb8] group-hover:text-white",
          hover: "hover:border-[#c3b8f3]",
        };

  return (
    <section>
      <div className="mb-3 flex items-center gap-3">
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-[11px] border text-[10px] font-black ${theme.badge}`}>
          {number}
        </span>
        <div className="min-w-0">
          <p className={`text-[10px] font-extrabold uppercase tracking-[.1em] ${theme.eyebrow}`}>{eyebrow}</p>
          <h3 className="text-sm font-extrabold leading-tight text-[#1f2942] sm:text-base">{title}</h3>
        </div>
        <span aria-hidden="true" className={`h-px min-w-8 flex-1 bg-gradient-to-r opacity-50 ${theme.line}`} />
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {items.map(({ title: itemTitle, copy, icon: Icon }) => (
          <article
            key={itemTitle}
            tabIndex={0}
            className={`group flex min-h-[84px] gap-3 rounded-2xl border border-[#e4e6f0] bg-[#fafbff] p-3 shadow-[0_5px_12px_rgba(45,48,97,.06)] transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_24px_rgba(45,48,97,.13)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a3cb8] ${theme.hover}`}
          >
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition duration-200 ${theme.icon}`}>
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0">
              <h4 className="text-[13px] font-extrabold text-[#26304a]">{itemTitle}</h4>
              <p className="mt-1 text-[11px] leading-[1.5] text-[#6f7890]">{copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}