import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { loadLandingPage } from "./lazyRoutes";
import { loadFrenchUi } from "./i18n";

const root = document.getElementById("root")!;

function mount(homePage?: ComponentType) {
  createRoot(root).render(
    <StrictMode>
      <App homePage={homePage} />
    </StrictMode>
  );
}

if (/^\/(fr\/?)?$/.test(window.location.pathname) && root.querySelector("[data-prerender-hero]")) {
  // The HTML hero is already visible. Replace it only when the real route can render.
  const french = window.location.pathname.startsWith("/fr");
  Promise.all([loadLandingPage(), french ? loadFrenchUi() : undefined])
    .then(([{ LandingPage }]) => mount(LandingPage))
    .catch((error) => console.error("Could not load the interactive homepage.", error));
} else {
  mount();
}
