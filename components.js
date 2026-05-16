import React, { useMemo, useState } from "react";
import {
  Archive,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock,
  Edit3,
  ExternalLink,
  FileText,
  Filter,
  Globe2,
  Grid2X2,
  Heart,
  Image as ImageIcon,
  LayoutDashboard,
  List,
  Lock,
  LogIn,
  Map,
  MapPin,
  Menu,
  PanelLeft,
  Plus,
  Quote,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Upload,
  User,
  Users,
  X
} from "lucide-react";
import { html } from "./html.js";
import { navigateTo } from "./router.js";
import { collections, globalSearch, relics, saints } from "./data.js";

export function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

export function Icon({ name, size = 18, strokeWidth = 1.8, className = "" }) {
  const icons = {
    archive: Archive,
    book: BookOpen,
    calendar: Calendar,
    check: CheckCircle2,
    chevron: ChevronDown,
    help: CircleHelp,
    clock: Clock,
    edit: Edit3,
    external: ExternalLink,
    file: FileText,
    filter: Filter,
    globe: Globe2,
    grid: Grid2X2,
    heart: Heart,
    image: ImageIcon,
    dashboard: LayoutDashboard,
    list: List,
    lock: Lock,
    login: LogIn,
    map: Map,
    pin: MapPin,
    menu: Menu,
    panel: PanelLeft,
    plus: Plus,
    quote: Quote,
    search: Search,
    send: Send,
    settings: Settings,
    shield: ShieldCheck,
    sparkles: Sparkles,
    upload: Upload,
    user: User,
    users: Users,
    x: X
  };
  const Chosen = icons[name] || Archive;
  return html`<${Chosen} size=${size} strokeWidth=${strokeWidth} className=${className} aria-hidden="true" />`;
}

export function Logo({ dark = false }) {
  return html`
    <a className=${cx("logo", dark && "logo-dark")} href="/" aria-label="Catholic Relic Database home">
      <span className="logo-mark">✠</span>
      <span className="logo-text">
        <strong>Catholic</strong>
        <small>Relic Database</small>
      </span>
    </a>
  `;
}

export function ButtonLink({ href, children, variant = "primary", icon, className = "", ariaLabel }) {
  return html`
    <a className=${cx("btn", `btn-${variant}`, className)} href=${href} aria-label=${ariaLabel}>
      ${icon ? html`<${Icon} name=${icon} size=${17} />` : null}
      <span>${children}</span>
    </a>
  `;
}

export function Button({ children, variant = "primary", icon, className = "", onClick, type = "button", ariaLabel }) {
  return html`
    <button className=${cx("btn", `btn-${variant}`, className)} onClick=${onClick} type=${type} aria-label=${ariaLabel}>
      ${icon ? html`<${Icon} name=${icon} size=${17} />` : null}
      <span>${children}</span>
    </button>
  `;
}

export function Badge({ children, tone = "stone", icon }) {
  return html`
    <span className=${cx("badge", `badge-${tone}`)}>
      ${icon ? html`<${Icon} name=${icon} size=${13} />` : null}
      ${children}
    </span>
  `;
}

export function relicClassTone(value = "") {
  if (value.includes("First")) return "burgundy";
  if (value.includes("Second")) return "navy";
  if (value.includes("Third")) return "green";
  if (value.includes("Contact")) return "blue";
  return "stone";
}

export function documentationTone(value = "") {
  if (value.includes("Official")) return "green";
  if (value.includes("Traditionally")) return "gold";
  if (value.includes("Local")) return "blue";
  if (value.includes("review")) return "amber";
  if (value.includes("Unknown")) return "stone";
  return "stone";
}

export function accessTone(value = "") {
  if (value.includes("Public")) return "green";
  if (value.includes("appointment")) return "blue";
  if (value.includes("Private") || value.includes("Not")) return "stone";
  return "stone";
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const nav = [
    ["Relics", "/relics"],
    ["Saints", "/saints"],
    ["Churches & Shrines", "/locations"],
    ["Map", "/map"],
    ["Collections", "/collections"],
    ["Calendar", "/calendar"]
  ];
  const learn = [
    ["Relic Types Guide", "/learn/relic-types"],
    ["Research & Sources", "/learn/research-sources"],
    ["Glossary", "/learn/glossary"],
    ["FAQ", "/faq"]
  ];

  return html`
    <header className="site-header">
      <div className="header-inner">
        <${Logo} />
        <nav className="desktop-nav" aria-label="Primary navigation">
          ${nav.map(([label, href]) => html`<a href=${href}>${label}</a>`)}
          <div className="nav-dropdown">
            <button type="button" aria-haspopup="true">
              Learn <${Icon} name="chevron" size=${14} />
            </button>
            <div className="nav-dropdown-menu">
              ${learn.map(([label, href]) => html`<a href=${href}>${label}</a>`)}
            </div>
          </div>
          <a href="/submit">Submit</a>
        </nav>
        <div className="header-actions">
          <button className="icon-btn" type="button" onClick=${() => setSearchOpen(true)} aria-label="Open global search">
            <${Icon} name="search" />
          </button>
          <a className="admin-pill" href="/admin">
            <${Icon} name="dashboard" size=${15} /> Admin
          </a>
          <button className="icon-btn mobile-only" type="button" onClick=${() => setOpen(true)} aria-label="Open menu">
            <${Icon} name="menu" />
          </button>
        </div>
      </div>
      ${open
        ? html`<div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
            <div className="mobile-menu-top">
              <${Logo} />
              <button className="icon-btn" type="button" onClick=${() => setOpen(false)} aria-label="Close menu">
                <${Icon} name="x" />
              </button>
            </div>
            <${SearchBar} compact=${true} />
            <span className="meta-label">Explore</span>
            ${nav.map(([label, href]) => html`<a className="mobile-link" href=${href} onClick=${() => setOpen(false)}>${label}</a>`)}
            <span className="meta-label">Learn</span>
            ${learn.map(([label, href]) => html`<a className="mobile-link" href=${href} onClick=${() => setOpen(false)}>${label}</a>`)}
            <${ButtonLink} href="/submit" icon="plus">Submit a Relic</${ButtonLink}>
          </div>`
        : null}
      ${searchOpen ? html`<${SearchOverlay} onClose=${() => setSearchOpen(false)} />` : null}
    </header>
  `;
}

export function SearchOverlay({ onClose }) {
  return html`
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search the archive">
      <div className="search-modal">
        <button className="icon-btn modal-close" type="button" onClick=${onClose} aria-label="Close search">
          <${Icon} name="x" />
        </button>
        <span className="eyebrow">Archive Search</span>
        <h2>Search relics, saints, locations, collections, and terms.</h2>
        <${SearchBar} autofocus=${true} />
      </div>
    </div>
  `;
}

export function SearchBar({
  placeholder = "Search by saint, relic, church, city, country, or feast day...",
  compact = false,
  autofocus = false,
  initialValue = ""
}) {
  const [query, setQuery] = useState(initialValue);
  const results = useMemo(() => globalSearch(query), [query]);
  const hasQuery = query.trim().length > 1;
  const suggestions = [
    ["Relics", results.relics.slice(0, 3), (item) => `/relics/${item.slug}`, (item) => item.title],
    ["Saints", results.saints.slice(0, 3), (item) => `/saints/${item.slug}`, (item) => item.name],
    ["Locations", results.locations.slice(0, 2), (item) => `/locations/${item.slug}`, (item) => item.name],
    ["Collections", results.collections.slice(0, 2), (item) => `/collections/${item.slug}`, (item) => item.title]
  ];
  function submit(event) {
    event.preventDefault();
    navigateTo(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return html`
    <form className=${cx("search-shell", compact && "search-compact")} onSubmit=${submit} role="search">
      <label className="sr-only" htmlFor=${compact ? "mobile-search" : "global-search"}>Search database</label>
      <${Icon} name="search" size=${22} />
      <input
        id=${compact ? "mobile-search" : "global-search"}
        value=${query}
        onInput=${(event) => setQuery(event.currentTarget.value)}
        placeholder=${placeholder}
        autoFocus=${autofocus}
      />
      <button className="search-submit" type="submit">Search</button>
      ${hasQuery
        ? html`
            <div className="autocomplete-panel">
              ${suggestions.map(([group, items, hrefFor, labelFor]) =>
                items.length
                  ? html`
                      <div className="suggestion-group">
                        <span className="meta-label">${group}</span>
                        ${items.map(
                          (item) => html`
                            <a className="suggestion-row" href=${hrefFor(item)}>
                              <span>${labelFor(item)}</span>
                              <small>${item.saintName || item.city || item.feastDay || item.tags?.[0]}</small>
                            </a>
                          `
                        )}
                      </div>
                    `
                  : null
              )}
              ${suggestions.every(([, items]) => !items.length)
                ? html`<div className="empty-suggestion">No immediate suggestions. Press Search to open full results.</div>`
                : null}
            </div>
          `
        : null}
    </form>
  `;
}

export function Footer() {
  const columns = [
    ["Explore", [["Relics", "/relics"], ["Saints", "/saints"], ["Map", "/map"], ["Collections", "/collections"], ["Feast Calendar", "/calendar"]]],
    ["Learn", [["Relic Types", "/learn/relic-types"], ["Glossary", "/learn/glossary"], ["Research Standards", "/learn/research-sources"], ["FAQ", "/faq"]]],
    ["Contribute", [["Submit a Relic", "/submit"], ["Submit Correction", "/contact"], ["Contact", "/contact"]]],
    ["Project", [["About", "/about"], ["Editorial Standards", "/learn/research-sources"], ["Privacy", "/about"], ["Terms", "/about"]]]
  ];
  return html`
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <${Logo} dark=${true} />
          <p>
            An independent research and devotional reference project. Records do not constitute ecclesiastical
            certification unless explicitly documented.
          </p>
        </div>
        <div className="footer-links">
          ${columns.map(
            ([title, links]) => html`
              <div>
                <h3>${title}</h3>
                ${links.map(([label, href]) => html`<a href=${href}>${label}</a>`)}
              </div>
            `
          )}
        </div>
      </div>
    </footer>
  `;
}

export function Layout({ children, pageClass = "" }) {
  return html`
    <${Header} />
    <main id="main" className=${cx("page-shell", pageClass)}>${children}</main>
    <${Footer} />
  `;
}

export function PageHero({ eyebrow, title, subtitle, image, actions, compact = false, children }) {
  const style = image ? { backgroundImage: `linear-gradient(rgba(11,19,32,.78), rgba(11,19,32,.9)), url(${image})` } : {};
  return html`
    <section className=${cx("page-hero", compact && "page-hero-compact")} style=${style}>
      <div className="container">
        ${eyebrow ? html`<span className="eyebrow">${eyebrow}</span>` : null}
        <h1>${title}</h1>
        ${subtitle ? html`<p>${subtitle}</p>` : null}
        ${actions ? html`<div className="hero-actions">${actions}</div>` : null}
        ${children}
      </div>
    </section>
  `;
}

export function SectionHeader({ eyebrow, title, subtitle, align = "left", action }) {
  return html`
    <div className=${cx("section-header", align === "center" && "section-header-center")}>
      <div>
        ${eyebrow ? html`<span className="eyebrow">${eyebrow}</span>` : null}
        <h2>${title}</h2>
        ${subtitle ? html`<p>${subtitle}</p>` : null}
      </div>
      ${action ? html`<div className="section-action">${action}</div>` : null}
    </div>
  `;
}

export function SacredDivider() {
  return html`<div className="sacred-divider" aria-hidden="true"><span></span><b>✠</b><span></span></div>`;
}

export function RelicCard({ relic, compact = false }) {
  return html`
    <article className=${cx("archive-card relic-card", compact && "archive-card-compact")}>
      <a className="card-image" href=${`/relics/${relic.slug}`}>
        <img src=${relic.imageUrl} alt=${`${relic.title} archive image`} loading="lazy" />
      </a>
      <div className="card-body">
        <div className="badge-row">
          <${Badge} tone=${relicClassTone(relic.relicClass)}>${relic.relicClass}</${Badge}>
          <${Badge} tone=${documentationTone(relic.documentationLevel)}>${relic.documentationLevel}</${Badge}>
          <${Badge} tone=${accessTone(relic.publicVeneration)}>${relic.publicVeneration}</${Badge}>
        </div>
        <h3><a href=${`/relics/${relic.slug}`}>${relic.title}</a></h3>
        <span className="meta-line">${relic.saintName}</span>
        <p className="location-line"><${Icon} name="pin" size=${15} /> ${relic.churchName}, ${relic.city}, ${relic.country}</p>
        <p>${relic.shortDescription}</p>
        <div className="tag-row">${relic.tags.slice(0, 4).map((tag) => html`<span>${tag}</span>`)}</div>
      </div>
      <div className="card-footer">
        <small>Updated ${relic.lastUpdated}</small>
        <a className="text-link" href=${`/relics/${relic.slug}`}>View Record</a>
      </div>
    </article>
  `;
}

export function SaintCard({ saint }) {
  return html`
    <article className="archive-card saint-card">
      <a className="saint-portrait" href=${`/saints/${saint.slug}`} aria-label=${`View ${saint.name}`}>
        <img src=${saint.imageUrl} alt=${`${saint.name} visual record`} loading="lazy" />
        <span>${saint.name.split(" ").slice(-1)[0].slice(0, 1)}</span>
      </a>
      <div className="card-body">
        <${Badge} tone="gold" icon="calendar">${saint.feastDay}</${Badge}>
        <h3><a href=${`/saints/${saint.slug}`}>${saint.name}</a></h3>
        <span className="meta-line">${saint.title}</span>
        <p>${saint.shortBiography}</p>
        <div className="metadata-grid small">
          <div><span>Era</span><strong>${saint.era}</strong></div>
          <div><span>Relics</span><strong>${saint.relicCount}</strong></div>
        </div>
        <div className="tag-row">${saint.patronage.slice(0, 3).map((tag) => html`<span>${tag}</span>`)}</div>
      </div>
      <div className="card-footer">
        <small>${saint.primaryLocations.join(", ")}</small>
        <a className="text-link" href=${`/saints/${saint.slug}`}>View Saint</a>
      </div>
    </article>
  `;
}

export function LocationCard({ location }) {
  return html`
    <article className="archive-card location-card">
      <a className="card-image wide" href=${`/locations/${location.slug}`}>
        <img src=${location.imageUrl} alt=${`${location.name} in ${location.city}`} loading="lazy" />
      </a>
      <div className="card-body">
        <div className="badge-row">
          <${Badge} tone="blue">${location.type}</${Badge}>
          <${Badge} tone="green">${location.relicsHeld.length} relic records</${Badge}>
        </div>
        <h3><a href=${`/locations/${location.slug}`}>${location.name}</a></h3>
        <p className="location-line"><${Icon} name="pin" size=${15} /> ${location.city}, ${location.country}</p>
        <p>${location.description}</p>
      </div>
      <div className="card-footer">
        <small>${location.tags.slice(0, 2).join(" · ")}</small>
        <a className="text-link" href=${`/locations/${location.slug}`}>View Location</a>
      </div>
    </article>
  `;
}

export function CollectionCard({ collection, large = false }) {
  const counts = {
    relics: collection.relicIds.length,
    saints: collection.saintIds.length
  };
  return html`
    <article className=${cx("collection-card", large && "collection-card-large")}>
      <a href=${`/collections/${collection.slug}`} className="collection-image">
        <img src=${collection.imageUrl} alt=${`${collection.title} collection`} loading="lazy" />
        <span className="collection-overlay"></span>
        <div>
          <span className="eyebrow">${counts.relics} relics · ${counts.saints} saints</span>
          <h3>${collection.title}</h3>
          <p>${collection.description}</p>
        </div>
      </a>
      <div className="collection-note">
        <${Icon} name="quote" size=${16} />
        <span>${collection.curatorNote}</span>
      </div>
    </article>
  `;
}

export function MetadataRow({ label, value, icon }) {
  return html`
    <div className="metadata-row">
      <span>${icon ? html`<${Icon} name=${icon} size=${15} />` : null}${label}</span>
      <strong>${value || "Unknown"}</strong>
    </div>
  `;
}

export function MetadataPanel({ title = "Quick Facts", rows = [], children }) {
  return html`
    <aside className="metadata-panel">
      <h2>${title}</h2>
      ${rows.map((row) => html`<${MetadataRow} ...${row} />`)}
      ${children}
    </aside>
  `;
}

export function Breadcrumbs({ items = [] }) {
  return html`
    <nav className="breadcrumbs" aria-label="Breadcrumbs">
      <a href="/">Home</a>
      ${items.map((item) => html`<span><i>/</i><a href=${item.href}>${item.label}</a></span>`)}
    </nav>
  `;
}

export function Tabs({ tabs, active, onChange }) {
  return html`
    <div className="tabs" role="tablist">
      ${tabs.map(
        (tab) => html`
          <button
            type="button"
            role="tab"
            aria-selected=${active === tab.id}
            className=${active === tab.id ? "active" : ""}
            onClick=${() => onChange(tab.id)}
          >
            ${tab.label}
          </button>
        `
      )}
    </div>
  `;
}

export function Timeline({ events = [] }) {
  return html`
    <div className="timeline">
      ${events.map(
        (event) => html`
          <article className="timeline-item">
            <span className="timeline-marker"></span>
            <time>${event.date}</time>
            <h3>${event.title}</h3>
            <p>${event.description}</p>
            ${event.source ? html`<a className="text-link" href=${event.source}>Source note</a>` : null}
          </article>
        `
      )}
    </div>
  `;
}

export function MapPreview({ locations = [], title = "Relics Across the World", compact = false }) {
  const pins = locations.slice(0, 7);
  const positions = [
    [47, 42],
    [50, 40],
    [44, 43],
    [53, 34],
    [58, 35],
    [36, 54],
    [43, 47]
  ];
  return html`
    <div className=${cx("map-preview", compact && "map-preview-compact")}>
      <div className="map-canvas" aria-label="Stylized pilgrimage map with location pins">
        <div className="map-routes"></div>
        ${pins.map(
          (item, index) => html`
            <a
              className=${cx("map-pin", index % 5 === 0 && "pin-gold", index % 5 === 1 && "pin-burgundy", index % 5 === 2 && "pin-blue", index % 5 === 3 && "pin-green")}
              style=${{ left: `${positions[index]?.[0] || 50}%`, top: `${positions[index]?.[1] || 50}%` }}
              href=${`/locations/${item.slug}`}
              aria-label=${item.name}
            >
              <span></span>
            </a>
          `
        )}
      </div>
      <aside className="map-sidebar">
        <span className="eyebrow">Pilgrimage Atlas</span>
        <h2>${title}</h2>
        ${pins.map(
          (item) => html`
            <a className="map-list-row" href=${`/locations/${item.slug}`}>
              <span><${Icon} name="pin" size=${15} /> ${item.city}, ${item.country}</span>
              <small>${item.relicsHeld.length} records</small>
            </a>
          `
        )}
        <${ButtonLink} href="/map" variant="secondary" icon="map">Open Full Map</${ButtonLink}>
      </aside>
    </div>
  `;
}

export function FilterSidebar({ groups, active = {}, onToggle, onClear }) {
  const activeCount = Object.values(active).reduce((sum, value) => sum + (Array.isArray(value) ? value.length : value ? 1 : 0), 0);
  return html`
    <aside className="filter-sidebar">
      <div className="filter-title">
        <h2><${Icon} name="filter" /> Filters</h2>
        ${activeCount ? html`<button type="button" onClick=${onClear}>Clear all</button>` : null}
      </div>
      ${groups.map(
        (group) => html`
          <details open>
            <summary>${group.label}<${Icon} name="chevron" size=${14} /></summary>
            <div className="filter-options">
              ${group.options.map((option) => {
                const checked = active[group.id]?.includes(option);
                return html`
                  <label>
                    <input type="checkbox" checked=${checked} onChange=${() => onToggle(group.id, option)} />
                    <span>${option}</span>
                  </label>
                `;
              })}
            </div>
          </details>
        `
      )}
    </aside>
  `;
}

export function ActiveChips({ active = {}, onRemove }) {
  const chips = Object.entries(active).flatMap(([group, values]) => (values || []).map((value) => ({ group, value })));
  if (!chips.length) return null;
  return html`
    <div className="active-chips">
      ${chips.map(
        (chip) => html`
          <button type="button" onClick=${() => onRemove(chip.group, chip.value)}>
            ${chip.value} <${Icon} name="x" size=${13} />
          </button>
        `
      )}
    </div>
  `;
}

export function EmptyState({ title = "No records found", text, action }) {
  return html`
    <div className="empty-state">
      <div className="empty-mark"><${Icon} name="archive" size=${34} /></div>
      <h2>${title}</h2>
      <p>${text}</p>
      ${action}
    </div>
  `;
}

export function LoadingSkeleton({ count = 3 }) {
  return html`
    <div className="skeleton-grid">
      ${Array.from({ length: count }).map(
        (_, index) => html`
          <div className="skeleton-card" key=${index}>
            <span></span><b></b><i></i><em></em>
          </div>
        `
      )}
    </div>
  `;
}

export function Pagination({ page = 1, total = 4 }) {
  return html`
    <nav className="pagination" aria-label="Pagination">
      <button type="button" disabled=${page === 1}>Previous</button>
      ${Array.from({ length: total }).map(
        (_, index) => html`<button type="button" className=${page === index + 1 ? "active" : ""}>${index + 1}</button>`
      )}
      <button type="button">Next</button>
    </nav>
  `;
}

export function Accordion({ items }) {
  return html`
    <div className="accordion">
      ${items.map(
        (item, index) => html`
          <details open=${index === 0}>
            <summary>${item.question}<${Icon} name="chevron" size=${16} /></summary>
            <p>${item.answer}</p>
          </details>
        `
      )}
    </div>
  `;
}

export function CitationBlock({ citations = [] }) {
  return html`
    <div className="citation-list">
      ${citations.map(
        (citation) => html`
          <blockquote className="citation-block">
            <${Icon} name="quote" size=${18} />
            <p>${citation}</p>
          </blockquote>
        `
      )}
    </div>
  `;
}

export function Modal({ title, children, onClose }) {
  return html`
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label=${title}>
      <div className="modal-card">
        <div className="modal-header">
          <h2>${title}</h2>
          <button className="icon-btn" type="button" onClick=${onClose} aria-label="Close modal"><${Icon} name="x" /></button>
        </div>
        ${children}
      </div>
    </div>
  `;
}

export function FormSection({ eyebrow, title, helper, children }) {
  return html`
    <section className="form-section">
      ${eyebrow ? html`<span className="meta-label">${eyebrow}</span>` : null}
      <h2>${title}</h2>
      ${helper ? html`<p>${helper}</p>` : null}
      <div className="form-grid">${children}</div>
    </section>
  `;
}

export function Field({ label, id, type = "text", as = "input", options, placeholder = "", required = false }) {
  const Input = as;
  return html`
    <label className=${as === "textarea" ? "field field-wide" : "field"} htmlFor=${id}>
      <span>${label}${required ? html` <b aria-hidden="true">*</b>` : null}</span>
      ${as === "select"
        ? html`
            <select id=${id} required=${required}>
              <option value="">Select...</option>
              ${(options || []).map((option) => html`<option>${option}</option>`)}
            </select>
          `
        : html`<${Input} id=${id} type=${type} placeholder=${placeholder} required=${required} rows=${as === "textarea" ? 5 : undefined} />`}
    </label>
  `;
}

export function AdminShell({ children, current = "Dashboard" }) {
  const nav = [
    ["Dashboard", "/admin", "dashboard"],
    ["Relics", "/admin/relics", "archive"],
    ["Saints", "/admin/saints", "users"],
    ["Locations", "/admin/locations", "map"],
    ["Collections", "/admin/collections", "book"],
    ["Submissions", "/admin/submissions", "file"],
    ["Sources", "/learn/research-sources", "quote"],
    ["Users", "/admin/users", "user"],
    ["Settings", "/admin/settings", "settings"]
  ];
  return html`
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <${Logo} dark=${true} />
        <nav aria-label="Admin navigation">
          ${nav.map(
            ([label, href, icon]) => html`
              <a href=${href} className=${current === label ? "active" : ""}>
                <${Icon} name=${icon} size=${17} /> ${label}
              </a>
            `
          )}
        </nav>
      </aside>
      <main id="main" className="admin-main">${children}</main>
    </div>
  `;
}

export function AdminStatCard({ label, value, trend, icon = "archive" }) {
  return html`
    <article className="admin-stat">
      <span><${Icon} name=${icon} /></span>
      <div>
        <strong>${value}</strong>
        <small>${label}</small>
      </div>
      ${trend ? html`<em>${trend}</em>` : null}
    </article>
  `;
}

export function MiniBarChart({ title, values }) {
  const max = Math.max(...values.map((item) => item.value), 1);
  return html`
    <div className="chart-card">
      <h3>${title}</h3>
      <div className="bar-list">
        ${values.map(
          (item) => html`
            <div className="bar-row">
              <span>${item.label}</span>
              <b><i style=${{ width: `${(item.value / max) * 100}%` }}></i></b>
              <small>${item.value}</small>
            </div>
          `
        )}
      </div>
    </div>
  `;
}

export function RecordTable({ rows, columns }) {
  return html`
    <div className="table-wrap">
      <table className="archive-table">
        <thead>
          <tr>${columns.map((column) => html`<th>${column.label}</th>`)}</tr>
        </thead>
        <tbody>
          ${rows.map(
            (row) => html`
              <tr>
                ${columns.map((column) => html`<td>${column.render ? column.render(row) : row[column.key]}</td>`)}
              </tr>
            `
          )}
        </tbody>
      </table>
    </div>
  `;
}

export function DetailActions({ onModal }) {
  return html`
    <div className="detail-actions">
      <${Button} variant="primary" icon="heart" onClick=${() => onModal("Save to Collection")}>Save to Collection</${Button}>
      <${Button} variant="secondary" icon="map" onClick=${() => onModal("Map Preview")}>View on Map</${Button}>
      <${Button} variant="secondary" icon="quote" onClick=${() => onModal("Citation Export")}>Citation</${Button}>
      <${Button} variant="ghost" icon="edit" onClick=${() => onModal("Report Correction")}>Report Correction</${Button}>
    </div>
  `;
}

export function ArchiveStats() {
  const countries = new Set(relics.map((relic) => relic.country)).size;
  return html`
    <div className="stats-strip">
      ${[
        ["2,400+", "Relics Cataloged"],
        ["850+", "Saints"],
        ["420+", "Churches & Shrines"],
        [`${Math.max(countries, 73)}`, "Countries"]
      ].map(
        ([value, label]) => html`
          <article>
            <strong>${value}</strong>
            <span>${label}</span>
          </article>
        `
      )}
    </div>
  `;
}

export function CategoryCard({ title, count, icon = "archive", href = "/relics" }) {
  return html`
    <a className="category-card" href=${href}>
      <span><${Icon} name=${icon} /></span>
      <strong>${title}</strong>
      <small>${count} records</small>
    </a>
  `;
}

export function TodayCard() {
  const saint = saints.find((item) => item.slug === "saint-thomas-aquinas") || saints[0];
  const related = relics.filter((relic) => relic.saintId === saint.id).slice(0, 2);
  return html`
    <article className="today-card">
      <div>
        <span className="eyebrow">Today in the Calendar</span>
        <h2>${saint.name}</h2>
        <p className="today-date">${saint.feastDay}</p>
        <p>${saint.shortBiography}</p>
        <div className="related-mini">
          ${related.map((relic) => html`<a href=${`/relics/${relic.slug}`}>${relic.title}</a>`)}
        </div>
        <${ButtonLink} href=${`/saints/${saint.slug}`} variant="secondary" icon="user">View Saint Profile</${ButtonLink}>
      </div>
      <img src=${saint.imageUrl} alt=${`${saint.name} visual record`} loading="lazy" />
    </article>
  `;
}

export function FeaturedCollectionRow() {
  return html`
    <div className="collection-row">
      ${collections.slice(0, 6).map((collection) => html`<${CollectionCard} collection=${collection} />`)}
    </div>
  `;
}
