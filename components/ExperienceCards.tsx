"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import LanyardBadge from "@/components/ui/lanyard-badge";
import { ArrowUpRight, X, Building2, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export type ExperienceData = {
  id: "jt-tech" | "internship";
  company: string;
  badgeCode: string;
  role: string;
  period: string;
  location: string;
  image: string;
  headerGradient: string;
  strapColor: string;
  strapLabel: string;
  strapText: string;
  accentColor: string;
  summary: string;
  description: string;
  highlights: string[];
  skills: string[];
  href: string;
};

export const EXPERIENCES: ExperienceData[] = [
  {
    id: "jt-tech",
    company: "JT Tech Solutions",
    badgeCode: "NO. 001",
    role: "Full-Stack Developer Intern",
    period: "Jun 2024 – Aug 2024",
    location: "Mumbai · Hybrid",
    image: "/images/Jt_Tech.jpg",
    headerGradient: "linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #3B82F6 100%)",
    strapColor: "#1E3A8A",
    strapLabel: "JT TECH 2024",
    strapText: "software engineering & web systems",
    accentColor: "#3B82F6",
    summary:
      "Engineered responsive web applications and scalable UI component architectures with modern React and TypeScript.",
    description:
      "Contributed to client-facing web products by developing dynamic interfaces, optimizing client-side performance, and implementing robust state management workflows with strict TypeScript typing.",
    highlights: [
      "Built performant React components with reusable design token systems.",
      "Integrated secure API endpoints and optimized data fetching strategies.",
      "Collaborated closely with cross-functional teams using Agile sprints and Git.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Git"],
    href: "/experience/jt-tech",
  },
  {
    id: "internship",
    company: "AI & ML Research Lab",
    badgeCode: "NO. 002",
    role: "AI & Machine Learning Intern",
    period: "Dec 2023 – Mar 2024",
    location: "Remote · Research",
    image: "/images/Internship.png",
    headerGradient: "linear-gradient(135deg, #047857 0%, #059669 50%, #10B981 100%)",
    strapColor: "#064E3B",
    strapLabel: "AI/ML FELLOWSHIP",
    strapText: "machine learning & intelligent systems",
    accentColor: "#10B981",
    summary:
      "Designed and evaluated predictive machine learning models, data preprocessing pipelines, and automated inference endpoints.",
    description:
      "Researched algorithmic approaches for computer vision and structured data classification. Built automated data pipelines and exposed inference APIs for real-time web applications.",
    highlights: [
      "Trained and fine-tuned supervised ML models with scikit-learn & PyTorch.",
      "Built high-throughput data cleaning and feature engineering pipelines.",
      "Deployed REST inference microservices connected to frontend dashboards.",
    ],
    skills: ["Python", "PyTorch", "scikit-learn", "FastAPI", "Data Analysis", "Computer Vision"],
    href: "/experience/internship",
  },
];

/** Full-size image ID card face (No text or content, just the image edge-to-edge) */
export function BadgeImageFace({ exp }: { exp: ExperienceData }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-neutral-900 rounded-[18px] select-none pointer-events-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={exp.image}
        alt={exp.company}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className="w-full h-full object-cover object-center block pointer-events-none select-none"
        style={{
          userSelect: "none",
          WebkitUserDrag: "none",
          WebkitTouchCallout: "none",
        } as React.CSSProperties}
        loading="eager"
        decoding="async"
      />
      {/* Subtle glass reflection highlight */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10 pointer-events-none" />
    </div>
  );
}

export function ExperienceCards() {
  const [selectedExp, setSelectedExp] = useState<ExperienceData | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedExp(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative w-full py-4 flex flex-col space-y-24 items-center">
      {/* ── PLAYABLE CARDS RENDERED ONE BY ONE IN FULL-WIDTH CONTAINERS ──── */}
      {EXPERIENCES.map((exp) => (
        <div key={exp.id} className="relative w-full flex flex-col items-center justify-center">
          {/* Full-width interactive lanyard badge */}
          <div className="w-full flex justify-center">
            <LanyardBadge
              front={<BadgeImageFace exp={exp} />}
              back={<BadgeImageFace exp={exp} />}
              strapColor={exp.strapColor}
              strapText={exp.strapText}
              strapLabel={exp.strapLabel}
              inkColor="#F3F4F6"
              cardWidth={280}
              height="620px"
              flipButton={false}
              onCardClick={() => setSelectedExp(exp)}
              className="w-full"
            />
          </div>

          {/* Experience info & modal trigger under card */}
          <div className="mt-2 flex flex-col items-center text-center">
            <button
              type="button"
              onClick={() => setSelectedExp(exp)}
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-foreground/5 hover:bg-foreground/10 border border-foreground/15 text-sm font-semibold text-foreground transition-all shadow-sm hover:scale-[1.02]"
            >
              <span>{exp.company} — {exp.role}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-foreground/70" />
            </button>
            <span className="text-xs text-foreground/50 mt-1.5 font-mono">
              Drag to swing • Click card for details
            </span>
          </div>
        </div>
      ))}

      {/* ── DETAIL MODAL (SIDE-BY-SIDE ID & EXPLANATION) ─────────────── */}
      {selectedExp && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedExp(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-neutral-950 text-white rounded-3xl border border-white/15 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Button */}
            <button
              type="button"
              onClick={() => setSelectedExp(null)}
              className="absolute right-5 top-5 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Body: Side-by-side ID badge & content */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Left Column: Interactive Full-Image ID Card */}
              <div className="md:col-span-5 flex flex-col items-center justify-center">
                <div className="relative w-full max-w-[270px]">
                  <LanyardBadge
                    front={<BadgeImageFace exp={selectedExp} />}
                    back={<BadgeImageFace exp={selectedExp} />}
                    strapColor={selectedExp.strapColor}
                    strapText={selectedExp.strapText}
                    strapLabel={selectedExp.strapLabel}
                    inkColor="#F3F4F6"
                    cardWidth={230}
                    height="470px"
                    flipButton={true}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Right Column: Content Explanation */}
              <div className="md:col-span-7 flex flex-col justify-center space-y-5 text-left">
                {/* Meta pills */}
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm"
                    style={{ background: selectedExp.headerGradient }}
                  >
                    {selectedExp.badgeCode}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/80 border border-white/10">
                    <Calendar className="w-3.5 h-3.5 text-white/60" />
                    <span>{selectedExp.period}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/80 border border-white/10">
                    <MapPin className="w-3.5 h-3.5 text-white/60" />
                    <span>{selectedExp.location}</span>
                  </span>
                </div>

                {/* Role and Company */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                    {selectedExp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-base text-white/70 mt-1 font-medium">
                    <Building2 className="w-4 h-4 text-white/50" />
                    <span>{selectedExp.company}</span>
                  </div>
                </div>

                {/* Concise explanation */}
                <p className="text-sm md:text-base text-white/90 leading-relaxed font-normal">
                  {selectedExp.summary}
                </p>
                <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                  {selectedExp.description}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2 pt-1">
                  <h5 className="text-xs font-mono uppercase tracking-wider text-white/50">
                    Key Contributions
                  </h5>
                  <div className="space-y-1.5">
                    {selectedExp.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs md:text-sm text-white/85">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="pt-2">
                  <h5 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-2">
                    Technologies
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedExp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/10 text-white/90 border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-white/10">
                  <Link
                    href={selectedExp.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/30"
                  >
                    <span>Read Full Experience Page</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedExp(null)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExperienceCards;
