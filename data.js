export const images = {
  hero:
    "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=2200&q=82",
  archive:
    "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=82",
  manuscript:
    "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&w=1600&q=82",
  basilica:
    "https://images.unsplash.com/photo-1548625361-58a9b86aa83b?auto=format&fit=crop&w=1600&q=82",
  stone:
    "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=82",
  library:
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1600&q=82",
  pilgrimage:
    "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1600&q=82",
  cathedral:
    "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=1600&q=82",
  relicCase:
    "https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=1600&q=82"
};

export const relicClasses = [
  "First-class",
  "Second-class",
  "Third-class",
  "Contact relic",
  "Reliquary/object association"
];

export const documentationLevels = [
  "Officially documented",
  "Traditionally attributed",
  "Locally venerated",
  "Requires further review",
  "Unknown"
];

export const publicAccessLevels = [
  "Publicly accessible",
  "By appointment",
  "Private chapel",
  "Not publicly accessible",
  "Unknown"
];

export const periods = [
  "Apostolic era",
  "Patristic era",
  "Medieval",
  "Early modern",
  "Modern",
  "Contemporary"
];

export const orders = [
  "Benedictine",
  "Dominican",
  "Franciscan",
  "Jesuit",
  "Carmelite",
  "Salesian",
  "Other"
];

export const saints = [
  {
    id: "st-peter",
    name: "Saint Peter",
    slug: "saint-peter",
    title: "Apostle and first among the Apostles",
    birthYear: "c. 1",
    deathYear: "c. 64",
    feastDay: "June 29",
    canonizationDate: "Pre-congregation",
    canonizedBy: "Ancient apostolic tradition",
    patronage: ["Rome", "fishermen", "papacy", "netmakers"],
    biography:
      "Saint Peter, originally Simon, was called by Christ and became one of the principal witnesses to the Resurrection. Christian tradition associates his martyrdom with Rome during the Neronian persecution. Devotion to Peter has shaped pilgrimage to Rome, liturgical memory, and the history of the papacy.",
    shortBiography:
      "Apostle, martyr, and central figure in the Church of Rome, traditionally venerated at the Vatican.",
    imageUrl: images.basilica,
    relicCount: 3,
    primaryLocations: ["Vatican City", "Rome"],
    religiousOrder: "Apostle",
    region: "Rome",
    era: "Apostolic era",
    tags: ["apostle", "martyr", "rome", "papacy"],
    relatedRelics: ["relic-saint-peter"],
    relatedSaints: ["st-paul", "st-augustine"]
  },
  {
    id: "st-paul",
    name: "Saint Paul",
    slug: "saint-paul",
    title: "Apostle to the Gentiles",
    birthYear: "c. 5",
    deathYear: "c. 64-67",
    feastDay: "June 29",
    canonizationDate: "Pre-congregation",
    canonizedBy: "Ancient apostolic tradition",
    patronage: ["missionaries", "theologians", "writers"],
    biography:
      "Saint Paul was a missionary apostle whose letters became foundational texts for Christian theology. Ancient tradition places his martyrdom in Rome. Relic traditions associated with Paul are treated with care because claims vary across historical and local sources.",
    shortBiography:
      "Missionary apostle, theologian, and martyr whose memory is closely tied to Rome.",
    imageUrl: images.library,
    relicCount: 2,
    primaryLocations: ["Rome"],
    religiousOrder: "Apostle",
    region: "Mediterranean",
    era: "Apostolic era",
    tags: ["apostle", "martyr", "missionary", "rome"],
    relatedRelics: ["relic-saint-paul"],
    relatedSaints: ["st-peter", "st-augustine"]
  },
  {
    id: "st-thomas-aquinas",
    name: "Saint Thomas Aquinas",
    slug: "saint-thomas-aquinas",
    title: "Doctor of the Church",
    birthYear: "1225",
    deathYear: "1274",
    feastDay: "January 28",
    canonizationDate: "1323",
    canonizedBy: "Pope John XXII",
    patronage: ["students", "universities", "theologians", "Catholic schools"],
    biography:
      "Saint Thomas Aquinas was a Dominican theologian and philosopher whose works shaped Catholic intellectual life. His relic history includes translations and divided veneration across Dominican and pilgrimage locations. This prototype record uses cautious wording and mock citations for demonstration.",
    shortBiography:
      "Dominican theologian, philosopher, and Doctor of the Church, known for the Summa Theologiae.",
    imageUrl: images.manuscript,
    relicCount: 12,
    primaryLocations: ["Bologna", "Toulouse", "Fossanova"],
    religiousOrder: "Dominican",
    region: "Italy and France",
    era: "Medieval",
    tags: ["doctor", "dominican", "theologian", "medieval"],
    relatedRelics: ["relic-thomas-aquinas"],
    relatedSaints: ["st-catherine-of-siena", "st-augustine"]
  },
  {
    id: "st-catherine-of-siena",
    name: "Saint Catherine of Siena",
    slug: "saint-catherine-of-siena",
    title: "Doctor of the Church and Mystic",
    birthYear: "1347",
    deathYear: "1380",
    feastDay: "April 29",
    canonizationDate: "1461",
    canonizedBy: "Pope Pius II",
    patronage: ["Europe", "Italy", "nurses", "fire prevention"],
    biography:
      "Saint Catherine of Siena was a Dominican tertiary, mystic, and author whose life influenced Church history in the fourteenth century. Relics associated with Catherine are venerated in Siena and Rome, with documentation varying by object and location.",
    shortBiography:
      "Dominican tertiary, mystic, reformer, and Doctor of the Church.",
    imageUrl: images.cathedral,
    relicCount: 9,
    primaryLocations: ["Siena", "Rome"],
    religiousOrder: "Dominican",
    region: "Italy",
    era: "Medieval",
    tags: ["doctor", "mystic", "dominican", "italy"],
    relatedRelics: ["relic-catherine-siena"],
    relatedSaints: ["st-thomas-aquinas", "st-francis-of-assisi"]
  },
  {
    id: "st-francis-of-assisi",
    name: "Saint Francis of Assisi",
    slug: "saint-francis-of-assisi",
    title: "Founder of the Friars Minor",
    birthYear: "1181/1182",
    deathYear: "1226",
    feastDay: "October 4",
    canonizationDate: "1228",
    canonizedBy: "Pope Gregory IX",
    patronage: ["animals", "ecology", "Italy", "merchants"],
    biography:
      "Saint Francis of Assisi founded the Franciscan movement and became one of the most widely loved saints in Catholic tradition. His tomb and associated relic traditions are central to pilgrimage in Assisi.",
    shortBiography:
      "Founder of the Franciscan movement and a major figure in medieval Catholic spirituality.",
    imageUrl: images.pilgrimage,
    relicCount: 10,
    primaryLocations: ["Assisi"],
    religiousOrder: "Franciscan",
    region: "Italy",
    era: "Medieval",
    tags: ["founder", "franciscan", "assisi", "pilgrimage"],
    relatedRelics: ["relic-francis-assisi"],
    relatedSaints: ["st-catherine-of-siena", "st-therese-lisieux"]
  },
  {
    id: "st-therese-lisieux",
    name: "Saint Thérèse of Lisieux",
    slug: "saint-therese-lisieux",
    title: "Doctor of the Church",
    birthYear: "1873",
    deathYear: "1897",
    feastDay: "October 1",
    canonizationDate: "1925",
    canonizedBy: "Pope Pius XI",
    patronage: ["missions", "florists", "aviators", "France"],
    biography:
      "Saint Thérèse of Lisieux was a Carmelite nun whose writings on spiritual childhood profoundly influenced modern Catholic devotion. Relics associated with her have traveled widely for public veneration and pilgrimage events.",
    shortBiography:
      "Carmelite Doctor of the Church, known for the Little Way and Story of a Soul.",
    imageUrl: images.archive,
    relicCount: 18,
    primaryLocations: ["Lisieux", "Alençon"],
    religiousOrder: "Carmelite",
    region: "France",
    era: "Modern",
    tags: ["doctor", "carmelite", "france", "modern"],
    relatedRelics: ["relic-therese-lisieux"],
    relatedSaints: ["st-john-henry-newman", "st-francis-of-assisi"]
  },
  {
    id: "st-joan-of-arc",
    name: "Saint Joan of Arc",
    slug: "saint-joan-of-arc",
    title: "Virgin and Martyr",
    birthYear: "c. 1412",
    deathYear: "1431",
    feastDay: "May 30",
    canonizationDate: "1920",
    canonizedBy: "Pope Benedict XV",
    patronage: ["France", "soldiers", "martyrs"],
    biography:
      "Saint Joan of Arc was a French laywoman and martyr. Records associated with physical relic claims are historically complex and require careful distinction from devotional memorial objects.",
    shortBiography:
      "French martyr and national patron, remembered for courage, trial, and witness.",
    imageUrl: images.stone,
    relicCount: 4,
    primaryLocations: ["Rouen", "Orléans"],
    religiousOrder: "Lay saint",
    region: "France",
    era: "Medieval",
    tags: ["martyr", "france", "lay saint", "medieval"],
    relatedRelics: ["relic-joan-arc"],
    relatedSaints: ["st-therese-lisieux"]
  },
  {
    id: "st-john-henry-newman",
    name: "Saint John Henry Newman",
    slug: "saint-john-henry-newman",
    title: "Cardinal and Theologian",
    birthYear: "1801",
    deathYear: "1890",
    feastDay: "October 9",
    canonizationDate: "2019",
    canonizedBy: "Pope Francis",
    patronage: ["students", "theologians", "writers"],
    biography:
      "Saint John Henry Newman was a theologian, cardinal, and founder of the Birmingham Oratory. Modern documentation standards are especially important for relic and memorial records connected to Newman.",
    shortBiography:
      "English cardinal, theologian, writer, and saint of the modern era.",
    imageUrl: images.library,
    relicCount: 5,
    primaryLocations: ["Birmingham", "Oxford"],
    religiousOrder: "Oratorian",
    region: "England",
    era: "Modern",
    tags: ["theologian", "modern", "england", "oratorian"],
    relatedRelics: ["relic-newman"],
    relatedSaints: ["st-therese-lisieux", "st-augustine"]
  },
  {
    id: "st-augustine",
    name: "Saint Augustine",
    slug: "saint-augustine",
    title: "Bishop and Doctor of the Church",
    birthYear: "354",
    deathYear: "430",
    feastDay: "August 28",
    canonizationDate: "Pre-congregation",
    canonizedBy: "Ancient tradition",
    patronage: ["theologians", "printers", "brewers", "conversion"],
    biography:
      "Saint Augustine of Hippo was a bishop, theologian, and author whose writings shaped Western Christianity. Relic traditions related to Augustine involve movement across North Africa and Italy and are best read with attention to historical sources.",
    shortBiography:
      "Bishop of Hippo, author of Confessions, and one of the great Doctors of the Church.",
    imageUrl: images.manuscript,
    relicCount: 7,
    primaryLocations: ["Pavia", "Hippo Regius"],
    religiousOrder: "Bishop",
    region: "North Africa and Italy",
    era: "Patristic era",
    tags: ["doctor", "bishop", "patristic", "conversion"],
    relatedRelics: ["relic-augustine"],
    relatedSaints: ["st-monica", "st-thomas-aquinas"]
  },
  {
    id: "st-monica",
    name: "Saint Monica",
    slug: "saint-monica",
    title: "Mother of Saint Augustine",
    birthYear: "c. 331",
    deathYear: "387",
    feastDay: "August 27",
    canonizationDate: "Pre-congregation",
    canonizedBy: "Ancient tradition",
    patronage: ["mothers", "wives", "difficult marriages", "conversion"],
    biography:
      "Saint Monica is remembered for prayerful perseverance and as the mother of Saint Augustine. Traditions associated with her relics connect Ostia and Rome, with records requiring source-aware handling.",
    shortBiography:
      "Mother of Saint Augustine, remembered for prayer, perseverance, and maternal witness.",
    imageUrl: images.relicCase,
    relicCount: 3,
    primaryLocations: ["Rome", "Ostia"],
    religiousOrder: "Lay saint",
    region: "North Africa and Rome",
    era: "Patristic era",
    tags: ["mother", "patristic", "conversion", "rome"],
    relatedRelics: ["relic-monica"],
    relatedSaints: ["st-augustine"]
  }
];

export const locations = [
  {
    id: "basilica-st-dominic-bologna",
    name: "Basilica of Saint Dominic",
    slug: "basilica-of-saint-dominic-bologna",
    type: "Basilica",
    city: "Bologna",
    region: "Emilia-Romagna",
    country: "Italy",
    coordinates: { lat: 44.4897, lng: 11.3431 },
    description:
      "A Dominican basilica and pilgrimage site associated with major Dominican saints and scholarly traditions.",
    history:
      "The basilica developed around Dominican presence in Bologna and remains a significant site for medieval devotional and intellectual history.",
    imageUrl: images.cathedral,
    galleryImages: [images.cathedral, images.manuscript, images.archive],
    relicsHeld: ["relic-thomas-aquinas"],
    visitingHours: "Daily hours vary by season; verify with the basilica before travel.",
    officialWebsite: "https://example.org/basilica-st-dominic",
    address: "Piazza San Domenico, Bologna, Italy",
    pilgrimageNotes:
      "Pilgrims often combine the visit with Dominican sites connected to study, preaching, and medieval theology.",
    accessibilityNotes: "Historic site; some areas may include uneven flooring.",
    massSchedule: "Multiple daily liturgies; schedule should be confirmed locally.",
    confessionSchedule: "Available at announced times.",
    tags: ["dominican", "bologna", "basilica", "medieval"]
  },
  {
    id: "st-peters-basilica",
    name: "Basilica of Saint Peter",
    slug: "basilica-of-saint-peter-vatican-city",
    type: "Major Basilica",
    city: "Vatican City",
    region: "Lazio",
    country: "Vatican City",
    coordinates: { lat: 41.9022, lng: 12.4539 },
    description:
      "One of the principal pilgrimage churches of Christianity, traditionally associated with Saint Peter.",
    history:
      "The basilica stands at the heart of Vatican pilgrimage and the memory of the apostolic Church in Rome.",
    imageUrl: images.basilica,
    galleryImages: [images.basilica, images.stone, images.archive],
    relicsHeld: ["relic-saint-peter", "relic-true-cross"],
    visitingHours: "Hours vary around liturgies, papal events, and security requirements.",
    officialWebsite: "https://example.org/st-peters",
    address: "Piazza San Pietro, Vatican City",
    pilgrimageNotes: "Security lines and liturgical closures should be expected.",
    accessibilityNotes: "Large pilgrimage site with accessible routes in many areas.",
    massSchedule: "Several public liturgies; confirm official schedule.",
    confessionSchedule: "Confessions are commonly available in multiple languages.",
    tags: ["vatican", "rome", "apostle", "major basilica"]
  },
  {
    id: "basilica-st-francis-assisi",
    name: "Basilica of Saint Francis",
    slug: "basilica-of-saint-francis-assisi",
    type: "Basilica and Shrine",
    city: "Assisi",
    region: "Umbria",
    country: "Italy",
    coordinates: { lat: 43.0747, lng: 12.6056 },
    description:
      "A major Franciscan pilgrimage destination associated with Saint Francis and the history of the Franciscan movement.",
    history:
      "The basilica is a central site for Franciscan devotion and medieval sacred art.",
    imageUrl: images.pilgrimage,
    galleryImages: [images.pilgrimage, images.cathedral, images.stone],
    relicsHeld: ["relic-francis-assisi"],
    visitingHours: "Public opening hours vary by season.",
    officialWebsite: "https://example.org/assisi",
    address: "Piazza San Francesco, Assisi, Italy",
    pilgrimageNotes: "Assisi is often visited as a walking pilgrimage through Franciscan sites.",
    accessibilityNotes: "Hill-town terrain may require planning.",
    massSchedule: "Daily liturgies; confirm with the shrine.",
    confessionSchedule: "Available at scheduled times.",
    tags: ["franciscan", "assisi", "pilgrimage", "italy"]
  },
  {
    id: "santa-croce-rome",
    name: "Basilica of Santa Croce in Gerusalemme",
    slug: "santa-croce-in-gerusalemme-rome",
    type: "Basilica",
    city: "Rome",
    region: "Lazio",
    country: "Italy",
    coordinates: { lat: 41.8876, lng: 12.5161 },
    description:
      "A Roman basilica long associated with relic traditions of the Passion.",
    history:
      "The basilica has been connected to pilgrimage and devotion to the Passion of Christ for many centuries.",
    imageUrl: images.relicCase,
    galleryImages: [images.relicCase, images.basilica, images.manuscript],
    relicsHeld: ["relic-true-cross"],
    visitingHours: "Public access is generally available; verify before travel.",
    officialWebsite: "https://example.org/santa-croce",
    address: "Piazza di Santa Croce in Gerusalemme, Rome, Italy",
    pilgrimageNotes: "Often included in traditional Roman pilgrimage itineraries.",
    accessibilityNotes: "Historic basilica with variable access by chapel.",
    massSchedule: "Daily schedule should be confirmed locally.",
    confessionSchedule: "Check posted schedule.",
    tags: ["rome", "passion", "basilica", "true cross"]
  },
  {
    id: "lisieux-basilica",
    name: "Basilica of Saint Thérèse",
    slug: "basilica-of-saint-therese-lisieux",
    type: "Basilica and Pilgrimage Shrine",
    city: "Lisieux",
    region: "Normandy",
    country: "France",
    coordinates: { lat: 49.1465, lng: 0.2278 },
    description:
      "A modern pilgrimage basilica associated with Saint Thérèse of Lisieux and the Carmelite tradition.",
    history:
      "The basilica became a major twentieth-century pilgrimage destination after the canonization of Saint Thérèse.",
    imageUrl: images.archive,
    galleryImages: [images.archive, images.cathedral, images.library],
    relicsHeld: ["relic-therese-lisieux"],
    visitingHours: "Hours vary by liturgical season and pilgrim events.",
    officialWebsite: "https://example.org/lisieux",
    address: "Avenue Jean XXIII, Lisieux, France",
    pilgrimageNotes: "Pilgrims often visit the Carmel, family home sites, and the basilica together.",
    accessibilityNotes: "Modern pilgrimage site with broad visitor access.",
    massSchedule: "Daily liturgies; confirm current schedule.",
    confessionSchedule: "Available at announced times.",
    tags: ["carmelite", "france", "modern", "pilgrimage"]
  },
  {
    id: "cologne-cathedral",
    name: "Cologne Cathedral",
    slug: "cologne-cathedral-germany",
    type: "Cathedral",
    city: "Cologne",
    region: "North Rhine-Westphalia",
    country: "Germany",
    coordinates: { lat: 50.9413, lng: 6.9583 },
    description:
      "A major Gothic cathedral and pilgrimage destination with significant medieval reliquary traditions.",
    history:
      "Cologne Cathedral developed around pilgrimage, sacred art, and the monumental tradition of medieval relic veneration.",
    imageUrl: images.stone,
    galleryImages: [images.stone, images.cathedral, images.archive],
    relicsHeld: ["relic-cologne-reliquary"],
    visitingHours: "Open to visitors outside liturgical restrictions.",
    officialWebsite: "https://example.org/cologne-cathedral",
    address: "Domkloster 4, Cologne, Germany",
    pilgrimageNotes: "A major European pilgrimage and architectural destination.",
    accessibilityNotes: "Large cathedral; some historic areas may be limited.",
    massSchedule: "Daily cathedral liturgies.",
    confessionSchedule: "Check current cathedral schedule.",
    tags: ["gothic", "germany", "cathedral", "medieval"]
  },
  {
    id: "santiago-cathedral",
    name: "Santiago de Compostela Cathedral",
    slug: "santiago-de-compostela-cathedral",
    type: "Cathedral and Pilgrimage Shrine",
    city: "Santiago de Compostela",
    region: "Galicia",
    country: "Spain",
    coordinates: { lat: 42.8806, lng: -8.5444 },
    description:
      "The endpoint of the Camino de Santiago and a major shrine of apostolic pilgrimage.",
    history:
      "The cathedral's pilgrimage history shaped medieval and modern Christian travel across Europe.",
    imageUrl: images.pilgrimage,
    galleryImages: [images.pilgrimage, images.basilica, images.library],
    relicsHeld: ["relic-santiago-tradition"],
    visitingHours: "Visitor access varies by liturgical schedule and pilgrim season.",
    officialWebsite: "https://example.org/santiago",
    address: "Praza do Obradoiro, Santiago de Compostela, Spain",
    pilgrimageNotes: "Pilgrims commonly arrive after completing one of the Camino routes.",
    accessibilityNotes: "Large historic complex; plan for crowds and old stone surfaces.",
    massSchedule: "Pilgrim Mass offered regularly; confirm current times.",
    confessionSchedule: "Available at announced times.",
    tags: ["camino", "spain", "apostolic", "pilgrimage"]
  }
];

export const relics = [
  {
    id: "relic-thomas-aquinas",
    title: "Relic of Saint Thomas Aquinas",
    slug: "relic-of-saint-thomas-aquinas",
    saintId: "st-thomas-aquinas",
    saintName: "Saint Thomas Aquinas",
    relicClass: "First-class",
    relicType: "Bone fragment",
    description:
      "A first-class relic traditionally associated with Saint Thomas Aquinas and presented here as a prototype museum-style record. The record distinguishes devotional tradition from formal ecclesiastical certification unless a cited document explicitly supports the claim.",
    shortDescription:
      "A carefully cataloged relic tradition associated with the Dominican Doctor of the Church.",
    imageUrl: images.manuscript,
    galleryImages: [images.manuscript, images.cathedral, images.archive],
    currentLocation: "Basilica of Saint Dominic",
    churchName: "Basilica of Saint Dominic",
    city: "Bologna",
    country: "Italy",
    coordinates: { lat: 44.4897, lng: 11.3431 },
    authenticityStatus: "Authenticated in cited local documentation",
    documentationLevel: "Officially documented",
    dateRange: "13th-14th century tradition; modern record reviewed 2026",
    historicalPeriod: "Medieval",
    feastDay: "January 28",
    associatedOrder: "Dominican",
    reliquaryDescription:
      "Displayed in a small theca within a later reliquary frame with metalwork ornament and sealed backing.",
    material: "Bone fragment; metal and glass reliquary",
    publicVeneration: "Publicly accessible",
    visitationInfo:
      "Veneration depends on basilica schedule and chapel access; visitors should verify current hours.",
    sourceNotes:
      "Prototype record based on public-facing shrine-style documentation language. Further archival source linking is recommended.",
    citations: [
      "Mock shrine inventory note, Basilica archive reference CRD-BO-1274.",
      "Mock Dominican historical register, folio 28."
    ],
    relatedRelics: ["relic-catherine-siena", "relic-augustine"],
    tags: ["dominican", "doctor", "bologna", "first-class"],
    lastUpdated: "March 12, 2026"
  },
  {
    id: "relic-catherine-siena",
    title: "Relic of Saint Catherine of Siena",
    slug: "relic-of-saint-catherine-of-siena",
    saintId: "st-catherine-of-siena",
    saintName: "Saint Catherine of Siena",
    relicClass: "First-class",
    relicType: "Fragment associated with bodily remains",
    description:
      "A record for a relic associated with Saint Catherine of Siena. The database separates the object record from broader devotional traditions and notes where additional source work is needed.",
    shortDescription:
      "A Dominican relic record connected to Catherine's enduring devotional and civic memory.",
    imageUrl: images.cathedral,
    galleryImages: [images.cathedral, images.manuscript, images.relicCase],
    currentLocation: "Dominican shrine tradition, Siena/Rome",
    churchName: "Santa Maria sopra Minerva",
    city: "Rome",
    country: "Italy",
    coordinates: { lat: 41.8989, lng: 12.4772 },
    authenticityStatus: "Traditional attribution with local documentation",
    documentationLevel: "Traditionally attributed",
    dateRange: "Late medieval tradition",
    historicalPeriod: "Medieval",
    feastDay: "April 29",
    associatedOrder: "Dominican",
    reliquaryDescription:
      "Reliquary style varies by location; object records should document seals, inscriptions, and display conditions.",
    material: "Mixed; object-specific verification needed",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Public veneration may occur near feast day celebrations and ordinary chapel access.",
    sourceNotes:
      "Local tradition is strong, but individual object provenance should be reviewed record by record.",
    citations: [
      "Mock Roman shrine guide, devotional appendix.",
      "Mock catalogue entry: Dominican women mystics, record 42."
    ],
    relatedRelics: ["relic-thomas-aquinas", "relic-francis-assisi"],
    tags: ["dominican", "mystic", "doctor", "rome"],
    lastUpdated: "February 7, 2026"
  },
  {
    id: "relic-francis-assisi",
    title: "Relic of Saint Francis of Assisi",
    slug: "relic-of-saint-francis-of-assisi",
    saintId: "st-francis-of-assisi",
    saintName: "Saint Francis of Assisi",
    relicClass: "Second-class",
    relicType: "Textile associated with saintly use",
    description:
      "A second-class relic record associated with Franciscan tradition. This prototype emphasizes responsible language around material association, display context, and source quality.",
    shortDescription:
      "A Franciscan object tradition connected to the spirituality and pilgrimage culture of Assisi.",
    imageUrl: images.pilgrimage,
    galleryImages: [images.pilgrimage, images.stone, images.archive],
    currentLocation: "Basilica of Saint Francis",
    churchName: "Basilica of Saint Francis",
    city: "Assisi",
    country: "Italy",
    coordinates: { lat: 43.0747, lng: 12.6056 },
    authenticityStatus: "Locally venerated tradition",
    documentationLevel: "Locally venerated",
    dateRange: "Medieval object tradition",
    historicalPeriod: "Medieval",
    feastDay: "October 4",
    associatedOrder: "Franciscan",
    reliquaryDescription:
      "Displayed or referenced in relation to Franciscan pilgrimage; object-specific reliquary details should be verified.",
    material: "Textile and reliquary mounting",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Access depends on shrine schedule and chapel arrangements.",
    sourceNotes:
      "A strong devotional association is recorded, but the database flags object-level documentation for expansion.",
    citations: ["Mock Franciscan shrine note, Assisi pilgrimage file.", "Mock object card ASSI-22."],
    relatedRelics: ["relic-therese-lisieux", "relic-catherine-siena"],
    tags: ["franciscan", "assisi", "second-class", "pilgrimage"],
    lastUpdated: "January 19, 2026"
  },
  {
    id: "relic-true-cross",
    title: "Relic of the True Cross",
    slug: "relic-of-the-true-cross",
    saintId: "passion-relic",
    saintName: "Passion Relic",
    relicClass: "First-class",
    relicType: "Wood fragment traditionally associated with the Cross",
    description:
      "A Passion relic record using cautious language. True Cross traditions are widespread and require close attention to certificates, seals, local tradition, and historical transmission.",
    shortDescription:
      "A small wood relic traditionally associated with the Cross, cataloged with documentation caution.",
    imageUrl: images.relicCase,
    galleryImages: [images.relicCase, images.basilica, images.manuscript],
    currentLocation: "Basilica of Santa Croce in Gerusalemme",
    churchName: "Basilica of Santa Croce in Gerusalemme",
    city: "Rome",
    country: "Italy",
    coordinates: { lat: 41.8876, lng: 12.5161 },
    authenticityStatus: "Traditional attribution",
    documentationLevel: "Traditionally attributed",
    dateRange: "Late antique and medieval traditions",
    historicalPeriod: "Early modern",
    feastDay: "September 14",
    associatedOrder: "Other",
    reliquaryDescription:
      "Usually housed in a cross-shaped or monstrance-like reliquary; individual record requires seal documentation.",
    material: "Wood fragment, metal reliquary, glass",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Public viewing depends on basilica arrangements and liturgical calendar.",
    sourceNotes:
      "True Cross records often carry layered traditions. This prototype avoids treating tradition as proof without explicit documentation.",
    citations: ["Mock Roman basilica visitor guide.", "Mock Passion relic documentation worksheet."],
    relatedRelics: ["relic-saint-peter"],
    tags: ["true cross", "rome", "passion", "first-class"],
    lastUpdated: "April 2, 2026"
  },
  {
    id: "relic-therese-lisieux",
    title: "Relic of Saint Thérèse of Lisieux",
    slug: "relic-of-saint-therese-of-lisieux",
    saintId: "st-therese-lisieux",
    saintName: "Saint Thérèse of Lisieux",
    relicClass: "First-class",
    relicType: "Fragment associated with bodily remains",
    description:
      "A modern relic record associated with Saint Thérèse and the pilgrimage culture of Lisieux. Modern records often provide stronger provenance trails, but each object still requires source-level review.",
    shortDescription:
      "A modern Carmelite relic record connected to Lisieux and public veneration.",
    imageUrl: images.archive,
    galleryImages: [images.archive, images.library, images.cathedral],
    currentLocation: "Basilica of Saint Thérèse",
    churchName: "Basilica of Saint Thérèse",
    city: "Lisieux",
    country: "France",
    coordinates: { lat: 49.1465, lng: 0.2278 },
    authenticityStatus: "Authenticated in cited local documentation",
    documentationLevel: "Officially documented",
    dateRange: "20th century",
    historicalPeriod: "Modern",
    feastDay: "October 1",
    associatedOrder: "Carmelite",
    reliquaryDescription:
      "Modern reliquary presentation with chapel display; details should include seals and certificate references.",
    material: "Relic particle, metal, glass",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Public veneration is associated with the basilica and Carmelite pilgrimage sites.",
    sourceNotes:
      "Modern shrine records should be linked to specific certificates where available.",
    citations: ["Mock Lisieux shrine inventory note.", "Mock Carmelite source register, TL-1925."],
    relatedRelics: ["relic-francis-assisi", "relic-newman"],
    tags: ["carmelite", "france", "modern", "doctor"],
    lastUpdated: "May 1, 2026"
  },
  {
    id: "relic-saint-peter",
    title: "Relic of Saint Peter",
    slug: "relic-of-saint-peter",
    saintId: "st-peter",
    saintName: "Saint Peter",
    relicClass: "First-class",
    relicType: "Apostolic relic tradition",
    description:
      "An apostolic relic tradition associated with Saint Peter. Because apostolic relic records often involve ancient tradition, archaeology, and devotional history, this prototype marks interpretive limits clearly.",
    shortDescription:
      "An apostolic-era relic tradition connected to Vatican pilgrimage and the memory of Saint Peter.",
    imageUrl: images.basilica,
    galleryImages: [images.basilica, images.stone, images.relicCase],
    currentLocation: "Basilica of Saint Peter",
    churchName: "Basilica of Saint Peter",
    city: "Vatican City",
    country: "Vatican City",
    coordinates: { lat: 41.9022, lng: 12.4539 },
    authenticityStatus: "Ancient tradition with archaeological and ecclesial context",
    documentationLevel: "Traditionally attributed",
    dateRange: "Apostolic era tradition; modern scholarly review ongoing",
    historicalPeriod: "Apostolic era",
    feastDay: "June 29",
    associatedOrder: "Other",
    reliquaryDescription:
      "Presentation depends on site context; the public record should separate tomb tradition, reliquary display, and devotional objects.",
    material: "Object-specific documentation required",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Pilgrimage access depends on Vatican schedule and security conditions.",
    sourceNotes:
      "The record intentionally avoids reducing ancient tradition to a simple certainty label.",
    citations: ["Mock Vatican pilgrimage guide note.", "Mock apostolic relic research worksheet."],
    relatedRelics: ["relic-saint-paul", "relic-true-cross"],
    tags: ["apostle", "vatican", "rome", "first-class"],
    lastUpdated: "March 29, 2026"
  },
  {
    id: "relic-saint-paul",
    title: "Relic of Saint Paul",
    slug: "relic-of-saint-paul",
    saintId: "st-paul",
    saintName: "Saint Paul",
    relicClass: "First-class",
    relicType: "Apostolic relic tradition",
    description:
      "A record for a relic tradition associated with Saint Paul. The entry is framed as a research object and notes the limits of the available prototype documentation.",
    shortDescription:
      "A relic tradition associated with the Apostle to the Gentiles and Roman pilgrimage.",
    imageUrl: images.library,
    galleryImages: [images.library, images.basilica, images.manuscript],
    currentLocation: "Roman basilica tradition",
    churchName: "Saint Paul Outside the Walls",
    city: "Rome",
    country: "Italy",
    coordinates: { lat: 41.8587, lng: 12.4768 },
    authenticityStatus: "Ancient tradition",
    documentationLevel: "Traditionally attributed",
    dateRange: "Apostolic era tradition",
    historicalPeriod: "Apostolic era",
    feastDay: "June 29",
    associatedOrder: "Other",
    reliquaryDescription: "Site-specific tomb and reliquary traditions require detailed record separation.",
    material: "Object-specific documentation required",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Verify access and liturgical schedule before pilgrimage.",
    sourceNotes: "Additional source review needed for any object-level relic claim.",
    citations: ["Mock Roman pilgrimage source note.", "Mock apostolic record PAUL-RM."],
    relatedRelics: ["relic-saint-peter"],
    tags: ["apostle", "rome", "missionary", "first-class"],
    lastUpdated: "February 22, 2026"
  },
  {
    id: "relic-monica",
    title: "Relic of Saint Monica",
    slug: "relic-of-saint-monica",
    saintId: "st-monica",
    saintName: "Saint Monica",
    relicClass: "First-class",
    relicType: "Fragment associated with bodily remains",
    description:
      "A record associated with Saint Monica's relic tradition. The entry emphasizes local tradition, translation history, and the need for linked source references.",
    shortDescription:
      "A patristic-era saint record connected to Rome, Ostia, and devotion to persevering prayer.",
    imageUrl: images.relicCase,
    galleryImages: [images.relicCase, images.manuscript, images.basilica],
    currentLocation: "Roman shrine tradition",
    churchName: "Sant'Agostino",
    city: "Rome",
    country: "Italy",
    coordinates: { lat: 41.9001, lng: 12.4749 },
    authenticityStatus: "Local tradition",
    documentationLevel: "Locally venerated",
    dateRange: "Patristic and medieval translation traditions",
    historicalPeriod: "Patristic era",
    feastDay: "August 27",
    associatedOrder: "Other",
    reliquaryDescription: "Object-specific theca and chapel display details should be added after review.",
    material: "Relic particle, reliquary materials unknown",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Public access depends on church hours.",
    sourceNotes: "Translation history requires further citation.",
    citations: ["Mock Roman church guide.", "Mock patristic relic translation note."],
    relatedRelics: ["relic-augustine"],
    tags: ["rome", "patristic", "mother", "local tradition"],
    lastUpdated: "January 31, 2026"
  },
  {
    id: "relic-augustine",
    title: "Relic of Saint Augustine",
    slug: "relic-of-saint-augustine",
    saintId: "st-augustine",
    saintName: "Saint Augustine",
    relicClass: "First-class",
    relicType: "Relic tradition associated with bodily remains",
    description:
      "A record associated with Saint Augustine and traditions of translation from North Africa to Italy. The prototype flags the need for source comparison across historical accounts.",
    shortDescription:
      "A Doctor of the Church relic record tied to translation history and patristic devotion.",
    imageUrl: images.manuscript,
    galleryImages: [images.manuscript, images.library, images.stone],
    currentLocation: "Pavia tradition",
    churchName: "San Pietro in Ciel d'Oro",
    city: "Pavia",
    country: "Italy",
    coordinates: { lat: 45.1922, lng: 9.1592 },
    authenticityStatus: "Traditional attribution",
    documentationLevel: "Traditionally attributed",
    dateRange: "Patristic and medieval translation traditions",
    historicalPeriod: "Patristic era",
    feastDay: "August 28",
    associatedOrder: "Other",
    reliquaryDescription: "Tomb and shrine tradition; individual relic object records should be separated.",
    material: "Object-specific documentation required",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Verify current church access before travel.",
    sourceNotes: "Historical movement of relics should be documented with careful chronology.",
    citations: ["Mock translation history note.", "Mock Pavia pilgrimage record."],
    relatedRelics: ["relic-monica", "relic-thomas-aquinas"],
    tags: ["doctor", "pavia", "patristic", "translation"],
    lastUpdated: "February 15, 2026"
  },
  {
    id: "relic-newman",
    title: "Relic of Saint John Henry Newman",
    slug: "relic-of-saint-john-henry-newman",
    saintId: "st-john-henry-newman",
    saintName: "Saint John Henry Newman",
    relicClass: "Second-class",
    relicType: "Object associated with saintly use",
    description:
      "A modern second-class relic record associated with Saint John Henry Newman. Modern documentation allows more precise provenance fields, though publication permissions and source links still matter.",
    shortDescription:
      "A modern Oratorian relic record connected to Newman scholarship and devotion.",
    imageUrl: images.library,
    galleryImages: [images.library, images.archive, images.manuscript],
    currentLocation: "Birmingham Oratory tradition",
    churchName: "Birmingham Oratory",
    city: "Birmingham",
    country: "England",
    coordinates: { lat: 52.4724, lng: -1.9295 },
    authenticityStatus: "Requires source confirmation",
    documentationLevel: "Requires further review",
    dateRange: "19th-20th century",
    historicalPeriod: "Modern",
    feastDay: "October 9",
    associatedOrder: "Other",
    reliquaryDescription: "Object display and certificate details pending review.",
    material: "Textile or object association; unverified in prototype",
    publicVeneration: "By appointment",
    visitationInfo: "Contact the site before planning veneration or research visit.",
    sourceNotes: "Prototype intentionally flags this record for review.",
    citations: ["Mock submission file NEW-01.", "Mock reviewer note: certificate not yet attached."],
    relatedRelics: ["relic-therese-lisieux"],
    tags: ["newman", "england", "modern", "needs review"],
    lastUpdated: "May 8, 2026"
  },
  {
    id: "relic-joan-arc",
    title: "Memorial Object Associated with Saint Joan of Arc",
    slug: "memorial-object-associated-with-saint-joan-of-arc",
    saintId: "st-joan-of-arc",
    saintName: "Saint Joan of Arc",
    relicClass: "Reliquary/object association",
    relicType: "Devotional memorial object",
    description:
      "A record for a devotional object associated with the memory of Saint Joan of Arc rather than a definitive bodily relic. The distinction is important for scholarly and devotional clarity.",
    shortDescription:
      "A carefully labeled memorial object connected to Joan of Arc devotion.",
    imageUrl: images.stone,
    galleryImages: [images.stone, images.cathedral, images.archive],
    currentLocation: "Local French shrine tradition",
    churchName: "Rouen shrine tradition",
    city: "Rouen",
    country: "France",
    coordinates: { lat: 49.4431, lng: 1.0993 },
    authenticityStatus: "Memorial association; not a bodily relic claim",
    documentationLevel: "Requires further review",
    dateRange: "Modern devotional context",
    historicalPeriod: "Modern",
    feastDay: "May 30",
    associatedOrder: "Other",
    reliquaryDescription: "Display case or devotional memorial context; not treated as a sealed theca.",
    material: "Unknown",
    publicVeneration: "Unknown",
    visitationInfo: "Public access not verified in prototype record.",
    sourceNotes: "Record is included to demonstrate careful distinction between relics and memorial objects.",
    citations: ["Mock submission review JOAN-FR-03."],
    relatedRelics: ["relic-therese-lisieux"],
    tags: ["france", "martyr", "memorial", "needs review"],
    lastUpdated: "April 18, 2026"
  },
  {
    id: "relic-cologne-reliquary",
    title: "Medieval Reliquary Record, Cologne",
    slug: "medieval-reliquary-record-cologne",
    saintId: "unknown-medieval",
    saintName: "Multiple saints",
    relicClass: "Reliquary/object association",
    relicType: "Reliquary ensemble",
    description:
      "A medieval reliquary ensemble record representing how the database can catalog containers, artistic programs, and inscriptions separately from individual relic claims.",
    shortDescription:
      "A Cologne reliquary object record focused on sacred art, inscriptions, and provenance.",
    imageUrl: images.stone,
    galleryImages: [images.stone, images.relicCase, images.manuscript],
    currentLocation: "Cologne Cathedral",
    churchName: "Cologne Cathedral",
    city: "Cologne",
    country: "Germany",
    coordinates: { lat: 50.9413, lng: 6.9583 },
    authenticityStatus: "Object record; relic claims vary",
    documentationLevel: "Officially documented",
    dateRange: "Medieval",
    historicalPeriod: "Medieval",
    feastDay: "Various",
    associatedOrder: "Other",
    reliquaryDescription: "Gold-toned metalwork, glass, inscription panels, and shrine-style display.",
    material: "Metal, glass, enamel, precious ornament",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Displayed according to cathedral visitor rules.",
    sourceNotes: "Object provenance is better documented than individual relic identifications.",
    citations: ["Mock museum-style object catalogue, Cologne 14.", "Mock cathedral treasury entry."],
    relatedRelics: ["relic-true-cross"],
    tags: ["germany", "medieval", "reliquary", "object record"],
    lastUpdated: "March 1, 2026"
  },
  {
    id: "relic-santiago-tradition",
    title: "Apostolic Pilgrimage Tradition, Santiago",
    slug: "apostolic-pilgrimage-tradition-santiago",
    saintId: "st-james-tradition",
    saintName: "Apostolic tradition",
    relicClass: "First-class",
    relicType: "Apostolic shrine tradition",
    description:
      "A pilgrimage and relic tradition record connected to Santiago de Compostela. The prototype demonstrates how major shrine traditions can be represented while preserving source cautions.",
    shortDescription:
      "An apostolic pilgrimage record linked to the Camino de Santiago.",
    imageUrl: images.pilgrimage,
    galleryImages: [images.pilgrimage, images.basilica, images.archive],
    currentLocation: "Santiago de Compostela Cathedral",
    churchName: "Santiago de Compostela Cathedral",
    city: "Santiago de Compostela",
    country: "Spain",
    coordinates: { lat: 42.8806, lng: -8.5444 },
    authenticityStatus: "Ancient pilgrimage tradition",
    documentationLevel: "Traditionally attributed",
    dateRange: "Medieval pilgrimage tradition",
    historicalPeriod: "Medieval",
    feastDay: "July 25",
    associatedOrder: "Other",
    reliquaryDescription: "Shrine/tomb context with pilgrimage access traditions.",
    material: "Object-specific documentation required",
    publicVeneration: "Publicly accessible",
    visitationInfo: "Visitor flow changes with pilgrim seasons and cathedral liturgies.",
    sourceNotes: "Major pilgrimage traditions require source-aware language and historical context.",
    citations: ["Mock Camino pilgrimage guide.", "Mock cathedral tradition summary."],
    relatedRelics: ["relic-saint-peter", "relic-saint-paul"],
    tags: ["spain", "camino", "apostolic", "pilgrimage"],
    lastUpdated: "April 10, 2026"
  }
];

export const collections = [
  {
    id: "apostles",
    title: "Relics of the Apostles",
    slug: "relics-of-the-apostles",
    description:
      "Records connected to apostolic tradition, ancient pilgrimage, and the earliest generations of Christian witness.",
    imageUrl: images.basilica,
    curatorNote:
      "Apostolic records require careful distinctions between tomb tradition, relic display, and archaeological claims.",
    relicIds: ["relic-saint-peter", "relic-saint-paul", "relic-santiago-tradition"],
    saintIds: ["st-peter", "st-paul"],
    tags: ["apostles", "rome", "pilgrimage"]
  },
  {
    id: "true-cross",
    title: "Relics of the True Cross",
    slug: "relics-of-the-true-cross",
    description:
      "Passion relic records and traditions related to the Cross, documentation, seals, and veneration.",
    imageUrl: images.relicCase,
    curatorNote:
      "Records in this collection use guarded language because True Cross traditions are widespread and layered.",
    relicIds: ["relic-true-cross"],
    saintIds: [],
    tags: ["passion", "rome", "documentation"]
  },
  {
    id: "saints-of-rome",
    title: "Saints of Rome",
    slug: "saints-of-rome",
    description: "Relics and saint records connected to Roman churches, basilicas, and pilgrimage routes.",
    imageUrl: images.basilica,
    curatorNote: "Rome records combine ancient tradition, local devotion, and long histories of translation.",
    relicIds: ["relic-saint-peter", "relic-saint-paul", "relic-monica", "relic-true-cross"],
    saintIds: ["st-peter", "st-paul", "st-monica"],
    tags: ["rome", "basilicas", "pilgrimage"]
  },
  {
    id: "early-martyrs",
    title: "Martyrs of the Early Church",
    slug: "martyrs-of-the-early-church",
    description: "Records associated with martyr saints and early Christian witness.",
    imageUrl: images.stone,
    curatorNote: "Martyr records often blend liturgical memory, archaeology, and local cultus.",
    relicIds: ["relic-saint-peter", "relic-saint-paul"],
    saintIds: ["st-peter", "st-paul"],
    tags: ["martyrs", "early church"]
  },
  {
    id: "doctors",
    title: "Doctors of the Church",
    slug: "doctors-of-the-church",
    description: "Relics connected to saints whose teaching holds special significance in Catholic tradition.",
    imageUrl: images.manuscript,
    curatorNote: "The collection highlights how scholarship, sanctity, and material devotion intersect.",
    relicIds: ["relic-thomas-aquinas", "relic-catherine-siena", "relic-therese-lisieux", "relic-augustine"],
    saintIds: ["st-thomas-aquinas", "st-catherine-of-siena", "st-therese-lisieux", "st-augustine"],
    tags: ["doctors", "theology", "education"]
  },
  {
    id: "marian-traditions",
    title: "Marian Relics and Traditions",
    slug: "marian-relics-and-traditions",
    description: "A placeholder collection for Marian devotional sites, traditions, and associated objects.",
    imageUrl: images.cathedral,
    curatorNote: "This collection is designed for future expansion with careful terminology.",
    relicIds: [],
    saintIds: [],
    tags: ["marian", "devotion"]
  },
  {
    id: "medieval-reliquaries",
    title: "Medieval Reliquaries",
    slug: "medieval-reliquaries",
    description: "Reliquary objects, treasuries, inscriptions, and sacred art from the medieval period.",
    imageUrl: images.stone,
    curatorNote: "Object records can document art history even when individual relic claims need review.",
    relicIds: ["relic-cologne-reliquary", "relic-thomas-aquinas", "relic-francis-assisi"],
    saintIds: ["st-thomas-aquinas", "st-francis-of-assisi"],
    tags: ["medieval", "reliquary", "art history"]
  },
  {
    id: "dominican-saints",
    title: "Dominican Saints",
    slug: "dominican-saints",
    description: "Relic records connected to Dominican saints, study, preaching, and mystical theology.",
    imageUrl: images.manuscript,
    curatorNote: "Dominican sources often combine university, shrine, and order archives.",
    relicIds: ["relic-thomas-aquinas", "relic-catherine-siena"],
    saintIds: ["st-thomas-aquinas", "st-catherine-of-siena"],
    tags: ["dominican", "doctor", "mystic"]
  },
  {
    id: "franciscan-saints",
    title: "Franciscan Saints",
    slug: "franciscan-saints",
    description: "Records shaped by Franciscan devotion, pilgrimage, and sacred places.",
    imageUrl: images.pilgrimage,
    curatorNote: "Assisi records invite attention to site, object, and devotional setting.",
    relicIds: ["relic-francis-assisi"],
    saintIds: ["st-francis-of-assisi"],
    tags: ["franciscan", "assisi"]
  },
  {
    id: "saints-americas",
    title: "Saints of the Americas",
    slug: "saints-of-the-americas",
    description: "A growing collection reserved for saints, shrines, and relic records in the Americas.",
    imageUrl: images.pilgrimage,
    curatorNote: "Future records should emphasize diocesan documentation and public access details.",
    relicIds: [],
    saintIds: [],
    tags: ["americas", "modern"]
  },
  {
    id: "relics-france",
    title: "Relics in France",
    slug: "relics-in-france",
    description: "French shrine and relic records from medieval to modern devotion.",
    imageUrl: images.archive,
    curatorNote: "French records include major modern saints and complex revolutionary-era histories.",
    relicIds: ["relic-therese-lisieux", "relic-joan-arc"],
    saintIds: ["st-therese-lisieux", "st-joan-of-arc"],
    tags: ["france", "pilgrimage"]
  },
  {
    id: "relics-poland",
    title: "Relics in Poland",
    slug: "relics-in-poland",
    description: "A future-facing collection for Polish shrine, saint, and pilgrimage records.",
    imageUrl: images.cathedral,
    curatorNote: "Designed for expansion with records from Kraków, Warsaw, and regional shrines.",
    relicIds: [],
    saintIds: [],
    tags: ["poland", "pilgrimage"]
  },
  {
    id: "italian-pilgrimage",
    title: "Pilgrimage Sites in Italy",
    slug: "pilgrimage-sites-in-italy",
    description: "Italian basilicas, shrines, and relic routes for researchers and pilgrims.",
    imageUrl: images.basilica,
    curatorNote: "Italian pilgrimage records are location-rich and benefit from map-first discovery.",
    relicIds: ["relic-thomas-aquinas", "relic-francis-assisi", "relic-monica", "relic-true-cross"],
    saintIds: ["st-thomas-aquinas", "st-francis-of-assisi", "st-monica"],
    tags: ["italy", "pilgrimage", "map"]
  },
  {
    id: "eucharistic-miracles",
    title: "Eucharistic Miracles",
    slug: "eucharistic-miracles",
    description: "A placeholder collection for Eucharistic miracle sites, records, and documentation.",
    imageUrl: images.relicCase,
    curatorNote: "This collection will require careful theological and documentary distinction.",
    relicIds: [],
    saintIds: [],
    tags: ["eucharistic", "documentation"]
  },
  {
    id: "modern-saints",
    title: "Modern Saints",
    slug: "modern-saints",
    description: "Records connected to saints of the nineteenth, twentieth, and twenty-first centuries.",
    imageUrl: images.library,
    curatorNote: "Modern saints often permit stronger provenance, image attribution, and publication controls.",
    relicIds: ["relic-therese-lisieux", "relic-newman"],
    saintIds: ["st-therese-lisieux", "st-john-henry-newman"],
    tags: ["modern", "documentation", "archives"]
  }
];

export const submissions = [
  {
    id: "sub-1001",
    submitterName: "Elena Rossi",
    submitterEmail: "elena@example.org",
    relicTitle: "Relic of a Dominican Doctor",
    location: "Northern Italy",
    saintName: "Saint Thomas Aquinas",
    description: "Submitted a chapel record and partial image of a sealed theca.",
    documentationLinks: ["https://example.org/source/1001"],
    status: "Pending",
    createdAt: "2026-05-04"
  },
  {
    id: "sub-1002",
    submitterName: "Brother Matthew",
    submitterEmail: "matthew@example.org",
    relicTitle: "Franciscan textile object",
    location: "Assisi",
    saintName: "Saint Francis of Assisi",
    description: "Submitted a local tradition note and public access details.",
    documentationLinks: ["https://example.org/source/1002"],
    status: "Under review",
    createdAt: "2026-05-09"
  },
  {
    id: "sub-1003",
    submitterName: "Claire Bennett",
    submitterEmail: "claire@example.org",
    relicTitle: "Possible Newman-associated object",
    location: "Birmingham",
    saintName: "Saint John Henry Newman",
    description: "Requires review because certificate image is missing.",
    documentationLinks: [],
    status: "Needs follow-up",
    createdAt: "2026-05-12"
  }
];

export const glossaryTerms = [
  {
    term: "Authenticated relic",
    definition: "A relic accompanied by documentation that identifies and supports its claim.",
    explanation:
      "In Catholic practice this often involves a sealed theca, certificate, or ecclesial documentation. The database only treats a relic as authenticated when cited records support that classification."
  },
  {
    term: "Canonization",
    definition: "The formal declaration that a person is a saint.",
    explanation:
      "Canonization practices have changed over time. Ancient saints are often described as pre-congregation saints."
  },
  {
    term: "Confessor",
    definition: "A saint who witnessed to the faith without being martyred.",
    explanation:
      "The title appears frequently in older liturgical and hagiographical sources."
  },
  {
    term: "Ex ossibus",
    definition: "Latin for 'from the bones.'",
    explanation:
      "A label often used on thecae or certificates for a first-class relic taken from bone."
  },
  {
    term: "Ex carne",
    definition: "Latin for 'from the flesh.'",
    explanation:
      "A first-class relic label that requires careful handling and documentation."
  },
  {
    term: "Ex indumentis",
    definition: "Latin for 'from the clothing.'",
    explanation:
      "Often used for a second-class relic associated with garments worn by a saint."
  },
  {
    term: "First-class relic",
    definition: "A physical remain of a saint, such as bone, hair, or blood.",
    explanation:
      "The database records first-class relics with a heightened emphasis on source documentation."
  },
  {
    term: "Hagiography",
    definition: "Writing about the lives of saints.",
    explanation:
      "Hagiographical sources may be devotional, historical, literary, or a mixture of those modes."
  },
  {
    term: "Martyr",
    definition: "A saint who died as a witness to the faith.",
    explanation:
      "Martyr relic records often have strong local devotion and complex ancient source traditions."
  },
  {
    term: "Patron saint",
    definition: "A saint invoked as a special intercessor for a place, group, need, or profession.",
    explanation:
      "Patronage fields help users discover saints by devotional and cultural connection."
  },
  {
    term: "Public veneration",
    definition: "The public devotional honoring of a relic in an approved sacred setting.",
    explanation:
      "The database distinguishes public viewing, appointment-only access, private chapels, and unknown access."
  },
  {
    term: "Reliquary",
    definition: "A container or shrine designed to house a relic.",
    explanation:
      "Reliquaries can also be studied as sacred art objects with material, inscription, and provenance data."
  },
  {
    term: "Second-class relic",
    definition: "An item used, worn, or closely associated with a saint.",
    explanation:
      "Examples can include clothing, books, or objects connected to the saint's life."
  },
  {
    term: "Shrine",
    definition: "A church or sacred place associated with special devotion or pilgrimage.",
    explanation:
      "Shrine pages combine relic records with visitor information and pilgrimage context."
  },
  {
    term: "Theca",
    definition: "A small sealed case commonly used to hold a relic particle.",
    explanation:
      "Theca records should note seals, labels, certificates, and any visible inscription."
  },
  {
    term: "Third-class relic",
    definition: "An object touched to a first- or second-class relic.",
    explanation:
      "The database records third-class relics when they have meaningful devotional or archival context."
  },
  {
    term: "Translation of relics",
    definition: "The movement of relics from one place to another.",
    explanation:
      "Translation history is central to many medieval and early modern records."
  },
  {
    term: "Veneration",
    definition: "Honor shown to saints and sacred objects without worshiping them.",
    explanation:
      "Catholic teaching distinguishes veneration from adoration, which is due to God alone."
  }
];

export const feastDays = [
  { date: "January 28", saints: ["Saint Thomas Aquinas"], relics: ["relic-thomas-aquinas"] },
  { date: "April 29", saints: ["Saint Catherine of Siena"], relics: ["relic-catherine-siena"] },
  { date: "May 30", saints: ["Saint Joan of Arc"], relics: ["relic-joan-arc"] },
  { date: "June 29", saints: ["Saint Peter", "Saint Paul"], relics: ["relic-saint-peter", "relic-saint-paul"] },
  { date: "August 27", saints: ["Saint Monica"], relics: ["relic-monica"] },
  { date: "August 28", saints: ["Saint Augustine"], relics: ["relic-augustine"] },
  { date: "September 14", saints: ["Exaltation of the Holy Cross"], relics: ["relic-true-cross"] },
  { date: "October 1", saints: ["Saint Thérèse of Lisieux"], relics: ["relic-therese-lisieux"] },
  { date: "October 4", saints: ["Saint Francis of Assisi"], relics: ["relic-francis-assisi"] },
  { date: "October 9", saints: ["Saint John Henry Newman"], relics: ["relic-newman"] }
];

export const faqItems = [
  {
    question: "What is a relic?",
    answer:
      "A relic is a physical remain of a saint, an object used by a saint, or an object touched to a first- or second-class relic."
  },
  {
    question: "What are the three classes of relics?",
    answer:
      "First-class relics are bodily remains; second-class relics are items used or worn by a saint; third-class relics are objects touched to first- or second-class relics."
  },
  {
    question: "Does this site authenticate relics?",
    answer:
      "No. The site catalogs records and documentation levels. It does not act as an ecclesiastical authority."
  },
  {
    question: "What does 'traditionally attributed' mean?",
    answer:
      "It means a relic is connected to a saint or event by longstanding tradition, but the available record does not support the same classification as explicit documentation."
  },
  {
    question: "Can I submit a correction?",
    answer:
      "Yes. Use the contact page or report correction action on a record to send source-backed corrections."
  },
  {
    question: "Can I submit a relic?",
    answer:
      "Yes. Submissions are reviewed before publication and should include location, photos, certificates, and source notes where available."
  },
  {
    question: "Are all relics publicly viewable?",
    answer:
      "No. Some are publicly accessible, some require appointments, some are in private chapels, and others have unknown access."
  },
  {
    question: "Why do some saints have multiple relic locations?",
    answer:
      "Relics may have been translated, divided, or associated with multiple devotional sites across history."
  },
  {
    question: "What is a reliquary?",
    answer:
      "A reliquary is a container or shrine made to house and display a relic."
  },
  {
    question: "How should relics be treated?",
    answer:
      "Relics should be treated with reverence, care, and respect for Church norms and local custodians."
  },
  {
    question: "Can relics be bought or sold?",
    answer:
      "Catholic discipline rejects the sale of sacred relics. Records here are informational and devotional, not marketplace listings."
  },
  {
    question: "What sources does the database use?",
    answer:
      "Source types include church records, shrine sites, diocesan notes, museum catalogues, scholarly books, certificates, and local tradition."
  }
];

export function findRelic(slug) {
  return relics.find((relic) => relic.slug === slug || relic.id === slug);
}

export function findSaint(slug) {
  return saints.find((saint) => saint.slug === slug || saint.id === slug);
}

export function findLocation(slug) {
  return locations.find((location) => location.slug === slug || location.id === slug);
}

export function findCollection(slug) {
  return collections.find((collection) => collection.slug === slug || collection.id === slug);
}

export function relicLocation(relic) {
  return locations.find((location) => location.name === relic.churchName || location.city === relic.city);
}

export function relatedRelics(ids) {
  return relics.filter((relic) => ids?.includes(relic.id));
}

export function collectionCounts(collection) {
  return {
    relics: collection.relicIds.length,
    saints: collection.saintIds.length,
    records: collection.relicIds.length + collection.saintIds.length
  };
}

export function normalizeSearch(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function globalSearch(query) {
  const q = normalizeSearch(query);
  if (!q) return { relics: [], saints: [], locations: [], collections: [], glossary: [] };
  const has = (...values) => normalizeSearch(values.flat().filter(Boolean).join(" ")).includes(q);
  return {
    relics: relics.filter((item) =>
      has(item.title, item.saintName, item.city, item.country, item.relicClass, item.feastDay, item.tags)
    ),
    saints: saints.filter((item) =>
      has(item.name, item.title, item.feastDay, item.patronage, item.religiousOrder, item.region, item.tags)
    ),
    locations: locations.filter((item) => has(item.name, item.city, item.country, item.type, item.tags)),
    collections: collections.filter((item) => has(item.title, item.description, item.tags)),
    glossary: glossaryTerms.filter((item) => has(item.term, item.definition, item.explanation))
  };
}
