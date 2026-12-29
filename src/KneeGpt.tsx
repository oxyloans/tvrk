import { useState, type ReactNode } from "react";
import kneeVideo from "/src/assets/dr_kishorekarumuri_orthopedic_instagram.mp4";
import InitiativeHeader from "./InitiativeHeader";

const CHAT_URL =
  "https://www.askoxy.ai/8f1ece7c-48b4-43bc-a99c-5a7407052d61/8f1ece7c-48b4-43bc-a99c-5a7407052d61/kneegpt";

const animations = `
  @import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@700&display=swap");

  /* A scan line moves over the pale name and fills it with colour */
  @keyframes kg-scan-fill {
    0%, 4%    { clip-path: inset(-10% 100% -10% 0); }
    32%, 100% { clip-path: inset(-10% 0 -10% 0); }
  }
  @keyframes kg-scan-line {
    0%        { left: 0; opacity: 0; }
    4%        { left: 0; opacity: 1; }
    32%       { left: 100%; opacity: 1; }
    36%, 100% { left: 100%; opacity: 0; }
  }
  @keyframes kg-up {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes kg-card {
    from { opacity: 0; transform: translateY(36px) scale(0.95); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes kg-line {
    from { transform: translateY(110%); }
    to   { transform: translateY(0); }
  }
  @keyframes kg-roll {
    from { transform: translateY(0); }
  }
  @keyframes kg-draw {
    0%        { stroke-dashoffset: 100; }
    45%, 85%  { stroke-dashoffset: 0; }
    100%      { stroke-dashoffset: -100; }
  }
  @keyframes kg-blink {
    0%, 100% { opacity: 0.3; }
    50%      { opacity: 1; }
  }
  @keyframes kg-words {
    0%, 28%   { transform: translateY(0); }
    33%, 61%  { transform: translateY(-25%); }
    66%, 94%  { transform: translateY(-50%); }
    100%      { transform: translateY(-75%); }
  }
  @keyframes kg-ring {
    0%        { opacity: 0.55; transform: scale(1); }
    70%, 100% { opacity: 0; transform: scale(1.14, 1.5); }
  }
  @keyframes kg-shine {
    0%, 55% { transform: translateX(-150%) skewX(-20deg); }
    100%    { transform: translateX(450%) skewX(-20deg); }
  }
  @keyframes kg-dot {
    0%, 60%, 100% { transform: translateY(0); }
    30%           { transform: translateY(-3px); }
  }
  @keyframes kg-float {
    from { transform: translate3d(0, 0, 0) scale(1); }
    to   { transform: translate3d(10px, -16px, 0) scale(1.06); }
  }
`;

const PulseIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6 fill-none stroke-white">
    <path
      d="M2 17h7l3-9 6 17 4-11 2 3h6"
      pathLength={100}
      strokeDasharray="100 100"
      strokeWidth={2.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="motion-safe:animate-[kg-draw_3s_ease-in-out_infinite]"
    />
  </svg>
);

const NetworkIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6 fill-white">
    <path
      d="M7 8l9 8 9-8M7 24l9-8 9 8"
      className="fill-none stroke-white opacity-60"
      strokeWidth={2}
    />
    <circle cx="16" cy="16" r="4.5" />
    {[
      [7, 8],
      [25, 8],
      [25, 24],
      [7, 24],
    ].map(([x, y], index) => (
      <circle
        key={index}
        cx={x}
        cy={y}
        r="3.2"
        style={{ animationDelay: `${index * 0.35}s` }}
        className="motion-safe:animate-[kg-blink_1.4s_ease-in-out_infinite]"
      />
    ))}
  </svg>
);

interface Person {
  name: string;
  role: string;
  stat: string;
  label: string;
  icon: ReactNode;
  color: string;
  iconBg: string;
  frame: string;
  surface: string;
  delay: number;
}

const people: Person[] = [
  {
    name: "Dr. Kishore Karumuri",
    role: "Trains surgeons in robotic joint replacement",
    stat: "10,000+",
    label: "surgeries",
    icon: <PulseIcon />,
    color: "text-[#0b7a70]",
    iconBg:
      "bg-[linear-gradient(135deg,#16a596,#0a6a62)] shadow-[0_10px_18px_-8px_rgba(11,122,112,0.8)]",
    frame:
      "bg-[linear-gradient(140deg,#6fd0c2,#e6f6f3_45%,#a5e0d7)] shadow-[0_24px_44px_-26px_rgba(11,122,112,0.75)]",
    surface: "bg-[radial-gradient(circle_at_100%_0%,#dff6f2_0%,#ffffff_55%)]",
    delay: 0.4,
  },
  {
    name: "Rtn. Radhakrishna Thatavarti",
    role: "Founder & CEO of OxyLoans and ASKOXY.AI",
    stat: "₹1,800+ crore",
    label: "loans disbursed",
    icon: <NetworkIcon />,
    color: "text-[#5b3cc4]",
    iconBg:
      "bg-[linear-gradient(135deg,#8464ec,#4a2fa8)] shadow-[0_10px_18px_-8px_rgba(91,60,196,0.8)]",
    frame:
      "bg-[linear-gradient(140deg,#a791f3,#f0ecfe_45%,#c9bbf8)] shadow-[0_24px_44px_-26px_rgba(91,60,196,0.75)]",
    surface: "bg-[radial-gradient(circle_at_100%_0%,#ebe5fd_0%,#ffffff_55%)]",
    delay: 0.6,
  },
];

// Text slides up from behind a hidden edge
const RevealLine = ({ delay, children }: { delay: number; children: ReactNode }) => (
  <span className="block overflow-hidden">
    <span
      style={{ animationDelay: `${delay}s` }}
      className="block motion-safe:animate-[kg-line_0.6s_cubic-bezier(0.2,0.8,0.2,1)_both]"
    >
      {children}
    </span>
  </span>
);

// Each digit rolls like a meter and stops at its value
const RollingNumber = ({ text }: { text: string }) => (
  <>
    <span className="sr-only">{text}</span>
    <span
      aria-hidden="true"
      className="flex h-[1.2em] overflow-hidden whitespace-pre leading-[1.2]"
    >
      {text.split("").map((char, index) =>
        /\d/.test(char) ? (
          <span
            key={index}
            style={{
              transform: `translateY(-${(10 + Number(char)) * 5}%)`,
              animationDelay: `${1.1 + index * 0.12}s`,
            }}
            className="flex h-max flex-col motion-safe:animate-[kg-roll_1.5s_cubic-bezier(0.2,0.8,0.2,1)_both]"
          >
            {Array.from({ length: 20 }, (_, digit) => (
              <span key={digit}>{digit % 10}</span>
            ))}
          </span>
        ) : (
          <span key={index}>{char}</span>
        ),
      )}
    </span>
  </>
);

const PersonCard = ({ person }: { person: Person }) => (
  <article
    style={{ animationDelay: `${person.delay}s` }}
    className={`rounded-[1.5rem] p-[1.5px] transition-transform duration-300 motion-safe:animate-[kg-card_0.7s_cubic-bezier(0.2,0.8,0.2,1)_backwards] motion-safe:hover:-translate-y-1 ${person.frame}`}
  >
    <div
      className={`flex h-full flex-col rounded-[calc(1.5rem-1.5px)] p-4 xl:p-5 ${person.surface} ${person.color}`}
    >
      <div className="flex items-center gap-3">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${person.iconBg}`}>
          {person.icon}
        </span>
        <div className="min-w-0">
          <h2 className="m-0 text-base font-bold leading-tight xl:text-[1.0625rem]">
            <RevealLine delay={person.delay + 0.4}>{person.name}</RevealLine>
          </h2>
          <p className="m-0 mt-0.5 text-[0.8125rem] font-medium leading-snug">
            <RevealLine delay={person.delay + 0.5}>{person.role}</RevealLine>
          </p>
        </div>
      </div>
      <div className="mt-auto pt-3.5">
        <p className="m-0 text-[1.75rem] font-extrabold tracking-tight tabular-nums lg:text-[clamp(1.35rem,2.3vw,2.2rem)]">
          <RollingNumber text={person.stat} />
        </p>
        <p className="m-0 text-[0.8125rem] font-semibold xl:text-sm">{person.label}</p>
      </div>
    </div>
  </article>
);

const Heading = () => (
  <h1
    aria-label="KneeGPT"
    className="relative m-0 w-max text-[clamp(3.4rem,min(7.2vw,15svh),7.25rem)] font-bold leading-[0.95] tracking-[-0.03em] [font-family:'Instrument_Sans',sans-serif]"
  >
    <span aria-hidden="true" className="block text-[#b9b3ea]">
      KneeGPT
    </span>
    <span
      aria-hidden="true"
      className="absolute inset-0 block bg-[linear-gradient(95deg,#5b3cc4_0%,#5b3cc4_38%,#0b7a70_72%,#0fa08f_100%)] bg-clip-text text-transparent motion-safe:animate-[kg-scan-fill_8s_ease-in-out_infinite]"
    >
      KneeGPT
    </span>
    <span
      aria-hidden="true"
      className="absolute inset-y-0 left-0 w-1 rounded-full bg-[#0fa08f] opacity-0 shadow-[0_0_22px_7px_rgba(47,200,180,0.6)] motion-safe:animate-[kg-scan-line_8s_ease-in-out_infinite]"
    />
  </h1>
);

const StartText = () => (
  <p
    aria-label="Let's start"
    className="m-0 flex h-[1.3em] overflow-hidden text-xl font-bold leading-[1.3] text-[#1f1a4d] xl:text-2xl"
  >
    <span aria-hidden="true">Let&apos;s&nbsp;</span>
    <span
      aria-hidden="true"
      className="flex h-max flex-col text-[#0b7a70] motion-safe:animate-[kg-words_7s_ease-in-out_infinite]"
    >
      <span>start</span>
      <span>explore</span>
      <span>talk knees</span>
      <span>start</span>
    </span>
  </p>
);

const ChatButton = () => (
  <a
    href={CHAT_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative isolate inline-flex w-full items-center justify-center rounded-2xl text-lg font-bold text-white no-underline transition-transform duration-300 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#0b7a70] active:scale-95 motion-safe:hover:-translate-y-1 sm:w-auto"
  >
    <span
      aria-hidden="true"
      className="absolute inset-0 -z-10 rounded-2xl bg-[#5f78c4] opacity-0 motion-safe:animate-[kg-ring_2.2s_ease-out_infinite]"
    />
    <span className="relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-[#1b2f6b] whitespace-nowrap px-6 py-3 shadow-[0_16px_30px_-12px_rgba(27,47,107,0.8)] transition-colors duration-300 group-hover:bg-[#13224f]">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1/4 bg-white/25 opacity-0 motion-safe:animate-[kg-shine_3.6s_ease-in-out_infinite] motion-safe:opacity-100"
      />
      <svg viewBox="0 0 28 26" aria-hidden="true" className="h-6 w-6 shrink-0 fill-white">
        <path d="M7 1h14a6 6 0 0 1 6 6v7a6 6 0 0 1-6 6h-8l-6 5v-5a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6z" />
        {[8.5, 14, 19.5].map((x, index) => (
          <circle
            key={x}
            cx={x}
            cy="10.5"
            r="1.8"
            style={{ animationDelay: `${index * 0.16}s` }}
            className="fill-[#1b2f6b] motion-safe:animate-[kg-dot_1.3s_ease-in-out_infinite]"
          />
        ))}
      </svg>
      Chat with KneeGPT
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 fill-none stroke-white transition-transform duration-300 group-hover:translate-x-1.5"
        strokeWidth={2.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12h16M13 5l7 7-7 7" />
      </svg>
    </span>
  </a>
);

const ReelPlayer = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && (
        <div className="absolute inset-0 grid place-items-center">
          <span
            role="status"
            aria-label="Loading video"
            className="h-9 w-9 animate-spin rounded-full border-4 border-[#d3caf8] border-t-[#5b3cc4]"
          />
        </div>
      )}
      <video
        src={`${kneeVideo}#t=0.1`}
        aria-label="KneeGPT video"
        controls
        controlsList="nofullscreen nodownload noremoteplayback"
        disablePictureInPicture
        playsInline
        preload="metadata"
        onLoadedMetadata={() => setLoading(false)}
        onError={() => setLoading(false)}
        className="absolute inset-0 block h-full w-full object-cover object-center"
      />
    </>
  );
};

const KneeGPTPage = () => (
  <>
    <InitiativeHeader active="kneegpt" />
    <main className="flex min-h-[100svh] w-full items-center overflow-x-clip bg-[linear-gradient(105deg,#d9f3ef_0%,#e3ecfb_52%,#e4dcfb_100%)] text-[#1f1a4d]">
      <style>{animations}</style>

      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-12 px-4 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14 lg:py-5 xl:gap-24 xl:px-12">
      {/* Left: text */}
      <section className="min-w-0">
        <Heading />
        <p className="m-0 mt-3 text-[clamp(1.125rem,2vw,1.8rem)] font-bold leading-snug text-[#1f1a4d] motion-safe:animate-[kg-up_0.6s_ease-out_0.2s_both]">
          A <span className="text-[#0b7a70]">surgery legend</span> meets an{" "}
          <span className="text-[#5b3cc4]">AI visionary</span>.
        </p>
        <p className="m-0 mt-0.5 text-sm font-semibold text-[#1f1a4d] motion-safe:animate-[kg-up_0.6s_ease-out_0.35s_both] xl:text-lg">
          Two worlds. One mission.
        </p>

        <div className="mt-5 grid max-w-[780px] gap-4 md:grid-cols-2 xl:gap-5">
          {people.map((person) => (
            <PersonCard key={person.name} person={person} />
          ))}
        </div>

        <div className="mt-4 motion-safe:animate-[kg-up_0.6s_ease-out_1.1s_both]">
          <StartText />
          <div className="mt-3">
            <ChatButton />
          </div>
          <p className="m-0 mt-3 text-xs xl:text-[0.8125rem]">
            For education only. Not a substitute for medical advice.
          </p>
        </div>
      </section>

      {/* Right: video */}
      <section
        className={`relative mx-auto w-[calc(100%-1rem)] max-w-[400px] max-sm:landscape:max-w-[220px] sm:w-[min(100%,260px,calc((100svh-4.5rem)*0.5625))] sm:max-w-[260px] lg:mr-6 lg:w-[min(40vw,calc((100svh-4.5rem)*0.5625))] lg:min-w-0 lg:max-w-[min(500px,40vw)]`}
      >
        <div
          aria-hidden="true"
          className="absolute -left-5 -top-3 h-44 w-44 sm:-left-10 rounded-full bg-[#7fd3c8] motion-safe:animate-[kg-float_6s_ease-in-out_infinite_alternate]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-5 -right-5 h-56 w-56 sm:-right-10 sm:bottom-8 rounded-full bg-[#b3a2f2] motion-safe:animate-[kg-float_7s_ease-in-out_infinite_alternate-reverse]"
        />
        <div
          className={`relative aspect-[9/16] w-full overflow-clip rounded-[2rem] bg-[#0f1d47] shadow-[0_30px_60px_-22px_rgba(59,42,134,0.6)] ring-8 ring-white/80`}
        >
          <ReelPlayer />
        </div>
      </section>
      </div>
    </main>
  </>
);

export default KneeGPTPage;