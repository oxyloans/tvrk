import React, { useEffect, useRef, useState, type ReactNode } from "react";
import "./header.css";
import { useLocation, useNavigate } from "react-router-dom";
import HEADER_LOGO_COLOR_210 from "./assets/opt/logo-tvrk-color-210.webp";
import HEADER_LOGO_COLOR_420 from "./assets/opt/logo-tvrk-color-420.webp";
import HEADER_LOGO_WHITE_210 from "./assets/opt/logo-tvrk-white-210.webp";
import HEADER_LOGO_WHITE_420 from "./assets/opt/logo-tvrk-white-420.webp";

type InitiativeHeaderProps = {
  active?: "home" | "foundation" | "bridgital" | "certificates" | "links" | "hiring" | "festival" | "kneegpt";
};

const resourceLinks = [
  { href: "/knee-gpt", label: "KneeGPT", key: "kneegpt" },
  { href: "/oxy-foundation", label: "OXY Foundation", key: "foundation" },
  { href: "/bridgital-nation", label: "Bridgital Nation", key: "bridgital" },
  { href: "/certificates", label: "Certificates", key: "certificates" },
  { href: "/links", label: "OXY Links & Jobs", key: "links" },
] as const;

export default function InitiativeHeader({
  active = "home",
}: InitiativeHeaderProps) {
  const [open, setOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hasScrolledOnce, setHasScrolledOnce] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const resourceRef = useRef<HTMLDivElement>(null);
  const scrollYRef = useRef(0);

  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => {
    setOpen(false);
    setResourcesOpen(false);
    setMobileResourcesOpen(false);
  };

  // Scroll position detector for header visual mode & progress bar (no forced reflows or scroll-frame React re-renders)
  useEffect(() => {
    let animationFrame = 0;
    let maxScroll = 0;

    const measureMaxScroll = () => {
      maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const applyScrollVisuals = () => {
      const y = window.scrollY;
      scrollYRef.current = y;
      const nextScrolled = y > 28;
      if (nextScrolled) {
        setHasScrolledOnce(true);
      }
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      if (y <= 0) {
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(0)";
        }
        return;
      }
      if (maxScroll <= 0) {
        measureMaxScroll();
      }
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const scheduleUpdate = () => {
      if (animationFrame) return;
      animationFrame = requestAnimationFrame(() => {
        animationFrame = 0;
        applyScrollVisuals();
      });
    };

    let resizeObserver: ResizeObserver | undefined;
    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(() => {
        maxScroll = 0;
        if (scrollYRef.current > 0) {
          scheduleUpdate();
        }
      });
      resizeObserver.observe(document.documentElement);
    }

    // Defer initial scroll check to rAF so we don't trigger a synchronous forced reflow on mount
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measureMaxScroll, { passive: true });
    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measureMaxScroll);
    };
  }, []);

  // Body scroll locking when mobile/tablet menu is open
  useEffect(() => {
    if (open) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  // Click outside / ESC key listener
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setResourcesOpen(false);
        setMobileResourcesOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (open && headerRef.current && !headerRef.current.contains(target)) {
        setOpen(false);
        setMobileResourcesOpen(false);
      }
      // ONLY check desktop resourceRef when on desktop
      if (
        !open &&
        resourcesOpen &&
        resourceRef.current &&
        !resourceRef.current.contains(target)
      ) {
        setResourcesOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    const onResize = () => {
      if (window.innerWidth >= 1280) {
        setOpen(false);
        setMobileResourcesOpen(false);
      } else {
        setResourcesOpen(false);
      }
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, resourcesOpen]);

  const isHome = location.pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("about");

  // Scroll spy on home page using IntersectionObserver (avoids offsetTop/offsetHeight forced reflows)
  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    setActiveSection("about");
    const sectionIds = ["about", "4p-models", "vision"];
    const visibleRatios = new Map<string, number>();

    const onScrollTop = () => {
      const y = window.scrollY;
      scrollYRef.current = y;
      if (y < 260) {
        setActiveSection("about");
      }
    };

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }
        if (scrollYRef.current < 260) {
          setActiveSection("about");
          return;
        }
        for (const id of ["vision", "4p-models", "about"]) {
          if ((visibleRatios.get(id) ?? 0) > 0) {
            setActiveSection(id);
            return;
          }
        }
      },
      { rootMargin: "-130px 0px -45% 0px", threshold: [0, 0.15, 0.4] }
    );

    const observeTargets = () => {
      let found = 0;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
          found++;
        }
      }
      return found === sectionIds.length;
    };

    let mutationObserver: MutationObserver | undefined;
    if (!observeTargets()) {
      mutationObserver = new MutationObserver(() => {
        if (observeTargets()) {
          mutationObserver?.disconnect();
        }
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    window.addEventListener("scroll", onScrollTop, { passive: true });
    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, [isHome]);

  // Bulletproof navigation handler for internal hashes, client routes, and external links
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    // External links proceed naturally
    if (href.startsWith("http://") || href.startsWith("https://")) {
      closeMenu();
      return;
    }

    // Anchor hash link e.g. "/#ecosystem" or "#ecosystem"
    if (href.includes("#")) {
      e.preventDefault();
      const [pathPart, hashPart] = href.split("#");
      const targetId = hashPart;
      const targetPath = pathPart === "" ? location.pathname : pathPart;
      const isTargetOnCurrentPage = location.pathname === targetPath;

      closeMenu();

      if (isTargetOnCurrentPage) {
        if (targetId === "about") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          window.history.pushState(null, "", "/");
          setActiveSection("about");
          return;
        }

        const el = document.getElementById(targetId);
        if (el) {
          const headerOffset = isScrolled ? 76 : 88;
          const targetY =
            el.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({
            top: Math.max(0, targetY),
            behavior: "smooth",
          });
          window.history.pushState(null, "", `#${targetId}`);
          setActiveSection(targetId);
        } else {
          window.location.hash = targetId;
        }
      } else {
        navigate(href);
      }
      return;
    }

    // Client-side route e.g. "/oxy-foundation" or "/links" or "/"
    if (href.startsWith("/")) {
      e.preventDefault();
      closeMenu();
      navigate(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderNavLink = ({
    href,
    children,
    current = false,
  }: {
    href: string;
    children: ReactNode;
    current?: boolean;
  }) => (
    <a
      href={href}
      onClick={(e) => handleNavClick(e, href)}
      className={`tvrk-nav-link ${current ? "tvrk-nav-link-active" : ""}`}
      aria-current={current ? "page" : undefined}
    >
      {children}
    </a>
  );

  const resourcesActive =
    !isHome &&
    (active === "kneegpt" ||
      active === "foundation" ||
      active === "bridgital" ||
      active === "certificates" ||
      active === "links");

  const renderResourcesMenu = ({ mobile = false }: { mobile?: boolean }) => {
    const isExpanded = mobile ? mobileResourcesOpen : resourcesOpen;

    const handleToggle = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (mobile) {
        setMobileResourcesOpen((val) => !val);
      } else {
        setResourcesOpen((val) => !val);
      }
    };

    return (
      <div
        ref={!mobile ? resourceRef : undefined}
        className={`tvrk-resource-wrap ${mobile ? "tvrk-resource-mobile" : ""}`}
      >
        <button
          type="button"
          className={`tvrk-nav-link tvrk-resource-trigger ${
            resourcesActive ? "tvrk-nav-link-active" : ""
          }`}
          aria-expanded={isExpanded}
          aria-haspopup="menu"
          onClick={handleToggle}
        >
          <span>Resources</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`tvrk-chevron ${isExpanded ? "is-open" : ""}`}
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {isExpanded && (
          <div
            className={`tvrk-resource-menu ${
              mobile ? "tvrk-resource-menu-mobile" : ""
            }`}
            role="menu"
          >
            <p className="tvrk-resource-eyebrow">Explore</p>
            {resourceLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                role="menuitem"
                className={`tvrk-resource-item tvrk-resource-${item.key} ${
                  active === item.key ? "is-current" : ""
                }`}
              >
                <span
                  className={
                    item.key === "foundation" ? "tvrk-foundation-resource" : ""
                  }
                >
                  {item.key === "foundation" ? (
                    <>
                      <span>OXY</span>
                      <span> FOUNDATION</span>
                    </>
                  ) : (
                    item.label
                  )}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </a>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>

      {/* Screen Backdrop for Mobile / Tablet Drawer */}
      {open && (
        <div
          className="tvrk-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {active !== "home" && (
        <div className="tvrk-header-spacer" aria-hidden="true" />
      )}

      <header
        ref={headerRef}
        className={`tvrk-header ${
          open
            ? "tvrk-header-menu-open"
            : isScrolled
            ? "tvrk-header-scrolled"
            : "tvrk-header-top"
        }`}
      >
        {/* Dynamic Multi-Color Scrolling Progress Bar across top border */}
        <div className="tvrk-progress-track" aria-hidden="true">
          <div
            ref={progressBarRef}
            className="tvrk-progress-bar"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <div className="tvrk-header-inner">
          <a
            href="/"
            className="tvrk-header-logo"
            aria-label="TV Radhakrishna Home"
            onClick={(e) => handleNavClick(e, "/")}
          >
            <div className="tvrk-header-logo-wrap">
              {/* White Logo (Dark header mode) */}
              <img
                src={HEADER_LOGO_WHITE_210}
                srcSet={`${HEADER_LOGO_WHITE_210} 210w, ${HEADER_LOGO_WHITE_420} 420w`}
                sizes="(max-width: 639px) 180px, 210px"
                alt="TV Radhakrishna"
                width={210}
                height={62}
                decoding="async"
                loading="eager"
                className={`tvrk-logo-img tvrk-logo-white ${
                  isScrolled && !open ? "is-hidden" : ""
                }`}
              />
              {/* Color Logo (Light scrolled header mode) — mounted only once scrolled */}
              {(hasScrolledOnce || isScrolled) && (
                <img
                  src={HEADER_LOGO_COLOR_210}
                  srcSet={`${HEADER_LOGO_COLOR_210} 210w, ${HEADER_LOGO_COLOR_420} 420w`}
                  sizes="(max-width: 639px) 180px, 210px"
                  alt="TV Radhakrishna"
                  width={210}
                  height={62}
                  decoding="async"
                  loading="lazy"
                  className={`tvrk-logo-img tvrk-logo-color ${
                    !isScrolled || open ? "is-hidden" : ""
                  }`}
                />
              )}
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="tvrk-desktop-nav" aria-label="Main navigation">
            {renderNavLink({ href: "/#about", current: isHome && activeSection === "about", children: "Home" })}
           
            {renderNavLink({ href: "/#vision", current: isHome && activeSection === "vision", children: "Vision" })}
            {renderNavLink({ href: "/#4p-models", current: isHome && activeSection === "4p-models", children: "4P Models" })}

            {renderResourcesMenu({})}

            <a
              href="https://www.askoxy.ai/radhAI"
              target="_blank"
              rel="noopener noreferrer"
              className="tvrk-ai-btn"
              onClick={closeMenu}
            >
              <span>Talk to radhAI</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </nav>

          {/* Mobile & Tablet Hamburger Toggle */}
          <button
            ref={toggleRef}
            type="button"
            className="tvrk-menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="tvrk-mobile-menu"
            onClick={() => { setOpen((value) => !value); setResourcesOpen(false); setMobileResourcesOpen(false); }}
          >
            {open ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6 18 18" />
                <path d="M18 6 6 18" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile & Tablet Animated Navigation Menu */}
        {open && (
          <nav
            id="tvrk-mobile-menu"
            className="tvrk-mobile-nav"
            aria-label="Mobile navigation"
          >
            {renderNavLink({ href: "/#about", current: isHome && activeSection === "about", children: "Home" })}
         
            {renderNavLink({ href: "/#vision", current: isHome && activeSection === "vision", children: "Vision" })}
            {renderNavLink({ href: "/#4p-models", current: isHome && activeSection === "4p-models", children: "4P Models" })}

            {renderResourcesMenu({ mobile: true })}

            <a
              href="https://www.askoxy.ai/radhAI"
              target="_blank"
              rel="noopener noreferrer"
              className="tvrk-ai-btn"
              onClick={closeMenu}
            >
              <span>Talk to radhAI</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
