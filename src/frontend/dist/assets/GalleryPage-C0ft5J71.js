import { c as createLucideIcon, j as jsxRuntimeExports, F as Film, r as reactExports, X, I as Images, L as Link } from "./index-tuG7CffS.js";
import { V as VideoStatus, L as LoaderCircle, f as formatTimestamp, g as getStatusLabel, b as getStatusClass, a as useListJobs, c as useDeleteJob } from "./video-DxG9gJsE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    { d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z", key: "1tn4o7" }
  ],
  ["path", { d: "m6.2 5.3 3.1 3.9", key: "iuk76l" }],
  ["path", { d: "m12.4 3.4 3.1 4", key: "6hsd6n" }],
  ["path", { d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z", key: "ltgou9" }]
];
const Clapperboard = createLucideIcon("clapperboard", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function StatusBadge({ status }) {
  const isProcessing = status === VideoStatus.processing;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: getStatusClass(status), children: [
    isProcessing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 10, className: "animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "inline-block w-1.5 h-1.5 rounded-full",
        style: {
          background: status === VideoStatus.completed ? "oklch(0.75 0.17 142)" : status === VideoStatus.failed ? "oklch(0.75 0.18 22)" : "oklch(0.82 0.16 85)"
        }
      }
    ),
    getStatusLabel(status)
  ] });
}
function VideoCard({ job, onClick }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "card-video group w-full text-left",
      "data-ocid": "gallery-video-card",
      onClick: () => onClick(job),
      "aria-label": `Video: ${job.prompt}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative aspect-video flex items-center justify-center overflow-hidden",
            style: { background: "oklch(0.15 0.006 265)" },
            children: [
              job.video_url && job.status === VideoStatus.completed ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-full h-full bg-cover bg-center",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.18 0.02 265), oklch(0.22 0.05 290))"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-10 h-10 rounded-full flex items-center justify-center",
                      style: { background: "oklch(0 0 0 / 0.5)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "svg",
                        {
                          viewBox: "0 0 24 24",
                          fill: "currentColor",
                          className: "w-5 h-5",
                          style: { color: "white", marginLeft: "2px" },
                          "aria-hidden": "true",
                          role: "img",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Play" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "5,3 19,12 5,21" })
                          ]
                        }
                      )
                    }
                  ) })
                }
              ) }) : job.thumbnail_url ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: job.thumbnail_url,
                  alt: job.prompt,
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-2", children: job.status === VideoStatus.processing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-12 h-12 rounded-full flex items-center justify-center animate-pulse-glow",
                    style: {
                      background: "oklch(0.72 0.17 237 / 0.15)",
                      border: "1px solid oklch(0.72 0.17 237 / 0.3)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      LoaderCircle,
                      {
                        size: 22,
                        className: "animate-spin",
                        style: { color: "oklch(0.72 0.17 237)" }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs",
                    style: { color: "oklch(0.72 0.17 237)" },
                    children: "Generating..."
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Film,
                {
                  size: 28,
                  style: {
                    color: "oklch(var(--muted-foreground))",
                    opacity: 0.4
                  }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 left-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: job.status }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "absolute bottom-2 right-2 px-2 py-0.5 rounded text-xs font-mono font-semibold",
                  style: { background: "oklch(0 0 0 / 0.7)", color: "oklch(0.9 0 0)" },
                  children: [
                    job.duration,
                    "s"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm font-medium line-clamp-2 mb-2 min-h-[2.5rem]",
              style: { color: "oklch(var(--foreground))" },
              children: job.prompt
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs px-2 py-0.5 rounded-md font-medium",
                style: {
                  background: "oklch(0.72 0.17 237 / 0.1)",
                  color: "oklch(0.72 0.17 237)"
                },
                children: job.style
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs px-2 py-0.5 rounded-md font-medium",
                style: {
                  background: "oklch(var(--muted))",
                  color: "oklch(var(--muted-foreground))"
                },
                children: job.aspect_ratio
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs ml-auto",
                style: { color: "oklch(var(--muted-foreground))" },
                children: formatTimestamp(job.created_at)
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function VideoModal({
  job,
  onClose,
  onDelete,
  isDeleting
}) {
  const [confirmDelete, setConfirmDelete] = reactExports.useState(false);
  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    onDelete(job.id);
  };
  return (
    /* Backdrop */
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-50 flex items-center justify-center p-4",
        style: { background: "oklch(0 0 0 / 0.75)" },
        onClick: (e) => e.target === e.currentTarget && onClose(),
        onKeyDown: (e) => e.key === "Escape" && onClose(),
        role: "presentation",
        "data-ocid": "video-modal-backdrop",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "dialog",
          {
            open: true,
            className: "relative w-full max-w-2xl rounded-2xl overflow-hidden shadow-elevated p-0 border-0",
            "aria-label": `Video: ${job.prompt}`,
            "data-ocid": "video-modal-dialog",
            style: {
              background: "oklch(var(--card))",
              border: "1px solid oklch(var(--border))"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "absolute top-3 right-3 z-10 btn-ghost p-2 rounded-lg",
                  onClick: onClose,
                  "aria-label": "Close modal",
                  "data-ocid": "modal-close",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "relative aspect-video flex items-center justify-center",
                  style: { background: "oklch(0.1 0.004 265)" },
                  children: job.video_url && job.status === VideoStatus.completed ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "video",
                    {
                      src: job.video_url,
                      controls: true,
                      className: "w-full h-full",
                      style: { maxHeight: "360px" },
                      "data-ocid": "modal-video-player",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("track", { kind: "captions" })
                    }
                  ) : job.status === VideoStatus.processing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-16 h-16 rounded-full flex items-center justify-center animate-pulse-glow",
                        style: {
                          background: "oklch(0.72 0.17 237 / 0.12)",
                          border: "1px solid oklch(0.72 0.17 237 / 0.3)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          LoaderCircle,
                          {
                            size: 28,
                            className: "animate-spin",
                            style: { color: "oklch(0.72 0.17 237)" }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-display text-base font-semibold mb-1",
                          style: { color: "oklch(0.72 0.17 237)" },
                          children: "Generating your video..."
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-sm",
                          style: { color: "oklch(var(--muted-foreground))" },
                          children: "This may take a few minutes"
                        }
                      )
                    ] })
                  ] }) : job.status === VideoStatus.failed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-16 h-16 rounded-full flex items-center justify-center",
                        style: {
                          background: "oklch(0.4 0.14 22 / 0.15)",
                          border: "1px solid oklch(0.5 0.16 22 / 0.3)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          TriangleAlert,
                          {
                            size: 28,
                            style: { color: "oklch(0.75 0.18 22)" }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center px-6", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-display text-base font-semibold mb-1",
                          style: { color: "oklch(0.75 0.18 22)" },
                          children: "Generation Failed"
                        }
                      ),
                      job.error_message && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-sm break-words",
                          style: { color: "oklch(var(--muted-foreground))" },
                          children: job.error_message
                        }
                      )
                    ] })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 opacity-40", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Film,
                      {
                        size: 32,
                        style: { color: "oklch(var(--muted-foreground))" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-sm",
                        style: { color: "oklch(var(--muted-foreground))" },
                        children: "Queued"
                      }
                    )
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-between gap-3 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `${getStatusClass(job.status)} mb-2 inline-flex`,
                      children: [
                        job.status === VideoStatus.processing && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 10, className: "animate-spin" }),
                        getStatusLabel(job.status)
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display text-base font-semibold leading-snug break-words",
                      style: { color: "oklch(var(--foreground))" },
                      "data-ocid": "modal-prompt-text",
                      children: job.prompt
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 p-3 rounded-xl",
                    style: { background: "oklch(var(--muted) / 0.5)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MetaItem, { label: "Style", value: job.style }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MetaItem, { label: "Ratio", value: job.aspect_ratio }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        MetaItem,
                        {
                          label: "Duration",
                          value: `${job.duration}s`,
                          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12 })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        MetaItem,
                        {
                          label: "Created",
                          value: formatTimestamp(job.created_at),
                          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 12 })
                        }
                      )
                    ]
                  }
                ),
                job.completed_at && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-xs mb-4",
                    style: { color: "oklch(var(--muted-foreground))" },
                    children: [
                      "Completed: ",
                      formatTimestamp(job.completed_at)
                    ]
                  }
                ),
                job.status === VideoStatus.failed && job.error_message && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-start gap-2 p-3 rounded-xl mb-4 text-sm",
                    style: {
                      background: "oklch(0.4 0.14 22 / 0.1)",
                      border: "1px solid oklch(0.5 0.16 22 / 0.2)",
                      color: "oklch(0.75 0.18 22)"
                    },
                    "data-ocid": "modal-error-message",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 14, className: "shrink-0 mt-0.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-words", children: job.error_message })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn-ghost text-sm",
                      onClick: onClose,
                      "data-ocid": "modal-cancel",
                      children: "Close"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-smooth",
                      onClick: handleDelete,
                      disabled: isDeleting,
                      style: {
                        background: confirmDelete ? "oklch(0.55 0.18 22)" : "oklch(0.4 0.14 22 / 0.15)",
                        color: confirmDelete ? "white" : "oklch(0.75 0.18 22)",
                        border: `1px solid ${confirmDelete ? "transparent" : "oklch(0.5 0.16 22 / 0.3)"}`,
                        cursor: isDeleting ? "not-allowed" : "pointer",
                        opacity: isDeleting ? 0.6 : 1
                      },
                      "data-ocid": "modal-delete",
                      children: [
                        isDeleting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 }),
                        confirmDelete ? "Confirm Delete" : "Delete"
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    )
  );
}
function MetaItem({
  label,
  value,
  icon
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-xs mb-0.5",
        style: { color: "oklch(var(--muted-foreground))" },
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "p",
      {
        className: "text-sm font-semibold flex items-center gap-1",
        style: { color: "oklch(var(--foreground))" },
        children: [
          icon,
          value
        ]
      }
    )
  ] });
}
const TABS = [
  { id: "all", label: "All" },
  { id: "completed", label: "Completed" },
  { id: "processing", label: "Processing" },
  { id: "failed", label: "Failed" }
];
function GallerySkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-7 w-44 mb-2 rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-4 w-32 rounded" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-6", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-8 w-24 rounded-lg" }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: Array.from({ length: 6 }, (_, i) => `sk-${i}`).map((key) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton aspect-video w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "p-3 space-y-2",
          style: { background: "oklch(var(--card))" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-4 w-full rounded" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-4 w-3/4 rounded" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-5 w-16 rounded" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-5 w-12 rounded" })
            ] })
          ]
        }
      )
    ] }, key)) })
  ] });
}
function GalleryPage() {
  const { data: jobs = [], isLoading } = useListJobs();
  const { mutate: deleteJob, isPending: isDeleting } = useDeleteJob();
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [selectedJob, setSelectedJob] = reactExports.useState(null);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(GallerySkeleton, {});
  const filteredJobs = jobs.filter((job) => {
    if (activeTab === "all") return true;
    if (activeTab === "completed") return job.status === VideoStatus.completed;
    if (activeTab === "processing")
      return job.status === VideoStatus.processing || job.status === VideoStatus.queued;
    if (activeTab === "failed") return job.status === VideoStatus.failed;
    return true;
  });
  const counts = {
    all: jobs.length,
    completed: jobs.filter((j) => j.status === VideoStatus.completed).length,
    processing: jobs.filter(
      (j) => j.status === VideoStatus.processing || j.status === VideoStatus.queued
    ).length,
    failed: jobs.filter((j) => j.status === VideoStatus.failed).length
  };
  const handleDelete = (id) => {
    deleteJob(id, {
      onSuccess: () => {
        setSelectedJob(null);
      }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "font-display text-2xl font-bold",
            style: { color: "oklch(var(--foreground))" },
            children: "Video Gallery"
          }
        ),
        jobs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "px-2.5 py-0.5 rounded-full text-xs font-semibold",
            style: {
              background: "oklch(0.72 0.17 237 / 0.15)",
              color: "oklch(0.75 0.17 237)",
              border: "1px solid oklch(0.72 0.17 237 / 0.2)"
            },
            "data-ocid": "gallery-count-badge",
            children: [
              jobs.length,
              " video",
              jobs.length !== 1 ? "s" : ""
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-sm",
          style: { color: "oklch(var(--muted-foreground))" },
          children: "Your generated videos — auto-refreshing every 3s"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center gap-1 mb-6 p-1 rounded-xl w-fit",
        style: {
          background: "oklch(var(--muted) / 0.5)",
          border: "1px solid oklch(var(--border))"
        },
        "data-ocid": "gallery-filter-tabs",
        children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-smooth",
            style: activeTab === tab.id ? {
              background: "oklch(var(--card))",
              color: "oklch(var(--foreground))",
              boxShadow: "0 1px 3px oklch(0 0 0 / 0.2)"
            } : {
              color: "oklch(var(--muted-foreground))",
              background: "transparent"
            },
            onClick: () => setActiveTab(tab.id),
            "data-ocid": `filter-tab-${tab.id}`,
            children: [
              tab.label,
              counts[tab.id] > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "px-1.5 py-0 rounded-full text-xs",
                  style: {
                    background: activeTab === tab.id ? "oklch(0.72 0.17 237 / 0.15)" : "oklch(var(--border))",
                    color: activeTab === tab.id ? "oklch(0.75 0.17 237)" : "oklch(var(--muted-foreground))"
                  },
                  children: counts[tab.id]
                }
              )
            ]
          },
          tab.id
        ))
      }
    ),
    filteredJobs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 rounded-2xl",
        style: {
          background: "oklch(var(--card))",
          border: "1px solid oklch(var(--border))"
        },
        "data-ocid": "gallery-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-16 rounded-2xl flex items-center justify-center mb-4",
              style: {
                background: "oklch(0.72 0.17 237 / 0.08)",
                border: "1px solid oklch(0.72 0.17 237 / 0.15)"
              },
              children: activeTab === "all" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Images, { size: 28, style: { color: "oklch(0.72 0.17 237)" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Clapperboard,
                {
                  size: 28,
                  style: { color: "oklch(0.72 0.17 237)" }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display text-lg font-semibold mb-2",
              style: { color: "oklch(var(--foreground))" },
              children: activeTab === "all" ? "No videos yet" : `No ${activeTab} videos`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm text-center max-w-xs mb-5",
              style: { color: "oklch(var(--muted-foreground))" },
              children: activeTab === "all" ? "Your generated videos will appear here. Create your first video to get started." : `You have no videos with "${activeTab}" status.`
            }
          ),
          activeTab === "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/generate",
              className: "btn-primary",
              "data-ocid": "empty-state-cta",
              children: "Generate a Video"
            }
          )
        ]
      }
    ) : (
      /* Video grid */
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
          "data-ocid": "gallery-grid",
          children: filteredJobs.map((job) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            VideoCard,
            {
              job,
              onClick: setSelectedJob
            },
            job.id.toString()
          ))
        }
      )
    ),
    selectedJob && /* @__PURE__ */ jsxRuntimeExports.jsx(
      VideoModal,
      {
        job: selectedJob,
        onClose: () => setSelectedJob(null),
        onDelete: handleDelete,
        isDeleting
      }
    )
  ] });
}
export {
  GalleryPage as default
};
