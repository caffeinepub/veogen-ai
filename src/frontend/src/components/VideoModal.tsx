import {
  AlertTriangle,
  Calendar,
  Clock,
  Film,
  Loader2,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { VideoStatus } from "../backend";
import type { VideoJob } from "../types/video";
import {
  formatTimestamp,
  getStatusClass,
  getStatusLabel,
} from "../types/video";

interface VideoModalProps {
  job: VideoJob;
  onClose: () => void;
  onDelete: (id: bigint) => void;
  isDeleting?: boolean;
}

export function VideoModal({
  job,
  onClose,
  onDelete,
  isDeleting,
}: VideoModalProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    onDelete(job.id);
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "oklch(0 0 0 / 0.75)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      role="presentation"
      data-ocid="video-modal-backdrop"
    >
      <dialog
        open
        className="relative w-full max-w-2xl rounded-2xl overflow-hidden shadow-elevated p-0 border-0"
        aria-label={`Video: ${job.prompt}`}
        data-ocid="video-modal-dialog"
        style={{
          background: "oklch(var(--card))",
          border: "1px solid oklch(var(--border))",
        }}
      >
        {/* Close button */}
        <button
          type="button"
          className="absolute top-3 right-3 z-10 btn-ghost p-2 rounded-lg"
          onClick={onClose}
          aria-label="Close modal"
          data-ocid="modal-close"
        >
          <X size={16} />
        </button>

        {/* Video player / placeholder */}
        <div
          className="relative aspect-video flex items-center justify-center"
          style={{ background: "oklch(0.1 0.004 265)" }}
        >
          {job.video_url && job.status === VideoStatus.completed ? (
            <video
              src={job.video_url}
              controls
              className="w-full h-full"
              style={{ maxHeight: "360px" }}
              data-ocid="modal-video-player"
            >
              <track kind="captions" />
            </video>
          ) : job.status === VideoStatus.processing ? (
            <div className="flex flex-col items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center animate-pulse-glow"
                style={{
                  background: "oklch(0.72 0.17 237 / 0.12)",
                  border: "1px solid oklch(0.72 0.17 237 / 0.3)",
                }}
              >
                <Loader2
                  size={28}
                  className="animate-spin"
                  style={{ color: "oklch(0.72 0.17 237)" }}
                />
              </div>
              <div className="text-center">
                <p
                  className="font-display text-base font-semibold mb-1"
                  style={{ color: "oklch(0.72 0.17 237)" }}
                >
                  Generating your video...
                </p>
                <p
                  className="text-sm"
                  style={{ color: "oklch(var(--muted-foreground))" }}
                >
                  This may take a few minutes
                </p>
              </div>
            </div>
          ) : job.status === VideoStatus.failed ? (
            <div className="flex flex-col items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: "oklch(0.4 0.14 22 / 0.15)",
                  border: "1px solid oklch(0.5 0.16 22 / 0.3)",
                }}
              >
                <AlertTriangle
                  size={28}
                  style={{ color: "oklch(0.75 0.18 22)" }}
                />
              </div>
              <div className="text-center px-6">
                <p
                  className="font-display text-base font-semibold mb-1"
                  style={{ color: "oklch(0.75 0.18 22)" }}
                >
                  Generation Failed
                </p>
                {job.error_message && (
                  <p
                    className="text-sm break-words"
                    style={{ color: "oklch(var(--muted-foreground))" }}
                  >
                    {job.error_message}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 opacity-40">
              <Film
                size={32}
                style={{ color: "oklch(var(--muted-foreground))" }}
              />
              <p
                className="text-sm"
                style={{ color: "oklch(var(--muted-foreground))" }}
              >
                Queued
              </p>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Status + header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex-1 min-w-0">
              <span
                className={`${getStatusClass(job.status)} mb-2 inline-flex`}
              >
                {job.status === VideoStatus.processing && (
                  <Loader2 size={10} className="animate-spin" />
                )}
                {getStatusLabel(job.status)}
              </span>
              <p
                className="font-display text-base font-semibold leading-snug break-words"
                style={{ color: "oklch(var(--foreground))" }}
                data-ocid="modal-prompt-text"
              >
                {job.prompt}
              </p>
            </div>
          </div>

          {/* Metadata grid */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 p-3 rounded-xl"
            style={{ background: "oklch(var(--muted) / 0.5)" }}
          >
            <MetaItem label="Style" value={job.style} />
            <MetaItem label="Ratio" value={job.aspect_ratio} />
            <MetaItem
              label="Duration"
              value={`${job.duration}s`}
              icon={<Clock size={12} />}
            />
            <MetaItem
              label="Created"
              value={formatTimestamp(job.created_at)}
              icon={<Calendar size={12} />}
            />
          </div>

          {job.completed_at && (
            <p
              className="text-xs mb-4"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              Completed: {formatTimestamp(job.completed_at)}
            </p>
          )}

          {/* Failed error message */}
          {job.status === VideoStatus.failed && job.error_message && (
            <div
              className="flex items-start gap-2 p-3 rounded-xl mb-4 text-sm"
              style={{
                background: "oklch(0.4 0.14 22 / 0.1)",
                border: "1px solid oklch(0.5 0.16 22 / 0.2)",
                color: "oklch(0.75 0.18 22)",
              }}
              data-ocid="modal-error-message"
            >
              <AlertTriangle size={14} className="shrink-0 mt-0.5" />
              <span className="break-words">{job.error_message}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              className="btn-ghost text-sm"
              onClick={onClose}
              data-ocid="modal-cancel"
            >
              Close
            </button>

            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-smooth"
              onClick={handleDelete}
              disabled={isDeleting}
              style={{
                background: confirmDelete
                  ? "oklch(0.55 0.18 22)"
                  : "oklch(0.4 0.14 22 / 0.15)",
                color: confirmDelete ? "white" : "oklch(0.75 0.18 22)",
                border: `1px solid ${confirmDelete ? "transparent" : "oklch(0.5 0.16 22 / 0.3)"}`,
                cursor: isDeleting ? "not-allowed" : "pointer",
                opacity: isDeleting ? 0.6 : 1,
              }}
              data-ocid="modal-delete"
            >
              {isDeleting ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Trash2 size={14} />
              )}
              {confirmDelete ? "Confirm Delete" : "Delete"}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

function MetaItem({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <p
        className="text-xs mb-0.5"
        style={{ color: "oklch(var(--muted-foreground))" }}
      >
        {label}
      </p>
      <p
        className="text-sm font-semibold flex items-center gap-1"
        style={{ color: "oklch(var(--foreground))" }}
      >
        {icon}
        {value}
      </p>
    </div>
  );
}
