import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Link, S as Sparkles, F as Film } from "./index-tuG7CffS.js";
import { u as useCreateJob, a as useListJobs, A as ASPECT_RATIOS, D as DURATIONS, L as LoaderCircle, f as formatTimestamp, V as VideoStatus, g as getStatusLabel, b as getStatusClass } from "./video-DxG9gJsE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const MAX_CHARS = 500;
const STYLE_OPTIONS = [
  {
    id: "Cinematic",
    label: "Cinematic",
    emoji: "🎬",
    desc: "Film-like quality"
  },
  { id: "Realistic", label: "Realistic", emoji: "📷", desc: "True-to-life" },
  { id: "Abstract", label: "Abstract", emoji: "🌀", desc: "Artistic & fluid" },
  { id: "Anime", label: "Anime", emoji: "✨", desc: "Japanese animation" },
  {
    id: "3D Render",
    label: "3D Render",
    emoji: "🧊",
    desc: "CGI & 3D visuals"
  },
  {
    id: "Neon Noir",
    label: "Neon Noir",
    emoji: "🌆",
    desc: "Dark neon aesthetic"
  }
];
function GeneratePage() {
  const [prompt, setPrompt] = reactExports.useState("");
  const [style, setStyle] = reactExports.useState("Cinematic");
  const [aspectRatio, setAspectRatio] = reactExports.useState("16:9");
  const [duration, setDuration] = reactExports.useState("8");
  const [successId, setSuccessId] = reactExports.useState(null);
  const [errorMsg, setErrorMsg] = reactExports.useState(null);
  const { mutate: createJob, isPending } = useCreateJob();
  const { data: jobs = [] } = useListJobs();
  const recentJobs = jobs.slice(0, 3);
  function handleGenerate(e) {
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
        }
      }
    );
  }
  const charCount = prompt.length;
  const charOver = charCount > MAX_CHARS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-6 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground mb-1", children: "Generate Video" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Turn your words into cinematic videos" })
    ] }),
    successId !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm",
        style: {
          background: "oklch(0.25 0.1 142 / 0.25)",
          border: "1px solid oklch(0.5 0.15 142 / 0.35)",
          color: "oklch(0.78 0.17 142)"
        },
        "data-ocid": "success-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16 }),
            "Video queued successfully! You can track progress in the Gallery."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/gallery",
              className: "font-semibold underline underline-offset-2 whitespace-nowrap",
              style: { color: "oklch(0.78 0.17 142)" },
              children: "View Gallery →"
            }
          )
        ]
      }
    ),
    errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 px-4 py-3 rounded-xl text-sm",
        style: {
          background: "oklch(0.25 0.1 22 / 0.25)",
          border: "1px solid oklch(0.55 0.16 22 / 0.35)",
          color: "oklch(0.78 0.18 22)"
        },
        "data-ocid": "error-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 15 }),
          errorMsg
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleGenerate,
        className: "rounded-2xl p-6 space-y-6 shadow-elevated",
        style: {
          background: "oklch(var(--card))",
          border: "1px solid oklch(var(--border))"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "video-prompt",
                  className: "text-sm font-semibold text-foreground",
                  children: "Video Prompt"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-xs font-mono tabular-nums",
                  style: {
                    color: charOver ? "oklch(0.75 0.18 22)" : "oklch(var(--muted-foreground))"
                  },
                  children: [
                    charCount,
                    "/",
                    MAX_CHARS
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                id: "video-prompt",
                className: "input-dark resize-none",
                style: { minHeight: "120px" },
                value: prompt,
                onChange: (e) => {
                  if (e.target.value.length <= MAX_CHARS) setPrompt(e.target.value);
                },
                placeholder: "A cinematic aerial shot of neon-lit city streets at night, rain-soaked pavement reflecting colorful lights, slow push forward...",
                "data-ocid": "prompt-input",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Style" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2.5 sm:grid-cols-6", children: STYLE_OPTIONS.map((s) => {
              const isActive = style === s.id;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setStyle(s.id),
                  className: "relative flex flex-col items-center gap-1.5 px-2 py-3 rounded-xl text-center transition-smooth",
                  style: {
                    background: isActive ? "oklch(0.72 0.17 237 / 0.12)" : "oklch(var(--muted))",
                    border: isActive ? "1.5px solid oklch(0.72 0.17 237 / 0.55)" : "1.5px solid transparent",
                    color: isActive ? "oklch(0.82 0.17 237)" : "oklch(var(--muted-foreground))",
                    boxShadow: isActive ? "0 0 14px oklch(0.72 0.17 237 / 0.18)" : "none"
                  },
                  "data-ocid": `style-${s.id.toLowerCase().replace(/\s+/g, "-")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl leading-none", children: s.emoji }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold leading-tight", children: s.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-[10px] leading-tight hidden sm:block",
                        style: {
                          color: isActive ? "oklch(0.72 0.14 237)" : "oklch(var(--muted-foreground))",
                          opacity: 0.8
                        },
                        children: s.desc
                      }
                    )
                  ]
                },
                s.id
              );
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Aspect Ratio" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 flex-wrap", children: ASPECT_RATIOS.map(({ label, value }) => {
                const isActive = aspectRatio === value;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setAspectRatio(value),
                    className: "flex-1 min-w-fit py-2 px-2 rounded-lg text-xs font-medium transition-smooth",
                    style: {
                      background: isActive ? "oklch(0.72 0.17 237 / 0.15)" : "oklch(var(--muted))",
                      color: isActive ? "oklch(0.82 0.17 237)" : "oklch(var(--muted-foreground))",
                      border: isActive ? "1px solid oklch(0.72 0.17 237 / 0.4)" : "1px solid oklch(var(--border))"
                    },
                    "data-ocid": `ratio-${value.replace(":", "x")}`,
                    children: label
                  },
                  value
                );
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Duration" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: DURATIONS.map(({ label, value }) => {
                const isActive = duration === value;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setDuration(value),
                    className: "flex-1 py-2 rounded-lg text-xs font-medium transition-smooth",
                    style: {
                      background: isActive ? "oklch(0.72 0.17 237 / 0.15)" : "oklch(var(--muted))",
                      color: isActive ? "oklch(0.82 0.17 237)" : "oklch(var(--muted-foreground))",
                      border: isActive ? "1px solid oklch(0.72 0.17 237 / 0.4)" : "1px solid oklch(var(--border))"
                    },
                    "data-ocid": `duration-${value}`,
                    children: label
                  },
                  value
                );
              }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              className: "btn-primary w-full py-3 text-base",
              disabled: isPending || !prompt.trim() || charOver,
              "data-ocid": "generate-submit",
              children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 18, className: "animate-spin" }),
                "Generating..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 18 }),
                "Generate Video"
              ] })
            }
          )
        ]
      }
    ),
    recentJobs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-base font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { size: 16, className: "opacity-70" }),
          "Recent Generations"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/gallery",
            className: "text-xs font-medium transition-smooth",
            style: { color: "oklch(0.72 0.17 237)" },
            "data-ocid": "view-all-link",
            children: "View all →"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: recentJobs.map((job) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between px-4 py-3 rounded-xl transition-smooth",
          style: {
            background: "oklch(var(--card))",
            border: "1px solid oklch(var(--border))"
          },
          "data-ocid": "recent-job-row",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: job.prompt }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs mt-0.5 text-muted-foreground", children: [
                job.style,
                " · ",
                job.aspect_ratio,
                " · ",
                job.duration,
                "s ·",
                " ",
                formatTimestamp(job.created_at)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `${getStatusClass(job.status)} ml-3 flex-shrink-0`,
                children: [
                  job.status === VideoStatus.processing && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 10, className: "animate-spin" }),
                  getStatusLabel(job.status)
                ]
              }
            )
          ]
        },
        job.id.toString()
      )) })
    ] })
  ] });
}
export {
  GeneratePage as default
};
