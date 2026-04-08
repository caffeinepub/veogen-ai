import { Link } from "@tanstack/react-router";
import { Film, Images, Sparkles, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Generate", href: "/generate", icon: Sparkles },
  { label: "Gallery", href: "/gallery", icon: Images },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={onClose}
          onKeyUp={onClose}
          role="presentation"
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-[240px] flex flex-col
          transition-transform duration-300 ease-in-out
          md:translate-x-0 md:static md:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{
          background: "oklch(var(--sidebar))",
          borderRight: "1px solid oklch(var(--sidebar-border))",
        }}
        aria-label="Sidebar navigation"
      >
        {/* Logo / Brand */}
        <div
          className="flex items-center justify-between px-5 py-5 border-b"
          style={{ borderColor: "oklch(var(--sidebar-border))" }}
        >
          <Link
            to="/generate"
            className="flex items-center gap-2.5 no-underline"
            onClick={onClose}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shadow-glow-cyan"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.17 237), oklch(0.62 0.22 290))",
              }}
            >
              <Film size={16} className="text-white" />
            </div>
            <span
              className="font-display text-lg font-bold"
              style={{ color: "oklch(var(--sidebar-foreground))" }}
            >
              Veo<span style={{ color: "oklch(0.75 0.17 237)" }}>Gen</span>
            </span>
          </Link>
          <button
            type="button"
            className="md:hidden btn-ghost p-1.5"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          className="flex-1 px-3 py-4 space-y-1"
          aria-label="Main navigation"
        >
          <p
            className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            Main
          </p>
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              to={href}
              onClick={onClose}
              className="sidebar-nav-item [&.active]:active"
              activeProps={{ className: "sidebar-nav-item active" }}
              inactiveProps={{ className: "sidebar-nav-item" }}
              data-ocid={`nav-${label.toLowerCase()}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div
          className="px-4 py-4 border-t"
          style={{ borderColor: "oklch(var(--sidebar-border))" }}
        >
          <p
            className="text-xs"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            AI-powered video generation
          </p>
          <div className="flex items-center gap-1.5 mt-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs" style={{ color: "oklch(0.65 0.12 142)" }}>
              Service online
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
