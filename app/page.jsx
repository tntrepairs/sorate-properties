"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  MessageCircleMore,
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  BedDouble,
  Bath,
  KeyRound,
  MapPin,
  House,
  Handshake,
} from "lucide-react";
import BlurText from "./BlurText";
import ScrollReveal from "./ScrollReveal";
import FadeContent from "./FadeContent";
import AnimatedContent from "./AnimatedContent";
import GradientText from "./GradientText";
const fb = "https://www.facebook.com/sorateproperties";
const types = [
  "Villas",
  "Apartments",
  "Private Estates",
  "Townhouses",
  "Family Homes",
  "Penthouses",
];
const cities = ["Gaborone", "Phakalane", "Tlokweng"];
const homes = [
  ["Acacia Villa", 2, 0, 1, 24000, 4, 3],
  ["The Courtyard", 5, 1, 0, 8500, 2, 1],
  ["Hillview Estate", 8, 2, 1, 3950000, 5, 4],
  ["Garden Terrace", 11, 3, 2, 1450000, 3, 2],
  ["Palm House", 9, 4, 2, 13500, 3, 2],
  ["The Loft", 4, 5, 0, 2250000, 3, 2],
].map(([name, img, type, city, price, beds, baths]) => ({
  name,
  img,
  type: types[type],
  city: cities[city],
  price,
  beds,
  baths,
  mode: price < 100000 ? "Rent" : "Buy",
}));
const money = (h) =>
  "P" + h.price.toLocaleString("en-US") + (h.mode === "Rent" ? " / month" : "");
const empty = { city: "", type: "", price: "", beds: "" };
function Brand() {
  return (
    <a className="brand" href="#home">
      <span />
      <strong>
        Sorate<small>Properties</small>
      </strong>
    </a>
  );
}
function Action({ children, href, contact = false }) {
  return (
    <a className={"action " + (contact ? "dark" : "")} href={href}>
      <b>{children}</b>
      <i>{contact ? <MessageCircleMore /> : <ArrowRight />}</i>
    </a>
  );
}
function Field({ title, value, options, change, placeholder }) {
  return (
    <label>
      {title}
      <select value={value} onChange={(e) => change(e.target.value)}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
export default function Page() {
  const [mode, M] = useState("Rent"),
    [filters, F] = useState(empty),
    [query, Q] = useState({}),
    [start, S] = useState(0),
    [menu, N] = useState(false),
    [selected, H] = useState(null),
    [tip, T] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 12);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const dialog = useRef(),
    extra = useRef();
  function show(q) {
    Q(q);
    document.getElementById("properties").scrollIntoView();
  }
  const results = homes.filter(
    (h) =>
      (!query.mode || query.mode === h.mode) &&
      (!query.city || query.city === h.city) &&
      (!query.type || query.type === h.type) &&
      (!query.beds || h.beds >= parseInt(query.beds)) &&
      (!query.price ||
        h.price <= (h.mode === "Rent" ? 15000 : 2000000) ===
          query.price.startsWith("Up")),
  );
  const field = (key, title, options, placeholder) => (
    <Field
      {...{ title, options, placeholder }}
      value={filters[key]}
      change={(v) => F({ ...filters, [key]: v })}
    />
  );
  const limit = mode === "Rent" ? "P15,000" : "P2,000,000";
  const tips = [
    [
      "Viewing a home",
      "Visit at different times of day. Check the water pressure, listen for road noise and try the route to work.",
    ],
    [
      "Renting a home",
      "Ask which utilities are included, how the deposit is handled and who takes care of repairs.",
    ],
    [
      "Buying a home",
      "Compare similar homes nearby and set aside a budget for repairs before making an offer.",
    ],
  ];
  return (
    <main id="home">
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <clipPath id="frame" clipPathUnits="objectBoundingBox">
            <path d="M0 .108 Q0 .068 .026 .068 H.113 Q.125 .068 .135 .053 L.162 .013 Q.171 0 .184 0 H.804 Q.817 0 .826 .014 L.858 .061 Q.868 .075 .882 .075 H.975 Q1 .075 1 .112 V.962 Q1 1 .973 1 H.693 Q.68 1 .67 .984 L.599 .872 Q.59 .855 .575 .855 H.165 Q.152 .855 .144 .843 L.126 .818 Q.117 .805 .105 .805 H.025 Q0 .805 0 .767Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="hero">
        <div className="scene">
          <div className="villa" />
        </div>
        <header className={scrolled ? "floating" : undefined}
          onClick={(event) => { if (event.target.closest("a")) N(false); }}
          onKeyDown={(event) => { if (event.key === "Escape") N(false); }}>
          <Brand />
          <nav className={menu ? "open" : ""}>
            {["Home", "Properties", "Services", "About Us", "Journal"].map(
              (s, i) => (
                <a
                  key={s}
                  href={
                    "#" +
                    ["home", "properties", "services", "about", "journal"][i]
                  }
                >
                  {s}
                </a>
              ),
            )}
          </nav>
          <Action href="#contact" contact>
            Get in Touch
          </Action>
          <button
            className="mobile"
            aria-label="Toggle menu"
            aria-expanded={menu}
            onClick={() => N(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </header>
        <div className="intro">
          <h1>
            <BlurText text="Find your place" delay={65} distance={12} />
            <BlurText
              text="in a world of extraordinary"
              delay={65}
              distance={12}
              className="second"
            />
          </h1>
          <p>
            Discover exceptional homes, remarkable architecture, and spaces
            <br /> that reflect the way you want to live.
          </p>
          <Action href="#properties">Find a Home</Action>
        </div>
        <div className="finder">
          <div className="switch">
            {["Rent", "Buy"].map((m) => (
              <button
                key={m}
                aria-pressed={mode === m}
                onClick={() => {
                  M(m);
                  F({ ...filters, price: "" });
                }}
              >
                {m}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              show({ ...filters, mode });
            }}
          >
            {field("city", "Location", cities, "All locations")}
            {field("type", "Type", types, "All types")}
            {field(
              "price",
              "Price Range",
              ["Up to " + limit, "Over " + limit],
              "Any price",
            )}
            <button aria-label="Search properties">
              <Search />
            </button>
            <button
              type="button"
              aria-label="More filters"
              onClick={() => extra.current.showModal()}
            >
              <SlidersHorizontal />
              {filters.beds && <sup>1</sup>}
            </button>
          </form>
        </div>
      </div>
      <dialog ref={extra}>
        <button aria-label="Close" onClick={() => extra.current.close()}>
          <X />
        </button>
        <h3>More filters</h3>
        {field("beds", "Bedrooms", ["2+", "3+", "4+", "5+"], "Any number")}
        <button
          className="pill"
          onClick={() => {
            extra.current.close();
            show({ ...filters, mode });
          }}
        >
          Show properties
        </button>
      </dialog>
      <section>
        <u>browse by category</u>
        <div className="row">
          <h2>
            Explore properties beyond <em>the ordinary</em>
          </h2>
          <button
            aria-label="Previous categories"
            onClick={() => S((start + 5) % 6)}
          >
            <ChevronLeft />
          </button>
          <button
            aria-label="Next categories"
            onClick={() => S((start + 1) % 6)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="categories">
          {Array.from({ length: 5 }, (_, i) => homes[(start + i) % 6]).map(
            (h) => (
              <button key={h.name} onClick={() => show({ type: h.type })}>
                <img src={"/" + h.img + ".avif"} alt="" />
                {h.type}
                <small>
                  {
                    [
                      "Poolside living",
                      "City living",
                      "Room to retreat",
                      "Private courtyards",
                      "Space to grow",
                      "Views from above",
                    ][types.indexOf(h.type)]
                  }
                </small>
              </button>
            ),
          )}
        </div>
      </section>
      <section className="places white" id="locations">
        <div>
          <u>browse by location</u>
          <h2>
            Find your place in
            <br /> <em>Greater Gaborone</em>
          </h2>
          <p>
            Explore homes across the capital and its surrounding neighbourhoods.
          </p>
          <Action contact href="#contact">
            Ask Sorate
          </Action>
        </div>
        {cities.map((city, i) => (
          <button
            key={city}
            style={{
              backgroundImage:
                "linear-gradient(transparent 45%,#000c),url(/" +
                [6, 12, 3][i] +
                ".avif)",
            }}
            onClick={() => show({ city })}
          >
            <i>
              <ArrowRight />
            </i>
            {city}
          </button>
        ))}
      </section>
      <section id="properties">
        <u>featured properties</u>
        <h2>
          {query.mode || query.type || query.city ? (
            "Your search results"
          ) : (
            <>
              A collection of <em>distinctive homes</em>
            </>
          )}
        </h2>
        <p>
          Sample listings · Illustrative prices in Botswana pula · Photography
          by Seeff Botswana
        </p>
        {Object.keys(query).length > 0 && (
          <button
            className="pill"
            onClick={() => {
              Q({});
              F(empty);
            }}
          >
            Clear filters
          </button>
        )}
        <div className="grid">
          {results.map((h) => (
            <button
              key={h.name}
              onClick={() => {
                H(h);
                dialog.current.showModal();
              }}
            >
              <img src={"/" + h.img + ".avif"} alt="" />
              <div>
                <small>
                  {h.type} · For {h.mode === "Buy" ? "Sale" : "Rent"}
                </small>
                <h3>{h.name}</h3>
                {h.city}
                <p>
                  <BedDouble /> {h.beds} beds　
                  <Bath /> {h.baths} baths
                </p>
                <b>
                  {money(h)} <ArrowRight />
                </b>
              </div>
            </button>
          ))}
        </div>
        {!results.length && (
          <p>No matching homes. Try another location or clear the filters.</p>
        )}
      </section>
      <dialog ref={dialog}>
        <button aria-label="Close" onClick={() => dialog.current.close()}>
          <X />
        </button>
        {selected && (
          <>
            <img src={"/" + selected.img + ".avif"} alt={selected.name} />
            <h3>{selected.name}</h3>
            <p>
              {selected.city} · {selected.beds} bedrooms · {selected.baths}{" "}
              bathrooms
            </p>
            <b>{money(selected)}</b>
            <p>
              Sample property. Ask Sorate about similar homes currently
              available.
            </p>
            <Action contact href={fb}>
              Visit Facebook
            </Action>
          </>
        )}
      </dialog>
      <section className="white" id="about">
        <u>about us</u>
        <ScrollReveal baseOpacity={0.38} baseRotation={0} enableBlur={false}>
          A home is more than an address. It’s where you spend your mornings,
          welcome friends and make plans for what comes next.
        </ScrollReveal>
        <p>
          Sorate Properties is an online property magazine based in Bontleng,
          Botswana.
        </p>
        <div id="services">
          {[House, MapPin, KeyRound, Handshake].map((Icon, i) => (
            <div key={i}>
              <Icon />
              <h3>
                {
                  [
                    "Property listings",
                    "Local areas",
                    "Rentals",
                    "List a property",
                  ][i]
                }
              </h3>
              {
                [
                  "Browse homes for sale.",
                  "Compare nearby locations.",
                  "Find a rental within budget.",
                  "Contact Sorate to share your listing.",
                ][i]
              }
            </div>
          ))}
        </div>
      </section>
      <section id="journal">
        <u>property journal</u>
        <h2>
          Before you <em>move</em>
        </h2>
        <FadeContent duration={450}>
          <article>
            <img
              src="/7.avif"
              alt="Double-height living room in Gaborone North"
            />
            <div aria-live="polite">
              <h3>{tips[tip][0]}</h3>
              <p>{tips[tip][1]}</p>
              <button
                aria-label="Previous tip"
                onClick={() => T((tip + 2) % 3)}
              >
                <ChevronLeft />
              </button>{" "}
              <button aria-label="Next tip" onClick={() => T((tip + 1) % 3)}>
                <ChevronRight />
              </button>
            </div>
          </article>
        </FadeContent>
      </section>
      <footer id="contact">
        <u>get in touch</u>
        <ScrollReveal
          baseOpacity={0.32}
          baseRotation={0}
          enableBlur={false}
          containerClassName="footer-reveal"
          wordAnimationEnd="bottom 64%"
        >
          Find your next home with Sorate Properties
        </ScrollReveal>
        <Action href={fb}>Contact on Facebook</Action>
        <AnimatedContent distance={26} duration={0.65}>
          <aside>
            <Brand />
            <a href="#properties">Properties</a>
            <a href="#locations">Locations</a>
            <a href="#about">About Us</a>
            <a href="#journal">Journal</a>
          </aside>
        </AnimatedContent>
        <strong>
          <GradientText
            colors={["#ffffff55", "#ffffffbb", "#ffffff55"]}
            animationSpeed={9}
          >
            SORATE
          </GradientText>
        </strong>
      </footer>
    </main>
  );
}
