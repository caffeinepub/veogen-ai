import { Link } from "@tanstack/react-router";
import { CheckCircle2, Film, Loader2, Sparkles, Zap } from "lucide-react";
import { useState } from "react";
import { VideoStatus } from "../backend";
import { useCreateJob } from "../hooks/useVideoJobs";
import { useListJobs } from "../hooks/useVideoJobs";
import {
  ASPECT_RATIOS,
  DURATIONS,
  formatTimestamp,
  getStatusClass,
  getStatusLabel,
} from "../types/video";

const MAX_CHARS = 500;

const STYLE_OPTIONS = [
  {
    id: "Cinematic",
    label: "Cinematic",
    emoji: "🎬",
    desc: "Film-like quality",
  },
  { id: "Realistic", label: "Realistic", emoji: "📷", desc: "True-to-life" },
  { id: "Abstract", label: "Abstract", emoji: "🌀", desc: "Artistic & fluid" },
  { id: "Anime", label: "Anime", emoji: "✨", desc: "Japanese animation" },
  {
    id: "3D Render",
    label: "3D Render",
    emoji: "🧊",
    desc: "CGI & 3D visuals",
  },
  {
    id: "Neon Noir",
    label: "Neon Noir",
    emoji: "🌆",
    desc: "Dark neon aesthetic",
  },
] as const;

type StyleId = (typeof STYLE_OPTIONS)[number]["id"];

export default function GeneratePage() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState<StyleId>("Cinematic");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [duration, setDuration] = useState("8");
  const [successId, setSuccessId] = useState<bigint | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { mutate: createJob, isPending } = useCreateJob();
  const { data: jobs = [] } = useListJobs();
  const recentJobs = jobs.slice(0, 3);

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setSuccessId(null);
    setErrorMsg(null);
    createJob(
      { prompt: prompt.trim(), style, aspectRatio, duration },
      {
        onSuccess: (id) => {
          setSuccessId(id);
          setPrompt("");
        },
        onError: (err) => {
          setErrorMsg(err.message ?? "Failed to create job. Please try again.");
        },
      },
    );
  }

  const charCount = prompt.length;
  const charOver = charCount > MAX_CHARS;

  return (
    <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">
      {/* Page header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">
          Generate Video
        </h1>
        <p className="text-sm text-muted-foreground">
          Turn your words into cinematic videos
        </p>
      </div>

      {/* Success banner */}
      {successId !== null && (
        <div
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm"
          style={{
            background: "oklch(0.25 0.1 142 / 0.25)",
            border: "1px solid oklch(0.5 0.15 142 / 0.35)",
            color: "oklch(0.78 0.17 142)",
          }}
          data-ocid="success-banner"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            Video queued successfully! You can track progress in the Gallery.
          </span>
          <Link
            to="/gallery"
            className="font-semibold underline underline-offset-2 whitespace-nowrap"
            style={{ color: "oklch(0.78 0.17 142)" }}
          >
            View Gallery →
          </Link>
        </div>
      )}

      {/* Error banner */}
      {errorMsg && (
        <div
          className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm"
          style={{
            background: "oklch(0.25 0.1 22 / 0.25)",
            border: "1px solid oklch(0.55 0.16 22 / 0.35)",
            color: "oklch(0.78 0.18 22)",
          }}
          data-ocid="error-banner"
        >
          <Zap size={15} />
          {errorMsg}
        </div>
      )}

      {/* Generation form */}
      <form
        onSubmit={handleGenerate}
        className="rounded-2xl p-6 space-y-6 shadow-elevated"
        style={{
          background: "oklch(var(--card))",
          border: "1px solid oklch(var(--border))",
        }}
      >
        {/* Prompt */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="video-prompt"
              className="text-sm font-semibold text-foreground"
            >
              Video Prompt
            </label>
            <span
              className="text-xs font-mono tabular-nums"
              style={{
                color: charOver
                  ? "oklch(0.75 0.18 22)"
                  : "oklch(var(--muted-foreground))",
              }}
            >
              {charCount}/{MAX_CHARS}
            </span>
          </div>
          <textarea
            id="video-prompt"
            className="input-dark resize-none"
            style={{ minHeight: "120px" }}
            value={prompt}
            onChange={(e) => {
              if (e.target.value.length <= MAX_CHARS) setPrompt(e.target.value);
            }}
            placeholder="A cinematic aerial shot of neon-lit city streets at night, rain-soaked pavement reflecting colorful lights, slow push forward..."
            data-ocid="prompt-input"
            required
          />
        </div>

        {/* Style selector — visual card grid */}
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">Style</p>
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
            {STYLE_OPTIONS.map((s) => {
              const isActive = style === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStyle(s.id)}
                  className="relative flex flex-col items-center gap-1.5 px-2 py-3 rounded-xl text-center transition-smooth"
                  style={{
                    background: isActive
                      ? "oklch(0.72 0.17 237 / 0.12)"
                      : "oklch(var(--muted))",
                    border: isActive
                      ? "1.5px solid oklch(0.72 0.17 237 / 0.55)"
                      : "1.5px solid transparent",
                    color: isActive
                      ? "oklch(0.82 0.17 237)"
                      : "oklch(var(--muted-foreground))",
                    boxShadow: isActive
                      ? "0 0 14px oklch(0.72 0.17 237 / 0.18)"
                      : "none",
                  }}
                  data-ocid={`style-${s.id.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <span className="text-xl leading-none">{s.emoji}</span>
                  <span className="text-xs font-semibold leading-tight">
                    {s.label}
                  </span>
                  <span
                    className="text-[10px] leading-tight hidden sm:block"
                    style={{
                      color: isActive
                        ? "oklch(0.72 0.14 237)"
                        : "oklch(var(--muted-foreground))",
                      opacity: 0.8,
                    }}
                  >
                    {s.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Aspect Ratio + Duration */}
        <div className="grid grid-cols-2 gap-5">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">
              Aspect Ratio
            </p>
            <div className="flex gap-1.5 flex-wrap">
              {ASPECT_RATIOS.map(({ label, value }) => {
                const isActive = aspectRatio === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setAspectRatio(value)}
                    className="flex-1 min-w-fit py-2 px-2 rounded-lg text-xs font-medium transition-smooth"
                    style={{
                      background: isActive
                        ? "oklch(0.72 0.17 237 / 0.15)"
                        : "oklch(var(--muted))",
                      color: isActive
                        ? "oklch(0.82 0.17 237)"
                        : "oklch(var(--muted-foreground))",
                      border: isActive
                        ? "1px solid oklch(0.72 0.17 237 / 0.4)"
                        : "1px solid oklch(var(--border))",
                    }}
                    data-ocid={`ratio-${value.replace(":", "x")}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">Duration</p>
            <div className="flex gap-1.5">
              {DURATIONS.map(({ label, value }) => {
                const isActive = duration === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setDuration(value)}
                    className="flex-1 py-2 rounded-lg text-xs font-medium transition-smooth"
                    style={{
                      background: isActive
                        ? "oklch(0.72 0.17 237 / 0.15)"
                        : "oklch(var(--muted))",
                      color: isActive
                        ? "oklch(0.82 0.17 237)"
                        : "oklch(var(--muted-foreground))",
                      border: isActive
                        ? "1px solid oklch(0.72 0.17 237 / 0.4)"
                        : "1px solid oklch(var(--border))",
                    }}
                    data-ocid={`duration-${value}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn-primary w-full py-3 text-base"
          disabled={isPending || !prompt.trim() || charOver}
          data-ocid="generate-submit"
        >
          {isPending ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Generate Video
            </>
          )}
        </button>
      </form>

      {/* Recent jobs preview */}
      {recentJobs.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-base font-semibold text-foreground flex items-center gap-2">
              <Film size={16} className="opacity-70" />
              Recent Generations
            </h2>
            <Link
              to="/gallery"
              className="text-xs font-medium transition-smooth"
              style={{ color: "oklch(0.72 0.17 237)" }}
              data-ocid="view-all-link"
            >
              View all →
            </Link>
          </div>
          <div className="space-y-2">
            {recentJobs.map((job) => (
              <div
                key={job.id.toString()}
                className="flex items-center justify-between px-4 py-3 rounded-xl transition-smooth"
                style={{
                  background: "oklch(var(--card))",
                  border: "1px solid oklch(var(--border))",
                }}
                data-ocid="recent-job-row"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {job.prompt}
                  </p>
                  <p className="text-xs mt-0.5 text-muted-foreground">
                    {job.style} · {job.aspect_ratio} · {job.duration}s ·{" "}
                    {formatTimestamp(job.created_at)}
                  </p>
                </div>
                <span
                  className={`${getStatusClass(job.status)} ml-3 flex-shrink-0`}
                >
                  {job.status === VideoStatus.processing && (
                    <Loader2 size={10} className="animate-spin" />
                  )}
                  {getStatusLabel(job.status)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
