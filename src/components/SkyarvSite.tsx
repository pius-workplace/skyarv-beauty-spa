"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock3,
  Menu,
  X,
  Star,
  Sparkles,
  Leaf,
  Flower2,
  HandHeart,
  ShieldCheck,
  Heart,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Quote,
  Home,
  Smartphone,
  Clock,
  Gift,
  Tag,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const waBase = "https://wa.me/254741174251";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Skyarv+Beauty+%26+Spa+White+House+Thome+Thika+Road+Nairobi";

const photos = {
  hero: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2200&q=90",
  heroTreatment:
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=2200&q=90",
  heroRoom:
    "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=2200&q=90",
  room: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85",
  massage:
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85",
  oils: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85",
  candles:
    "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1000&q=85",
  facial:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
  towels:
    "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=85",
};

const nav = [
  ["Home", "#home"],
  ["Experiences", "#experiences"],
  ["Treatments", "#treatments"],
  ["About", "#about"],
  ["Gallery", "#gallery"],
  ["Reviews", "#reviews"],
  ["Contact", "#contact"],
];

type CategoryFilter = "All" | "Massage & Body" | "Skin & Grooming" | "Mobile";

interface TreatmentItem {
  name: string;
  category: Exclude<CategoryFilter, "All">;
  duration: string;
  rateNote: string;
  text: string;
  image: string;
  icon: typeof HandHeart;
}

const treatments: TreatmentItem[] = [
  {
    name: "Therapeutic & Relaxation Massage",
    category: "Massage & Body",
    duration: "60 / 90 mins",
    rateNote: "Ladies & Gentlemen · Ask for rates",
    text: "A considered pause from the everyday, tailored to release tension and restore calm.",
    image: photos.massage,
    icon: HandHeart,
  },
  {
    name: "Aromatherapy",
    category: "Massage & Body",
    duration: "60 mins",
    rateNote: "Essential oils · Ask for rates",
    text: "A calming sensory experience designed around fragrant oils and personal wellbeing.",
    image: photos.oils,
    icon: Flower2,
  },
  {
    name: "Body Scrubs",
    category: "Skin & Grooming",
    duration: "45 / 60 mins",
    rateNote: "Exfoliating polish · Ask for rates",
    text: "A refreshing exfoliation experience and dedicated time to leave skin smooth and renewed.",
    image: photos.towels,
    icon: Sparkles,
  },
  {
    name: "Waxing & Beauty Care",
    category: "Skin & Grooming",
    duration: "30–60 mins",
    rateNote: "In-spa care · Ask for rates",
    text: "Personal grooming and beauty care in a clean, welcoming spa environment.",
    image: photos.facial,
    icon: Leaf,
  },
  {
    name: "Mobile Massage",
    category: "Mobile",
    duration: "60 / 90 mins",
    rateNote: "Home or agreed spot · Location-based",
    text: "Enjoy the convenience of a massage session at home or another location agreed with the team.",
    image: photos.room,
    icon: Home,
  },
];

const reviewHighlights = [
  {
    author: "Christine Nyawira",
    focus: "Ambience & Value",
    summary:
      "Praised the classy ambience, professional staff and reasonable prices.",
  },
  {
    author: "Maureen Onani",
    focus: "Cleanliness & Aromatherapy",
    summary:
      "Highlighted the clean, secure environment and aromatherapy experience.",
  },
  {
    author: "Ann Peggy Ashira",
    focus: "Mobile Convenience",
    summary: "Appreciated the convenience of mobile services.",
  },
];

const faqs = [
  [
    "Where is Skyarv Beauty & Spa located?",
    "You can find us at White House, Thome, along Thika Road in Nairobi. Use the directions link in the contact section to plan your visit.",
  ],
  [
    "Do you offer mobile massage?",
    "Yes. Mobile massage services are available at home or another agreed location. Contact the team on WhatsApp to discuss your preferred location.",
  ],
  [
    "Do you serve both ladies and gentlemen?",
    "Yes. The business offers massage services for both ladies and gentlemen.",
  ],
  [
    "How can I book an appointment?",
    "Send an enquiry through the booking form or contact the team directly by phone or WhatsApp. Your appointment is confirmed directly with Skyarv.",
  ],
  [
    "Are you open 24 hours?",
    "The business listing supplied for this website preview shows Skyarv as open 24 hours. Please contact the team to confirm appointment arrangements.",
  ],
  [
    "How do I enquire about treatment prices?",
    "Prices are best confirmed directly with the team. Use the WhatsApp booking form or call +254 741 174251.",
  ],
  [
    "Can I request an appointment at my preferred time?",
    "You can request your preferred date and time. The team will confirm availability directly with you.",
  ],
];

function buildWhatsAppUrl(message: string) {
  return `${waBase}?text=${encodeURIComponent(message)}`;
}

function getLocalTodayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().split("T")[0];
}

function WhatsAppLink({
  children,
  className = "",
  message,
}: {
  children: ReactNode;
  className?: string;
  message?: string;
}) {
  const href = message ? buildWhatsAppUrl(message) : waBase;
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function SkyarvSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedReview, setSelectedReview] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Therapeutic & Relaxation Massage",
    type: "In Spa",
    date: "",
    time: "",
    location: "",
    message: "",
  });

  const minDate = useMemo(() => getLocalTodayIso(), []);

  const visibleTreatments = useMemo(() => {
    if (activeCategory === "All") return treatments;
    return treatments.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;
    const interval = window.setInterval(
      () => setHeroSlide((current) => (current + 1) % 3),
      5500,
    );
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const update = (key: keyof typeof form, value: string) => {
    setSubmitted(false);
    setForm((current) => ({ ...current, [key]: value }));
  };

  const selectTreatmentForBooking = (item: TreatmentItem) => {
    setSubmitted(false);
    setForm((current) => ({
      ...current,
      service: item.name,
      type: item.category === "Mobile" ? "Mobile" : "In Spa",
    }));
  };

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lines = [
      "Hello Skyarv Beauty & Spa, I would like to enquire about an appointment.",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Preferred service: ${form.service}`,
      `Experience: ${form.type}`,
      `Preferred date: ${form.date}`,
      `Preferred time: ${form.time}`,
      ...(form.type === "Mobile" && form.location.trim()
        ? [`Mobile location: ${form.location.trim()}`]
        : []),
      ...(form.message.trim()
        ? [`Additional message: ${form.message.trim()}`]
        : []),
      "",
      "Please confirm availability and appointment details. Thank you.",
    ];
    setSubmitted(true);
    window.open(
      buildWhatsAppUrl(lines.join("\n")),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a
          className="brand"
          href="#home"
          aria-label="Skyarv Beauty and Spa home"
        >
          <span className="brand-mark">
            <Flower2 size={24} strokeWidth={1.35} />
          </span>
          <span className="brand-copy">
            <strong>SKYARV</strong>
            <small>BEAUTY &amp; SPA</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-book" href="#booking">
          Book Appointment <CalendarDays size={15} />
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="mobile-menu-top">
              <span>Explore Skyarv</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <X />
              </button>
            </div>
            {nav.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="mobile-book"
              href="#booking"
              onClick={() => setMenuOpen(false)}
            >
              Book an appointment <CalendarDays size={17} />
            </a>
            <p>Relaxation, Made Personal.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section className="hero" id="home">
          <div
            className="hero-image hero-carousel"
            aria-roledescription="carousel"
            aria-label="Spa and wellness photography"
          >
            {[photos.hero, photos.heroTreatment, photos.heroRoom].map(
              (src, index) => (
                <div
                  className={`hero-slide ${heroSlide === index ? "is-active" : ""}`}
                  key={src}
                  aria-hidden={heroSlide !== index}
                >
                  <Image
                    src={src}
                    alt={
                      [
                        "Peaceful spa environment with warm natural details",
                        "Relaxing massage treatment in a spa setting",
                        "Calm and welcoming spa treatment room",
                      ][index]
                    }
                    fill
                    priority={index === 0}
                    sizes="100vw"
                  />
                </div>
              ),
            )}
            <div
              className="hero-carousel-dots"
              role="group"
              aria-label="Choose hero image"
            >
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show hero image ${index + 1}`}
                  aria-pressed={heroSlide === index}
                  onClick={() => setHeroSlide(index)}
                  className={heroSlide === index ? "active" : ""}
                />
              ))}
            </div>
          </div>
          <div className="hero-shade" />
          <div className="hero-content">
            <motion.div
              className="eyebrow hero-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              RELAXATION, MADE PERSONAL
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.8 }}
            >
              Make space
              <br />
              <em>for you.</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48 }}
            >
              Exceptional relaxation and wellness experiences, thoughtfully
              delivered at our Thome spa or wherever you feel most comfortable.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              <a className="hero-book-circle" href="#booking">
                <span>Book Your</span>
                <strong>Experience</strong>
                <CalendarDays size={19} />
              </a>
              <a className="button button-sage hero-explore" href="#treatments">
                Explore Treatments
              </a>
            </motion.div>
            <motion.div
              className="hero-proof"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
            >
              <div className="proof-rating">
                <span className="stars">
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                </span>
                <strong>5.0</strong>
                <small>Google rating · 72 reviews</small>
              </div>
              <span className="proof-divider" />
              <div>
                <strong>In Spa &amp; Mobile</strong>
                <small>Wellness experiences</small>
              </div>
              <span className="proof-divider" />
              <div>
                <strong>Thome, Nairobi</strong>
                <small>Thika Road</small>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="intro-band">
          <div className="intro-band-inner">
            <span className="eyebrow dark-eyebrow">
              RELAXATION, MADE PERSONAL
            </span>
            <p>
              Your Space to Pause.
              <br />
              <em>Your Time to Rejuvenate.</em>
            </p>
            <span className="intro-mark">
              <Flower2 size={35} strokeWidth={1} />
            </span>
          </div>
        </section>

        <section className="section experience-section" id="experiences">
          <div className="section-heading">
            <Reveal>
              <span className="eyebrow">THE SKYARV EXPERIENCE</span>
              <h2>
                Wellness that meets
                <br />
                <em>you where you are.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p>
                Discover a more personal approach to relaxation. Whether you
                visit us in Thome or prefer the ease of a mobile session, your
                time to unwind begins here.
              </p>
            </Reveal>
          </div>
          <div className="experience-grid">
            <Reveal className="experience-card in-spa">
              <div className="experience-photo">
                <Image
                  src={photos.room}
                  alt="Calm spa room prepared for a relaxing treatment"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className="experience-overlay" />
              <div className="experience-content">
                <span className="eyebrow light-eyebrow">
                  THE IN-SPA EXPERIENCE
                </span>
                <h3>
                  A softer place
                  <br />
                  to land.
                </h3>
                <p>
                  Step away from the pace of the day and enjoy a peaceful visit
                  to Skyarv at White House, Thome.
                </p>
                <a href="#contact" className="experience-link">
                  Visit Our Spa{" "}
                  <span>
                    <MapPin size={15} />
                  </span>
                </a>
              </div>
            </Reveal>
            <Reveal className="experience-card mobile-experience" delay={0.13}>
              <div className="experience-photo">
                <Image
                  src={photos.massage}
                  alt="A relaxing massage treatment in a spa setting"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className="experience-overlay" />
              <div className="experience-content">
                <span className="eyebrow light-eyebrow">
                  THE MOBILE EXPERIENCE
                </span>
                <h3>
                  Restore, in
                  <br />
                  <em>your own space.</em>
                </h3>
                <p>
                  Enjoy the convenience of a mobile massage at home or another
                  location agreed with the team.
                </p>
                <WhatsAppLink
                  className="experience-link"
                  message="Hello Skyarv Beauty & Spa, I would like to request a mobile wellness session."
                >
                  Request a Mobile Session{" "}
                  <span>
                    <FaWhatsapp size={16} />
                  </span>
                </WhatsAppLink>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="treatments-section section" id="treatments">
          <div className="section-heading treatments-heading">
            <Reveal>
              <span className="eyebrow">A MOMENT FOR EVERY YOU</span>
              <h2>
                Explore our
                <br />
                <em>treatments.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p>
                Thoughtful ways to pause, refresh and reconnect with yourself.
                Get in touch with our team for details and current pricing.
              </p>
              <a href="#booking" className="text-link">
                Enquire about a treatment
              </a>
            </Reveal>
          </div>

          <div
            className="treatment-filters"
            role="tablist"
            aria-label="Filter treatments by category"
          >
            {(
              [
                "All",
                "Massage & Body",
                "Skin & Grooming",
                "Mobile",
              ] as CategoryFilter[]
            ).map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={activeCategory === category ? "is-active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="treatment-grid">
            {visibleTreatments.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.name}
                  className={`treatment-card treatment-card-${i}`}
                  delay={i * 0.06}
                >
                  <div className="treatment-image">
                    <Image
                      src={item.image}
                      alt={`${item.name} spa experience`}
                      fill
                      sizes="(max-width: 760px) 100vw, 33vw"
                    />
                  </div>
                  <div className="treatment-info">
                    <div className="treatment-icon">
                      <Icon size={19} strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="treatment-meta">
                        <span>
                          <Clock size={13} /> {item.duration}
                        </span>
                        <span>{item.rateNote}</span>
                      </div>
                      <h3>{item.name}</h3>
                      <p>{item.text}</p>
                      <a
                        href="#booking"
                        onClick={() => selectTreatmentForBooking(item)}
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="signature-section" id="about">
          <div className="signature-image">
            <Image
              src={photos.candles}
              alt="Warm candlelit spa details creating a peaceful atmosphere"
              fill
              sizes="50vw"
            />
            <div className="signature-detail">
              <Image
                src={photos.oils}
                alt="Spa oils and wellness details"
                fill
                sizes="(max-width: 760px) 45vw, 20vw"
              />
            </div>
          </div>
          <div className="signature-copy">
            <Reveal>
              <span className="eyebrow">A LITTLE SPACE TO BREATHE</span>
              <h2>
                Leave the outside
                <br />
                <em>world behind.</em>
              </h2>
              <p>
                Life moves quickly. At Skyarv, we believe it matters to make
                room for stillness. Enjoy a welcoming environment, a considered
                experience and time that belongs to you.
              </p>
              <p>
                Find us at White House, Thome, or ask about bringing a mobile
                session to a place that feels right for you.
              </p>
              <a href="#booking" className="button button-dark">
                Find Your Moment <CalendarDays size={16} />
              </a>
            </Reveal>
          </div>
        </section>

        <section className="reasons-section section">
          <div className="reasons-top">
            <Reveal>
              <span className="eyebrow">WHY CHOOSE SKYARV</span>
              <h2>
                Feel at ease.
                <br />
                <em>From the start.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                We want every visit and every enquiry to feel welcoming. The
                themes clients have shared reflect the things that matter in a
                wellness experience.
              </p>
            </Reveal>
          </div>
          <div className="reasons-grid">
            <Reveal className="reason-item">
              <span className="reason-icon">
                <Sparkles />
              </span>
              <h3>A welcoming atmosphere</h3>
              <p>
                A calm and comfortable environment to take a moment for
                yourself.
              </p>
            </Reveal>
            <Reveal className="reason-item" delay={0.08}>
              <span className="reason-icon">
                <ShieldCheck />
              </span>
              <h3>Privacy and comfort</h3>
              <p>
                Client feedback highlights a clean, secure and comfortable
                setting.
              </p>
            </Reveal>
            <Reveal className="reason-item" delay={0.16}>
              <span className="reason-icon">
                <Heart />
              </span>
              <h3>Personal attention</h3>
              <p>
                Friendly service and a personal approach are part of the
                experience.
              </p>
            </Reveal>
            <Reveal className="reason-item" delay={0.24}>
              <span className="reason-icon">
                <Smartphone />
              </span>
              <h3>Convenience that fits</h3>
              <p>
                Choose an in spa visit or enquire about mobile massage services.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="gallery-section section" id="gallery">
          <div className="section-heading">
            <Reveal>
              <span className="eyebrow">A CLOSER LOOK</span>
              <h2>
                Moments of
                <br />
                <em>wellbeing.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                A visual impression of the calm, care and details that shape a
                spa experience. These are illustrative wellness photographs, not
                verified photographs of Skyarv&apos;s premises.
              </p>
            </Reveal>
          </div>
          <div className="gallery-grid">
            <div className="gallery-photo gallery-tall">
              <Image
                src={photos.room}
                alt="Spa treatment room with soft neutral tones"
                fill
                sizes="(max-width: 760px) 100vw, 40vw"
              />
            </div>
            <div className="gallery-photo">
              <Image
                src={photos.massage}
                alt="Massage treatment in a peaceful spa setting"
                fill
                sizes="(max-width: 760px) 50vw, 25vw"
              />
            </div>
            <div className="gallery-photo">
              <Image
                src={photos.oils}
                alt="Wellness oils and spa treatment details"
                fill
                sizes="(max-width: 760px) 50vw, 25vw"
              />
            </div>
            <div className="gallery-photo">
              <Image
                src={photos.towels}
                alt="Fresh folded spa towels"
                fill
                sizes="(max-width: 760px) 50vw, 25vw"
              />
            </div>
            <div className="gallery-photo">
              <Image
                src={photos.candles}
                alt="Warm candlelit wellness setting"
                fill
                sizes="(max-width: 760px) 50vw, 25vw"
              />
            </div>
          </div>
        </section>

        <section className="gift-offer-section">
          <div className="gift-panel">
            <div className="gift-image">
              <Image
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1400&q=85"
                alt="Thoughtfully wrapped gift with neutral styling"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
            <div className="gift-copy">
              <span className="eyebrow">
                <Gift size={14} /> A THOUGHTFUL GESTURE
              </span>
              <h2>
                Give someone
                <br />
                <em>time for themselves.</em>
              </h2>
              <p>
                Thinking of gifting a wellness experience? Contact Skyarv to ask
                about gift voucher availability and arrangements.
              </p>
              <a
                className="button button-dark"
                href={buildWhatsAppUrl(
                  "Hello Skyarv Beauty & Spa, I would like to enquire about gift vouchers.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                Enquire About Gift Vouchers <FaWhatsapp size={17} />
              </a>
            </div>
          </div>
          <div className="offer-panel">
            <div>
              <span className="eyebrow light-eyebrow">
                <Tag size={14} /> SOMETHING TO LOOK FORWARD TO
              </span>
              <h2>
                Make room for
                <br />
                <em>a little more you.</em>
              </h2>
              <p>
                Ask the team about current offers, treatment options and ways to
                plan your next visit. Any available promotions and terms will be
                confirmed directly by Skyarv.
              </p>
              <a
                className="button button-light"
                href={buildWhatsAppUrl(
                  "Hello Skyarv Beauty & Spa, could you please share any current special offers?",
                )}
                target="_blank"
                rel="noreferrer"
              >
                Ask About Current Offers <FaWhatsapp size={17} />
              </a>
            </div>
            <div className="offer-image">
              <Image
                src={photos.candles}
                alt="Calm spa setting with soft candlelight"
                fill
                sizes="(max-width: 760px) 100vw, 42vw"
              />
            </div>
          </div>
        </section>

        <section className="review-section" id="reviews">
          <div className="review-backdrop">
            <Image src={photos.hero} alt="" fill sizes="100vw" />
          </div>
          <div className="review-content">
            <Reveal>
              <span className="eyebrow light-eyebrow">
                KIND WORDS, REAL EXPERIENCES
              </span>
              <div className="rating-large">
                5.0{" "}
                <span className="stars">
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                </span>
              </div>
              <p className="review-count">Google rating · 72 reviews</p>
              <h2>
                A good experience
                <br />
                <em>is worth sharing.</em>
              </h2>
              <p className="review-intro">
                Clients have shared kind words about the ambience, service,
                massage experiences and the convenience of mobile sessions.
              </p>
            </Reveal>

            <div
              className="review-tabs"
              role="tablist"
              aria-label="Client review highlights"
            >
              {reviewHighlights.map((item, idx) => (
                <button
                  key={item.author}
                  type="button"
                  role="tab"
                  aria-selected={selectedReview === idx}
                  className={selectedReview === idx ? "is-active" : ""}
                  onClick={() => setSelectedReview(idx)}
                >
                  {item.author} · <span>{item.focus}</span>
                </button>
              ))}
            </div>

            <div className="review-quotes">
              {reviewHighlights.map((item, idx) => (
                <Reveal
                  key={item.author}
                  className={`quote-card ${selectedReview === idx ? "is-featured" : ""}`}
                  delay={idx * 0.1}
                >
                  <Quote size={21} />
                  <p>{item.summary}</p>
                  <strong>{item.author}</strong>
                  <small>Google review highlight · {item.focus}</small>
                </Reveal>
              ))}
            </div>
            <p className="review-note">
              Highlights are paraphrased from the supplied research, not
              verbatim quotations.
            </p>
          </div>
        </section>

        <section className="booking-section section" id="booking">
          <div className="booking-intro">
            <Reveal>
              <span className="eyebrow">YOUR TIME, YOUR WAY</span>
              <h2>
                Let&apos;s make room
                <br />
                <em>for you.</em>
              </h2>
              <p>
                Tell us a little about the experience you have in mind. Your
                enquiry will open in WhatsApp so our team can confirm the
                details with you.
              </p>
              <div className="booking-contact">
                <div>
                  <span>
                    <Phone size={17} />
                  </span>
                  <p>
                    <small>Call us</small>
                    <a href="tel:+254741174251">+254 741 174251</a>
                  </p>
                </div>
                <div>
                  <span>
                    <FaWhatsapp size={18} />
                  </span>
                  <p>
                    <small>WhatsApp</small>
                    <a href={waBase} target="_blank" rel="noreferrer">
                      Chat with our team
                    </a>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal className="booking-form-wrap" delay={0.1}>
            <form className="booking-form" onSubmit={submitBooking}>
              <div className="form-heading">
                <span className="eyebrow">APPOINTMENT ENQUIRY</span>
                <h3>Start with a hello.</h3>
                <p>Share your preferences and we&apos;ll take it from there.</p>
              </div>
              <div className="form-row">
                <label>
                  Full name
                  <input
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>
                <label>
                  Phone number
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="e.g. 0741 174251 or +254..."
                    autoComplete="tel"
                  />
                </label>
              </div>
              <label>
                Preferred service
                <select
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                >
                  {treatments.map((t) => (
                    <option key={t.name}>{t.name}</option>
                  ))}
                </select>
              </label>
              <fieldset>
                <legend>How would you like to enjoy Skyarv?</legend>
                <div className="radio-options">
                  <label className={form.type === "In Spa" ? "selected" : ""}>
                    <input
                      type="radio"
                      name="type"
                      value="In Spa"
                      checked={form.type === "In Spa"}
                      onChange={(e) => update("type", e.target.value)}
                    />
                    <span>
                      <Flower2 size={17} /> In Spa
                    </span>
                  </label>
                  <label className={form.type === "Mobile" ? "selected" : ""}>
                    <input
                      type="radio"
                      name="type"
                      value="Mobile"
                      checked={form.type === "Mobile"}
                      onChange={(e) => update("type", e.target.value)}
                    />
                    <span>
                      <Home size={17} /> Mobile
                    </span>
                  </label>
                </div>
              </fieldset>
              <div className="form-row">
                <label>
                  Preferred date
                  <input
                    required
                    type="date"
                    min={minDate}
                    value={form.date}
                    onChange={(e) => update("date", e.target.value)}
                  />
                </label>
                <label>
                  Preferred time
                  <input
                    required
                    type="time"
                    value={form.time}
                    onChange={(e) => update("time", e.target.value)}
                  />
                </label>
              </div>
              {form.type === "Mobile" && (
                <label>
                  Preferred location
                  <input
                    required
                    value={form.location}
                    onChange={(e) => update("location", e.target.value)}
                    placeholder="Where would you like the session?"
                  />
                </label>
              )}
              <label>
                Anything else you&apos;d like us to know{" "}
                <span className="optional">Optional</span>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Share any additional details"
                />
              </label>
              <button type="submit" className="button button-dark form-submit">
                Send Enquiry on WhatsApp <FaWhatsapp size={17} />
              </button>
              {submitted && (
                <p className="form-success">
                  <CheckCircle2 size={16} /> Your WhatsApp enquiry is ready.
                  Please send the message to reach our team.
                </p>
              )}
              <p className="form-disclaimer">
                Appointments are confirmed directly with Skyarv. Submitting this
                form does not confirm availability.
              </p>
            </form>
          </Reveal>
        </section>

        <section className="faq-section section">
          <div className="faq-intro">
            <Reveal>
              <span className="eyebrow">A FEW HELPFUL DETAILS</span>
              <h2>
                Good to
                <br />
                <em>know.</em>
              </h2>
              <p>Have another question? Our team is happy to help.</p>
              <WhatsAppLink
                className="text-link"
                message="Hello Skyarv Beauty & Spa, I have a question about your services."
              >
                Ask us on WhatsApp <FaWhatsapp size={16} />
              </WhatsAppLink>
            </Reveal>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], i) => (
              <Reveal key={question} delay={i * 0.025}>
                <div
                  className={`faq-item ${activeFaq === i ? "faq-active" : ""}`}
                >
                  <button
                    type="button"
                    aria-expanded={activeFaq === i}
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  >
                    <span>{question}</span>
                    <ChevronDown size={19} />
                  </button>
                  <AnimatePresence initial={false}>
                    {activeFaq === i && (
                      <motion.div
                        className="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p>{answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-image">
            <Image
              src={photos.towels}
              alt="Soft spa linens and a calm treatment setting"
              fill
              sizes="100vw"
            />
          </div>
          <div className="closing-overlay" />
          <Reveal className="closing-content">
            <span className="eyebrow light-eyebrow">
              A MOMENT THAT IS YOURS
            </span>
            <h2>
              Your next moment
              <br />
              of relaxation <em>starts here.</em>
            </h2>
            <p>
              Visit us at Thome or enjoy the convenience of a mobile session.
              Make time for yourself with Skyarv.
            </p>
            <a href="#booking" className="button button-light">
              Book Your Experience <CalendarDays size={16} />
            </a>
          </Reveal>
        </section>

        <section className="contact-section section" id="contact">
          <div className="contact-heading">
            <Reveal>
              <span className="eyebrow">COME FIND YOUR CALM</span>
              <h2>
                We&apos;d love to
                <br />
                <em>welcome you.</em>
              </h2>
            </Reveal>
          </div>
          <div className="contact-details">
            <Reveal className="contact-card">
              <span className="contact-icon">
                <MapPin />
              </span>
              <small>VISIT THE SPA</small>
              <h3>Skyarv Beauty &amp; Spa</h3>
              <p>
                White House, Thome,
                <br />
                Thika Road, Nairobi, Kenya
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-action"
              >
                Get directions <MapPin size={15} />
              </a>
            </Reveal>
            <Reveal className="contact-card" delay={0.08}>
              <span className="contact-icon">
                <Phone />
              </span>
              <small>CALL THE TEAM</small>
              <h3>Let&apos;s talk.</h3>
              <p>
                For appointments, service enquiries
                <br />
                and more information.
              </p>
              <a href="tel:+254741174251" className="contact-action">
                +254 741 174251 <Phone size={15} />
              </a>
            </Reveal>
            <Reveal className="contact-card" delay={0.16}>
              <span className="contact-icon">
                <Clock3 />
              </span>
              <small>LISTED AVAILABILITY</small>
              <h3>Open 24 hours</h3>
              <p>
                As shown on the supplied business listing. Please contact the
                team to confirm appointment arrangements.
              </p>
              <a
                href={waBase}
                target="_blank"
                rel="noreferrer"
                className="contact-action"
              >
                Confirm with Skyarv <FaWhatsapp size={16} />
              </a>
            </Reveal>
          </div>
          <div className="map-panel">
            <div className="map-copy">
              <span className="eyebrow">FIND US IN THOME</span>
              <h3>
                A little closer
                <br />
                <em>to your moment.</em>
              </h3>
              <p>White House, Thome, Thika Road, Nairobi.</p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-dark"
              >
                Open Google Maps <MapPin size={15} />
              </a>
            </div>
            <div className="map-frame">
              <iframe
                title="Map showing Skyarv Beauty and Spa near Thome, Nairobi"
                src="https://maps.google.com/maps?q=White%20House%20Thome%20Thika%20Road%20Nairobi&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand footer-logo" href="#home">
              <span className="brand-mark">
                <Flower2 size={24} strokeWidth={1.35} />
              </span>
              <span className="brand-copy">
                <strong>SKYARV</strong>
                <small>BEAUTY &amp; SPA</small>
              </span>
            </a>
            <p>
              Your space to pause. Your time to rejuvenate. Discover in spa and
              mobile wellness experiences with Skyarv.
            </p>
            <span className="footer-tagline">RELAXATION, MADE PERSONAL</span>
          </div>
          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#experiences">Experiences</a>
            <a href="#treatments">Treatments</a>
            <a href="#about">About Skyarv</a>
            <a href="#reviews">Client Reviews</a>
            <a href="#booking">Book an Appointment</a>
          </div>
          <div className="footer-links">
            <h4>Get in touch</h4>
            <a href="tel:+254741174251">
              <Phone size={15} /> +254 741 174251
            </a>
            <a href={waBase} target="_blank" rel="noreferrer">
              <FaWhatsapp size={16} /> WhatsApp
            </a>
            <a href={mapsUrl} target="_blank" rel="noreferrer">
              <MapPin size={15} /> White House, Thome, Nairobi
            </a>
            <a href="#contact">
              <Clock3 size={15} /> Listed open 24 hours
            </a>
          </div>
          <div className="footer-social">
            <h4>Stay connected</h4>
            <p>Have a question or ready to make time for yourself?</p>
            <WhatsAppLink className="footer-whatsapp">
              <FaWhatsapp size={18} /> Chat with Skyarv
            </WhatsAppLink>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Skyarv Beauty &amp; Spa. All rights
            reserved.
          </span>
          <span>
            Website concept designed by <strong>Tavoreli Tech</strong>
          </span>
          <a href="#home">Back to top</a>
        </div>
      </footer>
      <WhatsAppLink className="floating-whatsapp">
        <FaWhatsapp size={29} />
        <span className="sr-only">Chat with Skyarv on WhatsApp</span>
      </WhatsAppLink>
    </>
  );
}
