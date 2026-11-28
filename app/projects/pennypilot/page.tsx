import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Cpu,
  Layers,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Shield,
  Wallet,
} from "lucide-react";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/data/projects";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "PennyPilot Case Study — AI Personal Finance & Accounting Platform",
  description:
    "Engineering deep dive into PennyPilot: An intelligent, privacy-first personal finance platform combining deterministic integer accounting, grounded Gemini AI intelligence, and multimodal receipt digitization.",
};

const PIPELINE_STAGES = [
  {
    step: "01",
    title: "Deterministic Integer Accounting Ledger",
    tech: "FastAPI • Python • Integer Minor Units",
    description:
      "All monetary values are parsed, calculated, and stored strictly as 64-bit integer minor currency units (e.g. cents/paise). This completely eliminates floating-point representation drift (IEEE 754 rounding anomalies) across recurring calculations, tax breakdowns, and balance reconciliations.",
  },
  {
    step: "02",
    title: "Multimodal Receipt Digitization & OCR Extraction",
    tech: "Gemini Vision 1.5 • Structured JSON Schemas",
    description:
      "Uploaded receipt images and PDFs are processed through a structured multimodal extraction pipeline. Gemini Vision accurately parses merchant names, transaction timestamps, itemized line totals, and sales tax into validated Pydantic models with automated confidence scores.",
  },
  {
    step: "03",
    title: "Grounded AI Financial Advisor & Tool Calling",
    tech: "Gemini Function Calling • Context Grounding",
    description:
      "Conversational financial intelligence is strictly grounded using deterministic tool calling. The LLM cannot hallucinate account balances; it calls sandboxed ledger queries to retrieve verified transaction aggregates before composing budgeting advice and anomaly warnings.",
  },
  {
    step: "04",
    title: "Serverless PostgreSQL & Asynchronous Data Layer",
    tech: "Neon PostgreSQL • SQLAlchemy Async • Alembic",
    description:
      "Engineered with an asynchronous database driver pool communicating with a serverless Neon PostgreSQL cluster. Connection pooling, indexed temporal transaction lookups, and Alembic migrations ensure sub-50ms API response times under high concurrency.",
  },
  {
    step: "05",
    title: "Progressive Web App (PWA) with Offline Client State",
    tech: "React 19 • TypeScript • Tailwind CSS • Service Workers",
    description:
      "Built with a responsive, installable mobile-first PWA interface. Service workers cache core application shells and offline transaction staging queues, automatically syncing pending modifications upon network reconnection.",
  },
];

const ENGINEERING_CHALLENGES = [
  {
    challenge: "Floating-Point Drift in Financial Ledgers",
    problem:
      "Standard floating-point floats accumulate rounding errors across multi-step split transactions and currency conversions, leading to unbalanced balance sheets.",
    solution:
      "Enforced a strict integer-only arithmetic invariant across the database schema, Pydantic validation boundaries, and REST API contracts, standardizing all currency fields in minor units.",
  },
  {
    challenge: "Receipt OCR Inaccuracies on Wrinkled & Low-Light Images",
    problem:
      "Traditional Tesseract OCR engines produced high error rates on faded thermal receipt paper, skewed angles, and non-standard merchant formats.",
    solution:
      "Replaced heuristic OCR with multimodal vision models prompted with strict JSON schema constraints and automated validation rules, boosting successful extraction accuracy to >97%.",
  },
  {
    challenge: "Free-Tier Serverless Cold Starts",
    problem:
      "Container spin-downs on free-tier cloud hosting caused noticeable latency on initial API requests after idle periods.",
    solution:
      "Implemented intelligent optimistic client UI updates, cached dashboard telemetry in IndexedDB, and configured automated health-ping keepalives during active user sessions.",
  },
];

export default async function PennyPilotCaseStudyPage() {
  const project = await getProjectBySlug("pennypilot");
  if (!project) return notFound();

  return (
    <article className="mx-auto max-w-5xl px-6 py-16 sm:px-8 md:py-24">
      <Link
        href="/#projects"
        className="group mb-8 inline-flex items-center gap-2 font-body text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
      >
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
        Back to Projects
      </Link>

      <header className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card/95 via-card/85 to-card/95 p-8 sm:p-12 shadow-xl backdrop-blur-md">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="accent">Case Study</Badge>
            <span className="font-mono text-xs font-semibold text-accent">
              AI Finance • Full-Stack PWA
            </span>
          </div>
          <h1 className="mt-4 font-display text-4xl italic text-card-foreground sm:text-5xl md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-2 font-body text-base font-medium text-accent sm:text-lg">
            Deterministic Accounting & Multimodal AI Finance Platform
          </p>
          <p className="mt-5 max-w-3xl font-body text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "primary",
                  className: "gap-2 px-6 py-2.5 font-body text-sm font-semibold shadow-lg shadow-accent/20",
                })}
              >
                <ExternalLink size={16} /> Live Application
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "outline",
                  className: "gap-2 px-6 py-2.5 font-body text-sm font-medium hover:border-accent/40",
                })}
              >
                <Github size={16} /> View Code
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Tech Stack Pills */}
      <section className="mt-12">
        <h2 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Technologies & Infrastructure
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t} variant="outline" className="px-3.5 py-1.5 font-body text-xs">
              {t}
            </Badge>
          ))}
        </div>
      </section>

      {/* Pipeline Architecture */}
      <section className="mt-16">
        <h2 className="font-display text-2xl italic text-card-foreground sm:text-3xl">
          System Architecture & Core Pipelines
        </h2>
        <p className="mt-2 font-body text-sm text-muted-foreground sm:text-base">
          End-to-end flow from client-side transaction capture to serverless ledger persistence and multimodal AI extraction.
        </p>

        <div className="mt-8 space-y-6">
          {PIPELINE_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8 backdrop-blur-sm transition-all hover:border-accent/40 hover:bg-card/90"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-accent">
                      {stage.step}
                    </span>
                    <h3 className="font-body text-base font-semibold text-card-foreground sm:text-lg">
                      {stage.title}
                    </h3>
                  </div>
                  <span className="mt-1 inline-block font-mono text-xs text-muted-foreground">
                    {stage.tech}
                  </span>
                </div>
              </div>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Challenges */}
      <section className="mt-16">
        <h2 className="font-display text-2xl italic text-card-foreground sm:text-3xl">
          Engineering Challenges & Trade-offs
        </h2>
        <p className="mt-2 font-body text-sm text-muted-foreground sm:text-base">
          Architectural decisions and technical solutions implemented during production design.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_CHALLENGES.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-border/80 bg-card/60 p-6 backdrop-blur-sm"
            >
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Shield size={18} />
                </div>
                <h3 className="mt-4 font-body text-sm font-semibold text-card-foreground sm:text-base">
                  {item.challenge}
                </h3>
                <div className="mt-3 space-y-2 font-body text-xs leading-relaxed text-muted-foreground">
                  <p>
                    <strong className="text-foreground">Problem:</strong> {item.problem}
                  </p>
                  <p>
                    <strong className="text-accent">Solution:</strong> {item.solution}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
