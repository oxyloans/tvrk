import { Component, lazy, Suspense, useEffect, useRef } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
const CEOLandingPage = lazy(() => import("./CEOLandingPage"));
const OxyFoundationPage = lazy(() => import("./OxyFoundationPage"));
const BridgitalNationPage = lazy(() => import("./BridgitalNationPage"));
const CertificatesPage = lazy(() => import("./CertificatesPage"));
const HISFF2027Page = lazy(() => import("./HISFF2027Page"));
const ZoomMeetSection = lazy(() => import("./GoogleMeetSection"));
const OxyLinksPage = lazy(() => import("./OxyLinksPage"));
const HiringPage = lazy(() => import("./wearehiring"));
const BankPartnershipProposal = lazy(() => import("./BankPartnershipProposal"));
const SellYourOldGoldPage = lazy(() => import("./SellYourOldGoldPage"));
const SocialMediaPage = lazy(() => import("./SocialMediaPage"));
const KneeGpt = lazy(() => import("./KneeGpt"));

function PageLoader() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#241b67] bg-[radial-gradient(circle_at_center,rgba(255,216,181,0.12)_0%,rgba(36,27,103,0)_60%)] px-6 text-white"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute h-24 w-24 animate-pulse rounded-full bg-[#ffd8b5]/20 blur-xl motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="h-20 w-20 animate-spin rounded-full border-[3px] border-white/15 border-t-[#ffd8b5] border-r-[#ffd8b5]/50 motion-reduce:animate-none"
        />
        <div className="absolute flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#FCFBFB] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.28)] ring-2 ring-white/20">
          <img
            src="/favicon.svg"
            alt=""
            width={44}
            height={44}
            loading="eager"
            decoding="sync"
            aria-hidden="true"
            className="h-full w-full rounded-full object-contain"
          />
        </div>
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[#ffd8b5]">
        Loading
        <span
          aria-hidden="true"
          className="inline-block w-4 text-left animate-pulse motion-reduce:animate-none"
        >
          ...
        </span>
      </p>
      {/* <p className="mt-1.5 text-[11px] font-medium text-white/70">
        Preparing your experience
      </p> */}
      <div
        aria-hidden="true"
        className="mt-4 h-1 w-36 overflow-hidden rounded-full bg-white/15"
      >
        <div className="h-full w-1/2 animate-[loader-slide_1.3s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-[#ffd8b5]/40 via-[#ffd8b5] to-[#ffd8b5]/40 motion-reduce:w-full motion-reduce:animate-none" />
      </div>
    </div>
  );
}
class PageErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    console.error("Page rendering failed:", error);
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 text-slate-900">
        <div
          role="alert"
          className="w-full max-w-md rounded-2xl border border-violet-100 bg-white p-6 text-center shadow-lg sm:p-8"
        >
          <h1 className="text-xl font-bold">Unable to load this page</h1>
          <p className="mt-3 text-sm text-slate-600">
            Please reload the page or return to the home page.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl bg-[#241b67] px-5 py-3 font-bold text-white"
            >
              Reload page
            </button>
            <a
              href="/"
              className="rounded-xl border border-violet-200 px-5 py-3 font-bold text-[#241b67]"
            >
              Go home
            </a>
          </div>
        </div>
      </main>
    );
  }
}
const GA_MEASUREMENT_ID = "G-NJXNYGP1EZ";
const UTM_STORAGE_KEY = "tvrk_utm_params";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];
const PAGE_TITLES = {
  "/": "Radhakrishna T | CEO & Co-Founder",
  "/hiring": "We Are Hiring | ASKOXY.AI",
  "/wearehiring": "We Are Hiring | ASKOXY.AI",
  "/oxy-foundation": "OXY Foundation | Radhakrishna T",
  "/bridgital-nation": "Bridgital Nation | Radhakrishna T",
  "/certificates": "Certificates | Radhakrishna T",
  "/links": "OXY Links & Jobs",
  "/zoommeet": "Daily Zoom Meeting",
  "/hisff-2027": "HISFF 2027 | Radhakrishna T",
  "/hisff": "HISFF 2027 | Radhakrishna T",
  "/sell-your-old-gold": "Sell Your Old Gold | oxyGold.ai",
  "/sell-old-gold": "Sell Your Old Gold | oxyGold.ai",
  "/smlinks": "Social Media | Radhakrishna T",
  "/sm-links": "Social Media | Radhakrishna T",
  "/bank-proposal": "Bank Partnership Proposal | Radhakrishna T",
};
function readUtmParams(search) {
  const params = new URLSearchParams(search);
  const incoming = {};
  for (const key of UTM_KEYS) {
    const val = params.get(key)?.trim();
    if (val) incoming[key] = val;
  }
  const hasIncoming = Object.keys(incoming).length > 0;
  try {
    if (hasIncoming) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(incoming));
      return { utm: incoming, isNewUtm: true };
    }
    const saved = sessionStorage.getItem(UTM_STORAGE_KEY);
    return { utm: saved ? JSON.parse(saved) : {}, isNewUtm: false };
  } catch {
    return { utm: incoming, isNewUtm: hasIncoming };
  }
}
function GoogleAnalyticsTracker() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    const normalizedPath = pathname.replace(/\/$/, "") || "/";
    const title = PAGE_TITLES[normalizedPath] || document.title;
    document.title = title;
    const { utm, isNewUtm } = readUtmParams(search);
    const analyticsWindow = window;
    if (typeof analyticsWindow.gtag === "function") {
      try {
        const campaignFields = {
          ...(utm.utm_source
            ? { campaign_source: utm.utm_source, utm_source: utm.utm_source }
            : {}),
          ...(utm.utm_medium
            ? { campaign_medium: utm.utm_medium, utm_medium: utm.utm_medium }
            : {}),
          ...(utm.utm_campaign
            ? {
                campaign_name: utm.utm_campaign,
                utm_campaign: utm.utm_campaign,
              }
            : {}),
          ...(utm.utm_term ? { campaign_term: utm.utm_term } : {}),
          ...(utm.utm_content ? { campaign_content: utm.utm_content } : {}),
        };
        analyticsWindow.gtag("event", "page_view", {
          page_title: title,
          page_location: window.location.href,
          page_path: normalizedPath + search,
          ...campaignFields,
          send_to: GA_MEASUREMENT_ID,
        });
        if (isNewUtm) {
          analyticsWindow.gtag("event", "utm_landing", {
            page_path: normalizedPath,
            ...campaignFields,
            send_to: GA_MEASUREMENT_ID,
          });
        }
      } catch (error) {
        console.warn("Analytics page view failed:", error);
      }
    }
  }, [pathname, search]);
  return null;
}
function ScrollHandler() {
  const { pathname, hash } = useLocation();
  const isInitialMount = useRef(true);
  useEffect(() => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    if (!hash || (pathname === "/" && hash === "#about")) {
      if (isInitialMount.current && !hash) {
        isInitialMount.current = false;
        return;
      }
      isInitialMount.current = false;
      window.scrollTo({ top: 0, behavior: hash ? behavior : "auto" });
      return;
    }
    isInitialMount.current = false;
    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      /* Use raw ID. */
    }
    const scrollToTarget = () => {
      const el = document.getElementById(id);
      if (!el) return false;
      const offset =
        document.querySelector(".tvrk-header-inner")?.getBoundingClientRect()
          .height ?? 84;
      window.scrollTo({
        top: Math.max(
          0,
          el.getBoundingClientRect().top + window.scrollY - offset,
        ),
        behavior,
      });
      return true;
    };
    if (scrollToTarget()) return;
    const observer = new MutationObserver(() => {
      if (scrollToTarget()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => observer.disconnect(), 10000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [pathname, hash]);
  return null;
}
function AppRoutes() {
  const location = useLocation();
  return (
    <PageErrorBoundary key={location.pathname}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<CEOLandingPage />} />
          <Route path="/oxy-foundation" element={<OxyFoundationPage />} />
          <Route path="/links" element={<OxyLinksPage />} />
          <Route path="/bridgital-nation" element={<BridgitalNationPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/zoommeet" element={<ZoomMeetSection />} />
          <Route path="/hisff-2027" element={<HISFF2027Page />} />
          <Route path="/hisff" element={<HISFF2027Page />} />
          <Route path="/wearehiring" element={<HiringPage />} />
          <Route path="/hiring" element={<HiringPage />} />
          <Route path="/sell-your-old-gold" element={<SellYourOldGoldPage />} />
          <Route path="/sell-old-gold" element={<SellYourOldGoldPage />} />
          <Route path="/smlinks" element={<SocialMediaPage />} />
          <Route path="/sm-links" element={<SocialMediaPage />} />
          <Route path="/bank-proposal" element={<BankPartnershipProposal />} />
          <Route path="/knee-gpt" element={<KneeGpt />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </PageErrorBoundary>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <GoogleAnalyticsTracker />
      <ScrollHandler />
      <AppRoutes />
    </BrowserRouter>
  );
}
