import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

/**
 * Fixed nav + routed content + footer. Scrolls to top on route change.
 * `prose` constrains to a 720px editorial column inside the 1200px container
 * (topic hubs / case studies / consult / about). Default is full width (home, calculator, tools).
 */
export function PageShell({ children, prose = false }: { children: ReactNode; prose?: boolean }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1 pt-16">
        {prose ? (
          <div className="mx-auto max-w-[720px] px-4 md:px-6">{children}</div>
        ) : (
          <div className="mx-auto max-w-[1200px] px-4 md:px-8">{children}</div>
        )}
      </main>
      <Footer />
    </div>
  );
}
