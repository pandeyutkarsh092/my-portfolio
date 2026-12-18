import { useMemo, useState } from "react";
import "./DemoIdeas.css";

/* ------------------------------------------------------------------
   EDIT: your WhatsApp number (country code, no + or spaces).
   Add, remove or rename ideas freely. The "100+" badge is calculated
   from the real number of ideas below, so it never overstates.
------------------------------------------------------------------- */
const WHATSAPP_NUMBER = "919839370266";

const categories = [
  {
    name: "Food and restaurants",
    ideas: [
      "Pure veg restaurant with online menu",
      "Cafe with QR code menu",
      "Bakery and custom cake orders",
      "Sweet shop with festival orders",
      "Cloud kitchen ordering page",
      "Street food stall with location and menu",
      "Catering service with quote form",
      "Juice and shake bar",
      "Tiffin and home-cooked meal subscription",
      "Ice cream parlour with flavour menu",
    ],
  },
  {
    name: "Salon and beauty",
    ideas: [
      "Hair salon with appointment booking",
      "Bridal makeup artist portfolio",
      "Men's barbershop with price list",
      "Spa and wellness booking",
      "Mehndi artist gallery",
      "Nail studio with design gallery",
      "Skin care clinic with treatments",
      "Tattoo studio gallery and booking",
    ],
  },
  {
    name: "Health and fitness",
    ideas: [
      "Gym with membership plans",
      "Yoga studio with class schedule",
      "Dental clinic with appointment form",
      "Physiotherapy clinic",
      "Diagnostic lab with test booking",
      "Pharmacy with order on WhatsApp",
      "Homeopathy clinic",
      "Personal trainer profile",
      "Dietitian with meal plans",
    ],
  },
  {
    name: "Education and coaching",
    ideas: [
      "Coaching institute with courses and results",
      "Home tuition teacher profile",
      "Music classes with batch timings",
      "Dance academy with gallery",
      "Computer training institute",
      "Spoken English and language classes",
      "Playschool with admission enquiry",
      "Exam test-series platform",
      "Online course seller",
    ],
  },
  {
    name: "Shops and retail",
    ideas: [
      "Clothing boutique catalogue",
      "Mobile phone shop with offers",
      "Jewellery showroom catalogue",
      "Footwear store catalogue",
      "Kirana store with WhatsApp ordering",
      "Gift shop with product gallery",
      "Furniture showroom",
      "Electronics repair shop",
      "Book store with search",
      "Florist with same-day delivery",
    ],
  },
  {
    name: "Home and local services",
    ideas: [
      "Plumber and electrician booking",
      "Home cleaning service",
      "Interior designer portfolio",
      "Painting contractor with quote form",
      "Packers and movers quote page",
      "AC repair and servicing",
      "Pest control service",
      "Carpenter and furniture maker",
      "Laundry and dry cleaning pickup",
      "Tent house and event decoration",
    ],
  },
  {
    name: "Events and weddings",
    ideas: [
      "Wedding photographer portfolio",
      "Digital wedding invitation website",
      "Event planner with packages",
      "DJ and sound service",
      "Banquet hall with availability enquiry",
      "Birthday party decorator",
      "Videographer showreel",
      "Wedding card designer",
    ],
  },
  {
    name: "Vehicles",
    ideas: [
      "Car rental with price list",
      "Driving school with course fees",
      "Bike showroom with models",
      "Car wash and detailing booking",
      "Garage and service centre",
      "Used car dealer listing",
      "Taxi and cab booking",
      "Tyre and battery shop",
    ],
  },
  {
    name: "Property and construction",
    ideas: [
      "Property dealer with listings",
      "Builder project showcase",
      "Architect portfolio",
      "PG and hostel with room details",
      "House rental listing page",
      "Civil contractor portfolio",
      "Co-working space with plans",
    ],
  },
  {
    name: "Professionals",
    ideas: [
      "Lawyer profile with consultation form",
      "CA and tax consultant",
      "Insurance agent profile",
      "Photographer portfolio",
      "Freelance designer portfolio",
      "Astrologer with consultation booking",
      "Digital marketing agency",
      "Content creator link page",
      "Business consultant",
    ],
  },
  {
    name: "Travel and stay",
    ideas: [
      "Hotel with room booking enquiry",
      "Homestay with photo gallery",
      "Travel agency with tour packages",
      "Local tour guide",
      "Resort with activities",
      "Pilgrimage tour planner",
      "Adventure camp booking",
    ],
  },
  {
    name: "Community and local brands",
    ideas: [
      "NGO with donation page",
      "Temple or trust website",
      "Local news portal",
      "Library with member plans",
      "Farm products seller",
      "Handicraft seller",
      "School alumni network",
      "Startup landing page",
    ],
  },
];

const ALL = "All";
const PAGE = 24;

const flat = categories.flatMap((c) => c.ideas.map((name) => ({ name, category: c.name })));
const total = flat.length;
const badge = total >= 100 ? `${Math.floor(total / 10) * 10}+` : String(total);

const waLink = (idea) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Utkarsh, I saw the "${idea}" idea on your website. I'd like a demo for my business.`
  )}`;

export default function DemoIdeas() {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return flat.filter(
      (i) =>
        (category === ALL || i.category === category) &&
        (!q || i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
    );
  }, [category, query]);

  const shown = results.slice(0, visible);
  const hasMore = results.length > visible;

  const pick = (c) => {
    setCategory(c);
    setVisible(PAGE);
  };

  return (
    <section className="di" id="ideas" aria-labelledby="di-heading">
      <div className="di-inner">
        <header className="di-head">
          <p className="di-badge">{badge} website ideas</p>
          <h2 id="di-heading" className="di-heading">
            Not sure what your business needs? <span>Pick an idea.</span>
          </h2>
          <p className="di-lede">
            These are website concepts I can build for local businesses. Choose one, message me on
            WhatsApp, and I'll make a demo for your business before you pay anything.
          </p>
        </header>

        <div className="di-tools">
          <label className="di-search">
            <span className="di-sr">Search ideas</span>
            <input
              type="search"
              placeholder="Search your business, e.g. salon, gym, cafe"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(PAGE);
              }}
            />
          </label>

          <div className="di-chips" role="group" aria-label="Filter by business type">
            {[ALL, ...categories.map((c) => c.name)].map((c) => (
              <button
                key={c}
                type="button"
                className={`di-chip${category === c ? " is-active" : ""}`}
                aria-pressed={category === c}
                onClick={() => pick(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="di-count" aria-live="polite">
          Showing {shown.length} of {results.length} ideas
        </p>

        {results.length === 0 ? (
          <div className="di-empty">
            <p>No idea matches "{query}" yet. Tell me about your business and I'll design one for it.</p>
            <a className="di-btn di-btn--gold" href={waLink("custom idea")} target="_blank" rel="noopener noreferrer">
              Message me on WhatsApp
            </a>
          </div>
        ) : (
          <ul className="di-grid">
            {shown.map((i) => (
              <li key={i.name}>
                <a className="di-card" href={waLink(i.name)} target="_blank" rel="noopener noreferrer">
                  <span className="di-card__cat">{i.category}</span>
                  <span className="di-card__name">{i.name}</span>
                  <span className="di-card__go">Get this demo ↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {hasMore && (
          <div className="di-more">
            <button type="button" className="di-btn" onClick={() => setVisible((v) => v + PAGE)}>
              Show more ideas
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
