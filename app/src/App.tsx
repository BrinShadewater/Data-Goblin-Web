import { type ComponentType, createElement, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { ThemeProvider, useTheme } from "./ThemeContext";
import { LanguageProvider, useLanguage } from "./LanguageContext";
import { tr } from "./i18n";
import { ListenProvider } from "./ListenContext";
import { ListenBar } from "./components/ListenBar";
import { ReaderProvider, useReader } from "./reader";
import { P } from "./theme";
import { isBackMatter } from "./readerUtils";
import { TopNav } from "./components/TopNav";
import { MobileDrawer } from "./components/MobileDrawer";
import { CookieNotice } from "./components/CookieNotice";
import { AnalyticsConsentGate } from "./components/AnalyticsConsentGate";
import { APP_ROUTES, SearchOverlay } from "./lazyRoutes";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Data Goblin — A Field Guide to AI, Power, and Data in Canada",
  "/guide": "Field Guide — Data Goblin",
  "/map": "Map — Data Goblin",
  "/loot": "Glossary — Data Goblin",
  "/receipts": "Receipts — Data Goblin",
  "/about": "About — Data Goblin",
  "/contribute": "Contribute — Data Goblin",
  "/updates": "Updates & Corrections — Data Goblin",
  "/toolkit": "The Toolkit · Test Any AI Claim — Data Goblin",
  "/privacy": "Privacy — Data Goblin",
};
const FR_ROUTE_TITLES: Record<string, string> = {
  "/": "Data Goblin — Guide de terrain sur l'IA, la puissance et les données au Canada",
  "/guide": "Guide de terrain — Data Goblin",
  "/map": "Carte — Data Goblin",
  "/loot": "Glossaire — Data Goblin",
  "/receipts": "Reçus — Data Goblin",
  "/about": "À propos — Data Goblin",
  "/contribute": "Contribuer — Data Goblin",
  "/updates": "Mises à jour et corrections — Data Goblin",
  "/toolkit": "La boîte à outils · Tester toute allégation d'IA — Data Goblin",
  "/privacy": "Confidentialité — Data Goblin",
};
function docTitleFor(pathname: string): string {
  const fr = pathname === "/fr" || pathname.startsWith("/fr/");
  const base = fr ? (pathname === "/fr" ? "/" : pathname.slice(3)) : pathname;
  const titles = fr ? FR_ROUTE_TITLES : ROUTE_TITLES;
  if (titles[base]) return titles[base];
  const ch = base.match(/^\/chapter\/(\d+)/);
  if (ch) {
    const n = Number(ch[1]);
    if (fr) return (n === 0 ? "Pages liminaires" : isBackMatter(n) ? "Annexe — Bibliothèque des sources" : `Chapitre ${n}`) + " — Data Goblin";
    return (n === 0 ? "Front Matter" : isBackMatter(n) ? "Source Library Appendix" : `Chapter ${n}`) + " — Data Goblin";
  }
  return fr
    ? "Data Goblin — Guide de terrain sur l'IA, la puissance et les données au Canada"
    : "Data Goblin — A Field Guide to AI, Power, and Data in Canada";
}

type StartupProps = { homePage?: ComponentType };

function Shell({ homePage }: StartupProps) {
  const { c } = useTheme();
  const { mode } = useReader();
  const { lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  // Close the search overlay and the drawer when navigating.
  useEffect(() => {
    setSearchQuery("");
    setMobileSearchOpen(false);
    setDrawerOpen(false);
  }, [location.pathname]);

  // The drawer only exists on phone/tablet — drop it when resizing up.
  useEffect(() => {
    if (mode === "desktop") {
      setDrawerOpen(false);
      setMobileSearchOpen(false);
    }
  }, [mode]);

  // Keep the browser tab title in sync on client-side navigation (full-page
  // loads and shared links already get the right title from prerender-meta).
  useEffect(() => {
    document.title = docTitleFor(location.pathname);
  }, [location.pathname]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        maxWidth: "100vw",
        overflowX: "hidden",
        background: c(...P.appBg),
        transition: "background 0.3s",
      }}
    >
      {/* Reference-link styling: authored links underline on hover; pipeline
          autolinks carry a quiet dotted underline. Colors stay inline. */}
      <style>{`
        a.gob-link { text-decoration: none; }
        a.gob-link:hover { text-decoration: underline; }
        a.gob-autolink { text-decoration: underline dotted; text-underline-offset: 3px; }
        a.gob-autolink:hover { text-decoration: underline solid; }
        /* Skip link: off-screen until focused, then pinned top-left. Without it
           a keyboard reader crossed ~38 chrome stops — nine nav items, search,
           four toggles, the whole TOC — before reaching a word of the book. */
        .dg-skip {
          position: absolute; left: -9999px; top: 0; z-index: 300;
          padding: 10px 14px; border-radius: 0 0 3px 0;
          font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 700;
          text-decoration: none;
        }
        .dg-skip:focus { left: 0; }
      `}</style>
      <a
        className="dg-skip"
        href="#dg-main"
        style={{ background: c(...P.panelBg), color: c(...P.green), border: `2px solid ${c(...P.green)}` }}
      >
        {tr("Skip to content")}
      </a>
      <TopNav
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        onOpenSearch={() => setMobileSearchOpen(true)}
        onMenu={() => setDrawerOpen(true)}
      />
      {lang === "fr" && (
        <div
          role="status"
          style={{
            flexShrink: 0,
            textAlign: "center",
            padding: "6px 14px",
            background: c("#e4edf8", "#0f1c2c"),
            borderBottom: `1px solid ${c("#c2d4ea", "#27405c")}`,
            color: c("#1f5488", "#9cc8f0"),
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: "11px",
            letterSpacing: "0.04em",
            lineHeight: 1.4,
          }}
        >
          Traduction automatique — en cours de révision.
        </div>
      )}
      <ListenBar />
      <Suspense
        fallback={
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: c("#7c7460", "#5d6878"), fontStyle: "italic", fontSize: "14px" }}>
            Opening…
          </div>
        }
      >
        <Routes>
          {APP_ROUTES.map(({ path, Page }) => (
            <Route key={path} path={path} element={createElement(path === "/" && homePage ? homePage : Page)} />
          ))}
          {/* French edition: same pages mounted under /fr (language read from the URL). */}
          {APP_ROUTES.map(({ path, Page }) => (
            <Route key={"fr:" + path} path={path === "/" ? "/fr" : path === "*" ? "/fr/*" : "/fr" + path} element={createElement(path === "/" && homePage ? homePage : Page)} />
          ))}
        </Routes>
      </Suspense>
      <CookieNotice />
      <AnalyticsConsentGate />
      {(mobileSearchOpen || searchQuery.trim().length >= 2) && (
        <Suspense fallback={null}>
          <SearchOverlay
            query={searchQuery}
            onSearch={setSearchQuery}
            mobile={mobileSearchOpen}
            onClose={() => {
              setSearchQuery("");
              setMobileSearchOpen(false);
            }}
          />
        </Suspense>
      )}
      {mode !== "desktop" && <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />}
    </div>
  );
}

export default function App(props: StartupProps) {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ThemeProvider>
          <ReaderProvider>
            <ListenProvider>
              <Shell {...props} />
            </ListenProvider>
          </ReaderProvider>
        </ThemeProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
