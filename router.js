export function navigateTo(path) {
  const next = path.startsWith("/") ? path : `/${path}`;
  window.history.pushState({}, "", next);
  window.dispatchEvent(new Event("routechange"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function currentRoute() {
  return {
    path: window.location.pathname,
    query: new URLSearchParams(window.location.search)
  };
}
