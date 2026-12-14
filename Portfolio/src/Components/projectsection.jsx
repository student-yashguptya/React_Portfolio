import {
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Layers,
  Info,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";

// ─── Project Data ─────────────────────────────────────────────────────────────
const projects = [
  {
    title: "INVY – Inventory Management System",
    type: "Live Project",
    description:
      "Independently designed, developed, and deployed a full-stack inventory management platform across web and mobile applications with real-time stock tracking, analytics, and subscription workflows.",
    image: "/images/inventory_management_generated.png",
    fallbackImage: "/images/inventory_management_generated.png",
    liveUrl: "https://invyapp.in",
    tags: [
      "React.js",
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Razorpay",
      "REST APIs",
    ],
    highlights: [
      "Independently designed, developed, and deployed a full-stack inventory management platform across web and mobile applications.",
      "Implemented product and variant management, stock tracking, low-stock alerts, inventory analytics, and subscription management.",
      "Integrated Razorpay payment gateway, authentication, automated email notifications, and backend automation workflows.",
      "Managed end-to-end production deployment, frontend and backend hosting, custom domain configuration, and SEO optimization.",
    ],
    accentClass: "border-white/20",
    chipClass: "border-white/20 bg-white/5 text-gray-200 hover:bg-white/10",
  },
  {
    title: "AbhiRoom – Room Rental & Booking Platform",
    type: "Live Project",
    description:
      "Full-stack web and mobile platform for discovering and booking rental rooms, hotels, and PG accommodations with property listings, search, and booking management.",
    image: "/images/abhiroom_booking_generated.png",
    fallbackImage: "/images/abhiroom_booking_generated.png",
    liveUrl: "https://abhiroom.in",
    tags: [
      "React.js",
      "React Native",
      "Expo",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST APIs",
    ],
    highlights: [
      "Designed and developed a full-stack web and mobile platform for discovering and booking rental rooms, hotels, and PG accommodations.",
      "Implemented property listings, user authentication, search functionality, and booking management workflows.",
      "Developed backend APIs, database architecture, and frontend interfaces to support seamless application functionality.",
      "Managed application deployment, hosting, domain configuration, and SEO optimization.",
    ],
    accentClass: "border-rose-400/40",
    chipClass: "border-rose-400/30 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20",
  },
  {
    title: "HealthcareX24 – Digital Healthcare Platform",
    type: "Live Project",
    description:
      "Integrated full-stack healthcare platform across web and mobile applications streamlining healthcare service bookings, laboratory test bookings, pharmacy workflows, and health reports.",
    image: "/images/healthcare_x24_generated.png",
    fallbackImage: "/images/healthcare_x24_generated.png",
    liveUrl: "https://healthcarex24.com",
    tags: [
      "React.js",
      "React Native",
      "Expo",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Razorpay",
    ],
    highlights: [
      "Developed a full-stack healthcare platform across web and mobile applications to streamline access to digital healthcare services.",
      "Implemented healthcare service booking, laboratory test booking, pharmacy workflows, and health report management.",
      "Integrated backend APIs, database operations, authentication, and secure payment functionality.",
      "Managed end-to-end application development, production deployment, hosting, and domain configuration.",
    ],
    accentClass: "border-emerald-400/40",
    chipClass: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20",
  },
  {
    title: "Katalyx HR ERP",
    type: "Live Project",
    description:
      "Architected an automated HR & ERP solution that streamlined employee lifecycle management, attendance, and payroll processing with full compliance and precision.",
    image: "/images/katalyx_hr_erp_generated.png",
    fallbackImage: "/images/katalyx_hr_erp_generated.png",
    liveUrl: "https://katalyxhrerp.online",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "REST APIs",
    ],
    highlights: [
      "Architected an end-to-end HR & ERP web platform automating employee onboarding, attendance, leave management, and lifecycle records.",
      "Built an automated payroll calculation engine with salary slip generation, tax/deduction rules, and compliance tracking.",
      "Implemented role-based access control (RBAC) for administrators, HR managers, and employees backed by secure REST APIs.",
      "Created real-time workforce dashboards, exportable payroll summaries, and audit-ready reporting workflows.",
    ],
    accentClass: "border-blue-400/40",
    chipClass: "border-blue-400/30 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20",
  },
  {
    title: "AI-Powered Education App",
    type: "Mobile & AI App",
    description:
      "AI-integrated React Native mobile application built with Firebase to enhance digital learning experiences through intelligent workflows and task automation.",
    image: "/images/ai_education_app.svg",
    fallbackImage: "/images/ai_education_app.svg",
    liveUrl: null,
    tags: [
      "React Native",
      "Firebase",
      "Artificial Intelligence",
    ],
    highlights: [
      "Designed and developed an AI-integrated mobile application to enhance digital learning experiences.",
      "Explored and implemented AI-driven workflows to support intelligent learning and task automation.",
      "Integrated Firebase for application data management and backend services.",
      "Managed end-to-end mobile application development, AI integration, and functional testing.",
    ],
    accentClass: "border-purple-400/40",
    chipClass: "border-purple-400/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20",
  },
];

// ─── Spring physics ───────────────────────────────────────────────────────────
const SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 28,
  mass: 0.85,
};

// ─── Circular offset ──────────────────────────────────────────────────────────
function getCircularOffset(cardIndex, currentIndex, total) {
  let offset = ((cardIndex - currentIndex) % total + total) % total;
  if (offset > Math.floor(total / 2)) offset -= total;
  return offset;
}

// ─── Visual properties per depth layer ────────────────────────────────────────
function getCardVisuals(offset, cardWidth, isMobile) {
  const abs = Math.abs(offset);
  const dir = offset > 0 ? 1 : offset < 0 ? -1 : 0;

  if (abs === 0) {
    return { x: 0, y: 40, scale: 1, opacity: 1, filter: "brightness(1)", zIndex: 20 };
  }
  if (abs === 1) {
    const xFactor = isMobile ? 0.44 : 0.55;
    const yDrop = isMobile ? 26 : 42;
    return { x: dir * cardWidth * xFactor, y: yDrop, scale: 0.82, opacity: 0.72, filter: "brightness(0.52)", zIndex: 12 };
  }
  if (abs === 2) {
    const xFactor = isMobile ? 0.82 : 0.95;
    return { x: dir * cardWidth * xFactor, y: 50, scale: 0.66, opacity: 0.28, filter: "brightness(0.36)", zIndex: 6 };
  }
  return { x: dir * cardWidth * 1.30, y: 150, scale: 0.54, opacity: 0, filter: "brightness(0.2)", zIndex: 2 };
}

// ─── NavButton ────────────────────────────────────────────────────────────────
const NavButton = ({ direction, onClick, isMobile }) => (
  <motion.button
    onClick={onClick}
    aria-label={direction === "prev" ? "Previous project" : "Next project"}
    whileHover={{ scale: 1.12, y: -3 }}
    whileTap={{ scale: 0.9 }}
    transition={{ duration: 0.18, ease: "easeOut" }}
    style={{
      position: "absolute",
      top: "36%",
      transform: "translateY(-50%)",
      [direction === "prev" ? "left" : "right"]: 0,
      zIndex: 30,
      background: "rgba(255,255,255,0.07)",
      border: "1.4px solid rgba(255,255,255,0.25)",
      backdropFilter: "blur(10px)",
      WebkitBackdropFilter: "blur(10px)",
      borderRadius: "50%",
      width: isMobile ? 38 : 46,
      height: isMobile ? 38 : 46,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      flexShrink: 0,
      boxShadow: "0 6px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
    }}
  >
    {direction === "prev"
      ? <ChevronLeft size={isMobile ? 16 : 20} color="rgba(255,255,255,0.9)" />
      : <ChevronRight size={isMobile ? 16 : 20} color="rgba(255,255,255,0.9)" />
    }
  </motion.button>
);

// ─── Dot indicators ───────────────────────────────────────────────────────────
const DotIndicators = ({ total, current, onDotClick }) => (
  <div style={{ display: "flex", gap: 7, alignItems: "center", justifyContent: "center" }}>
    {Array.from({ length: total }).map((_, i) => (
      <motion.button
        key={i}
        onClick={() => onDotClick(i)}
        aria-label={`Go to project ${i + 1}`}
        animate={{
          width: i === current ? 22 : 6,
          opacity: i === current ? 1 : 0.35,
          background: i === current ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.45)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{ height: 6, borderRadius: 9999, border: "none", cursor: "pointer", padding: 0, flexShrink: 0 }}
      />
    ))}
  </div>
);

// ─── Separate Project Details Card Modal ──────────────────────────────────────
const ProjectDetailModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border ${project.accentClass} bg-[#090d16]/95 text-white shadow-[0_32px_90px_rgba(0,0,0,0.85)]`}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white/85 backdrop-blur-md transition hover:bg-white hover:text-black cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Preview Banner */}
            <div className="relative h-44 sm:h-56 w-full overflow-hidden border-b border-white/10">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover"
                onError={(e) => { e.currentTarget.src = project.fallbackImage; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/35 to-transparent" />
              <span className="absolute bottom-3 left-5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {project.type}
              </span>
            </div>

            {/* Detail Body */}
            <div className="p-5 sm:p-7">
              <h3
                id="project-modal-title"
                className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-2"
              >
                {project.title}
              </h3>

              <p className="text-xs sm:text-sm leading-relaxed text-gray-300 mb-6">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mb-6">
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  <Layers size={14} />
                  <span>Technologies</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium ${project.chipClass}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Contributions / Bullet Details */}
              <div className="mb-7 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Key Features &amp; Contributions
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-gray-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-shimmer btn-premium bg-white inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium text-black"
                  >
                    Visit Live Website <ExternalLink size={16} />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="btn-shimmer btn-premium bg-white inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium text-black"
                  >
                    Request Demo <ExternalLink size={16} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition hover:bg-white/15 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export const ProjectSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const total = projects.length;

  const wrapperRef = useRef(null);
  const [cardWidth, setCardWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const measure = () => {
      const w = wrapperRef.current.offsetWidth;
      setContainerWidth(w);
      const isMobile = w < 640;
      const cw = isMobile
        ? Math.round(w * 0.75)
        : Math.min(Math.round(w * 0.56), 500);
      setCardWidth(cw);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, []);

  const isMobile = containerWidth > 0 && containerWidth < 640;

  const carouselHeight = cardWidth > 0
    ? Math.round(cardWidth * (isMobile ? 1.28 : 1.04)) + (isMobile ? 170 : 104)
    : 580;

  // ─── Navigation ─────────────────────────────────────────────────────────────
  const handlePrev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((i) => (i - 1 + total) % total);
  }, [isAnimating, total]);

  const handleNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((i) => (i + 1) % total);
  }, [isAnimating, total]);

  const handleDotClick = useCallback(
    (index) => {
      if (isAnimating || index === currentIndex) return;
      setIsAnimating(true);
      setCurrentIndex(index);
    },
    [isAnimating, currentIndex]
  );

  const handleCardClick = useCallback(
    (offset, project) => {
      if (offset === 0) {
        setSelectedProject(project);
        return;
      }
      if (offset === 1) handleNext();
      if (offset === -1) handlePrev();
    },
    [handleNext, handlePrev]
  );

  // ─── MOBILE: Touch swipe support ────────────────────────────────────────────
  const touchStartX = useRef(null);

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (touchStartX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) >= 48) {
        if (dx < 0) handleNext();
        else handlePrev();
      }
      touchStartX.current = null;
    },
    [handleNext, handlePrev]
  );

  return (
    <section
      id="projects"
      className="bg-black py-16 sm:py-20 md:py-24 text-white"
      style={{ overflow: "hidden" }}
    >
      <div className="px-4 sm:px-6 md:px-12 lg:px-16">
        <div data-animate="stagger" className="mx-auto max-w-6xl">

          {/* ── Section heading ─────────────────────────────────────────── */}
          <div className="overflow-hidden mb-3 sm:mb-4">
            <h2
              data-animate="heading"
              className="text-center text-2xl sm:text-3xl font-normal md:text-5xl"
            >
              Featured Projects
            </h2>
          </div>

          <div
            data-animate="scale-up"
            className="section-divider mx-auto mb-5 max-w-xs transition-all duration-700 ease-out"
          />

          <p
            data-animate="fade-up"
            className="mx-auto mb-8 sm:mb-10 md:mb-12 max-w-2xl text-center text-sm sm:text-base text-gray-300"
          >
            Selected work across web, mobile, and AI products. Click any card for full details.
          </p>

          {/* ── 3D Fan Carousel ─────────────────────────────────────────── */}
          <div
            ref={wrapperRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{
              position: "relative",
              height: carouselHeight,
              overflow: "visible",
              touchAction: "pan-y",
            }}
          >
            <NavButton direction="prev" onClick={handlePrev} isMobile={isMobile} />
            <NavButton direction="next" onClick={handleNext} isMobile={isMobile} />

            {/* ── Cards ─────────────────────────────────────────────────── */}
            {cardWidth > 0 &&
              projects.map((project, i) => {
                const offset = getCircularOffset(i, currentIndex, total);
                const visuals = getCardVisuals(offset, cardWidth, isMobile);
                const isActive = offset === 0;
                const isSide = Math.abs(offset) === 1;
                const ctaHref = project.liveUrl ?? "#contact";
                const ctaLabel = project.liveUrl ? "View Project" : "Request Demo";

                return (
                  <motion.article
                    key={project.title}
                    animate={{
                      x: visuals.x,
                      y: visuals.y,
                      scale: visuals.scale,
                      opacity: visuals.opacity,
                      filter: visuals.filter,
                    }}
                    transition={SPRING}
                    onAnimationComplete={() => {
                      if (isActive) setIsAnimating(false);
                    }}
                    onClick={() => handleCardClick(offset, project)}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "50%",
                      marginLeft: -(cardWidth / 2),
                      width: cardWidth,
                      zIndex: visuals.zIndex,
                      "--card-rotate": "0deg",
                      transformOrigin: "center bottom",
                      cursor: isActive || isSide ? "pointer" : "default",
                      willChange: "transform, opacity, filter",
                    }}
                    className={`project-glass-card overflow-hidden rounded-2xl border ${project.accentClass}`}
                  >
                    {/* ── Image ────────────────────────────────────────── */}
                    <div
                      data-text={project.type}
                      className="project-card-media project-card-image-wrap relative h-40 sm:h-48 md:h-56 lg:h-60"
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                        onError={(e) => { e.currentTarget.src = project.fallbackImage; }}
                      />
                    </div>

                    {/* ── Content ──────────────────────────────────────── */}
                    <div className="p-4 sm:p-5">
                      <h3 className="mb-2 text-lg sm:text-xl md:text-2xl font-medium break-words">
                        {project.title}
                      </h3>
                      <p className="mb-4 text-xs sm:text-sm text-gray-300 line-clamp-2">
                        {project.description}
                      </p>

                      <div className="mb-4 sm:mb-5 flex flex-wrap gap-2">
                        {project.tags.slice(0, 3).map((tag) => (
                          <motion.span
                            key={tag}
                            whileHover={{ scale: 1.07 }}
                            transition={{ duration: 0.18 }}
                            className={`rounded-md border px-2 sm:px-2.5 py-1 text-xs font-medium transition-colors duration-200 cursor-default ${project.chipClass}`}
                          >
                            {tag}
                          </motion.span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 text-xs font-medium text-gray-300">
                            +{project.tags.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2.5">
                        <motion.a
                          href={ctaHref}
                          target={project.liveUrl ? "_blank" : undefined}
                          rel={project.liveUrl ? "noreferrer" : undefined}
                          onClick={(e) => e.stopPropagation()}
                          className="btn-shimmer btn-premium bg-white inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-xs sm:text-sm font-medium text-black"
                        >
                          {ctaLabel} <ExternalLink size={16} />
                        </motion.a>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="btn-premium btn-premium-outline inline-flex items-center justify-center gap-1.5 border border-white/25 px-4 sm:px-5 py-3 text-xs sm:text-sm font-medium text-white cursor-pointer"
                        >
                          <Info size={15} />
                          Details
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
          </div>

          {/* ── Dot indicators ──────────────────────────────────────────── */}
          <div className="relative z-30 mt-20 sm:mt-12">
            <DotIndicators
              total={total}
              current={currentIndex}
              onDotClick={handleDotClick}
            />
          </div>

        </div>
      </div>

      {/* ── Separate Project Details Modal Card ─────────────────────────── */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
