import { Film, Loader2 } from "lucide-react";
import { VideoStatus } from "../backend";
import type { VideoJob } from "../types/video";
import {
  formatTimestamp,
  getStatusClass,
  getStatusLabel,
} from "../types/video";

interface VideoCardProps {
  job: VideoJob;
  onClick: (job: VideoJob) => void;
}

function StatusBadge({ status }: { status: VideoStatus }) {
  const isProcessing = status === VideoStatus.processing;
  return (
    <span className={getStatusClass(status)}>
      {isProcessing ? (
        <Loader2 size={10} className="animate-spin" />
      ) : (
        <span
          className="inline-block w-1.5 h-1.5 rounded-full"
          style={{
            background:
              status === VideoStatus.completed
                ? "oklch(0.75 0.17 142)"
                : status === VideoStatus.failed
                  ? "oklch(0.75 0.18 22)"
                  : "oklch(0.82 0.16 85)",
          }}
        />
      )}
      {getStatusLabel(status)}
    </span>
  );
}

export function VideoCard({ job, onClick }: VideoCardProps) {
  return (
    <button
      type="button"
      className="card-video group w-full text-left"
      data-ocid="gallery-video-card"
      onClick={() => onClick(job)}
      aria-label={`Video: ${job.prompt}`}
    >
      {/* Thumbnail area */}
      <div
        className="relative aspect-video flex items-center justify-center overflow-hidden"
        style={{ background: "oklch(0.15 0.006 265)" }}
      >
        {job.video_url && job.status === VideoStatus.completed ? (
          <div className="w-full h-full flex items-center justify-center">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.18 0.02 265), oklch(0.22 0.05 290))",
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "oklch(0 0 0 / 0.5)" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                    style={{ color: "white", marginLeft: "2px" }}
                    aria-hidden="true"
                    role="img"
                  >
                    <title>Play</title>
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ) : job.thumbnail_url ? (
          <img
            src={job.thumbnail_url}
            alt={job.prompt}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2">
            {job.status === VideoStatus.processing ? (
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center animate-pulse-glow"
                  style={{
                    background: "oklch(0.72 0.17 237 / 0.15)",
                    border: "1px solid oklch(0.72 0.17 237 / 0.3)",
                  }}
                >
                  <Loader2
                    size={22}
                    className="animate-spin"
                    style={{ color: "oklch(0.72 0.17 237)" }}
                  />
                </div>
                <p
                  className="text-xs"
                  style={{ color: "oklch(0.72 0.17 237)" }}
                >
                  Generating...
                </p>
              </div>
            ) : (
              <Film
                size={28}
                style={{
                  color: "oklch(var(--muted-foreground))",
                  opacity: 0.4,
                }}
              />
            )}
          </div>
        )}

        {/* Status badge */}
        <div className="absolute top-2 left-2">
          <StatusBadge status={job.status} />
        </div>

        {/* Duration pill */}
        <div
          className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-xs font-mono font-semibold"
          style={{ background: "oklch(0 0 0 / 0.7)", color: "oklch(0.9 0 0)" }}
        >
          {job.duration}s
        </div>
      </div>

      {/* Card body */}
      <div className="p-3">
        <p
          className="text-sm font-medium line-clamp-2 mb-2 min-h-[2.5rem]"
          style={{ color: "oklch(var(--foreground))" }}
        >
          {job.prompt}
        </p>
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className="text-xs px-2 py-0.5 rounded-md font-medium"
            style={{
              background: "oklch(0.72 0.17 237 / 0.1)",
              color: "oklch(0.72 0.17 237)",
            }}
          >
            {job.style}
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-md font-medium"
            style={{
              background: "oklch(var(--muted))",
              color: "oklch(var(--muted-foreground))",
            }}
          >
            {job.aspect_ratio}
          </span>
          <span
            className="text-xs ml-auto"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {formatTimestamp(job.created_at)}
          </span>
        </div>
      </div>
    </button>
  );
}
