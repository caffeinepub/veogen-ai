import { Link } from "@tanstack/react-router";
import { Clapperboard, Images } from "lucide-react";
import { useState } from "react";
import { VideoStatus } from "../backend";
import { VideoCard } from "../components/VideoCard";
import { VideoModal } from "../components/VideoModal";
import { useDeleteJob, useListJobs } from "../hooks/useVideoJobs";
import type { VideoJob } from "../types/video";

type FilterTab = "all" | "completed" | "processing" | "failed";

const TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "completed", label: "Completed" },
  { id: "processing", label: "Processing" },
  { id: "failed", label: "Failed" },
];

function GallerySkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-6">
        <div className="skeleton h-7 w-44 mb-2 rounded-lg" />
        <div className="skeleton h-4 w-32 rounded" />
      </div>
      <div className="flex gap-2 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton h-8 w-24 rounded-lg" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }, (_, i) => `sk-${i}`).map((key) => (
          <div key={key} className="rounded-xl overflow-hidden">
            <div className="skeleton aspect-video w-full" />
            <div
              className="p-3 space-y-2"
              style={{ background: "oklch(var(--card))" }}
            >
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-4 w-3/4 rounded" />
              <div className="flex gap-2">
                <div className="skeleton h-5 w-16 rounded" />
                <div className="skeleton h-5 w-12 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const { data: jobs = [], isLoading } = useListJobs();
  const { mutate: deleteJob, isPending: isDeleting } = useDeleteJob();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selectedJob, setSelectedJob] = useState<VideoJob | null>(null);

  if (isLoading) return <GallerySkeleton />;

  const filteredJobs = jobs.filter((job) => {
    if (activeTab === "all") return true;
    if (activeTab === "completed") return job.status === VideoStatus.completed;
    if (activeTab === "processing")
      return (
        job.status === VideoStatus.processing ||
        job.status === VideoStatus.queued
      );
    if (activeTab === "failed") return job.status === VideoStatus.failed;
    return true;
  });

  const counts = {
    all: jobs.length,
    completed: jobs.filter((j) => j.status === VideoStatus.completed).length,
    processing: jobs.filter(
      (j) =>
        j.status === VideoStatus.processing || j.status === VideoStatus.queued,
    ).length,
    failed: jobs.filter((j) => j.status === VideoStatus.failed).length,
  };

  const handleDelete = (id: bigint) => {
    deleteJob(id, {
      onSuccess: () => {
        setSelectedJob(null);
      },
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1
              className="font-display text-2xl font-bold"
              style={{ color: "oklch(var(--foreground))" }}
            >
              Video Gallery
            </h1>
            {jobs.length > 0 && (
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                style={{
                  background: "oklch(0.72 0.17 237 / 0.15)",
                  color: "oklch(0.75 0.17 237)",
                  border: "1px solid oklch(0.72 0.17 237 / 0.2)",
                }}
                data-ocid="gallery-count-badge"
              >
                {jobs.length} video{jobs.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>
          <p
            className="text-sm"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            Your generated videos — auto-refreshing every 3s
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div
        className="flex items-center gap-1 mb-6 p-1 rounded-xl w-fit"
        style={{
          background: "oklch(var(--muted) / 0.5)",
          border: "1px solid oklch(var(--border))",
        }}
        data-ocid="gallery-filter-tabs"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-smooth"
            style={
              activeTab === tab.id
                ? {
                    background: "oklch(var(--card))",
                    color: "oklch(var(--foreground))",
                    boxShadow: "0 1px 3px oklch(0 0 0 / 0.2)",
                  }
                : {
                    color: "oklch(var(--muted-foreground))",
                    background: "transparent",
                  }
            }
            onClick={() => setActiveTab(tab.id)}
            data-ocid={`filter-tab-${tab.id}`}
          >
            {tab.label}
            {counts[tab.id] > 0 && (
              <span
                className="px-1.5 py-0 rounded-full text-xs"
                style={{
                  background:
                    activeTab === tab.id
                      ? "oklch(0.72 0.17 237 / 0.15)"
                      : "oklch(var(--border))",
                  color:
                    activeTab === tab.id
                      ? "oklch(0.75 0.17 237)"
                      : "oklch(var(--muted-foreground))",
                }}
              >
                {counts[tab.id]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Empty state */}
      {filteredJobs.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 rounded-2xl"
          style={{
            background: "oklch(var(--card))",
            border: "1px solid oklch(var(--border))",
          }}
          data-ocid="gallery-empty-state"
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{
              background: "oklch(0.72 0.17 237 / 0.08)",
              border: "1px solid oklch(0.72 0.17 237 / 0.15)",
            }}
          >
            {activeTab === "all" ? (
              <Images size={28} style={{ color: "oklch(0.72 0.17 237)" }} />
            ) : (
              <Clapperboard
                size={28}
                style={{ color: "oklch(0.72 0.17 237)" }}
              />
            )}
          </div>
          <h2
            className="font-display text-lg font-semibold mb-2"
            style={{ color: "oklch(var(--foreground))" }}
          >
            {activeTab === "all" ? "No videos yet" : `No ${activeTab} videos`}
          </h2>
          <p
            className="text-sm text-center max-w-xs mb-5"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {activeTab === "all"
              ? "Your generated videos will appear here. Create your first video to get started."
              : `You have no videos with "${activeTab}" status.`}
          </p>
          {activeTab === "all" && (
            <Link
              to="/generate"
              className="btn-primary"
              data-ocid="empty-state-cta"
            >
              Generate a Video
            </Link>
          )}
        </div>
      ) : (
        /* Video grid */
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          data-ocid="gallery-grid"
        >
          {filteredJobs.map((job) => (
            <VideoCard
              key={job.id.toString()}
              job={job}
              onClick={setSelectedJob}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedJob && (
        <VideoModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onDelete={handleDelete}
          isDeleting={isDeleting}
        />
      )}
    </div>
  );
}
