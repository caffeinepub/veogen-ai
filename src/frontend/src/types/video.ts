import type { JobId, Timestamp, VideoJob, VideoStatus } from "../backend";

export type { VideoJob, VideoStatus, JobId, Timestamp };

export interface GenerateVideoParams {
  prompt: string;
  style: string;
  aspectRatio: string;
  duration: string;
}

export const VIDEO_STYLES = [
  "Cinematic",
  "Anime",
  "Realistic",
  "Cartoon",
  "Artistic",
  "Documentary",
  "Fantasy",
  "Sci-Fi",
] as const;

export const ASPECT_RATIOS = [
  { label: "16:9", value: "16:9" },
  { label: "9:16", value: "9:16" },
  { label: "1:1", value: "1:1" },
  { label: "4:3", value: "4:3" },
] as const;

export const DURATIONS = [
  { label: "5s", value: "5" },
  { label: "8s", value: "8" },
  { label: "15s", value: "15" },
] as const;

export function getStatusLabel(status: VideoStatus): string {
  const labels: Record<VideoStatus, string> = {
    completed: "Completed",
    queued: "Queued",
    processing: "Processing",
    failed: "Failed",
  };
  return labels[status] ?? status;
}

export function getStatusClass(status: VideoStatus): string {
  const classes: Record<VideoStatus, string> = {
    completed: "badge-success",
    queued: "badge-queued",
    processing: "badge-processing",
    failed: "badge-error",
  };
  return classes[status] ?? "badge-queued";
}

export function formatTimestamp(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  const date = new Date(ms);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
