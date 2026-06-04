"use client";

import React, { useState, useEffect, useRef } from "react";
import { Icon, Logo } from "./icons";
import { Reveal, CountUp, Tilt, Ripple } from "./motion";

export const PHONE = "9414075137";
export const LOGIN_URL = "https://users.madosx.co.in/pages/auth/login";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Framework", href: "#framework" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <React.Fragment>
      <nav className={`nav ${scrolled ? "scrolled" : "top"}`}>
        <div className="nav-inner">
          <a href="#home" aria-label="Fino AdvantEdge home"><Logo size={50} /></a>
          <div className="nav-links">
            {NAV_ITEMS.map((n) => (
              <a key={n.label} className="nav-link" href={n.href}>{n.label}</a>
            ))}
          </div>
          <div className="nav-cta">
            <Ripple as="a" className="login-btn" href={LOGIN_URL} target="_blank" rel="noopener noreferrer">Client Login</Ripple>
            <div className="burger" onClick={() => setMenu(true)} aria-label="Open menu">
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>
      </nav>
      <div className={`mm-overlay ${menu ? "open" : ""}`} onClick={() => setMenu(false)}></div>
      <div className={`mobile-menu ${menu ? "open" : ""}`}>
        <button className="mm-close" onClick={() => setMenu(false)}>×</button>
        {NAV_ITEMS.map((n) => (
          <a key={n.label} href={n.href} onClick={() => setMenu(false)}>{n.label}</a>
        ))}
        <a href={`tel:${PHONE}`} style={{ color: "var(--cyan)" }}>📞 {PHONE}</a>
        <Ripple as="a" className="login-btn" style={{ marginTop: 16, textAlign: "center" }} href={LOGIN_URL} target="_blank" rel="noopener noreferrer">Client Login</Ripple>
      </div>
    </React.Fragment>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLit(true), 120);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const onMove = (e: any) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.querySelectorAll("[data-par]").forEach((n: any) => {
        const d = parseFloat(n.dataset.par);
        n.style.transform = `translate(${x * d}px, ${y * d}px)`;
      });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);
  const bars = [38, 52, 44, 66, 58, 80, 72, 94];
  return (
    <section className="hero" id="home" ref={ref as any}>
      <div className="hero-grid-bg"></div>
      <div className="orb o1" data-par="-34"></div>
      <div className="orb o2" data-par="26"></div>
      <div className="orb o3" data-par="-18"></div>
      {[["18%", "26%", 20], ["72%", "18%", -28], ["84%", "62%", 22], ["12%", "70%", -20], ["60%", "82%", 16]].map((m, i) => (
        <div key={i} className="mesh-dot" data-par={m[2]} style={{ left: m[0] as string, top: m[1] as string, animation: `floaty ${5 + i}s ease-in-out infinite` }}></div>
      ))}
      <div className="wrap hero-inner">
        <div className={`stagger ${lit ? "in" : ""}`}>
          <span className="eyebrow" style={{ color: "var(--cyan)", transitionDelay: ".05s" }}>Bespoke Wealth Management · Jaipur</span>
          <h1 style={{ transitionDelay: ".15s" }}>Transforming Your<br />Financial Dreams<br /><span className="grad">into Reality.</span></h1>
          <p className="sub" style={{ transitionDelay: ".3s" }}>
            Institutional-grade strategy for discerning families — bespoke wealth planning and disciplined mutual-fund distribution, led by an AMFI-registered distributor with an obsession for transparency.
          </p>
          <div className="hero-cta" style={{ transitionDelay: ".42s" }}>
            <Ripple as="a" href="#contact" className="btn btn-green pulse">Book a Consultation <Icon.arrowR size={18} /></Ripple>
            <a href="#framework" className="btn btn-ghost">Explore Framework</a>
          </div>
          <div className="hero-trust" style={{ transitionDelay: ".55s" }}>
            <div className="t"><b>₹120 Cr+</b><span>Assets advised</span></div>
            <div className="t"><b>500+</b><span>Families guided</span></div>
            <div className="t"><b>12 Yrs</b><span>Of stewardship</span></div>
          </div>
        </div>

        <div className="hero-visual" data-par="-12">
          <div className="hero-card">
            <div className="float-badge fb1"><div className="fb-ico" style={{ background: "linear-gradient(135deg,var(--green),var(--cyan))" }}><Icon.sprout size={18} /></div>SIP on track</div>
            <div className="float-badge fb2"><div className="fb-ico" style={{ background: "linear-gradient(135deg,var(--blue),var(--cyan))" }}><Icon.shield size={18} /></div>Risk balanced</div>
            <div className="hc-head">
              <div>
                <div className="hc-head"><span className="tag">Portfolio value</span></div>
                <div className="hc-balance">₹2,48,60,400</div>
                <div className="hc-delta"><Icon.arrowUpR size={14} /> +18.4% YoY</div>
              </div>
            </div>
            <div className="spark">
              {bars.map((h, i) => (
                <div key={i} className="bar" style={{ height: h + "%", animationDelay: i * 0.08 + "s", background: i === bars.length - 1 ? "linear-gradient(180deg,var(--green-bright),rgba(108,192,74,.3))" : undefined }}></div>
              ))}
            </div>
            <div className="hc-rows">
              <div className="hc-row"><span style={{ display: "flex", alignItems: "center", gap: 9 }}><span className="dot" style={{ background: "var(--cyan)" }}></span>Equity mutual funds</span><b>54%</b></div>
              <div className="hc-row"><span style={{ display: "flex", alignItems: "center", gap: 9 }}><span className="dot" style={{ background: "var(--green)" }}></span>Hybrid & debt</span><b>31%</b></div>
              <div className="hc-row"><span style={{ display: "flex", alignItems: "center", gap: 9 }}><span className="dot" style={{ background: "var(--blue-bright)" }}></span>Liquid reserves</span><b>15%</b></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", chip: "Discover", title: "Plan", grad: "linear-gradient(135deg,var(--green),var(--green-bright))", desc: "Mapping life milestones, tax horizons and risk appetite into a clear, written financial blueprint built around your family." },
  { n: "02", chip: "Deploy", title: "Invest", grad: "linear-gradient(135deg,var(--cyan),var(--blue))", desc: "Deploying targeted capital across optimised, research-backed mutual-fund portfolios calibrated to each goal's timeline." },
  { n: "03", chip: "Compound", title: "Prosper", grad: "linear-gradient(135deg,var(--blue),var(--navy-700))", desc: "Continuous quantitative monitoring and strategic asset rebalancing so your wealth compounds with discipline, not drama." },
];

export function Framework() {
  return (
    <section className="sec slate" id="framework">
      <div className="wrap">
        <Reveal className="sec-head center">
          <span className="eyebrow center">A disciplined lifecycle</span>
          <h2>Three steps. One compounding journey.</h2>
          <p>Every rupee we steward moves through the same considered framework — so progress is structural, never accidental.</p>
        </Reveal>
        <div className="fw">
          <div className="fw-line"></div>
          {STEPS.map((s, i) => (
            <Reveal key={s.title} className="fw-step" delay={i * 140}>
              <div className="fw-num" style={{ background: s.grad }}>{s.n}</div>
              <span className="fw-chip">{s.chip}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  { ico: "chart", title: "Mutual Funds & SIPs", grad: "linear-gradient(135deg,var(--cyan),var(--blue))", desc: "Curated SIP architecture and lump-sum allocation across equity, hybrid and debt funds — selected on rolling-return evidence, not noise." },
  { ico: "target", title: "Goal-Based Milestones", grad: "linear-gradient(135deg,var(--green),var(--cyan))", desc: "Dedicated baskets for education, marriage and legacy — each goal funded, tracked and protected on its own timeline." },
  { ico: "sprout", title: "Retirement Architecture", grad: "linear-gradient(135deg,var(--blue),var(--navy-700))", desc: "Securing post-career capital with glide-path strategies that convert decades of saving into dependable income." },
  { ico: "umbrella", title: "Risk Management & Insurance", grad: "linear-gradient(135deg,var(--green-bright),var(--green))", desc: "Defensive planning and emergency shielding so a single shock never derails a lifetime of disciplined progress." },
  { ico: "scale", title: "Tax Optimization", grad: "linear-gradient(135deg,var(--cyan),var(--green))", desc: "Maximising after-tax alpha through smart structural planning, ELSS sequencing and harvesting opportunities." },
  { ico: "pie", title: "Portfolio Diagnostics", grad: "linear-gradient(135deg,var(--blue-bright),var(--cyan))", desc: "Unbiased rebalancing and twice-yearly health reviews that surface overlap, drift and silent underperformance." },
];

export function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <Reveal className="sec-head center">
          <span className="eyebrow center">What we do</span>
          <h2>A complete wealth operating system.</h2>
          <p>Six disciplines, one accountable advisor — engineered to work together, never in silos.</p>
        </Reveal>
        <div className="svc-grid">
          {SERVICES.map((s, i) => {
            const I = (Icon as any)[s.ico];
            return (
              <Reveal key={s.title} variant="r-scale" delay={(i % 3) * 110}>
                <Tilt className="svc-card">
                  <div className="svc-ico" style={{ background: s.grad }}><I size={27} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <span className="more">Learn more <Icon.arrowR size={16} /></span>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const PHIL_POINTS = [
  { ico: "shield", b: "Manage risk, don't avoid it", s: "Volatility is the price of growth — we engineer for it rather than flee from it." },
  { ico: "eye", b: "Absolute institutional transparency", s: "Every recommendation is documented, every cost disclosed, every conflict declared." },
  { ico: "refresh", b: "Evidence over emotion", s: "Decisions are driven by data and rolling-return discipline, never market noise." },
];

export function Philosophy() {
  return (
    <section className="sec slate" id="about">
      <div className="wrap phil">
        <Reveal variant="r-left" className="phil-portrait">
          <div className="portrait-frame">
            <img className="portrait-photo" src="/assets/ram-prakash.png" alt="Ram Prakash Choudhary, Founder" />
          </div>
          <div className="phil-quote">
            <div className="mark">“</div>
            <p>Managing risk rather than avoiding it — rooted in absolute institutional transparency.</p>
          </div>
        </Reveal>
        <Reveal variant="r-right">
          <span className="eyebrow">The directorship</span>
          <h2>Ram Prakash Choudhary</h2>
          <p className="lead" style={{ fontWeight: 600, color: "var(--blue)", marginBottom: 6 }}>AMFI-Registered Mutual Fund Distributor</p>
          <p className="lead">For over a decade, Ram Prakash has guided Jaipur's families through every market cycle with one conviction: real wealth is built by managing risk intelligently and operating in complete daylight.</p>
          <div className="phil-points">
            {PHIL_POINTS.map((p) => {
              const I = (Icon as any)[p.ico];
              return (
                <div className="phil-point" key={p.b}>
                  <div className="pp-ico"><I size={19} /></div>
                  <div><b>{p.b}</b><span>{p.s}</span></div>
                </div>
              );
            })}
          </div>
          <div className="metrics">
            <div className="metric"><b><CountUp to={12} suffix="+" /></b><span>Years of Trust</span></div>
            <div className="metric"><b><CountUp to={500} suffix="+" /></b><span>Active Families</span></div>
            <div className="metric"><b><CountUp to={120} prefix="₹" suffix=" Cr" /></b><span>Assets Under Advice</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const INSIGHTS = [
  { cat: "Market Outlook", date: "May 2026", grad: "linear-gradient(135deg,var(--navy-800),var(--blue))", title: "Why SIP discipline outperforms market timing", excerpt: "A decade of rolling-return data shows that consistency, not cleverness, builds generational wealth." },
  { cat: "Tax Planning", date: "Apr 2026", grad: "linear-gradient(135deg,var(--blue),var(--cyan))", title: "Structuring ELSS for the new tax regime", excerpt: "How to sequence equity-linked savings so deductions and growth work in the same direction." },
  { cat: "Retirement", date: "Mar 2026", grad: "linear-gradient(135deg,var(--green),var(--cyan))", title: "Designing an income glide-path that lasts", excerpt: "Turning three decades of accumulation into a dependable, inflation-aware retirement paycheck." },
];

export function Insights() {
  return (
    <section className="sec" id="insights">
      <div className="wrap">
        <Reveal className="sec-head center">
          <span className="eyebrow center">Insights &amp; Education Hub</span>
          <h2>Clarity, before capital.</h2>
          <p>We believe an informed investor is a calm one. Fresh thinking on markets, tax and the long game.</p>
        </Reveal>
        <div className="ins-grid">
          {INSIGHTS.map((a, i) => (
            <Reveal key={a.title} delay={i * 120}>
              <div className="ins-card">
                <div className="ins-img" style={{ background: a.grad }}>
                  <div className="pat"></div>
                  <span className="ins-cat">{a.cat}</span>
                </div>
                <div className="ins-body">
                  <span className="date">{a.date}</span>
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                  <span className="read">Read article <Icon.arrowR size={15} /></span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const TESTI = [
  { q: "Ram Prakash rebuilt our entire portfolio around our daughter's education and our retirement — for the first time we actually understand", hl: "where every rupee is going.", name: "Anita & Sanjay Mehta", role: "Clients since 2018 · Jaipur", init: "AM" },
  { q: "What sets him apart is the transparency. No hidden commissions, no jargon —", hl: "just honest, evidence-led advice.", name: "Dr. Vikram Singh", role: "Client since 2016 · Jaipur", init: "VS" },
  { q: "Through two volatile years our SIPs never wavered. He managed the risk so", hl: "we could stay calm and keep compounding.", name: "Priya Agarwal", role: "Client since 2020 · Jaipur", init: "PA" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const n = TESTI.length;
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % n), 6000);
    return () => clearInterval(t);
  }, [n]);
  const go = (d: number) => setI((p) => (p + d + n) % n);
  return (
    <section className="sec testi">
      <div className="wrap">
        <Reveal className="sec-head center" style={{ color: "#fff" }}>
          <span className="eyebrow center" style={{ color: "var(--cyan)" }}>Trusted by Jaipur's families</span>
          <h2 style={{ color: "#fff" }}>Relationships measured in decades.</h2>
        </Reveal>
        <div className="testi-stage">
          {TESTI.map((t, idx) => (
            <div key={idx} className={`testi-card ${idx === i ? "active" : ""}`}>
              <div className="stars">{[0, 1, 2, 3, 4].map((s) => <Icon.star key={s} size={18} />)}</div>
              <div className="testi-quote">“{t.q} <span className="hl">{t.hl}</span>”</div>
              <div className="testi-foot">
                <div className="testi-av">{t.init}</div>
                <div><b>{t.name}</b><span>{t.role}</span></div>
              </div>
            </div>
          ))}
        </div>
        <div className="testi-nav">
          <button className="testi-arrow" onClick={() => go(-1)} aria-label="Previous"><Icon.chevL size={20} /></button>
          {TESTI.map((_, idx) => (
            <span key={idx} className={`testi-dot ${idx === i ? "active" : ""}`} onClick={() => setI(idx)}></span>
          ))}
          <button className="testi-arrow" onClick={() => go(1)} aria-label="Next"><Icon.chevR size={20} /></button>
        </div>
      </div>
    </section>
  );
}

export function CTABand() {
  return (
    <section className="sec" id="contact" style={{ paddingBottom: 60 }}>
      <div className="wrap">
        <Reveal variant="r-scale">
          <div className="cta-band">
            <div className="orbx" style={{ width: 260, height: 260, top: -80, left: -40 }}></div>
            <div className="orbx" style={{ width: 220, height: 220, bottom: -90, right: -30 }}></div>
            <div style={{ position: "relative", zIndex: 2 }}>
              <h2>Let's map your next decade of wealth.</h2>
              <p>A no-obligation conversation with Ram Prakash — bring your goals, leave with a clear, written plan.</p>
              <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <Ripple as="a" href={`tel:${PHONE}`} className="btn btn-outline" style={{ color: "var(--blue)" }}><Icon.phone size={18} /> {PHONE}</Ripple>
                <Ripple as="a" href="mailto:Advantedgewealth@gmail.com" className="btn" style={{ background: "var(--navy-900)", color: "#fff" }}><Icon.mail size={18} /> Email us</Ripple>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FOOT_LINKS = {
  Company: ["About Ram Prakash", "Our Philosophy", "Insights Hub", "Contact"],
  Services: ["Mutual Funds & SIPs", "Goal Planning", "Retirement", "Tax Optimization"],
};

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-about">
            <Logo size={42} />
            <p>Bespoke wealth management and AMFI-registered mutual-fund distribution for Jaipur's discerning families — built on transparency, discipline and decades of trust.</p>
            <div className="foot-social">
              <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Client login"><Icon.shield size={18} /></a>
              <a href="#about" aria-label="LinkedIn"><Icon.in size={18} /></a>
              <a href={`tel:${PHONE}`} aria-label="Call"><Icon.phone size={18} /></a>
            </div>
          </div>
          {Object.entries(FOOT_LINKS).map(([h, items]) => (
            <div className="foot-col" key={h}>
              <h4>{h}</h4>
              {items.map((it) => <a key={it} href="#">{it}</a>)}
            </div>
          ))}
          <div className="foot-col">
            <h4>Reach the office</h4>
            <div className="foot-contact">
              <div className="ci"><Icon.pin size={18} /><span>A4C, Yudhister Marg,<br />C-Scheme, Jaipur – 302001</span></div>
              <div className="ci"><Icon.phone size={18} /><a href={`tel:${PHONE}`}>{PHONE}</a></div>
              <div className="ci"><Icon.mail size={18} /><a href="mailto:Advantedgewealth@gmail.com">Advantedgewealth@gmail.com</a></div>
            </div>
          </div>
        </div>

        <div className="disclaimer">
          <b>Mutual Fund Disclaimer:</b> Mutual Fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. Past performance is not indicative of future results and does not guarantee future returns. Fino AdvantEdge Wealth Pvt Ltd, represented by Ram Prakash Choudhary, is an <b>AMFI-Registered Mutual Fund Distributor</b> and does not offer investment advisory services or guarantee any returns. The information on this website is for general educational purposes only and should not be construed as a recommendation to buy or sell any security or scheme.
        </div>

        <div className="foot-bottom">
          <span>© 2026 Fino AdvantEdge Wealth Pvt Ltd. All rights reserved.</span>
          <span style={{ display: "flex", gap: 22 }}>
            <a href="#">Privacy Policy</a><a href="#">Terms of Use</a><a href="#">Disclosures</a>
          </span>
        </div>
      </div>
    </footer>
  );
}