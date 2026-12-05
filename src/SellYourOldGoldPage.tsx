import React, { useEffect } from "react";
import {
  ArrowRight,
  BadgeIndianRupee,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Coins,
  Gem,
  Handshake,
  Landmark,
  LockKeyhole,
  SearchCheck,
  Scale,
  ShieldCheck,
  UsersRound,
  Zap,
} from "lucide-react";
import InitiativeHeader from "./InitiativeHeader";
import goldSolutionsReference from "./assets/opt/gold-solutions-reference.png";
import "./sell-your-old-gold.css";

const trustPoints = [
  { icon: Scale, title: "Fair", text: "Market Price" },
  { icon: ShieldCheck, title: "Secure &", text: "Transparent" },
  { icon: UsersRound, title: "Expert", text: "Support" },
  { icon: LockKeyhole, title: "Trusted", text: "Process" },
] as const;

const solutions = [
  {
    icon: Gem,
    visual: "jewellery",
    title: "I'm Interested",
    accent: "to Sell My Gold",
    text: "Sell your old gold, ornaments or coins (22K / 24K) at market price.",
    tone: "amber",
  },
  {
    icon: Landmark,
    visual: "bank",
    title: "I Want to",
    accent: "Release My Gold from Bank",
    text: "Get a simple and guided process to release your pledged gold from the bank.",
    tone: "sky",
  },
  {
    icon: Handshake,
    visual: "referral",
    title: "I'm a Goldsmith",
    accent: "Introduce & Earn 1% Referral",
    text: "Bring customers to oxyGold.ai for gold sale or bank release and earn 1% referral.",
    tone: "violet",
  },
] as const;

const processSteps = [
  { icon: ClipboardList, title: "Share Your Requirement", text: "Tell us whether you want to sell gold, release from bank, or refer a customer." },
  { icon: SearchCheck, title: "Expert Evaluation", text: "Our team reviews the details and offers the best options." },
  { icon: CalendarDays, title: "Schedule & Proceed", text: "Choose a convenient time and complete the process." },
  { icon: Handshake, title: "Get the Outcome", text: "Sell your gold, release your gold, or earn your 1% referral." },
] as const;

const benefits = [
  { icon: Gem, title: "Better Value" },
  { icon: Zap, title: "Quick & Hassle-Free" },
  { icon: ShieldCheck, title: "Trusted & Reliable" },
  { icon: UsersRound, title: "Expert Assistance" },
] as const;

function SectionHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`gold-section-heading ${className}`}>
      <span aria-hidden="true" />
      <h2>{children}</h2>
      <span aria-hidden="true" />
    </div>
  );
}

function SolutionVisual({ kind }: { kind: (typeof solutions)[number]["visual"] }) {
  const referenceStyle = { backgroundImage: `url(${goldSolutionsReference})` };

  if (kind === "bank") {
    return (
      <div className="solution-visual solution-reference-art solution-visual-bank" style={referenceStyle} aria-hidden="true">
        <Landmark className="solution-visual-main" />
        <Coins className="solution-visual-coins" />
        <span className="solution-visual-check"><CheckCircle2 /></span>
      </div>
    );
  }

  if (kind === "referral") {
    return (
      <div className="solution-visual solution-reference-art solution-visual-referral" style={referenceStyle} aria-hidden="true">
        <Handshake className="solution-visual-main" />
        <span className="referral-spark referral-spark-one">✦</span>
        <span className="referral-spark referral-spark-two">✦</span>
      </div>
    );
  }

  return (
    <div className="solution-visual solution-reference-art solution-visual-jewellery" style={referenceStyle} aria-hidden="true">
      <Gem className="solution-visual-main" />
      <Coins className="solution-visual-coins" />
      <span className="jewellery-ring" />
    </div>
  );
}

export default function SellYourOldGoldPage() {
  useEffect(() => {
    document.title = "Sell Your Old Gold | oxyGold.ai";
  }, []);

  const scrollToDetails = () => {
    document.getElementById("gold-details")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <main className="gold-page">
      <InitiativeHeader active="home" />
      <div className="gold-header-offset" aria-hidden="true" />

      <section className="gold-hero" aria-labelledby="gold-hero-title">
        <div className="gold-hero-arc gold-hero-arc-one" aria-hidden="true" />
        <div className="gold-hero-arc gold-hero-arc-two" aria-hidden="true" />
        <div className="gold-hero-glow" aria-hidden="true" />
        <div className="gold-shell gold-hero-grid">
          <div className="gold-hero-copy">
            <div className="gold-kicker"><BadgeIndianRupee aria-hidden="true" /> Gold Solutions, Made Simple</div>
            <h1 id="gold-hero-title">
              <span>Your Complete</span>
              <strong>Gold Release &amp; Sale</strong>
              <span>Partner</span>
            </h1>
            <div className="gold-swoosh" aria-hidden="true" />
            <p>
              Sell your old gold at <mark>market price</mark>,<br />
              or release your gold from bank, with a<br className="gold-desktop-break" /> trusted and transparent process.
            </p>
            <button type="button" className="gold-hero-cta" onClick={scrollToDetails}>
              Explore gold solutions <ArrowRight aria-hidden="true" />
            </button>
          </div>

          <div
            className="gold-hero-art"
            aria-label="Gold jewellery and coins"
            role="img"
            style={{ backgroundImage: `url(${goldSolutionsReference})` }}
          >
            <span className="sr-only">Gold jewellery, coins and a radiant gold platform</span>
          </div>
        </div>

        <div className="gold-shell trust-strip" aria-label="oxyGold.ai service promises">
          {trustPoints.map(({ icon: Icon, title, text }, index) => (
            <div className="trust-point" key={title}>
              <span className="trust-icon"><Icon aria-hidden="true" /></span>
              <p><strong>{title}</strong><br />{text}</p>
              {index < trustPoints.length - 1 && <i aria-hidden="true" />}
            </div>
          ))}
        </div>
      </section>

      <div id="gold-details" className="gold-content">
        <section className="gold-shell gold-section gold-solutions" aria-labelledby="solutions-title">
          <SectionHeading><span id="solutions-title">Choose What <em>You Need</em></span></SectionHeading>
          <div className="solution-grid">
            {solutions.map(({ icon: Icon, visual, title, accent, text, tone }) => (
              <article className={`solution-card solution-card-${tone}`} key={title}>
                <SolutionVisual kind={visual} />
                <div className="solution-card-copy">
                  <h3>{title}<br /><em>{accent}</em></h3>
                  <p>{text}</p>
                </div>
                <Icon className="solution-card-mark" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="gold-shell gold-section gold-process" aria-labelledby="process-title">
          <SectionHeading><span id="process-title">How It Works?</span></SectionHeading>
          <div className="process-strip">
            {processSteps.map(({ icon: Icon, title, text }, index) => (
              <React.Fragment key={title}>
                <article className="process-step">
                  <div className="process-icon-wrap">
                    <span className="process-number">{index + 1}</span>
                    <Icon aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
                {index < processSteps.length - 1 && <ArrowRight className="process-arrow" aria-hidden="true" />}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section className="gold-shell gold-section gold-benefits" aria-labelledby="benefits-title">
          <SectionHeading className="gold-section-heading-benefits"><span id="benefits-title">Why Choose <em>oxy<span>Gold</span>.ai?</em></span></SectionHeading>
          <div className="benefit-strip">
            {benefits.map(({ icon: Icon, title }) => (
              <div className="benefit-point" key={title}>
                <span className="benefit-icon"><Icon aria-hidden="true" /></span>
                <strong>{title}</strong>
              </div>
            ))}
          </div>
          <a className="gold-bottom-cta" href="https://www.oxygold.ai/" target="_blank" rel="noopener noreferrer">
            Visit oxyGold.ai <ArrowRight aria-hidden="true" />
          </a>
        </section>
      </div>

      <div className="gold-wave" aria-hidden="true" />
      <footer className="gold-footer">
        <div className="gold-shell gold-footer-inner">
          <div>
            <strong>Radhakrishna Thatavarti</strong>
            <span>CEO &amp; Co-founder · oxyGold.ai · ASKOXY.AI · OXY Group</span>
          </div>
          <a href="https://tvradhakrishna.com" target="_blank" rel="noopener noreferrer">Visit tvradhakrishna.com <ArrowRight aria-hidden="true" /></a>
        </div>
      </footer>
    </main>
  );
}
