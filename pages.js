import React, { useMemo, useState } from "react";
import { html } from "./html.js";
import {
  Accordion,
  ActiveChips,
  AdminShell,
  AdminStatCard,
  ArchiveStats,
  Badge,
  Breadcrumbs,
  Button,
  ButtonLink,
  CategoryCard,
  CitationBlock,
  CollectionCard,
  DetailActions,
  EmptyState,
  FeaturedCollectionRow,
  Field,
  FilterSidebar,
  FormSection,
  Icon,
  Layout,
  LocationCard,
  LoadingSkeleton,
  MapPreview,
  MetadataPanel,
  MiniBarChart,
  Modal,
  PageHero,
  Pagination,
  RecordTable,
  RelicCard,
  SacredDivider,
  SaintCard,
  SearchBar,
  SectionHeader,
  Tabs,
  Timeline,
  TodayCard,
  accessTone,
  documentationTone,
  relicClassTone
} from "./components.js";
import {
  collections,
  documentationLevels,
  faqItems,
  feastDays,
  findCollection,
  findLocation,
  findRelic,
  findSaint,
  globalSearch,
  glossaryTerms,
  images,
  locations,
  normalizeSearch,
  orders,
  periods,
  publicAccessLevels,
  relicClasses,
  relicLocation,
  relics,
  relatedRelics,
  saints,
  submissions
} from "./data.js";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

function byIncludes(value, needle) {
  return normalizeSearch(value).includes(normalizeSearch(needle));
}

function activeIncludes(active, group, value) {
  return !active[group]?.length || active[group].includes(value);
}

function toggleFilter(active, group, value) {
  const current = active[group] || [];
  return {
    ...active,
    [group]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
  };
}

export function HomePage() {
  const categories = [
    ["First-Class Relics", 680, "archive"],
    ["Second-Class Relics", 390, "book"],
    ["Third-Class Relics", 510, "shield"],
    ["Apostles", 41, "users"],
    ["Martyrs", 340, "sparkles"],
    ["Doctors of the Church", 38, "book"],
    ["Marian Relics", 72, "heart"],
    ["Eucharistic Miracles", 58, "check"],
    ["Medieval Reliquaries", 210, "image"],
    ["Pilgrimage Shrines", 420, "map"]
  ];

  return html`
    <${Layout} pageClass="home-page">
      <section className="home-hero" style=${{ backgroundImage: `linear-gradient(rgba(11,19,32,.78), rgba(11,19,32,.92)), url(${images.hero})` }}>
        <div className="hero-text">
          <span className="eyebrow">Sacred Archive · Saints · Relics · Shrines</span>
          <h1>Explore the Catholic Relic Database</h1>
          <p>A modern archive of saints, relics, shrines, and sacred history.</p>
          <${SearchBar} />
          <div className="hero-actions">
            <${ButtonLink} href="/relics" icon="archive">Explore Relics</${ButtonLink}>
            <${ButtonLink} href="/saints" variant="hero" icon="users">Browse Saints</${ButtonLink}>
            <${ButtonLink} href="/map" variant="hero" icon="map">View Map</${ButtonLink}>
          </div>
        </div>
      </section>
      <div className="container stat-overlap"><${ArchiveStats} /></div>

      <section className="section container">
        <${SectionHeader}
          eyebrow="Featured Records"
          title="Recently Curated Relics"
          subtitle="A selection of mock records showing how the archive balances devotional context, documentation, and discoverability."
          action=${html`<${ButtonLink} href="/relics" variant="secondary" icon="archive">Browse All</${ButtonLink}>`}
        />
        <div className="card-grid three">
          ${relics.slice(0, 6).map((relic) => html`<${RelicCard} relic=${relic} />`)}
        </div>
      </section>

      <section className="section section-parchment">
        <div className="container">
          <${SectionHeader}
            eyebrow="Browse"
            title="Explore by Category"
            subtitle="Begin with a class of relic, a devotional tradition, or a scholarly theme."
            align="center"
          />
          <div className="category-grid">
            ${categories.map(([title, count, icon]) => html`<${CategoryCard} title=${title} count=${count} icon=${icon} />`)}
          </div>
        </div>
      </section>

      <section className="section container">
        <${MapPreview} locations=${locations} />
      </section>

      <section className="section container split-section">
        <${TodayCard} />
        <div className="education-mini">
          <span className="eyebrow">Understanding Relics</span>
          <h2>Learn the language of sacred objects.</h2>
          <div className="mini-card-row">
            ${[
              ["What are relics?", "A clear introduction to Catholic relics and their devotional context."],
              ["The three classes of relics", "Learn the differences between first-, second-, and third-class relics."],
              ["How relics are authenticated", "Certificates, seals, traditions, and careful documentation levels."]
            ].map(
              ([title, text]) => html`
                <a className="mini-card" href="/learn/relic-types">
                  <strong>${title}</strong>
                  <span>${text}</span>
                </a>
              `
            )}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <${SectionHeader}
            eyebrow="Curated Collections"
            title="Travel through the archive by theme."
            subtitle="Collections group records by history, geography, devotion, and research need."
            action=${html`<${ButtonLink} href="/collections" variant="hero" icon="book">All Collections</${ButtonLink}>`}
          />
          <${FeaturedCollectionRow} />
        </div>
      </section>

      <section className="footer-cta">
        <div className="container">
          <span className="eyebrow">Contribute</span>
          <h2>Help expand the archive.</h2>
          <p>Know of a relic, shrine, or church that should be included? Submit information for review.</p>
          <${ButtonLink} href="/submit" icon="send">Submit a Relic</${ButtonLink}>
        </div>
      </section>
    </${Layout}>
  `;
}

export function ExploreRelicsPage() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Relevance");
  const [view, setView] = useState("grid");
  const [active, setActive] = useState({});
  const groups = [
    { id: "class", label: "Relic Class", options: relicClasses },
    {
      id: "category",
      label: "Saint Category",
      options: ["Apostle", "Martyr", "Virgin", "Doctor of the Church", "Confessor", "Mystic", "Founder", "Pope", "Bishop", "Missionary"]
    },
    { id: "country", label: "Country", options: [...new Set(relics.map((relic) => relic.country))] },
    { id: "documentation", label: "Documentation Level", options: documentationLevels },
    { id: "access", label: "Public Veneration", options: publicAccessLevels },
    { id: "period", label: "Historical Period", options: periods },
    { id: "order", label: "Religious Order", options: orders },
    { id: "month", label: "Feast Month", options: months }
  ];
  const filtered = useMemo(() => {
    let items = relics.filter((relic) => {
      const saint = findSaint(relic.saintId);
      const textMatch = !query || [relic.title, relic.saintName, relic.city, relic.country, relic.churchName, relic.tags.join(" ")].some((value) => byIncludes(value, query));
      return (
        textMatch &&
        activeIncludes(active, "class", relic.relicClass) &&
        activeIncludes(active, "country", relic.country) &&
        activeIncludes(active, "documentation", relic.documentationLevel) &&
        activeIncludes(active, "access", relic.publicVeneration) &&
        activeIncludes(active, "period", relic.historicalPeriod) &&
        activeIncludes(active, "order", relic.associatedOrder) &&
        (!active.category?.length || active.category.some((cat) => byIncludes(saint?.title || saint?.tags?.join(" "), cat))) &&
        (!active.month?.length || active.month.some((month) => relic.feastDay?.startsWith(month)))
      );
    });
    if (sort === "Saint name A-Z") items = [...items].sort((a, b) => a.saintName.localeCompare(b.saintName));
    if (sort === "Location A-Z") items = [...items].sort((a, b) => a.city.localeCompare(b.city));
    if (sort === "Recently updated") items = [...items].reverse();
    return items;
  }, [query, active, sort]);
  const columns = [
    { label: "Relic", render: (row) => html`<a className="table-title" href=${`/relics/${row.slug}`}>${row.title}</a>` },
    { label: "Saint", key: "saintName" },
    { label: "Class", render: (row) => html`<${Badge} tone=${relicClassTone(row.relicClass)}>${row.relicClass}</${Badge}>` },
    { label: "Location", render: (row) => `${row.city}, ${row.country}` },
    { label: "Documentation", render: (row) => html`<${Badge} tone=${documentationTone(row.documentationLevel)}>${row.documentationLevel}</${Badge}>` },
    { label: "Public veneration", render: (row) => html`<${Badge} tone=${accessTone(row.publicVeneration)}>${row.publicVeneration}</${Badge}>` },
    { label: "Updated", key: "lastUpdated" }
  ];

  return html`
    <${Layout} pageClass="browse-page">
      <${PageHero}
        compact=${true}
        eyebrow="Database"
        title="Explore Relics"
        subtitle="Search and filter relic records by saint, class, location, period, documentation, and public veneration."
        image=${images.archive}
      />
      <section className="database-layout container-wide">
        <div className="database-toolbar">
          <label className="toolbar-search">
            <${Icon} name="search" />
            <input value=${query} onInput=${(event) => setQuery(event.currentTarget.value)} placeholder="Search relics..." />
          </label>
          <select value=${sort} onChange=${(event) => setSort(event.currentTarget.value)} aria-label="Sort relics">
            ${["Relevance", "Saint name A-Z", "Location A-Z", "Feast day", "Recently updated", "Documentation level"].map((option) => html`<option>${option}</option>`)}
          </select>
          <div className="view-toggle" aria-label="View toggle">
            ${[
              ["grid", "grid", "Grid view"],
              ["list", "list", "List view"],
              ["map", "map", "Map view"]
            ].map(
              ([id, icon, label]) => html`
                <button type="button" className=${view === id ? "active" : ""} onClick=${() => setView(id)} aria-label=${label}>
                  <${Icon} name=${icon} />
                </button>
              `
            )}
          </div>
        </div>
        <div className="database-content">
          <${FilterSidebar}
            groups=${groups}
            active=${active}
            onToggle=${(group, value) => setActive((state) => toggleFilter(state, group, value))}
            onClear=${() => setActive({})}
          />
          <div className="results-area">
            <div className="result-heading">
              <div>
                <span className="meta-label">${filtered.length} records found</span>
                <h2>Relic Records</h2>
              </div>
              <${ActiveChips} active=${active} onRemove=${(group, value) => setActive((state) => toggleFilter(state, group, value))} />
            </div>
            ${filtered.length === 0
              ? html`<${EmptyState}
                  title="No relics found"
                  text="Try adjusting filters or searching by saint, city, country, or church name."
                  action=${html`<${Button} onClick=${() => setActive({})} variant="secondary">Clear Filters</${Button}>`}
                />`
              : view === "list"
                ? html`<${RecordTable} rows=${filtered} columns=${columns} />`
                : view === "map"
                  ? html`<${MapPreview} locations=${locations.filter((loc) => filtered.some((relic) => relic.churchName === loc.name || relic.city === loc.city))} compact=${true} />`
                  : html`<div className="card-grid three">${filtered.map((relic) => html`<${RelicCard} relic=${relic} />`)}</div>`}
            <${Pagination} />
          </div>
        </div>
      </section>
    </${Layout}>
  `;
}

export function RelicDetailPage({ slug }) {
  const relic = findRelic(slug);
  const [activeTab, setActiveTab] = useState("overview");
  const [modal, setModal] = useState("");
  if (!relic) return html`<${NotFoundPage} />`;
  const saint = findSaint(relic.saintId);
  const location = relicLocation(relic);
  const related = relatedRelics(relic.relatedRelics);
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "location", label: "Location" },
    { id: "history", label: "History" },
    { id: "documentation", label: "Documentation" },
    { id: "images", label: "Images" },
    { id: "related", label: "Related Relics" }
  ];
  const facts = [
    { label: "Saint", value: relic.saintName, icon: "user" },
    { label: "Class", value: relic.relicClass, icon: "shield" },
    { label: "Type", value: relic.relicType, icon: "archive" },
    { label: "Location", value: `${relic.churchName}, ${relic.city}`, icon: "pin" },
    { label: "Country", value: relic.country, icon: "globe" },
    { label: "Feast Day", value: relic.feastDay, icon: "calendar" },
    { label: "Public Veneration", value: relic.publicVeneration, icon: "check" },
    { label: "Documentation", value: relic.documentationLevel, icon: "file" },
    { label: "Last Updated", value: relic.lastUpdated, icon: "clock" }
  ];
  const timeline = [
    { date: saint?.deathYear || relic.dateRange, title: `${relic.saintName} enters eternal life`, description: "The saint's death anchors the later development of devotion and relic tradition." },
    { date: relic.dateRange, title: "Relic tradition recorded", description: "The object is associated with a developing record of veneration, translation, or shrine custody." },
    { date: "Later centuries", title: "Reliquary and display context", description: relic.reliquaryDescription },
    { date: relic.lastUpdated, title: "Modern archive review", description: "The database record was reviewed for documentation language, public access status, and source notes." }
  ];

  return html`
    <${Layout} pageClass="detail-page">
      <section className="detail-hero container">
        <${Breadcrumbs} items=${[{ label: "Relics", href: "/relics" }, { label: relic.saintName, href: saint ? `/saints/${saint.slug}` : "/saints" }, { label: relic.title, href: `/relics/${relic.slug}` }]} />
        <div className="detail-hero-grid">
          <div className="detail-image-stack">
            <button className="detail-main-image" type="button" onClick=${() => setModal("Image Gallery")}>
              <img src=${relic.imageUrl} alt=${`${relic.title} primary archive image`} />
              <span><${Icon} name="image" /> Open gallery</span>
            </button>
            <div className="thumbnail-row">
              ${relic.galleryImages.map((image) => html`<button type="button" onClick=${() => setModal("Image Gallery")}><img src=${image} alt="Gallery thumbnail" /></button>`)}
            </div>
            <p className="image-caption">Prototype image treatment. Replace with source-attributed object photography when available.</p>
          </div>
          <div className="object-label">
            <span className="eyebrow">${relic.relicClass}</span>
            <h1>${relic.title}</h1>
            <p className="detail-subtitle">${relic.associatedOrder} · ${saint?.title || "Sacred archive record"} · Feast Day: ${relic.feastDay}</p>
            <div className="badge-row">
              <${Badge} tone=${relicClassTone(relic.relicClass)}>${relic.relicClass}</${Badge}>
              <${Badge} tone=${documentationTone(relic.documentationLevel)}>${relic.documentationLevel}</${Badge}>
              <${Badge} tone=${accessTone(relic.publicVeneration)}>${relic.publicVeneration}</${Badge}>
            </div>
            <${MetadataPanel} rows=${facts.slice(0, 6)} />
            <${DetailActions} onModal=${setModal} />
          </div>
        </div>
      </section>
      <div className="sticky-tabs"><div className="container"><${Tabs} tabs=${tabs} active=${activeTab} onChange=${setActiveTab} /></div></div>
      <section className="detail-content container">
        <article className="detail-main">
          ${activeTab === "overview" && html`<${RelicOverview} relic=${relic} saint=${saint} />`}
          ${activeTab === "location" && html`<${RelicLocationTab} relic=${relic} location=${location} />`}
          ${activeTab === "history" && html`<${Timeline} events=${timeline} />`}
          ${activeTab === "documentation" && html`<${DocumentationTab} relic=${relic} />`}
          ${activeTab === "images" && html`<${ImagesTab} relic=${relic} />`}
          ${activeTab === "related" && html`<${RelatedRelicsTab} related=${related} />`}
        </article>
        <aside className="detail-sidebar">
          <${MetadataPanel} title="Record Summary" rows=${facts} />
          <div className="sidebar-card">
            <span className="meta-label">Share & Export</span>
            <button type="button" onClick=${() => setModal("Share Link")}><${Icon} name="external" /> Share record</button>
            <button type="button" onClick=${() => setModal("Citation Export")}><${Icon} name="quote" /> Export citation</button>
          </div>
        </aside>
      </section>
      ${modal ? html`<${RecordModal} title=${modal} relic=${relic} onClose=${() => setModal("")} />` : null}
    </${Layout}>
  `;
}

function RelicOverview({ relic, saint }) {
  return html`
    <div className="article-block">
      <h2>Description</h2>
      <p className="dropcap">${relic.description}</p>
      <h2>About the Saint</h2>
      <p>${saint?.shortBiography || "This saint record is pending expansion."}</p>
      ${saint ? html`<${ButtonLink} href=${`/saints/${saint.slug}`} variant="secondary" icon="user">View Saint Profile</${ButtonLink}>` : null}
      <h2>Reliquary</h2>
      <p>${relic.reliquaryDescription}</p>
      <h2>Public Veneration</h2>
      <p>${relic.visitationInfo}</p>
    </div>
  `;
}

function RelicLocationTab({ relic, location }) {
  return html`
    <div className="article-block">
      <h2>Location</h2>
      ${location
        ? html`
            <div className="location-profile-card">
              <img src=${location.imageUrl} alt=${location.name} />
              <div>
                <span className="eyebrow">${location.type}</span>
                <h3>${location.name}</h3>
                <p>${location.description}</p>
                <div className="metadata-grid">
                  <div><span>Address</span><strong>${location.address}</strong></div>
                  <div><span>Hours</span><strong>${location.visitingHours}</strong></div>
                  <div><span>Mass</span><strong>${location.massSchedule}</strong></div>
                  <div><span>Confession</span><strong>${location.confessionSchedule}</strong></div>
                </div>
                <${ButtonLink} href=${`/locations/${location.slug}`} variant="secondary" icon="pin">View Location</${ButtonLink}>
              </div>
            </div>
            <${MapPreview} locations=${[location]} compact=${true} />
          `
        : html`<p>${relic.churchName}, ${relic.city}, ${relic.country}</p>`}
    </div>
  `;
}

function DocumentationTab({ relic }) {
  return html`
    <div className="article-block">
      <h2>Documentation</h2>
      <div className="badge-row">
        <${Badge} tone=${documentationTone(relic.documentationLevel)}>${relic.documentationLevel}</${Badge}>
        <${Badge} tone="blue">${relic.authenticityStatus}</${Badge}>
      </div>
      <p>${relic.sourceNotes}</p>
      <div className="disclaimer">
        Relic records are provided for historical, devotional, and research purposes. Authenticity classifications
        reflect available documentation and should not be understood as ecclesiastical certification unless explicitly stated.
      </div>
      <h2>Citations</h2>
      <${CitationBlock} citations=${relic.citations} />
      <h2>Known Gaps</h2>
      <p>Future review should attach primary source images, certificate metadata, seal observations, and object-level provenance where available.</p>
    </div>
  `;
}

function ImagesTab({ relic }) {
  return html`
    <div className="article-block">
      <h2>Images</h2>
      <div className="gallery-grid">
        ${relic.galleryImages.map(
          (image, index) => html`
            <figure>
              <img src=${image} alt=${`${relic.title} gallery image ${index + 1}`} loading="lazy" />
              <figcaption>Archive image ${index + 1}. Source attribution pending in prototype.</figcaption>
            </figure>
          `
        )}
      </div>
      <p className="note-text">Download permission depends on source rights and custodial agreements.</p>
    </div>
  `;
}

function RelatedRelicsTab({ related }) {
  return html`
    <div>
      <${SectionHeader} title="Related Records" subtitle="Other relics of the same saint, nearby locations, related periods, or connected devotional themes." />
      <div className="card-grid two">${related.map((relic) => html`<${RelicCard} relic=${relic} compact=${true} />`)}</div>
    </div>
  `;
}

function RecordModal({ title, relic, onClose }) {
  return html`
    <${Modal} title=${title} onClose=${onClose}>
      ${title === "Image Gallery"
        ? html`<div className="gallery-grid modal-gallery">${relic.galleryImages.map((image) => html`<img src=${image} alt=${relic.title} />`)}</div>`
        : title === "Citation Export"
          ? html`<p>${relic.title}. Catholic Relic Database prototype record. Last updated ${relic.lastUpdated}.</p><pre>${relic.citations.join("\n")}</pre>`
          : title === "Report Correction"
            ? html`<p>Use this mock workflow to submit a source-backed correction for review.</p><${Field} label="Correction note" id="correction-note" as="textarea" /><${Button} icon="send">Send correction</${Button}>`
            : html`<p>This prototype interaction is ready to connect to a saved collection, share service, or map provider.</p>`}
    </${Modal}>
  `;
}

export function SaintsDirectoryPage() {
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("All");
  const filtered = saints.filter((saint) => {
    const search = !query || [saint.name, saint.title, saint.feastDay, saint.religiousOrder, saint.region, saint.patronage.join(" ")].some((value) => byIncludes(value, query));
    return search && (letter === "All" || saint.name.replace("Saint ", "").startsWith(letter));
  });
  const letters = ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
  return html`
    <${Layout}>
      <${PageHero}
        compact=${true}
        eyebrow="Directory"
        title="Saints Directory"
        subtitle="Explore saints connected to cataloged relics, shrines, feast days, and devotional traditions."
        image=${images.manuscript}
      />
      <section className="container section">
        <div className="directory-toolbar">
          <label className="toolbar-search"><${Icon} name="search" /><input value=${query} onInput=${(event) => setQuery(event.currentTarget.value)} placeholder="Search by name, patronage, feast day, order, region, or century..." /></label>
          <select aria-label="Filter by era">
            ${["All eras", ...periods].map((item) => html`<option>${item}</option>`)}
          </select>
        </div>
        <div className="az-nav">
          ${letters.map((item) => html`<button type="button" className=${letter === item ? "active" : ""} onClick=${() => setLetter(item)}>${item}</button>`)}
        </div>
        <${SectionHeader} eyebrow="Featured Row" title="Apostles, doctors, martyrs, mystics, and modern saints" subtitle=${`${filtered.length} saint records found`} />
        <div className="card-grid four">${filtered.map((saint) => html`<${SaintCard} saint=${saint} />`)}</div>
      </section>
    </${Layout}>
  `;
}

export function SaintDetailPage({ slug }) {
  const saint = findSaint(slug);
  if (!saint) return html`<${NotFoundPage} />`;
  const saintRelics = relics.filter((relic) => relic.saintId === saint.id);
  const relatedSaints = saints.filter((item) => saint.relatedSaints.includes(item.id));
  const timeline = [
    { date: saint.birthYear, title: "Birth", description: `${saint.name} is born in ${saint.region}.` },
    { date: "Vocation", title: saint.religiousOrder, description: "The saint's vocation and public witness shape later devotional memory." },
    { date: saint.deathYear, title: "Death", description: "The saint's death becomes a focal point for liturgical remembrance." },
    { date: saint.canonizationDate, title: "Canonization", description: `Canonized by ${saint.canonizedBy}.` },
    { date: "Later tradition", title: "Relic translations and veneration", description: "Associated relic traditions develop through local custody, pilgrimage, and documentation." }
  ];
  return html`
    <${Layout} pageClass="saint-detail">
      <section className="saint-hero container">
        <${Breadcrumbs} items=${[{ label: "Saints", href: "/saints" }, { label: saint.name, href: `/saints/${saint.slug}` }]} />
        <div className="saint-hero-grid">
          <div className="saint-large-portrait">
            <img src=${saint.imageUrl} alt=${`${saint.name} visual record`} />
            <span>${saint.name.split(" ").slice(-1)[0].slice(0, 1)}</span>
          </div>
          <div>
            <span className="eyebrow">${saint.era}</span>
            <h1>${saint.name}</h1>
            <p className="detail-subtitle">${saint.title} · ${saint.religiousOrder}</p>
            <div className="metadata-grid">
              <div><span>Born</span><strong>${saint.birthYear}</strong></div>
              <div><span>Died</span><strong>${saint.deathYear}</strong></div>
              <div><span>Feast Day</span><strong>${saint.feastDay}</strong></div>
              <div><span>Canonized</span><strong>${saint.canonizationDate}</strong></div>
              <div><span>Canonized By</span><strong>${saint.canonizedBy}</strong></div>
              <div><span>Relics Cataloged</span><strong>${saint.relicCount}</strong></div>
            </div>
            <div className="tag-row">${saint.patronage.map((tag) => html`<span>${tag}</span>`)}</div>
          </div>
        </div>
      </section>
      <section className="detail-content container">
        <article className="detail-main article-block">
          <h2>Biography</h2>
          <p className="dropcap">${saint.biography}</p>
          <h2>Relics Associated with This Saint</h2>
          <div className="card-grid two">${saintRelics.map((relic) => html`<${RelicCard} relic=${relic} compact=${true} />`)}</div>
          <h2>Locations</h2>
          <${MapPreview} locations=${locations.filter((location) => saintRelics.some((relic) => relic.city === location.city || relic.churchName === location.name))} compact=${true} />
          <h2>Feast Day</h2>
          <p>${saint.feastDay} is recorded in this prototype as the primary feast associated with the saint profile.</p>
          <h2>Timeline</h2>
          <${Timeline} events=${timeline} />
          <h2>Related Saints</h2>
          <div className="card-grid two">${relatedSaints.map((item) => html`<${SaintCard} saint=${item} />`)}</div>
        </article>
        <aside className="detail-sidebar">
          <${MetadataPanel}
            title="Saint Facts"
            rows=${[
              { label: "Feast Day", value: saint.feastDay, icon: "calendar" },
              { label: "Years Lived", value: `${saint.birthYear} - ${saint.deathYear}`, icon: "clock" },
              { label: "Order", value: saint.religiousOrder, icon: "book" },
              { label: "Region", value: saint.region, icon: "globe" },
              { label: "Relics", value: saint.relicCount, icon: "archive" }
            ]}
          />
        </aside>
      </section>
    </${Layout}>
  `;
}

export function LocationsPage() {
  const [query, setQuery] = useState("");
  const filtered = locations.filter((location) => !query || [location.name, location.city, location.country, location.type, location.tags.join(" ")].some((value) => byIncludes(value, query)));
  return html`
    <${Layout}>
      <${PageHero}
        compact=${true}
        eyebrow="Pilgrimage"
        title="Churches & Shrines"
        subtitle="Find churches, basilicas, monasteries, cathedrals, and pilgrimage sites connected to Catholic relics."
        image=${images.basilica}
      />
      <section className="container section">
        <div className="directory-toolbar">
          <label className="toolbar-search"><${Icon} name="search" /><input value=${query} onInput=${(event) => setQuery(event.currentTarget.value)} placeholder="Search country, city, shrine, type, or order..." /></label>
          <select><option>Public access</option><option>Publicly viewable</option><option>By appointment</option></select>
          <select><option>Type</option><option>Basilica</option><option>Cathedral</option><option>Monastery</option></select>
        </div>
        <${SectionHeader} eyebrow="Featured Pilgrimage Sites" title="Sacred places with cataloged records" subtitle="Rome · Assisi · Santiago de Compostela · Cologne · Lisieux · Paris · Mexico City" />
        <div className="card-grid three">${filtered.map((location) => html`<${LocationCard} location=${location} />`)}</div>
      </section>
    </${Layout}>
  `;
}

export function LocationDetailPage({ slug }) {
  const location = findLocation(slug);
  if (!location) return html`<${NotFoundPage} />`;
  const held = relics.filter((relic) => location.relicsHeld.includes(relic.id));
  const connectedSaints = saints.filter((saint) => held.some((relic) => relic.saintId === saint.id));
  return html`
    <${Layout} pageClass="location-detail">
      <section className="location-hero" style=${{ backgroundImage: `linear-gradient(rgba(11,19,32,.5), rgba(11,19,32,.82)), url(${location.imageUrl})` }}>
        <div className="container">
          <${Breadcrumbs} items=${[{ label: "Churches & Shrines", href: "/locations" }, { label: location.name, href: `/locations/${location.slug}` }]} />
          <span className="eyebrow">${location.type}</span>
          <h1>${location.name}</h1>
          <p>${location.city}, ${location.country} · ${held.length} relic records</p>
          <${Badge} tone="green">Public visitation status: verify locally</${Badge}>
        </div>
      </section>
      <section className="detail-content container">
        <article className="detail-main article-block">
          <h2>Overview</h2>
          <p className="dropcap">${location.description}</p>
          <h2>History</h2>
          <p>${location.history}</p>
          <h2>Relics Held Here</h2>
          <div className="card-grid two">${held.map((relic) => html`<${RelicCard} relic=${relic} compact=${true} />`)}</div>
          <h2>Saints Connected to This Location</h2>
          <div className="card-grid two">${connectedSaints.map((saint) => html`<${SaintCard} saint=${saint} />`)}</div>
          <h2>Visit Information</h2>
          <div className="metadata-grid">
            <div><span>Address</span><strong>${location.address}</strong></div>
            <div><span>Hours</span><strong>${location.visitingHours}</strong></div>
            <div><span>Mass</span><strong>${location.massSchedule}</strong></div>
            <div><span>Confession</span><strong>${location.confessionSchedule}</strong></div>
            <div><span>Accessibility</span><strong>${location.accessibilityNotes}</strong></div>
            <div><span>Pilgrimage Notes</span><strong>${location.pilgrimageNotes}</strong></div>
          </div>
          <h2>History Timeline</h2>
          <${Timeline}
            events=${[
              { date: "Foundation", title: "Sacred site established", description: "The location develops as a church, shrine, or pilgrimage destination." },
              { date: "Relic translation", title: "Relics associated with the site", description: "Records describe how relics are kept, displayed, or locally venerated." },
              { date: "Modern record", title: "Archive profile updated", description: "Visitor notes, schedules, accessibility, and documentation fields are reviewed." }
            ]}
          />
          <h2>Gallery</h2>
          <div className="gallery-grid">${location.galleryImages.map((image) => html`<img src=${image} alt=${location.name} loading="lazy" />`)}</div>
        </article>
        <aside className="detail-sidebar">
          <${MetadataPanel}
            title="Visit Summary"
            rows=${[
              { label: "City", value: location.city, icon: "pin" },
              { label: "Country", value: location.country, icon: "globe" },
              { label: "Type", value: location.type, icon: "archive" },
              { label: "Relics Held", value: held.length, icon: "shield" }
            ]}
          />
        </aside>
      </section>
    </${Layout}>
  `;
}

export function MapPage() {
  return html`
    <${Layout} pageClass="map-page">
      <section className="map-page-shell">
        <aside className="map-filter-panel">
          <span className="eyebrow">Relic Map</span>
          <h1>Explore by Location</h1>
          <label><${Icon} name="search" /><input placeholder="Search location..." /></label>
          ${[
            ["Relic class", relicClasses],
            ["Saint", saints.map((saint) => saint.name).slice(0, 6)],
            ["Country", [...new Set(locations.map((item) => item.country))]],
            ["Public access", publicAccessLevels.slice(0, 4)],
            ["Documentation", documentationLevels]
          ].map(
            ([label, options]) => html`
              <details open>
                <summary>${label}<${Icon} name="chevron" size=${14} /></summary>
                ${options.map((option) => html`<label><input type="checkbox" /> <span>${option}</span></label>`)}
              </details>
            `
          )}
        </aside>
        <div className="map-main">
          <${MapPreview} locations=${locations} title="Relic Map" compact=${true} />
          <div className="map-results">
            ${locations.map(
              (location) => html`
                <a className="map-result-card" href=${`/locations/${location.slug}`}>
                  <img src=${location.imageUrl} alt=${location.name} />
                  <span><b>${location.name}</b><small>${location.city}, ${location.country}</small></span>
                  <${Badge} tone="gold">${location.relicsHeld.length} records</${Badge}>
                </a>
              `
            )}
          </div>
        </div>
      </section>
    </${Layout}>
  `;
}

export function CollectionsPage() {
  return html`
    <${Layout}>
      <${PageHero}
        compact=${true}
        eyebrow="Curated Browsing"
        title="Curated Collections"
        subtitle="Explore relics and saints through historical, devotional, and geographic themes."
        image=${images.library}
      />
      <section className="section container">
        <div className="collection-grid">
          ${collections.map((collection) => html`<${CollectionCard} collection=${collection} large=${true} />`)}
        </div>
      </section>
    </${Layout}>
  `;
}

export function CollectionDetailPage({ slug }) {
  const collection = findCollection(slug);
  if (!collection) return html`<${NotFoundPage} />`;
  const collectionRelics = relics.filter((relic) => collection.relicIds.includes(relic.id));
  const collectionSaints = saints.filter((saint) => collection.saintIds.includes(saint.id));
  const collectionLocations = locations.filter((location) => collectionRelics.some((relic) => relic.city === location.city || relic.churchName === location.name));
  return html`
    <${Layout}>
      <section className="collection-detail-hero" style=${{ backgroundImage: `linear-gradient(rgba(11,19,32,.55), rgba(11,19,32,.9)), url(${collection.imageUrl})` }}>
        <div className="container">
          <${Breadcrumbs} items=${[{ label: "Collections", href: "/collections" }, { label: collection.title, href: `/collections/${collection.slug}` }]} />
          <span className="eyebrow">Curated Collection</span>
          <h1>${collection.title}</h1>
          <p>${collection.description}</p>
          <div className="collection-metrics">
            <span>${collectionRelics.length} relic records</span>
            <span>${collectionSaints.length} saint profiles</span>
            <span>${collection.tags.join(" · ")}</span>
          </div>
        </div>
      </section>
      <section className="detail-content container">
        <article className="detail-main article-block">
          <h2>Curator Note</h2>
          <p className="dropcap">${collection.curatorNote}</p>
          <h2>Intro Essay</h2>
          <p>This collection frames related records through a shared historical, devotional, or geographic lens. It is designed for users who know the subject area they want to explore but not the exact record title.</p>
          <h2>Relics</h2>
          <div className="card-grid two">${collectionRelics.length ? collectionRelics.map((relic) => html`<${RelicCard} relic=${relic} compact=${true} />`) : html`<${EmptyState} text="This collection is prepared for future records." />`}</div>
          <h2>Saints</h2>
          <div className="card-grid two">${collectionSaints.map((saint) => html`<${SaintCard} saint=${saint} />`)}</div>
          <h2>Map of Related Locations</h2>
          <${MapPreview} locations=${collectionLocations.length ? collectionLocations : locations.slice(0, 3)} compact=${true} />
          <h2>Recommended Reading</h2>
          <${CitationBlock} citations=${["Mock bibliography entry for collection research.", "Mock pilgrimage guide chapter and archive catalogue note."]} />
        </article>
        <aside className="detail-sidebar">
          <${MetadataPanel}
            title="Collection"
            rows=${[
              { label: "Relics", value: collectionRelics.length, icon: "archive" },
              { label: "Saints", value: collectionSaints.length, icon: "users" },
              { label: "Tags", value: collection.tags.join(", "), icon: "book" }
            ]}
          />
        </aside>
      </section>
    </${Layout}>
  `;
}

export function FeastCalendarPage() {
  const [view, setView] = useState("month");
  const [month, setMonth] = useState("October");
  const monthDays = Array.from({ length: 31 }).map((_, index) => index + 1);
  const visible = feastDays.filter((item) => item.date.startsWith(month));
  return html`
    <${Layout}>
      <${PageHero}
        compact=${true}
        eyebrow="Liturgical Calendar"
        title="Feast Calendar"
        subtitle="Discover saints and relics by feast day."
        image=${images.manuscript}
      />
      <section className="container section">
        <div className="calendar-toolbar">
          <div className="view-toggle">
            ${[["month", "Monthly calendar"], ["list", "List view"], ["today", "Today view"]].map(([id, label]) => html`<button type="button" className=${view === id ? "active" : ""} onClick=${() => setView(id)}>${label}</button>`)}
          </div>
          <select value=${month} onChange=${(event) => setMonth(event.currentTarget.value)}>${months.map((item) => html`<option>${item}</option>`)}</select>
        </div>
        ${view === "today"
          ? html`<${TodayCard} />`
          : view === "list"
            ? html`<div className="feast-list">${feastDays.map((day) => html`<${FeastRow} day=${day} />`)}</div>`
            : html`
                <div className="calendar-grid">
                  ${monthDays.map((day) => {
                    const record = visible.find((item) => Number(item.date.split(" ")[1]) === day);
                    return html`
                      <button type="button" className=${record ? "has-feast" : ""}>
                        <b>${day}</b>
                        ${record ? html`<span>${record.saints.join(", ")}</span>` : html`<small></small>`}
                      </button>
                    `;
                  })}
                </div>
                <div className="side-panel-card">
                  <h2>${month} Feasts</h2>
                  ${visible.length ? visible.map((day) => html`<${FeastRow} day=${day} />`) : html`<p>No sample feast records are assigned to ${month} yet.</p>`}
                </div>
              `}
      </section>
    </${Layout}>
  `;
}

function FeastRow({ day }) {
  return html`
    <article className="feast-row">
      <time>${day.date}</time>
      <div>
        <h3>${day.saints.join(", ")}</h3>
        <p>${day.relics.length} related relic record${day.relics.length === 1 ? "" : "s"}</p>
      </div>
      <a className="text-link" href=${`/relics/${day.relics[0]}`}>Open record</a>
    </article>
  `;
}

export function RelicTypesGuidePage() {
  const sections = [
    ["What Is a Relic?", "A relic is a material connection to a saint or sacred event. Catholic devotion treats relics with reverence, while maintaining a distinction between veneration and worship."],
    ["First-Class Relics", "First-class relics are physical remains of a saint, such as body, bone, hair, blood, or other remains. Records in this category require especially careful documentation."],
    ["Second-Class Relics", "Second-class relics are objects used, worn, or closely associated with a saint, such as clothing, books, tools, or personal devotional items."],
    ["Third-Class Relics", "Third-class relics are objects touched to a first- or second-class relic. They are common in devotional life and should be described clearly."],
    ["Reliquaries", "Reliquaries are containers made to preserve, protect, and display relics. They are often significant works of sacred art."],
    ["Public Veneration", "Public veneration describes how a relic may be displayed, honored, or made accessible to pilgrims under the care of a church or shrine."],
    ["Authenticity and Documentation", "Certificates, seals, inscriptions, historical tradition, and source citations all shape how this database classifies records."]
  ];
  return html`
    <${Layout} pageClass="learn-page">
      <${PageHero}
        compact=${true}
        eyebrow="Learn"
        title="Understanding Catholic Relics"
        subtitle="A guide to relic classes, reliquaries, veneration, and documentation."
        image=${images.archive}
      />
      <article className="reading-page">
        ${sections.map(
          ([title, text], index) => html`
            <section className="article-block">
              <h2>${title}</h2>
              <p className=${index === 0 ? "dropcap" : ""}>${text}</p>
            </section>
          `
        )}
        <div className="term-diagram">
          ${["Translation", "Ex ossibus", "Ex carne", "Ex indumentis", "Theca", "Reliquary", "Seal", "Authenticated relic"].map((term) => html`<a href="/learn/glossary">${term}</a>`)}
        </div>
      </article>
    </${Layout}>
  `;
}

export function SubmitRelicPage() {
  const [sent, setSent] = useState(false);
  return html`
    <${Layout}>
      <${PageHero}
        compact=${true}
        eyebrow="Contribute"
        title="Submit a Relic Record"
        subtitle="Help expand the database by submitting information about a relic, saint, church, shrine, or documentation source."
        image=${images.library}
      />
      <section className="form-page container">
        ${sent
          ? html`<${EmptyState}
              title="Submission received"
              text="Thank you for helping expand the Catholic Relic Database. Your submission will be reviewed before publication."
              action=${html`<${ButtonLink} href="/relics" variant="secondary">Browse Records</${ButtonLink}>`}
            />`
          : html`
              <form onSubmit=${(event) => { event.preventDefault(); setSent(true); }}>
                <${FormSection} eyebrow="Step 1" title="Submitter Information" helper="Tell reviewers how to follow up if clarification is needed.">
                  <${Field} label="Name" id="submitter-name" required=${true} />
                  <${Field} label="Email" id="submitter-email" type="email" required=${true} />
                  <${Field} label="Affiliation" id="affiliation" />
                  <label className="checkbox-field"><input type="checkbox" /> <span>Permission to contact</span></label>
                </${FormSection}>
                <${FormSection} eyebrow="Step 2" title="Relic Information">
                  <${Field} label="Relic title" id="relic-title" required=${true} />
                  <${Field} label="Saint name" id="saint-name" />
                  <${Field} label="Relic class" id="relic-class" as="select" options=${relicClasses} />
                  <${Field} label="Relic type" id="relic-type" />
                  <${Field} label="Description" id="description" as="textarea" />
                  <${Field} label="Public veneration status" id="public-status" as="select" options=${publicAccessLevels} />
                </${FormSection}>
                <${FormSection} eyebrow="Step 3" title="Location Information">
                  <${Field} label="Church/shrine" id="church" />
                  <${Field} label="Address" id="address" />
                  <${Field} label="City" id="city" />
                  <${Field} label="Region" id="region" />
                  <${Field} label="Country" id="country" />
                  <${Field} label="Official website" id="official-website" type="url" />
                </${FormSection}>
                <${FormSection} eyebrow="Step 4" title="Documentation">
                  <${Field} label="Certificate details" id="certificate" as="textarea" />
                  <${Field} label="Source links" id="sources" as="textarea" />
                  <${Field} label="Notes" id="notes" as="textarea" />
                  <${Field} label="Level of certainty" id="certainty" as="select" options=${documentationLevels} />
                  <div className="upload-box"><${Icon} name="upload" /><strong>Upload photos</strong><span>Mock upload area for images and certificates.</span></div>
                  <label className="checkbox-field field-wide"><input required type="checkbox" /> <span>I understand that submissions are reviewed before publication and that inclusion does not imply formal ecclesiastical certification unless documentation supports that classification.</span></label>
                </${FormSection}>
                <div className="form-actions"><${Button} type="submit" icon="send">Submit for Review</${Button}></div>
              </form>
            `}
      </section>
    </${Layout}>
  `;
}

export function AboutPage() {
  return html`
    <${Layout} pageClass="learn-page">
      <${PageHero}
        compact=${true}
        eyebrow="Mission"
        title="About the Catholic Relic Database"
        subtitle="A modern digital archive for sacred history, pilgrimage, and research."
        image=${images.archive}
      />
      <article className="reading-page">
        <section className="article-block"><h2>Mission</h2><p className="dropcap">The Catholic Relic Database catalogs relics and related historical, devotional, and geographical information so researchers, pilgrims, diocesan staff, schools, and interested laypeople can search with clarity.</p></section>
        <section className="article-block"><h2>What We Catalog</h2><div className="term-diagram">${["Relics", "Saints", "Reliquaries", "Churches", "Shrines", "Feast days", "Historical sources", "Pilgrimage notes"].map((item) => html`<span>${item}</span>`)}</div></section>
        <section className="article-block"><h2>Editorial Standards</h2><p>Records are classified as officially documented, traditionally attributed, locally venerated, requiring further review, or unknown. Those categories describe available source quality, not intrinsic holiness.</p></section>
        <section className="article-block"><h2>What the Site Does Not Claim</h2><p>The site is not an ecclesiastical authority. It provides research records, not official authentication unless cited documentation explicitly supports that classification.</p></section>
        <section className="article-block"><h2>Contributors</h2><div className="contributor-grid">${["Archive Editor", "Pilgrimage Researcher", "Source Reviewer"].map((role) => html`<article><span className="logo-mark">✠</span><h3>${role}</h3><p>Prototype contributor profile prepared for future project staff.</p></article>`)}</div></section>
        <${ButtonLink} href="/contact" icon="send">Contact the Project</${ButtonLink}>
      </article>
    </${Layout}>
  `;
}

export function ResearchSourcesPage() {
  const sourceTypes = ["Church records", "Shrine websites", "Diocesan records", "Scholarly books", "Museum catalogs", "Pilgrimage guides", "Certificates of authenticity", "Historical chronicles", "Local tradition"];
  return html`
    <${Layout} pageClass="learn-page">
      <${PageHero}
        compact=${true}
        eyebrow="Research"
        title="Research & Sources"
        subtitle="Documentation standards, source types, and citation practices used in the database."
        image=${images.library}
      />
      <article className="reading-page">
        <section className="article-block"><h2>Source Types</h2><div className="term-diagram">${sourceTypes.map((item) => html`<span>${item}</span>`)}</div></section>
        <section className="article-block"><h2>Documentation Levels</h2><div className="card-grid two">${documentationLevels.map((level) => html`<article className="info-card"><${Badge} tone=${documentationTone(level)}>${level}</${Badge}><p>Records with this label require source notes explaining why the category was assigned.</p></article>`)}</div></section>
        <section className="article-block"><h2>Citation Style</h2><${CitationBlock} citations=${["Shrine archive record, object title, location, reviewed date.", "Museum catalogue, object number, date range, material, access date."]} /></section>
        <section className="article-block"><h2>Known Challenges</h2><p>Lost records, translations of relics, multiple claims, local traditions, terminology shifts, reliquary inscriptions, and language variations all require careful source comparison.</p></section>
        <section className="article-block"><h2>Research Disclaimer</h2><p>The database is informational. It does not replace ecclesiastical judgment or custodial documentation.</p></section>
      </article>
    </${Layout}>
  `;
}

export function GlossaryPage() {
  const [query, setQuery] = useState("");
  const filtered = glossaryTerms.filter((item) => !query || byIncludes(item.term, query) || byIncludes(item.definition, query));
  return html`
    <${Layout}>
      <${PageHero} compact=${true} eyebrow="Reference" title="Glossary" subtitle="Definitions for relic, saint, shrine, and documentation terminology." image=${images.manuscript} />
      <section className="container section">
        <label className="toolbar-search"><${Icon} name="search" /><input value=${query} onInput=${(event) => setQuery(event.currentTarget.value)} placeholder="Search terms..." /></label>
        <div className="glossary-grid">
          ${filtered.map(
            (item) => html`
              <article className="glossary-card">
                <span className="meta-label">${item.term[0]}</span>
                <h2>${item.term}</h2>
                <strong>${item.definition}</strong>
                <p>${item.explanation}</p>
                <a className="text-link" href="/learn/relic-types">Related guide</a>
              </article>
            `
          )}
        </div>
      </section>
    </${Layout}>
  `;
}

export function FAQPage() {
  return html`
    <${Layout}>
      <${PageHero} compact=${true} eyebrow="Help" title="Frequently Asked Questions" subtitle="Common questions about relics, documentation, submissions, and database scope." image=${images.archive} />
      <section className="reading-page"><${Accordion} items=${faqItems} /></section>
    </${Layout}>
  `;
}

export function ContactPage() {
  return html`
    <${Layout}>
      <${PageHero} compact=${true} eyebrow="Contact" title="Contact the Project" subtitle="Send a research question, correction, partnership note, or technical issue." image=${images.library} />
      <section className="form-page container">
        <form>
          <${FormSection} title="Message">
            <${Field} label="Name" id="contact-name" required=${true} />
            <${Field} label="Email" id="contact-email" type="email" required=${true} />
            <${Field} label="Reason for contact" id="reason" as="select" options=${["General inquiry", "Submit correction", "Research question", "Image permission", "Partnership", "Technical issue"]} />
            <${Field} label="Message" id="message" as="textarea" required=${true} />
          </${FormSection}>
          <div className="contact-info">
            <strong>Catholic Relic Database</strong>
            <span>research@example.org</span>
            <span>Media and social links placeholder</span>
          </div>
          <div className="form-actions"><${Button} icon="send">Send Message</${Button}></div>
        </form>
      </section>
    </${Layout}>
  `;
}

export function SearchResultsPage({ query }) {
  const [tab, setTab] = useState("All");
  const results = globalSearch(query);
  const groups = [
    ["Relics", results.relics, (item) => `/relics/${item.slug}`, (item) => item.title, (item) => `${item.saintName} · ${item.city}, ${item.country}`],
    ["Saints", results.saints, (item) => `/saints/${item.slug}`, (item) => item.name, (item) => `${item.title} · ${item.feastDay}`],
    ["Churches & Shrines", results.locations, (item) => `/locations/${item.slug}`, (item) => item.name, (item) => `${item.type} · ${item.city}, ${item.country}`],
    ["Collections", results.collections, (item) => `/collections/${item.slug}`, (item) => item.title, (item) => item.tags.join(" · ")],
    ["Glossary", results.glossary, () => "/learn/glossary", (item) => item.term, (item) => item.definition]
  ];
  const visible = tab === "All" ? groups : groups.filter(([name]) => name === tab);
  const total = groups.reduce((sum, [, items]) => sum + items.length, 0);
  return html`
    <${Layout}>
      <${PageHero} compact=${true} eyebrow="Search" title="Search Results" subtitle=${`Results for '${query || ""}'`} image=${images.archive} />
      <section className="container section">
        <div className="search-results-tabs">
          ${["All", "Relics", "Saints", "Churches & Shrines", "Collections", "Glossary"].map((item) => html`<button type="button" className=${tab === item ? "active" : ""} onClick=${() => setTab(item)}>${item}</button>`)}
        </div>
        ${total === 0
          ? html`<${EmptyState} title="No records found" text="Try searching by saint, church, city, country, relic class, feast day, or documentation term." />`
          : visible.map(
              ([name, items, hrefFor, titleFor, metaFor]) =>
                items.length
                  ? html`
                      <section className="result-group">
                        <h2>${name}</h2>
                        ${items.map(
                          (item) => html`
                            <a className="result-row" href=${hrefFor(item)}>
                              <${Badge} tone="gold">${name}</${Badge}>
                              <span>
                                <strong>${titleFor(item)}</strong>
                                <small>${metaFor(item)}</small>
                              </span>
                              <${Icon} name="external" />
                            </a>
                          `
                        )}
                      </section>
                    `
                  : null
            )}
      </section>
    </${Layout}>
  `;
}

export function LoginPage({ register = false }) {
  return html`
    <${Layout} pageClass="auth-page">
      <section className="auth-shell">
        <div className="auth-card">
          <span className="eyebrow">${register ? "Request Access" : "Archive Access"}</span>
          <h1>${register ? "Register" : "Login"}</h1>
          <form>
            ${register ? html`<${Field} label="Name" id="auth-name" required=${true} />` : null}
            <${Field} label="Email" id="auth-email" type="email" required=${true} />
            <${Field} label="Password" id="auth-password" type="password" required=${true} />
            ${register ? html`<${Field} label="Role/request access reason" id="auth-reason" as="textarea" />` : html`<label className="checkbox-field"><input type="checkbox" /> <span>Remember me</span></label><a className="text-link" href="/login">Forgot password</a>`}
            <${Button} icon=${register ? "send" : "login"}>${register ? "Request Access" : "Login"}</${Button}>
          </form>
          <p>${register ? "Already have access?" : "Need an account?"} <a className="text-link" href=${register ? "/login" : "/register"}>${register ? "Login" : "Register"}</a></p>
        </div>
      </section>
    </${Layout}>
  `;
}

export function NotFoundPage() {
  return html`
    <${Layout} pageClass="not-found-page">
      <section className="not-found-card">
        <div className="empty-mark"><${Icon} name="archive" size=${40} /></div>
        <span className="eyebrow">404</span>
        <h1>Record Not Found</h1>
        <p>The page you are looking for may have been moved, renamed, or is not yet part of the archive.</p>
        <div className="hero-actions">
          <${ButtonLink} href="/" icon="archive">Return Home</${ButtonLink}>
          <${ButtonLink} href="/search" variant="secondary" icon="search">Search Database</${ButtonLink}>
          <${ButtonLink} href="/relics" variant="secondary" icon="grid">Browse Relics</${ButtonLink}>
        </div>
      </section>
    </${Layout}>
  `;
}

export function AdminDashboardPage() {
  return html`
    <${AdminShell} current="Dashboard">
      <div className="admin-header">
        <span className="eyebrow">Private CMS</span>
        <h1>Admin Dashboard</h1>
        <p>Operational overview for archive records, submissions, documentation, and publication readiness.</p>
      </div>
      <div className="admin-stat-grid">
        <${AdminStatCard} label="Total relics" value="2,400+" trend="+12 this month" icon="archive" />
        <${AdminStatCard} label="Pending submissions" value=${submissions.length} trend="3 awaiting review" icon="file" />
        <${AdminStatCard} label="Records needing review" value="184" trend="source gaps" icon="shield" />
        <${AdminStatCard} label="Missing images" value="317" trend="13%" icon="image" />
        <${AdminStatCard} label="Unverified documentation" value="542" trend="priority queue" icon="quote" />
        <${AdminStatCard} label="Publicly visible records" value="2,102" trend="published" icon="check" />
      </div>
      <div className="admin-grid">
        <${MiniBarChart} title="Relics by Class" values=${relicClasses.slice(0, 4).map((label, index) => ({ label, value: [680, 390, 510, 120][index] }))} />
        <${MiniBarChart} title="Documentation Distribution" values=${documentationLevels.map((label, index) => ({ label, value: [812, 620, 410, 184, 91][index] }))} />
        <div className="activity-card">
          <h2>Recent Activity</h2>
          ${["New relic submitted", "Saint page updated", "Location edited", "Source added"].map((item) => html`<p><${Icon} name="clock" size=${15} /> ${item}</p>`)}
        </div>
      </div>
    </${AdminShell}>
  `;
}

export function AdminRelicsPage() {
  const columns = [
    { label: "Title", render: (row) => html`<a className="table-title" href=${`/admin/relics/${row.id}/edit`}>${row.title}</a>` },
    { label: "Saint", key: "saintName" },
    { label: "Class", render: (row) => html`<${Badge} tone=${relicClassTone(row.relicClass)}>${row.relicClass}</${Badge}>` },
    { label: "Documentation", render: (row) => html`<${Badge} tone=${documentationTone(row.documentationLevel)}>${row.documentationLevel}</${Badge}>` },
    { label: "Updated", key: "lastUpdated" }
  ];
  return html`
    <${AdminShell} current="Relics">
      <div className="admin-header"><h1>Relics</h1><p>Manage relic records and publication state.</p><${ButtonLink} href="/admin/relics/relic-thomas-aquinas/edit" icon="plus">New Relic</${ButtonLink}></div>
      <${RecordTable} rows=${relics} columns=${columns} />
    </${AdminShell}>
  `;
}

export function AdminRelicEditorPage({ id }) {
  const relic = findRelic(id) || relics[0];
  const tabs = ["Basic Info", "Saint Association", "Location", "Documentation", "Images", "Related Records", "Publication"];
  const [tab, setTab] = useState(tabs[0]);
  return html`
    <${AdminShell} current="Relics">
      <div className="admin-header"><span className="eyebrow">Relic Editor</span><h1>${relic.title}</h1><p>Tabbed editor for creating or updating a relic record.</p></div>
      <div className="editor-tabs">${tabs.map((item) => html`<button type="button" className=${tab === item ? "active" : ""} onClick=${() => setTab(item)}>${item}</button>`)}</div>
      <div className="editor-card">
        <${EditorFields} tab=${tab} record=${relic} type="relic" />
        <div className="form-actions">
          <${Button} variant="secondary">Save Draft</${Button}>
          <${Button}>Publish</${Button}>
          <${Button} variant="ghost">Preview</${Button}>
          <${Button} variant="danger">Delete</${Button}>
        </div>
      </div>
    </${AdminShell}>
  `;
}

function EditorFields({ tab, record, type }) {
  if (type === "saint") {
    return html`
      <div className="form-grid">
        <${Field} label="Name" id="saint-editor-name" placeholder=${record.name} />
        <${Field} label="Slug" id="saint-editor-slug" placeholder=${record.slug} />
        <${Field} label="Title" id="saint-editor-title" placeholder=${record.title} />
        <${Field} label="Birth/death years" id="saint-editor-years" placeholder=${`${record.birthYear} - ${record.deathYear}`} />
        <${Field} label="Feast day" id="saint-editor-feast" placeholder=${record.feastDay} />
        <${Field} label="Canonized by" id="saint-editor-canonized" placeholder=${record.canonizedBy} />
        <${Field} label="Patronage" id="saint-editor-patronage" placeholder=${record.patronage.join(", ")} />
        <${Field} label="Biography" id="saint-editor-bio" as="textarea" placeholder=${record.biography} />
        <${Field} label="Religious order" id="saint-editor-order" placeholder=${record.religiousOrder} />
        <${Field} label="Region" id="saint-editor-region" placeholder=${record.region} />
        <${Field} label="Tags" id="saint-editor-tags" placeholder=${record.tags.join(", ")} />
        <div className="upload-box"><${Icon} name="upload" /><strong>Image</strong><span>Upload or select saint image.</span></div>
      </div>
    `;
  }
  const fields = {
    "Basic Info": [
      ["Title", record.title],
      ["Slug", record.slug],
      ["Short description", record.shortDescription],
      ["Relic class", record.relicClass],
      ["Relic type", record.relicType],
      ["Tags", record.tags.join(", ")]
    ],
    "Saint Association": [["Saint search/select", record.saintName], ["Feast day auto-fill", record.feastDay], ["Patronage display", findSaint(record.saintId)?.patronage.join(", ")]],
    Location: [["Church/shrine", record.churchName], ["Address", record.currentLocation], ["Coordinates", `${record.coordinates.lat}, ${record.coordinates.lng}`], ["Public veneration", record.publicVeneration], ["Visit notes", record.visitationInfo]],
    Documentation: [["Authenticity status", record.authenticityStatus], ["Documentation level", record.documentationLevel], ["Source notes", record.sourceNotes], ["Citations", record.citations.join("; ")], ["Review date", record.lastUpdated]],
    Images: [["Featured image URL", record.imageUrl], ["Captions", "Source attribution pending"], ["Featured image selector", "Primary"]],
    "Related Records": [["Related relics", record.relatedRelics.join(", ")], ["Related saints", record.saintName]],
    Publication: [["Status", "Published"], ["Needs review", record.documentationLevel.includes("review") ? "Yes" : "No"], ["SEO title", record.title], ["SEO description", record.shortDescription]]
  };
  return html`
    <div className="form-grid">
      ${(fields[tab] || []).map(([label, value]) => html`<${Field} label=${label} id=${label.toLowerCase().replaceAll(" ", "-")} placeholder=${value} as=${String(value).length > 80 ? "textarea" : "input"} />`)}
      ${tab === "Images" ? html`<div className="upload-box"><${Icon} name="upload" /><strong>Upload images</strong><span>Captions, source attribution, and featured image control.</span></div>` : null}
    </div>
  `;
}

export function AdminSaintsPage() {
  const columns = [
    { label: "Name", render: (row) => html`<a className="table-title" href=${`/admin/saints/${row.id}/edit`}>${row.name}</a>` },
    { label: "Title", key: "title" },
    { label: "Feast", key: "feastDay" },
    { label: "Relics", key: "relicCount" },
    { label: "Region", key: "region" }
  ];
  return html`
    <${AdminShell} current="Saints">
      <div className="admin-header"><h1>Saints</h1><p>Manage saint profiles and connected records.</p></div>
      <${RecordTable} rows=${saints} columns=${columns} />
    </${AdminShell}>
  `;
}

export function AdminSaintEditorPage({ id }) {
  const saint = findSaint(id) || saints[0];
  return html`
    <${AdminShell} current="Saints">
      <div className="admin-header"><span className="eyebrow">Saint Editor</span><h1>${saint.name}</h1><p>Profile editor with biography, feast day, related relics, and publication metadata.</p></div>
      <div className="editor-card">
        <${EditorFields} record=${saint} type="saint" />
        <div className="form-actions">
          <${Button} variant="secondary">Save Draft</${Button}>
          <${Button}>Publish</${Button}>
          <${Button} variant="ghost">Preview</${Button}>
          <${Button} variant="danger">Delete</${Button}>
        </div>
      </div>
    </${AdminShell}>
  `;
}

export function AdminSubmissionsPage() {
  return html`
    <${AdminShell} current="Submissions">
      <div className="admin-header"><span className="eyebrow">Review Queue</span><h1>Submission Review</h1><p>Compare submitted information with existing records, source links, and reviewer decisions.</p></div>
      <div className="submission-grid">
        ${submissions.map(
          (submission) => html`
            <article className="submission-card">
              <div>
                <${Badge} tone=${submission.status.includes("Pending") ? "amber" : submission.status.includes("review") ? "blue" : "stone"}>${submission.status}</${Badge}>
                <h2>${submission.relicTitle}</h2>
                <p>${submission.description}</p>
                <div className="metadata-grid small">
                  <div><span>Submitter</span><strong>${submission.submitterName}</strong></div>
                  <div><span>Location</span><strong>${submission.location}</strong></div>
                  <div><span>Saint</span><strong>${submission.saintName}</strong></div>
                  <div><span>Created</span><strong>${submission.createdAt}</strong></div>
                </div>
              </div>
              <div className="review-panel">
                <h3>Decision</h3>
                ${["Approve as new relic", "Merge with existing record", "Request more information", "Reject", "Mark as needs research"].map((action) => html`<button type="button">${action}</button>`)}
              </div>
            </article>
          `
        )}
      </div>
    </${AdminShell}>
  `;
}
