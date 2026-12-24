import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, ArrowRight, Menu, X, Globe2, Ship, Plane, Truck, Warehouse,
  FileCheck2, ShieldCheck, Search, Package, Boxes, ClipboardCheck, Handshake,
  MapPinned, Headphones, CheckCircle2, ChevronDown, Anchor, Factory, Sprout,
  Shirt, Cpu, Layers3, PackageCheck, Network, CircleDollarSign, ClipboardList,
  Send, Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Clock3, MoveUpRight
} from 'lucide-react';
import './styles.css';

const services = [
  { icon: Ship, title: 'Sea Freight', desc: 'Ocean freight coordination for full-container and consolidated cargo movements.', tag: 'Ocean' },
  { icon: Plane, title: 'Air Freight', desc: 'Time-conscious air cargo coordination for urgent and high-value consignments.', tag: 'Air' },
  { icon: Truck, title: 'Land Transportation', desc: 'Road transport planning connecting ports, warehouses and final destinations.', tag: 'Road' },
  { icon: Warehouse, title: 'Warehouse & Distribution', desc: 'Storage, inventory handling and distribution coordination across the supply chain.', tag: 'Storage' },
  { icon: FileCheck2, title: 'Customs Clearance', desc: 'Documentation preparation and coordination for customs clearance processes.', tag: 'Trade' }
];

const products = [
  { category: 'Agriculture', icon: Sprout, title: 'Agricultural Products', desc: 'Food commodities, farm produce and agriculture-linked goods.', image: 'photo-1500382017468-9049fed747ef' },
  { category: 'Machinery', icon: Factory, title: 'Industrial Machinery', desc: 'Industrial equipment, components and machinery requirements.', image: 'photo-1581092160607-ee22621dd758' },
  { category: 'Textiles', icon: Shirt, title: 'Textiles & Garments', desc: 'Fabric, apparel, home textiles and garment sourcing.', image: 'photo-1523381210434-271e8be1f52b' },
  { category: 'Electronics', icon: Cpu, title: 'Electronics & Electrical', desc: 'Electronic products, electrical components and accessories.', image: 'photo-1518770660439-4636190af475' },
  { category: 'Materials', icon: Layers3, title: 'Raw Materials', desc: 'Industrial inputs and materials for manufacturing supply chains.', image: 'photo-1518709268805-4e9042af9f23' },
  { category: 'Consumer', icon: Package, title: 'Consumer Goods', desc: 'Everyday products and finished goods for business buyers.', image: 'photo-1512436991641-6745cdb1723f' },
  { category: 'Other', icon: Boxes, title: 'Other Categories', desc: 'Discuss a specific product category or custom procurement brief.', image: 'photo-1586528116311-ad8dd3c8310d' }
];

const procurement = [
  ['Global supplier sourcing', 'Identify potential suppliers aligned with your product brief and market needs.'],
  ['Product procurement', 'Coordinate purchasing requirements, specifications and order details.'],
  ['Supplier identification', 'Support supplier discovery and initial business communication.'],
  ['Price negotiation support', 'Facilitate commercial discussions and quotation comparisons.'],
  ['Purchase coordination', 'Keep buyer, supplier and logistics stakeholders aligned.'],
  ['Bulk order procurement', 'Coordinate larger-volume requirements with clear order milestones.']
];

const documents = ['Commercial Invoice', 'Packing List', 'Certificate of Origin', 'Bill of Lading / Airway Bill', 'Export & Import Documentation', 'Applicable trade documentation guidance'];
const compliance = ['Customs clearance coordination', 'Import / export regulations', 'HS code classification support', 'Duties and tax information', 'Trade compliance documentation'];
const quality = ['Product quality inspection', 'Supplier quality verification', 'Product specification checks', 'Packaging standards', 'Pre-shipment inspection coordination', 'Quality documentation'];
const steps = ['Submit business enquiry', 'Share product requirements', 'Supplier / buyer coordination', 'Quotation & confirmation', 'Documentation & shipment', 'Delivery & business follow-up'];
const reasons = [
  ['Professional approach', 'Clear processes and coordinated communication at each business stage.'],
  ['Global trade connectivity', 'A connected approach to sourcing, shipping and international trade coordination.'],
  ['Quality-focused operations', 'Attention to product specifications, supplier checks and shipment readiness.'],
  ['Transparent communication', 'Practical updates and clear expectations throughout the process.'],
  ['Customer-oriented solutions', 'Solutions shaped around your product, market and delivery requirements.'],
  ['Reliable coordination', 'One coordinated view of suppliers, documents and logistics milestones.']
];

function SectionHeading({ eyebrow, title, text, light = false, center = false }) {
  return <div className={`section-heading ${light ? 'light' : ''} ${center ? 'center' : ''}`}>
    <span className="eyebrow">{eyebrow}</span><h2>{title.split("<br/>").map((part, i) => <React.Fragment key={i}>{i > 0 && <br/>}{part}</React.Fragment>)}</h2>{text && <p>{text}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [transport, setTransport] = useState('Sea freight');
  const [formSent, setFormSent] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [productQuery, setProductQuery] = useState('');
  const [productCategory, setProductCategory] = useState('All');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [enquiry, setEnquiry] = useState({ name: '', email: '', company: '', interest: 'Import enquiry', details: '' });

  const nav = [['Home', '#home'], ['About Us', '#why-neon'], ['Products', '#products'], ['Services', '#services'], ['Global Network', '#network'], ['Contact', '#contact']];
  const productCategories = ['All', 'Agriculture', 'Machinery', 'Textiles', 'Electronics', 'Materials', 'Consumer'];
  const visibleProducts = products.filter(p => {
    const matchesQuery = `${p.title} ${p.desc}`.toLowerCase().includes(productQuery.trim().toLowerCase());
    const matchesCategory = productCategory === 'All' || p.category === productCategory;
    return matchesQuery && matchesCategory;
  });
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setScrolled(window.scrollY > 18);
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const targets = ['home', 'services', 'products', 'network', 'why-neon', 'contact']
      .map(id => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-22% 0px -62% 0px', threshold: [0, .15, .35, .6] });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const onKeyDown = e => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const nodes = document.querySelectorAll('.section, .service-card, .product-card, .partner-card, .trust-inner');
    nodes.forEach(node => node.classList.add('reveal-ready'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const update = e => setEnquiry({ ...enquiry, [e.target.name]: e.target.value });
  const prepareEnquiry = (interest, details = '') => {
    setEnquiry(current => ({ ...current, interest, details: details || current.details }));
  };
  const submit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`NEON website enquiry — ${enquiry.interest}`);
    const body = encodeURIComponent(`Name: ${enquiry.name}\nEmail: ${enquiry.email}\nCompany: ${enquiry.company}\nEnquiry: ${enquiry.interest}\nDetails: ${enquiry.details}`);
    window.location.href = `mailto:hello@neonglobaltrade.com?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  return <>
    {/* 01 — Corporate Header & Navigation */}
    <a className="skip-link" href="#main-content">Skip to content</a><div className="reading-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true"/><header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} >
      <div className="topbar"><div className="container topbar-inner"><span><Globe2 size={14}/> Connecting trade opportunities across borders</span><div><a href="mailto:hello@neonglobaltrade.com">hello@neonglobaltrade.com</a><span className="top-divider">|</span><span>Global trade. Clear coordination.</span></div></div></div>
      <div className="container nav-wrap">
        <a className="brand" href="#home" aria-label="NEON home"><span className="brand-mark"><span>N</span></span><span className="brand-word">NEON<small>GLOBAL TRADE</small></span></a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav id="primary-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([label, href]) => <a key={label} href={href} aria-current={activeSection === href.slice(1) ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Get a quote <ArrowUpRight size={16}/></a></nav>
      </div>
    </header>

    <main id="main-content">
      {/* 02 — Global Trade Hero */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div><div className="container hero-content">
          <div className="hero-copy"><div className="hero-kicker"><span></span> YOUR PARTNER IN GLOBAL COMMERCE</div>
            <h1>Moving business<br/><em>across borders.</em></h1>
            <p className="hero-lead">A connected approach to international sourcing, export, import and logistics coordination — built around your business requirements.</p>
            <div className="hero-actions"><a className="btn btn-primary" href="#contact">Discuss your shipment <ArrowUpRight size={18}/></a><a className="btn btn-ghost" href="#services">Explore our services <ArrowRight size={17}/></a></div>
            <div className="hero-proof"><div className="proof-icon"><Globe2 size={19}/></div><span><b>One coordinated trade journey</b><small>From product sourcing to final delivery coordination</small></span></div>
          </div>
          <div className="hero-panel">
            <div className="panel-top"><span className="live-dot"></span> TRADE ENQUIRY DESK <span className="panel-code">NE / 01</span></div>
            <h3>What are you looking to move?</h3><p>Start with a few details. Our team can understand your requirement.</p>
            <div className="transport-options">{[['Sea freight', Ship], ['Air freight', Plane], ['Land', Truck]].map(([name, Icon]) => <button key={name} className={transport === name ? 'transport active' : 'transport'} onClick={() => setTransport(name)}><Icon size={19}/><span>{name}</span></button>)}</div>
            <div className="panel-route"><div><small>TRADE MODE</small><b>{transport}</b></div><div className="route-line"><span></span><ArrowRight size={16}/><span></span></div><div><small>NEXT STEP</small><b>Share requirements</b></div></div>
            <a className="panel-link" href="#contact" onClick={() => prepareEnquiry('Logistics / shipping', `Preferred transport: ${transport}. Please share route, cargo and timing requirements.`)}>Start an enquiry <ArrowUpRight size={17}/></a>
            <div className="panel-foot"><ShieldCheck size={15}/> Your business enquiry, handled with care.</div>
          </div>
        </div>
        <div className="hero-bottom"><div className="container hero-bottom-inner"><span>EXPORT</span><i></i><span>IMPORT</span><i></i><span>PROCUREMENT</span><i></i><span>LOGISTICS</span><div className="hero-bottom-note">Trade coordination, thoughtfully connected <ArrowUpRight size={15}/></div></div></div>
      </section>

      {/* 03 — Comprehensive Services */}
      <section className="section services-section" id="services"><div className="container"><SectionHeading eyebrow="WHAT WE DO" title="Comprehensive services.<br/>Connected execution." text="From the first supplier conversation to the final mile, bring key trade activities together through one coordinated partner."/>
        <div className="service-grid">{services.map((s, i) => <article className="service-card" key={s.title}><div className="card-top"><span className="icon-box"><s.icon size={23}/></span><span className="card-number">0{i+1}</span></div><h3>{s.title}</h3><p>{s.desc}</p><a href="#contact" onClick={() => prepareEnquiry('Logistics / shipping', `Service of interest: ${s.title}. Please contact me to discuss requirements.`)} aria-label={`Enquire about ${s.title}`}>Discuss service <ArrowUpRight size={16}/></a></article>)}</div>
      </div></section>

      {/* 04 — Global Product Portfolio */}
      <section className="section products-section" id="products"><div className="container"><div className="split-heading"><SectionHeading eyebrow="PRODUCT PORTFOLIO" title="Explore our global<br/>product categories." text="A broad sourcing perspective for businesses with diverse purchasing and supply requirements."/><a className="text-link" href="#contact">Enquire about a product <ArrowUpRight size={17}/></a></div>
        <div className="catalogue-tools"><label className="catalogue-search"><Search size={17}/><input aria-label="Search product categories" value={productQuery} onChange={e => setProductQuery(e.target.value)} placeholder="Search product categories..."/></label><div className="catalogue-filters" aria-label="Filter product categories">{productCategories.map(category => <button type="button" key={category} className={productCategory === category ? 'filter-chip active' : 'filter-chip'} onClick={() => setProductCategory(category)}>{category}</button>)}</div></div><div className="product-grid">{visibleProducts.map((p, i) => <a className="product-card" href="#contact" key={p.title} aria-label={`Enquire about ${p.title}`} onClick={() => prepareEnquiry('Product procurement', `Product category: ${p.title}. Please contact me to discuss specifications and sourcing requirements.`)}><div className="product-image" style={{backgroundImage:`linear-gradient(180deg,rgba(4,20,36,.02),rgba(4,20,36,.72)),url(https://images.unsplash.com/${p.image}?auto=format&fit=crop&w=650&q=76)`}}><span className="product-icon"><p.icon size={20}/></span><span className="product-index">0{i+1}</span><div><h3>{p.title}</h3><p>{p.desc}</p></div><span className="product-arrow"><ArrowUpRight size={18}/></span></div></a>)}</div>{visibleProducts.length === 0 && <p className="catalogue-empty">No matching categories. Try another search or choose “All”.</p>}
      </div></section>

      {/* 05 — Procurement Solutions */}
      <section className="section procurement-section"><div className="container procurement-layout"><div className="procurement-intro"><span className="eyebrow">SMARTER SOURCING</span><h2>Procurement that<br/><em>keeps business moving.</em></h2><p>Build a more organised buying process with supplier discovery, purchasing coordination and clear commercial communication.</p><a className="btn btn-dark" href="#contact">Talk to our team <ArrowUpRight size={17}/></a><div className="procurement-stamp"><Network size={24}/><span>Supplier to<br/>business, connected.</span></div></div>
          <div className="procurement-list">{procurement.map(([t,d],i)=><div className="procurement-row" key={t}><span className="proc-num">0{i+1}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={18}/></div>)}</div>
        </div></section>

      {/* 06 — Why Choose Procurement Network */}
      <section className="section network-section" id="network"><div className="container"><SectionHeading eyebrow="A STRONGER PROCUREMENT NETWORK" title="Confidence at every<br/>sourcing touchpoint." text="A practical network approach designed to make supplier and purchasing coordination more informed and transparent."/>
        <div className="network-features"><div className="network-visual"><div className="network-globe"><Globe2 size={110} strokeWidth={.7}/><span className="orbit orbit-one"></span><span className="orbit orbit-two"></span><b>NEON<br/><small>TRADE NETWORK</small></b></div><span className="network-caption"><MapPinned size={17}/> Connected sourcing, clear communication</span></div><div className="feature-list">{[['Verified supplier information','Make sourcing conversations more informed with supplier details and requirement checks.'],['Competitive sourcing opportunities','Explore options that align with product, volume and commercial expectations.'],['Multiple product categories','Coordinate different product requirements through a connected procurement approach.'],['Professional supplier coordination','Keep communication and purchasing milestones aligned between stakeholders.'],['Transparent procurement communication','Maintain clarity around specifications, quotations and next steps.']].map(([t,d],i)=><div className="feature-item" key={t}><span><CheckCircle2 size={19}/></span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div></div>
      </div></section>

      {/* 07 — Documentation & Compliance */}
      <section className="section docs-section"><div className="container docs-layout"><div><SectionHeading eyebrow="TRADE PAPERWORK" title="Documentation.<br/>Handled with attention." text="International trade relies on accurate, consistent paperwork. We help coordinate the documents relevant to your transaction."/><div className="docs-note"><FileCheck2 size={22}/><p>Document requirements can vary by product, origin, destination and applicable regulations. Confirm the requirements for each shipment.</p></div></div><div className="document-list">{documents.map((d,i)=><div className="document-item" key={d}><span className="doc-icon"><FileCheck2 size={19}/></span><b>{d}</b><span className="doc-no">DOC / 0{i+1}</span></div>)}</div></div></section>

      {/* 08 — Customs & Trade Compliance */}
      <section className="section compliance-section"><div className="container"><div className="compliance-banner"><div className="compliance-copy"><span className="eyebrow">TRADE READINESS</span><h2>Navigate trade<br/>requirements with clarity.</h2><p>Coordinate customs processes and understand the documentation considerations that support cross-border movement.</p><a className="btn btn-primary" href="#contact">Discuss compliance needs <ArrowUpRight size={17}/></a></div><div className="compliance-list">{compliance.map((x,i)=><div key={x}><span>0{i+1}</span><b>{x}</b><CheckCircle2 size={18}/></div>)}</div><div className="compliance-watermark"><Globe2 size={190}/></div></div></div></section>

      {/* 09 — Quality Assurance */}
      <section className="section quality-section"><div className="container"><div className="quality-top"><SectionHeading eyebrow="QUALITY ASSURANCE" title="Details matter.<br/>Quality comes first." text="Coordinate checks that help buyers and suppliers align on what is expected before goods move."/><div className="quality-aside"><ShieldCheck size={34}/><p>Inspection scope and acceptance criteria should be agreed by the relevant parties before procurement or shipment.</p></div></div><div className="quality-grid">{quality.map((q,i)=><div className="quality-card" key={q}><span>0{i+1}</span><ClipboardCheck size={22}/><h3>{q}</h3></div>)}</div></div></section>

      {/* 10 — End-to-End Logistics Supply Chain */}
      <section className="section supply-section"><div className="container"><SectionHeading eyebrow="END-TO-END COORDINATION" title="One connected supply chain." text="Bring the moving parts of an international transaction into a clear, coordinated sequence." light/><div className="supply-flow">{[['Product sourcing',Search],['Supplier coordination',Handshake],['Purchase management',ClipboardList],['Export documentation',FileCheck2],['Customs coordination',ShieldCheck],['International shipping',Ship],['Warehousing',Warehouse],['Final delivery',PackageCheck]].map(([t,Icon],i)=><div className="flow-step" key={t}><span className="flow-icon"><Icon size={21}/></span><small>STEP 0{i+1}</small><b>{t}</b>{i!==7&&<ArrowRight className="flow-arrow" size={16}/>}</div>)}</div></div></section>

      {/* 11 — How Global Trade Works */}
      <section className="section process-section"><div className="container"><SectionHeading eyebrow="HOW IT WORKS" title="From enquiry to delivery,<br/>step by step." text="A straightforward process helps every stakeholder understand the next action and the information needed." center/><div className="process-timeline">{steps.map((s,i)=><div className="process-step" key={s}><span className="process-count">0{i+1}</span><div className="process-dot"></div><h3>{s}</h3><p>{['Tell us what you need and where your business operates.','Share product details, quantities, specifications and timelines.','Align relevant buyer, supplier and coordination contacts.','Review the commercial offer and confirm the agreed scope.','Coordinate required documents and shipment arrangements.','Follow delivery progress and discuss next business requirements.'][i]}</p></div>)}</div></div></section>

      {/* 12 — Warehousing & Distribution */}
      <section className="section warehouse-section"><div className="warehouse-photo"></div><div className="container warehouse-content"><div className="warehouse-card"><span className="eyebrow">WAREHOUSING & DISTRIBUTION</span><h2>Keep cargo organised.<br/><em>Keep trade in motion.</em></h2><p>Coordinate storage and distribution requirements as part of a connected logistics plan.</p><div className="warehouse-points">{[['Warehouse coordination',Warehouse],['Inventory handling',Boxes],['Cargo storage',Package],['Distribution management',Truck],['Shipment tracking coordination',MapPinned]].map(([t,I])=><div key={t}><I size={18}/>{t}</div>)}</div></div></div></section>

      {/* 13 — Global Buyers & Suppliers */}
      <section className="section partners-section"><div className="container"><div className="partners-head"><SectionHeading eyebrow="GLOBAL BUYERS & SUPPLIERS" title="Good trade starts<br/>with good partnerships." text="Connect buyer requirements with supplier opportunities through purposeful business communication."/><div className="partners-cta"><Handshake size={31}/><b>Have a requirement or supply opportunity?</b><a href="#contact">Introduce your business <ArrowUpRight size={16}/></a></div></div><div className="partner-grid"><div className="partner-card buyer"><div className="partner-card-icon"><Globe2 size={24}/></div><span>FOR BUYERS</span><h3>Find the right<br/>supply conversation.</h3><p>Share product specifications, target quantities and destination details to begin a sourcing discussion.</p><a href="#contact">Submit buyer enquiry <ArrowUpRight size={17}/></a></div><div className="partner-card supplier"><div className="partner-card-icon"><Factory size={24}/></div><span>FOR SUPPLIERS</span><h3>Bring your products<br/>to new opportunities.</h3><p>Introduce your business, product range, capabilities and markets served for partnership consideration.</p><a href="#contact">Become a business partner <ArrowUpRight size={17}/></a></div></div></div></section>

      {/* 14 — Why Businesses Choose Neon */}
      <section className="section why-section" id="why-neon"><div className="container why-layout"><div className="why-title"><span className="eyebrow">THE NEON APPROACH</span><h2>Business built on<br/><em>clear connections.</em></h2><p>International trade is a series of important decisions. We focus on the coordination, communication and practical detail that help businesses move forward.</p><a className="text-link" href="#contact">Start a conversation <ArrowUpRight size={17}/></a></div><div className="why-grid">{reasons.map(([t,d],i)=><div className="why-item" key={t}><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>

      {/* 15 — Trusted by Businesses Worldwide */}
      <section className="section trust-section"><div className="container trust-inner"><div className="trust-mark"><Handshake size={48}/></div><div><span className="eyebrow">BUILT ON BUSINESS RELATIONSHIPS</span><h2>Trust is earned through<br/>every interaction.</h2><p>We believe strong partnerships grow through responsive communication, clear expectations and consistent coordination. As our business relationships develop, this is the standard we aim to bring to every enquiry.</p></div><div className="trust-values"><div><CheckCircle2 size={18}/> Clear communication</div><div><CheckCircle2 size={18}/> Accountable coordination</div><div><CheckCircle2 size={18}/> Customer-focused service</div><small>Client testimonials and verified reviews can be added here when approved feedback is available.</small></div></div><div className="faq-block"><div className="faq-intro"><span className="eyebrow">QUICK ANSWERS</span><h3>Questions before you enquire?</h3><p>A few useful details about starting a trade conversation with NEON.</p></div><div className="faq-list">{[['What information should I include in an enquiry?','Share the product, approximate quantity, origin, destination, timeline and any specifications you already have.'],['Can I enquire about a product not shown here?','Yes. Choose “Other business enquiry” in the contact form and describe the product or sourcing requirement.'],['Does the website provide live shipment tracking?','No live tracking service is connected to this homepage. Shipment updates can be discussed as part of a specific enquiry.']].map(([question,answer],i)=><div className={`faq-item ${activeFaq === i ? 'active' : ''}`} key={question}><button type="button" onClick={() => setActiveFaq(activeFaq === i ? -1 : i)} aria-expanded={activeFaq === i}><span>{question}</span><ChevronDown size={18}/></button>{activeFaq === i && <p>{answer}</p>}</div>)}</div></div></section>

      {/* 16 — Global Business Enquiry & CTA */}
      <section className="section contact-section" id="contact"><div className="container contact-layout"><div className="contact-copy"><span className="eyebrow">LET'S CONNECT</span><h2>Ready to start your<br/><em>global trade journey?</em></h2><p>Tell us about your import, export, sourcing or logistics requirement. Share a few details and start a business conversation.</p><div className="contact-options"><div><span><Mail size={18}/></span><div><small>EMAIL</small><b>hello@neonglobaltrade.com</b></div></div><div><span><Phone size={18}/></span><div><small>ENQUIRIES</small><b>Request a call back via the form</b></div></div><div><span><MapPin size={18}/></span><div><small>OUR REACH</small><b>International trade coordination</b></div></div></div></div>
        <form className="contact-form" onSubmit={submit}><div className="form-heading"><div><span className="eyebrow">BUSINESS ENQUIRY</span><h3>Tell us what you need.</h3></div><span className="form-number">NE / 16</span></div><div className="form-row"><label>Your name<input required name="name" value={enquiry.name} onChange={update} placeholder="Full name"/></label><label>Work email<input required type="email" name="email" value={enquiry.email} onChange={update} placeholder="name@company.com"/></label></div><label>Company name <span className="optional">(optional)</span><input name="company" value={enquiry.company} onChange={update} placeholder="Your organisation"/></label><label>I'm interested in<select name="interest" value={enquiry.interest} onChange={update}><option>Import enquiry</option><option>Export enquiry</option><option>Product procurement</option><option>Logistics / shipping</option><option>Supplier partnership</option><option>Other business enquiry</option></select></label><label>Tell us about your requirement<textarea required name="details" value={enquiry.details} onChange={update} rows="3" placeholder="Product, quantity, origin / destination and any key requirements..."/></label><button className="btn btn-primary form-submit" type="submit">Send business enquiry <Send size={17}/></button><p className="form-privacy"><ShieldCheck size={14}/> Submitting opens your email app with the enquiry details ready to send.</p>{formSent&&<p className="form-success">Your email application should open with the enquiry prepared. Please review and send it there.</p>}</form>
      </div></section>
    </main>

    {/* 17 — Corporate Footer */}
    <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand-col"><a className="brand brand-footer" href="#home"><span className="brand-mark"><span>N</span></span><span className="brand-word">NEON<small>GLOBAL TRADE</small></span></a><p>Connecting sourcing, procurement and logistics coordination for international business.</p><div className="socials"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17}/></a></div></div><div className="footer-links"><b>Explore</b><a href="#why-neon">About Neon</a><a href="#products">Product portfolio</a><a href="#services">Our services</a><a href="#network">Procurement network</a></div><div className="footer-links"><b>Trade solutions</b><a href="#services">Freight & logistics</a><a href="#products">Product sourcing</a><a href="#contact">Import / Export</a><a href="#contact">Supplier partnership</a></div><div className="footer-contact"><b>Start a conversation</b><p>Have a business requirement? Let's discuss the next step.</p><a href="mailto:hello@neonglobaltrade.com">hello@neonglobaltrade.com <ArrowUpRight size={15}/></a><a href="#contact" className="footer-cta">Contact NEON <ArrowUpRight size={16}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} NEON Global Trade. All rights reserved.</span><span>Corporate export & import homepage</span><a href="#home">Back to top ↑</a></div></div></footer>
    <a className={`back-to-top ${scrolled ? 'visible' : ''}`} href="#home" aria-label="Back to top"><MoveUpRight size={18}/></a>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
