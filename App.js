import React, { useEffect, useMemo, useState } from "react";
import { html } from "./html.js";
import { currentRoute, navigateTo } from "./router.js";
import {
  AboutPage,
  AdminDashboardPage,
  AdminRelicEditorPage,
  AdminRelicsPage,
  AdminSaintEditorPage,
  AdminSaintsPage,
  AdminSubmissionsPage,
  CollectionDetailPage,
  CollectionsPage,
  ContactPage,
  ExploreRelicsPage,
  FAQPage,
  FeastCalendarPage,
  GlossaryPage,
  HomePage,
  LocationDetailPage,
  LocationsPage,
  LoginPage,
  MapPage,
  NotFoundPage,
  RelicDetailPage,
  RelicTypesGuidePage,
  ResearchSourcesPage,
  SaintDetailPage,
  SaintsDirectoryPage,
  SearchResultsPage,
  SubmitRelicPage
} from "./pages.js";

function matchRoute(path) {
  const clean = path.replace(/\/+$/, "") || "/";
  const parts = clean.split("/").filter(Boolean);

  if (clean === "/") return { page: HomePage };
  if (clean === "/relics") return { page: ExploreRelicsPage };
  if (parts[0] === "relics" && parts[1]) return { page: RelicDetailPage, props: { slug: parts[1] } };
  if (clean === "/saints") return { page: SaintsDirectoryPage };
  if (parts[0] === "saints" && parts[1]) return { page: SaintDetailPage, props: { slug: parts[1] } };
  if (clean === "/locations") return { page: LocationsPage };
  if (parts[0] === "locations" && parts[1]) return { page: LocationDetailPage, props: { slug: parts[1] } };
  if (clean === "/map") return { page: MapPage };
  if (clean === "/collections") return { page: CollectionsPage };
  if (parts[0] === "collections" && parts[1]) return { page: CollectionDetailPage, props: { slug: parts[1] } };
  if (clean === "/calendar") return { page: FeastCalendarPage };
  if (clean === "/learn/relic-types") return { page: RelicTypesGuidePage };
  if (clean === "/learn/research-sources") return { page: ResearchSourcesPage };
  if (clean === "/learn/glossary") return { page: GlossaryPage };
  if (clean === "/faq") return { page: FAQPage };
  if (clean === "/about") return { page: AboutPage };
  if (clean === "/submit") return { page: SubmitRelicPage };
  if (clean === "/contact") return { page: ContactPage };
  if (clean === "/search") return { page: SearchResultsPage };
  if (clean === "/admin") return { page: AdminDashboardPage, admin: true };
  if (clean === "/admin/relics") return { page: AdminRelicsPage, admin: true };
  if (parts[0] === "admin" && parts[1] === "relics" && parts[2] && parts[3] === "edit") {
    return { page: AdminRelicEditorPage, props: { id: parts[2] }, admin: true };
  }
  if (clean === "/admin/saints") return { page: AdminSaintsPage, admin: true };
  if (parts[0] === "admin" && parts[1] === "saints" && parts[2] && parts[3] === "edit") {
    return { page: AdminSaintEditorPage, props: { id: parts[2] }, admin: true };
  }
  if (clean === "/admin/submissions") return { page: AdminSubmissionsPage, admin: true };
  if (clean === "/login") return { page: LoginPage };
  if (clean === "/register") return { page: LoginPage, props: { register: true } };
  if (clean === "/404") return { page: NotFoundPage };
  return { page: NotFoundPage };
}

export function App() {
  const [route, setRoute] = useState(currentRoute());

  useEffect(() => {
    const update = () => setRoute(currentRoute());
    const click = (event) => {
      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin) return;
      if (anchor.target || anchor.hasAttribute("download")) return;
      event.preventDefault();
      navigateTo(`${url.pathname}${url.search}`);
    };
    window.addEventListener("routechange", update);
    window.addEventListener("popstate", update);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("routechange", update);
      window.removeEventListener("popstate", update);
      document.removeEventListener("click", click);
    };
  }, []);

  const matched = useMemo(() => matchRoute(route.path), [route.path]);
  const Page = matched.page;
  const props = {
    ...(matched.props || {}),
    query: route.query.get("q") || ""
  };

  return html`<${Page} ...${props} />`;
}
