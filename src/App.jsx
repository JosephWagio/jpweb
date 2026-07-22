import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  List,
  X,
} from "@phosphor-icons/react";
import Logo from "./assets/Logo.webp";
import HeroOperations from "./assets/hero-operations-cockpit-v2.webp";
import HeroOperationsSmall from "./assets/hero-operations-cockpit-640.webp";
import ConnectedSystems from "./assets/capability-connected-systems-v2.webp";
import AutomationVisual from "./assets/capability-automation-v2.webp";
import ReportingVisual from "./assets/capability-reporting-v2.webp";
import HandoffVisual from "./assets/capability-handoff-v2.webp";
import UnderstandVisual from "./assets/process-understand-v2.webp";
import PrioritizeVisual from "./assets/process-prioritize-v2.webp";
import BuildVisual from "./assets/process-build-v2.webp";
import "./App.css";

const capabilities = [
  { name: "Frictionless systems", description: "Website, CRM, payments and operations move through one deliberate flow.", metric: "4 systems", detail: "connected", image: ConnectedSystems, alt: "Website, customer, payment and operations modules connected to a central system" },
  { name: "Elastic workflows", description: "Automations handle repeat work while your team keeps control of exceptions.", metric: "14", detail: "active flows", image: AutomationVisual, alt: "Automated tasks moving around a controlled workflow loop" },
  { name: "Live telemetry", description: "See leads, payments and operational signals without chasing updates.", metric: "Live", detail: "reporting", image: ReportingVisual, alt: "Live operational reporting console with charts and status indicators" },
  { name: "Fortified handoffs", description: "Every important task has context, ownership and a visible next action.", metric: "38%", detail: "less admin", image: HandoffVisual, alt: "A protected task moving between two connected workstations" },
];

const process = [
  { title: "Understand the workflow", text: "Trace how customers, information and work move through the business today.", image: UnderstandVisual, alt: "Workflow route map being inspected for bottlenecks" },
  { title: "Choose the first move", text: "Find the connection that will remove the most friction first.", image: PrioritizeVisual, alt: "One priority route selected from three possible system paths" },
  { title: "Build in visible stages", text: "Review working milestones before the next part moves forward.", image: BuildVisual, alt: "Three connected system modules completed in visible stages" },
];

const testimonials = [
  { quote: "Client onboarding now takes hours instead of days. Our team can focus on the advisory work clients value.", name: "Tunde Adebayo", role: "Financial advisory lead" },
  { quote: "Every lead has an owner and a next action. Nothing disappears between marketing and sales anymore.", name: "Seyi Adeyemi", role: "Operations director" },
  { quote: "We can see what needs attention without calling three people for an update. The working day feels much calmer.", name: "Ibrahim Musa", role: "Logistics manager" },
];

const manifesto = "Good software creates calm. Information arrives where it belongs, routine work moves on its own and your team stays focused on the decisions that matter.";

function App() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProcess, setActiveProcess] = useState(0);
  const [activeQuote, setActiveQuote] = useState(0);

  useEffect(() => {
    let context;
    let frame;
    let cancelled = false;

    const setupMotion = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      frame = window.requestAnimationFrame(() => {
      context = gsap.context(() => {
        const motion = gsap.matchMedia();
        motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".hero-panel", {
        yPercent: -4,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 },
      });

      gsap.fromTo(".manifesto-word", { opacity: 0.1 }, {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: { trigger: ".manifesto", start: "top 72%", end: "bottom 72%", scrub: 1 },
      });

      gsap.utils.toArray(".scroll-reveal").forEach((element) => {
        gsap.fromTo(element, { y: 64, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        });
      });

      gsap.fromTo(".capability", { y: 70, opacity: 0, scale: 0.96 }, {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.12,
        duration: 1.15,
        ease: "power4.out",
        scrollTrigger: { trigger: ".capability-grid", start: "top 82%", once: true },
      });

      gsap.fromTo(".process-accordion button", { y: 70, opacity: 0 }, {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 1.15,
        ease: "power4.out",
        scrollTrigger: { trigger: ".process-accordion", start: "top 84%", once: true },
      });

      gsap.fromTo(".contact > *", { y: 34, opacity: 0 }, {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: ".contact", start: "top 82%", once: true },
      });

      gsap.fromTo(".footer__main > *", { y: 32, opacity: 0 }, {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".footer", start: "top 90%", once: true },
      });
        });
        return () => motion.revert();
      }, root);
      });
    };

    if (document.readyState === "complete") setupMotion();
    else window.addEventListener("load", setupMotion, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", setupMotion);
      window.cancelAnimationFrame(frame);
      context?.revert();
    };
  }, []);

  const changeQuote = (direction) => setActiveQuote((current) => (current + direction + testimonials.length) % testimonials.length);

  return <div className="site" ref={root}>
    <div className="ambient ambient--one" aria-hidden="true" />
    <div className="ambient ambient--two" aria-hidden="true" />

    <nav className="nav" aria-label="Primary navigation">
      <a className="brand" href="#top" aria-label="JP Web home"><img src={Logo} alt="" width="96" height="96" /><span>JP WEB</span></a>
      <div className={`nav-links ${menuOpen ? "is-open" : ""}`}><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#process" onClick={() => setMenuOpen(false)}>Process</a><a href="#proof" onClick={() => setMenuOpen(false)}>Results</a></div>
      <a className="button button--compact" href="https://tally.so/r/w2G5Qj" target="_blank" rel="noreferrer">Book a call <span><ArrowUpRight weight="light" /></span></a>
      <button className="menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X weight="light" aria-hidden="true" /> : <List weight="light" aria-hidden="true" />}</button>
    </nav>

    <main id="top">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-reveal">Connected systems for growing businesses</p>
          <h1 className="hero-reveal">One clear system. Less business chaos.</h1>
          <p className="hero-intro hero-reveal">We connect your website, payments, CRM and operations so your team can move faster without losing control.</p>
          <div className="hero-actions hero-reveal"><a className="button" href="#contact">Start a conversation <span><ArrowUpRight weight="light" /></span></a><a className="text-link" href="#services">See how it works</a></div>
        </div>
        <div className="hero-panel bezel"><div className="hero-art"><picture><source media="(max-width: 900px)" srcSet={HeroOperationsSmall} /><img src={HeroOperations} alt="Connected customer, payment and workflow modules arranged around one central operations cockpit" width="894" height="800" fetchPriority="high" decoding="sync" /></picture></div></div>
      </header>

      <section className="manifesto" aria-label="Our approach"><p>{manifesto.split(" ").map((word, index) => <span className="manifesto-word" key={`${word}-${index}`}>{word} </span>)}</p></section>

      <section className="section" id="services">
        <div className="section-heading scroll-reveal"><div><p className="eyebrow">What changes</p><h2>Built around how your business works.</h2></div><p>Four connected capabilities replace scattered tools and manual handoffs.</p></div>
        <div className="capability-grid">
          {capabilities.map((capability, index) => <article className={`capability capability--${index + 1}`} key={capability.name}><div className="capability__meta"><span>{capability.detail}</span><strong>{capability.metric}</strong></div><div className="capability__visual"><img src={capability.image} alt={capability.alt} width="800" height="533" loading="lazy" decoding="async" /></div><div className="capability__copy"><h3>{capability.name}</h3><p>{capability.description}</p></div><a href="#contact" aria-label={`Discuss ${capability.name}`}><ArrowUpRight weight="light" aria-hidden="true" /></a></article>)}
        </div>
      </section>

      <section className="section process" id="process">
        <div className="section-heading scroll-reveal"><div><p className="eyebrow">How the work moves</p><h2>A clear path from problem to progress.</h2></div><p>Each stage gives your team something concrete to review.</p></div>
        <div className="process-accordion scroll-reveal">
          {process.map((step, index) => <button type="button" className={activeProcess === index ? "is-active" : ""} aria-expanded={activeProcess === index} key={step.title} onMouseEnter={() => setActiveProcess(index)} onFocus={() => setActiveProcess(index)} onClick={() => setActiveProcess(index)}><span className="process-index">0{index + 1}</span><div className="process-visual"><img src={step.image} alt={step.alt} width="800" height="533" loading="lazy" decoding="async" /></div><div className="process-copy"><p>{step.text}</p><h3>{step.title}</h3></div></button>)}
        </div>
      </section>

      <section className="section proof" id="proof">
        <div className="proof-heading scroll-reveal"><p className="eyebrow">The practical result</p><h2>Work that feels lighter after launch.</h2><p>Practical improvements your team notices every day.</p></div>
        <div className="quote-shell bezel scroll-reveal" aria-live="polite" aria-atomic="true"><article className="quote" key={activeQuote}><blockquote>“{testimonials[activeQuote].quote}”</blockquote><footer><strong>{testimonials[activeQuote].name}</strong><span>{testimonials[activeQuote].role}</span></footer><div className="quote-controls"><button type="button" onClick={() => changeQuote(-1)} aria-label="Previous testimonial"><ArrowLeft weight="light" aria-hidden="true" /></button><span aria-label={`Testimonial ${activeQuote + 1} of ${testimonials.length}`}>{activeQuote + 1} / {testimonials.length}</span><button type="button" onClick={() => changeQuote(1)} aria-label="Next testimonial"><ArrowRight weight="light" aria-hidden="true" /></button></div></article></div>
      </section>

      <section className="contact" id="contact"><div><h2>Make the business easier to run.</h2><p>Tell us what feels slow, scattered or hard to see.</p></div><a className="button button--light" href="https://tally.so/r/w2G5Qj" target="_blank" rel="noreferrer">Book a call <span><ArrowUpRight weight="light" /></span></a></section>
    </main>

    <footer className="footer">
      <div className="footer__main">
        <div className="footer__brand-block">
          <a className="brand brand--footer" href="#top"><img src={Logo} alt="" width="96" height="96" loading="lazy" decoding="async" /><span>JP WEB</span></a>
          <p>Connected digital systems that make growing businesses easier to run.</p>
        </div>
        <nav className="footer__column" aria-label="Footer navigation">
          <span>Explore</span>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#proof">Results</a>
        </nav>
        <div className="footer__column">
          <span>Start a conversation</span>
          <a href="mailto:jpweb2025@gmail.com">jpweb2025@gmail.com</a>
          <a href="https://wa.me/2349023843604?text=Hi%20JPWeb%2C%20I'm%20interested%20in%20your%20services." target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="https://tally.so/r/w2G5Qj" target="_blank" rel="noreferrer">Book a call <ArrowUpRight weight="light" /></a>
        </div>
      </div>
      <div className="footer__bottom">
        <span>Based in Nigeria · Working with growing teams</span>
        <span>© 2026 JP Web. All rights reserved.</span>
      </div>
    </footer>
  </div>;
}

export default App;
