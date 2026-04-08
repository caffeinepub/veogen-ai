import { Menu } from "lucide-react";
import { useState } from "react";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "oklch(0.12 0.004 265)" }}
    >
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <header
          className="md:hidden flex items-center gap-3 px-4 py-3 border-b shadow-subtle"
          style={{
            background: "oklch(var(--card))",
            borderColor: "oklch(var(--border))",
          }}
        >
          <button
            type="button"
            className="btn-ghost p-2 rounded-lg"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            data-ocid="hamburger-menu"
          >
            <Menu size={20} />
          </button>
          <span className="font-display text-base font-bold">
            Veo<span style={{ color: "oklch(0.75 0.17 237)" }}>Gen</span>
          </span>
        </header>

        {/* Scrollable page content */}
        <main
          className="flex-1 overflow-y-auto"
          style={{ background: "oklch(0.12 0.004 265)" }}
        >
          {children}
        </main>

        {/* Footer */}
        <footer
          className="shrink-0 border-t px-6 py-3 flex items-center justify-center"
          style={{
            background: "oklch(var(--card))",
            borderColor: "oklch(var(--border))",
          }}
        >
          <p
            className="text-xs"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-smooth hover:opacity-80"
              style={{ color: "oklch(0.72 0.17 237)" }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
