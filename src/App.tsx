import { useEffect, useState } from 'react'

const BASE = import.meta.env.BASE_URL
const FLIGHTDECK = 'https://flightdeck.source4supply.co.uk'
const HIVE = 'https://www.hivemindhoney.co.uk'
const CENSUS = 'https://census.source4supply.co.uk'
const EMAIL = 'fraser@source4supply.co.uk'

type AppCard = {
  id: string
  category: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  cta: string
  href: string
  tone: 'fd' | 'hh' | 'ff'
  image: string
  alt: string
  focus?: string
}

const APPS: AppCard[] = [
  {
    id: 'flightdeck',
    category: 'Drone Operations',
    title: 'FlightDeck Aerial',
    subtitle: 'by Source4Supply',
    description:
      'One app. Every aerial option. Choose your flight type across 8 aerial categories — from real estate and events to mapping and inspections — get an instant quote, and get matched with a CAA / Part 107 certified pilot. Includes Safety Desk, live weather, and Skyplanr mission planning.',
    highlights: ['Instant quotes across 8 flight categories', 'CAA / Part 107 certified pilot matching', 'Safety Desk, live weather & Skyplanr'],
    cta: 'Open FlightDeck Aerial',
    href: FLIGHTDECK,
    tone: 'fd',
    image: 'images/flightdeck-aerial.jpg',
    alt: 'Drone pilot flying a drone over a Scottish coastline at golden hour',
    focus: '50% 40%',
  },
  {
    id: 'hive',
    category: 'Beekeeping & Pollinators',
    title: 'Hive & Heather',
    subtitle: 'by Hivemind Honey',
    description:
      'UK beekeeping and apiary log app for hive inspections, harvest records, and flora tracking, paired with free Bee Spotter access and a free bee & flora photo scanner.',
    highlights: ['Hive inspections & harvest records', 'Flora tracking through the season', 'Free Bee Spotter & photo scanner'],
    cta: 'Open Hive & Heather',
    href: HIVE,
    tone: 'hh',
    image: 'images/hive-and-heather.jpg',
    alt: 'Beekeeper in a veil holding up a honeycomb frame covered in bees, beside wooden hives',
    focus: '50% 45%',
  },
  {
    id: 'census',
    category: 'Wildlife & Field Surveys',
    title: 'Fauna & Flora Census',
    subtitle: 'Standalone Field Survey App',
    description:
      'Log wildlife and flora sightings with interactive area maps, download your own survey data, or coordinate up to three field teams with Team Leader reporting. Free Spotter tier, Personal Log, and Team Leader plans.',
    highlights: ['Interactive area maps of sightings', 'Download your own survey data', 'Up to three field teams with Team Leader reporting'],
    cta: 'Open Fauna & Flora Census',
    href: CENSUS,
    tone: 'ff',
    image: 'images/fauna-flora-census.jpg',
    alt: 'Illustrated field notebook with a gannet, survey tally marks, coastal sketches and a compass rose',
    focus: '50% 50%',
  },
]

/** Sighting fields recorded by Fauna & Flora Census (see fieldcount-app convex/schema.ts). */
const CENSUS_DATA = [
  {
    label: 'Species & group',
    detail:
      'Common and scientific name, and group: birds, other fauna or flora, plus Winged Wonders (birds, butterflies, moths, dragonflies and pollinators) and the Global Lichen Census.',
  },
  {
    label: 'Count & notes',
    detail: 'Number of individuals counted (lichen patches or thalli for lichens), with optional field notes.',
  },
  {
    label: 'Date & time',
    detail: 'Count date and the time the sighting was logged.',
  },
  {
    label: 'Location',
    detail: 'GPS latitude and longitude, site name, region and survey sector (1–4), anywhere in the world.',
  },
  {
    label: 'Weather',
    detail:
      'Conditions noted by the observer (Clear, Cloudy, Windy, Rain, Mist or Heat haze), plus live Open-Meteo weather: sky conditions, temperature (°C), wind (km/h) and humidity (%).',
  },
  {
    label: 'Associated flora',
    detail: 'Optional plant, flower or tree seen on or near any wildlife sighting.',
  },
  {
    label: 'Lichen details',
    detail: 'For lichens: growth form (crustose, foliose, fruticose or squamulose) and the substrate it grows on.',
  },
]

const CATEGORIES = [
  { name: 'Real Estate & Property', detail: 'Homes, developments and commercial property from above.' },
  { name: 'Events & Weddings', detail: 'Weddings, festivals and outdoor events, flown safely around guests.' },
  { name: 'Cinematic Video & Film', detail: 'Film, TV and creative aerial sequences.' },
  { name: 'Mapping & Survey', detail: 'Orthomosaics, 3D models, topography and construction progress.' },
  { name: 'Inspections', detail: 'Roof, infrastructure and solar inspections.' },
  { name: 'Commercial & Advertising', detail: 'Brand films, adverts and promotional content.' },
  { name: 'Tourism & Travel Content', detail: 'Destinations, hotels and travel storytelling.' },
  { name: 'Agricultural & Specialty', detail: 'Farmland, crop and livestock surveys, and bespoke aerial work.' },
]

function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const rel = path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\//, '')
  return rel.replace(/^\/+|\/+$/g, '')
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function External() {
  return (
    <svg className="ext" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
      <path d="M8 5H5v10h10v-3M11 4h5v5M16 4l-7 7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Header({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false)
  const h = (id: string) => (home ? '#' + id : BASE + '#' + id)
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href={BASE} aria-label="Source4Supply home">
          <img src={BASE + 'logo-source4supply.svg'} alt="Source4Supply" width="220" height="62" />
        </a>
        <nav className="nav" aria-label="Main">
          <a href={h('apps')}>Our Apps</a>
          <a href={h('services')}>Services</a>
          <a href={h('pilots')}>For Pilots</a>
          <a href={h('contact')}>Contact</a>
        </nav>
        <a className="btn btn-primary header-cta" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
          Launch FlightDeck
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          <a href={h('apps')} onClick={() => setOpen(false)}>Our Apps</a>
          <a href={h('services')} onClick={() => setOpen(false)}>Services</a>
          <a href={h('pilots')} onClick={() => setOpen(false)}>For Pilots</a>
          <a href={h('contact')} onClick={() => setOpen(false)}>Contact</a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="dot" /> Aberdeen, Scotland · UK-wide</p>
          <h1 id="hero-title">
            Aerial operations, <em>beekeeping</em> and field surveys — in three focused apps.
          </h1>
          <p className="lead">
            Source4Supply connects clients with CAA certified drone pilots for aerial photography, film, mapping and
            inspections, and builds practical field tools for UK beekeepers and wildlife surveyors.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href="#apps">Explore Our Apps <Arrow /></a>
            <a className="btn btn-outline btn-lg" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
              Get an Aerial Quote <External />
            </a>
          </div>
          <ul className="trust" aria-label="Why Source4Supply">
            <li>CAA certified pilots</li>
            <li>£5m public liability</li>
            <li>UK-wide pilot network</li>
            <li>One point of contact</li>
          </ul>
        </div>
        <aside className="hero-panel" aria-label="Our three apps">
          <p className="panel-label">Our apps</p>
          {APPS.map((a, i) => (
            <a key={a.id} className={'panel-row tone-' + a.tone} href={'#' + a.id}>
              <span className="panel-num">0{i + 1}</span>
              <span className="panel-text">
                <strong>{a.title}</strong>
                <small>{a.category}</small>
              </span>
              <Arrow />
            </a>
          ))}
        </aside>
      </div>
    </section>
  )
}

function Apps() {
  return (
    <section id="apps" className="apps section" aria-labelledby="apps-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Our Apps</p>
          <h2 id="apps-title">Three apps. Three jobs done properly.</h2>
          <p className="section-sub">
            Book an aerial shoot, keep your apiary records, or run a wildlife survey — each app opens in its own tab.
          </p>
        </div>
        <div className="app-grid">
          {APPS.map((a, i) => (
            <article id={a.id} key={a.id} className={'app-card tone-' + a.tone} aria-labelledby={a.id + '-title'}>
              <div className="app-photo">
                <img
                  src={BASE + a.image}
                  alt={a.alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  style={a.focus ? { objectPosition: a.focus } : undefined}
                />
                <span className="pill pill-on-photo">{a.category}</span>
              </div>
              <h3 id={a.id + '-title'}>{a.title}</h3>
              <p className="app-sub">{a.subtitle}</p>
              <p className="app-desc">{a.description}</p>
              <ul className="app-highlights">
                {a.highlights.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              {a.id === 'census' && (
                <section className="census-data" aria-labelledby="census-data-title">
                  <h4 id="census-data-title">Census data collected</h4>
                  <dl>
                    {CENSUS_DATA.map((d) => (
                      <div key={d.label}>
                        <dt>{d.label}</dt>
                        <dd>{d.detail}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="census-data-export">Download your survey data as CSV or GeoJSON.</p>
                </section>
              )}
              <a className="btn btn-app" href={a.href} target="_blank" rel="noopener noreferrer">
                {a.cta} <External />
              </a>
              {a.id === 'flightdeck' && (
                <a
                  className="app-guide-link"
                  href="https://flightdeck.source4supply.co.uk/guides/FlightDeck-Aerial-Roles-Workflow.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Roles &amp; Workflow Guide (A4 PDF)
                </a>
              )}
              {a.id === 'hive' && (
                <a
                  className="app-guide-link"
                  href="/guides/Hive-and-Heather-Guide.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Roles, Tiers &amp; Workflow Guide (A4 PDF)
                </a>
              )}
              {a.id === 'census' && (
                <a
                  className="app-guide-link"
                  href="/guides/Fauna-and-Flora-Census-Guide.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tiers, Teams &amp; Workflow Guide (A4 PDF)
                </a>
              )}
              <span className="app-index" aria-hidden="true">0{i + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">What we do</p>
          <h2 id="services-title">Source4Supply aerial services</h2>
          <p className="section-sub">
            Eight flight categories, one clear price list, and a certified pilot matched to your job through FlightDeck Aerial.
          </p>
        </div>
        <div className="services-grid">
          <ol className="cat-grid">
            {CATEGORIES.map((c, i) => (
              <li key={c.name} className="cat">
                <span className="cat-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{c.name}</h3>
                <p>{c.detail}</p>
              </li>
            ))}
          </ol>
          <aside className="rates" aria-labelledby="rates-title">
            <p className="eyebrow">Transparent rates</p>
            <h3 id="rates-title">Drone photography &amp; film</h3>
            <dl className="rate-list">
              <div><dt>Half day</dt><dd>£350</dd></div>
              <div><dt>Full day</dt><dd>£600</dd></div>
            </dl>
            <ul className="rate-notes">
              <li>30% booking deposit secures your date</li>
              <li>Free travel within 20 miles of the pilot</li>
              <li>CAA certified pilots, £5m public liability</li>
              <li>Licensed for web, print and socials</li>
            </ul>
            <a className="btn btn-primary btn-block" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
              Get an instant quote <External />
            </a>
          </aside>
        </div>

        <div className="pwa" aria-labelledby="pwa-title">
          <div className="pwa-copy">
            <p className="eyebrow">Also from Source4Supply</p>
            <h3 id="pwa-title">Progressive Web App Design &amp; Build</h3>
            <p>
              Custom, installable Progressive Web App (PWA) design and build for mobile and desktop. Your app installs
              straight from the browser onto phones, tablets and computers — no app-store download needed — and works
              like a native app.
            </p>
            <ul className="pwa-points">
              <li>Designed and built around your business, brand and customers</li>
              <li>Installable on iPhone, Android, Windows and Mac from one codebase</li>
              <li>Fast, mobile-first and ready to work offline where it helps</li>
            </ul>
            <a
              className="btn btn-primary"
              href="mailto:fraser@source4supply.co.uk?subject=Progressive%20Web%20App%20Enquiry"
            >
              Enquire about a Progressive Web App <Arrow />
            </a>
          </div>
          <div className="pwa-examples">
            <p className="pwa-examples-label">Live working examples</p>
            <a className="pwa-example tone-fd" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
              <img src={BASE + 'images/flightdeck-aerial.jpg'} alt="" width={96} height={60} loading="lazy" decoding="async" />
              <span><strong>FlightDeck Aerial</strong><small>Drone Operations</small></span>
              <External />
            </a>
            <a className="pwa-example tone-hh" href={HIVE} target="_blank" rel="noopener noreferrer">
              <img src={BASE + 'images/hive-and-heather.jpg'} alt="" width={96} height={60} loading="lazy" decoding="async" />
              <span><strong>Hive &amp; Heather</strong><small>Beekeeping &amp; Pollinators</small></span>
              <External />
            </a>
            <a className="pwa-example tone-ff" href={CENSUS} target="_blank" rel="noopener noreferrer">
              <img src={BASE + 'images/fauna-flora-census.jpg'} alt="" width={96} height={60} loading="lazy" decoding="async" />
              <span><strong>Fauna &amp; Flora Census</strong><small>Wildlife &amp; Field Surveys</small></span>
              <External />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Pilots() {
  return (
    <section id="pilots" className="pilots" aria-labelledby="pilots-title">
      <div className="wrap pilots-inner">
        <div>
          <p className="eyebrow eyebrow-light">For pilots</p>
          <h2 id="pilots-title">Fly with Source4Supply</h2>
          <p>
            Free to join for CAA / Part 107 certified pilots. Get matched to jobs near you and keep £250 per half day or
            £450 per full day, plus 55p per mile for travel beyond 20 miles.
          </p>
        </div>
        <a className="btn btn-light btn-lg" href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">
          Join as a pilot <External />
        </a>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Talk to us</h2>
          <p className="section-sub">Questions about a shoot, a pilot place, or one of our apps? Send us an email.</p>
        </div>
        <div className="contact-card">
          <a className="contact-email" href={'mailto:' + EMAIL}>{EMAIL}</a>
          <p>Aberdeen, Scotland · United Kingdom</p>
          <p className="muted">ICO registration: ZC332445</p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src={BASE + 'logo-source4supply.svg'} alt="Source4Supply" width="200" height="56" />
          <p className="muted">Aerial drone operations, UK beekeeping tools and field wildlife surveys.</p>
        </div>
        <div>
          <p className="footer-label">Our apps</p>
          <ul>
            <li><a href={FLIGHTDECK} target="_blank" rel="noopener noreferrer">FlightDeck Aerial</a></li>
            <li><a href={HIVE} target="_blank" rel="noopener noreferrer">Hive &amp; Heather</a></li>
            <li><a href={CENSUS} target="_blank" rel="noopener noreferrer">Fauna &amp; Flora Census</a></li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Source4Supply</p>
          <ul>
            <li><a href={'mailto:' + EMAIL}>{EMAIL}</a></li>
            <li>Aberdeen, Scotland, UK</li>
            <li><a href={BASE + 'privacy/'}>Privacy Policy</a></li>
            <li className="muted">ICO registration: ZC332445</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Source4Supply</span>
        <span>The power of relationships and collaboration</span>
        <span className="footer-eoe">E&amp;OE</span>
      </div>
    </footer>
  )
}

function Privacy() {
  useEffect(() => {
    document.title = 'Privacy Policy — Source4Supply'
    window.scrollTo(0, 0)
  }, [])
  return (
    <main className="privacy wrap">
      <p className="eyebrow">Legal</p>
      <h1>Privacy Policy</h1>
      <p className="muted">Last updated: 21 December 2026</p>

      <h2>1. Who we are</h2>
      <p>
        This website, www.source4supply.co.uk, is operated by Source4Supply. For the purposes of the UK General Data
        Protection Regulation (UK GDPR) and the Data Protection Act 2018, the data controller is Fraser McHenry,
        trading as Source4Supply. Source4Supply is registered with the Information Commissioner's Office (ICO),
        registration number ZC332445.
      </p>
      <p>
        Contact: <a href={'mailto:' + EMAIL}>{EMAIL}</a> · Aberdeen, Scotland, United Kingdom.
      </p>

      <h2>2. What this website collects</h2>
      <p>
        This website is a static information site. It does not use contact forms, accounts, advertising or analytics
        cookies, and it does not set any cookies of its own.
      </p>
      <ul>
        <li>
          <strong>Hosting logs.</strong> The site is hosted on GitHub Pages. Like any web host, GitHub may process
          technical information such as your IP address and browser details to deliver the site and keep it secure,
          under its own privacy statement.
        </li>
        <li>
          <strong>Email.</strong> If you email us, we receive your email address, your name if you include it, and the
          content of your message. We use this only to reply to you and deal with your enquiry.
        </li>
      </ul>

      <h2>3. Our apps</h2>
      <p>
        Our apps — FlightDeck Aerial, Hive &amp; Heather and Fauna &amp; Flora Census — are separate services. Each has
        its own privacy information covering any data it collects, such as quotes, bookings, accounts or survey records,
        and payments handled by Stripe where applicable.
      </p>

      <h2>4. Lawful basis and retention</h2>
      <p>
        We process enquiry emails on the basis of our legitimate interest in responding to you, or to take steps at your
        request before entering into a contract. We keep correspondence only as long as needed to deal with your enquiry
        and any follow-up work, or as required by law.
      </p>

      <h2>5. Sharing</h2>
      <p>
        We do not sell your personal data. We share it only with service providers who help us operate (such as email
        and hosting providers), or where the law requires it.
      </p>

      <h2>6. Your rights</h2>
      <p>
        Under UK GDPR you have the right to access, correct or erase your personal data, to restrict or object to its
        processing, and to data portability. To use any of these rights, email{' '}
        <a href={'mailto:' + EMAIL}>{EMAIL}</a>.
      </p>

      <h2>7. Complaints</h2>
      <p>
        If you are unhappy with how we have handled your data, please contact us first. You also have the right to
        complain to the ICO at{' '}
        <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a> (telephone 0303 123 1113).
      </p>

      <p><a className="btn btn-outline" href={BASE}>← Back to home</a></p>
    </main>
  )
}

export default function App() {
  const route = useRoute()
  const privacy = route === 'privacy'
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header home={!privacy} />
      {privacy ? (
        <Privacy />
      ) : (
        <main id="main">
          <Hero />
          <Apps />
          <Services />
          <Pilots />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  )
}
