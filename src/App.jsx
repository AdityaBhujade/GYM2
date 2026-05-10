import { useState, useEffect, useRef, useCallback } from 'react';

/* ─── Custom Hooks ─── */
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [hasStarted, target, duration]);

  return [ref, count];
}

function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ─── SVG Icons ─── */
const Icons = {
  instagram: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  youtube: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
    </svg>
  ),
  twitter: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  checkmark: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-ember)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  arrowRight: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  star: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-ember)" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  hamburger: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  close: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  phone: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  email: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  mapPin: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
};

/* ─── Logo Component ─── */
function Logo() {
  return (
    <div className="logo" aria-label="IRONFORGE GYM">
      <svg width="44" height="40" viewBox="0 0 44 40" fill="none" style={{ marginRight: 14, flexShrink: 0 }}>
        <rect x="14" y="0" width="16" height="6" fill="#D4961A" />
        <rect x="18" y="6" width="8" height="24" fill="#D4961A" />
        <rect x="10" y="30" width="24" height="6" fill="#D4961A" />
        <rect x="6" y="34" width="32" height="6" fill="#D4961A" opacity="0.7" />
      </svg>
      <div className="logo-text">
        <span className="logo-wordmark">IRONFORGE</span>
        <span className="logo-sub">
          <span className="logo-line"></span>
          GYM EST. 2012
        </span>
      </div>
    </div>
  );
}

/* ─── Reveal Wrapper ─── */
function Reveal({ children, className = '', delay = 0, direction = 'up' }) {
  const ref = useScrollReveal();
  const cls = `reveal reveal-${direction} ${className}`;
  return (
    <div ref={ref} className={cls} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

/* ─── Stat Item ─── */
function StatItem({ target, suffix = '', label }) {
  const [ref, count] = useCountUp(target, 2000);
  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-number">{count.toLocaleString()}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/* ─── Main App ─── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenu]);

  const navLinks = [
    { label: 'TRAINING', href: '#training' },
    { label: 'CLASSES', href: '#classes' },
    { label: 'COACHES', href: '#coaches' },
    { label: 'PRICING', href: '#pricing' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const marqueeText = 'STRENGTH · ENDURANCE · DISCIPLINE · PRECISION · PERFORMANCE · IRONFORGE · ';

  const classSchedule = [
    { day: 'Mon', cls: 'CrossFit Fundamentals', time: '6:00 AM', dur: '60 min', coach: 'Coach Arjun', level: 'Beginner' },
    { day: 'Tue', cls: 'Powerlifting Club', time: '7:00 AM', dur: '90 min', coach: 'Coach Meera', level: 'Advanced' },
    { day: 'Wed', cls: 'HIIT Burn', time: '6:30 AM', dur: '45 min', coach: 'Coach Rahul', level: 'Intermediate' },
    { day: 'Thu', cls: 'Boxing Conditioning', time: '5:30 PM', dur: '60 min', coach: 'Coach Priya', level: 'Intermediate' },
    { day: 'Fri', cls: 'Olympic Lifting', time: '7:00 AM', dur: '90 min', coach: 'Coach Arjun', level: 'Advanced' },
    { day: 'Sat', cls: 'Open Functional', time: '8:00 AM', dur: '60 min', coach: 'Coach Meera', level: 'All Levels' },
    { day: 'Sun', cls: 'Yoga Recovery', time: '9:00 AM', dur: '60 min', coach: 'Coach Priya', level: 'All Levels' },
  ];

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMobileMenu(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ─── GRAIN OVERLAY ─── */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* ─── NAVBAR ─── */}
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Main Navigation">
        <div className="navbar__inner">
          <Logo />
          <div className="navbar__links">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="nav-link" onClick={(e) => scrollTo(e, l.href)}>{l.label}</a>
            ))}
          </div>
          <a href="#contact" className="btn btn--ghost-amber nav-cta" onClick={(e) => scrollTo(e, '#contact')}>FREE TRIAL</a>
          <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">
            {mobileMenu ? Icons.close : Icons.hamburger}
          </button>
        </div>
      </nav>

      {/* ─── MOBILE MENU ─── */}
      <div className={`mobile-menu ${mobileMenu ? 'mobile-menu--open' : ''}`}>
        <div className="mobile-menu__inner">
          {navLinks.map((l, i) => (
            <a key={l.label} href={l.href} className="mobile-menu__link" style={{ animationDelay: `${0.1 + i * 0.08}s` }} onClick={(e) => scrollTo(e, l.href)}>{l.label}</a>
          ))}
          <a href="#contact" className="btn btn--amber mobile-menu__cta" onClick={(e) => scrollTo(e, '#contact')}>START FREE TRIAL</a>
        </div>
      </div>

      <main>
        {/* ─── HERO ─── */}
        <section className="hero" id="hero" aria-label="Hero Banner">
          <div className="hero__bg">
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80" alt="IRONFORGE GYM premium training floor" loading="eager" />
          </div>
          <div className="hero__overlay" />
          <div className="hero__vignette" />
          <div className="hero__ember-glow" />
          <div className="hero__content">
            <span className="hero__pre anim-fadein" style={{ animationDelay: '0.1s' }}>EST. 2012 — PUNE, INDIA</span>
            <h1 className="hero__title">
              <span className="anim-fadein" style={{ animationDelay: '0.3s' }}>FORGE YOUR</span>
              <span className="hero__title--accent anim-fadein" style={{ animationDelay: '0.5s' }}>LIMITS.</span>
            </h1>
            <p className="hero__sub anim-fadein" style={{ animationDelay: '0.7s' }}>
              Where discipline meets design. Premium training for those who refuse to settle.
            </p>
            <div className="hero__ctas anim-fadein" style={{ animationDelay: '0.9s' }}>
              <a href="#contact" className="btn btn--amber" onClick={(e) => scrollTo(e, '#contact')}>START FREE TRIAL →</a>
              <a href="#about" className="btn btn--ghost-white" onClick={(e) => scrollTo(e, '#about')}>WATCH OUR STORY</a>
            </div>
          </div>
          <div className="hero__marquee">
            <div className="marquee-track">
              <span>{marqueeText}{marqueeText}{marqueeText}{marqueeText}</span>
            </div>
          </div>
        </section>

        {/* ─── STATS BAR ─── */}
        <section className="stats-bar" aria-label="Key Statistics">
          <div className="stats-bar__inner">
            <StatItem target={2400} suffix="+" label="MEMBERS" />
            <StatItem target={45} suffix="" label="PROGRAMS" />
            <StatItem target={12} suffix="" label="YEARS" />
            <StatItem target={98} suffix="%" label="SUCCESS RATE" />
          </div>
        </section>

        {/* ─── ABOUT ─── */}
        <section className="about" id="about" aria-label="About IRONFORGE">
          <div className="about__bg-num" aria-hidden="true">01</div>
          <div className="about__ember-glow" aria-hidden="true" />
          <div className="section-inner about__grid">
            <Reveal className="about__text" direction="left">
              <span className="section-label">OUR PHILOSOPHY</span>
              <h2 className="section-heading">
                BUILT ON IRON.<br />DRIVEN BY PURPOSE.
              </h2>
              <p className="body-text">
                IRONFORGE was born from a singular belief: a gym should be more than equipment and mirrors. It should be a crucible — a place that tests your resolve, sharpens your discipline, and forges something unbreakable inside you.
              </p>
              <p className="body-text">
                Since 2012, we've trained over 2,400 members across every level of fitness — from complete beginners to competitive athletes. Our coaches don't follow trends. They follow science, instinct, and an obsessive attention to detail that transforms how you move, think, and perform.
              </p>
              <blockquote className="about__quote">
                "We don't just build bodies. We build character."
              </blockquote>
            </Reveal>
            <Reveal className="about__image-wrap" direction="right" delay={0.2}>
              <div className="about__image-container">
                <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900&q=80" alt="Athlete lifting weights at IRONFORGE" loading="lazy" />
                <div className="about__image-overlay" />
                <div className="about__corner-accent" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── TRAINING PROGRAMS ─── */}
        <section className="programs" id="training" aria-label="Training Programs">
          <div className="programs__bg-num" aria-hidden="true">02</div>
          <div className="section-inner">
            <Reveal>
              <span className="section-label">WHAT WE OFFER</span>
              <h2 className="section-heading">PROGRAMS BUILT<br />TO PERFORM</h2>
            </Reveal>
            <div className="programs__grid">
              {[
                {
                  img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=900&q=80',
                  tag: 'STRENGTH',
                  name: 'STRENGTH & POWER',
                  desc: 'Compound lifts, progressive overload, and a relentless pursuit of PRs. Built for those who want raw, functional strength.',
                  intensity: 90,
                  duration: '12 WEEKS',
                },
                {
                  img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=900&q=80',
                  tag: 'CONDITIONING',
                  name: 'HIIT CONDITIONING',
                  desc: 'High-intensity intervals, metabolic circuits, and precision cardio programming. Engineered for maximum fat loss.',
                  intensity: 85,
                  duration: '8 WEEKS',
                },
                {
                  img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
                  tag: 'ELITE',
                  name: 'ELITE 1-ON-1 COACHING',
                  desc: 'Personalized plans, form mastery, and relentless accountability. Your goals become our obsession.',
                  intensity: 100,
                  duration: 'ONGOING',
                },
              ].map((p, i) => (
                <Reveal key={p.name} className="program-card" delay={i * 0.15}>
                  <div className="program-card__image">
                    <img src={p.img} alt={p.name} loading="lazy" />
                    <div className="program-card__image-overlay" />
                  </div>
                  <div className="program-card__body">
                    <span className="program-card__tag">{p.tag}</span>
                    <h3 className="program-card__name">{p.name}</h3>
                    <p className="program-card__desc">{p.desc}</p>
                    <div className="program-card__intensity">
                      <span className="program-card__intensity-label">INTENSITY</span>
                      <div className="program-card__bar">
                        <div className="program-card__bar-fill" style={{ width: `${p.intensity}%` }} />
                      </div>
                    </div>
                    <div className="program-card__footer">
                      <span className="program-card__duration">{p.duration}</span>
                      <a href="#contact" className="program-card__cta">EXPLORE PROGRAM →</a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FULL BLEED IMAGE BREAK ─── */}
        <section className="image-break" aria-label="Inspirational Quote">
          <div className="image-break__bg">
            <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=900&q=80" alt="Group fitness class at IRONFORGE" loading="lazy" />
          </div>
          <div className="image-break__overlay" />
          <div className="image-break__content">
            <Reveal>
              <h2 className="image-break__title">THE FLOOR DOESN'T LIE.</h2>
              <div className="image-break__line" />
              <p className="image-break__sub">Join 2,400+ members who show up every single day.</p>
            </Reveal>
          </div>
        </section>

        {/* ─── CLASS SCHEDULE ─── */}
        <section className="schedule" id="classes" aria-label="Weekly Class Schedule">
          <div className="schedule__bg-num" aria-hidden="true">03</div>
          <div className="section-inner">
            <Reveal>
              <span className="section-label">PLAN YOUR WEEK</span>
              <h2 className="section-heading">WEEKLY CLASS<br />SCHEDULE</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="schedule__table">
                <div className="schedule__header">
                  <span>DAY</span><span>CLASS</span><span>TIME</span><span>DURATION</span><span>COACH</span><span>LEVEL</span>
                </div>
                {classSchedule.map((c, i) => (
                  <div className="schedule__row" key={i}>
                    <span className="schedule__day">{c.day}</span>
                    <span className="schedule__class">{c.cls}</span>
                    <span className="schedule__time">{c.time}</span>
                    <span className="schedule__dur">{c.dur}</span>
                    <span className="schedule__coach">{c.coach}</span>
                    <span className={`schedule__level level--${c.level.toLowerCase().replace(/\s/g, '-')}`}>{c.level}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── COACHES ─── */}
        <section className="coaches" id="coaches" aria-label="Our Coaches">
          <div className="coaches__bg-num" aria-hidden="true">04</div>
          <div className="section-inner">
            <Reveal>
              <span className="section-label">THE TEAM</span>
              <h2 className="section-heading">COACHED BY<br />THE OBSESSED</h2>
            </Reveal>
            <div className="coaches__grid">
              {[
                {
                  img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
                  name: 'Arjun Sharma',
                  title: 'HEAD STRENGTH COACH',
                  years: 9,
                  bio: 'Former national-level powerlifter. Specializes in progressive overload and movement mechanics.',
                },
                {
                  img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
                  name: 'Meera Nair',
                  title: 'HIIT & FUNCTIONAL LEAD',
                  years: 7,
                  bio: 'Certified CrossFit L3. Designs metabolic conditioning programs that push boundaries safely.',
                },
                {
                  img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=900&q=80',
                  name: 'Rahul Patel',
                  title: 'BOXING & CONDITIONING',
                  years: 6,
                  bio: 'Ex-Army fitness instructor. Brings military discipline and combat conditioning to every session.',
                },
              ].map((c, i) => (
                <Reveal key={c.name} className="coach-card" delay={i * 0.15}>
                  <div className="coach-card__image-wrap">
                    <img src={c.img} alt={c.name} loading="lazy" />
                    <div className="coach-card__overlay" />
                    <div className="coach-card__info">
                      <h3 className="coach-card__name">{c.name}</h3>
                      <span className="coach-card__title">{c.title}</span>
                      <span className="coach-card__years">{c.years} Years</span>
                    </div>
                  </div>
                  <div className="coach-card__body">
                    <p className="coach-card__bio">{c.bio}</p>
                    <a href="#" className="coach-card__social" aria-label={`${c.name} Instagram`}>{Icons.instagram}</a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── TRANSFORMATION GALLERY ─── */}
        <section className="gallery" aria-label="Transformation Results">
          <div className="gallery__bg-num" aria-hidden="true">05</div>
          <div className="section-inner">
            <Reveal>
              <span className="section-label">PROOF OVER PROMISES</span>
              <h2 className="section-heading">REAL PEOPLE.<br />REAL RESULTS.</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="gallery__grid">
                <div className="gallery__item gallery__item--tall">
                  <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900&q=80" alt="Member transformation" loading="lazy" />
                  <div className="gallery__item-overlay" />
                  <span className="gallery__stat">–18 kg in 3 months</span>
                </div>
                <div className="gallery__item">
                  <img src="https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=900&q=80" alt="Boxing training" loading="lazy" />
                  <div className="gallery__item-overlay" />
                  <span className="gallery__stat">+40% endurance</span>
                </div>
                <div className="gallery__item">
                  <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=80" alt="Gym floor training" loading="lazy" />
                  <div className="gallery__item-overlay" />
                  <span className="gallery__stat">12 week transformation</span>
                </div>
                <div className="gallery__item">
                  <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80" alt="Female athlete training" loading="lazy" />
                  <div className="gallery__item-overlay" />
                  <span className="gallery__stat">–22 kg in 5 months</span>
                </div>
                <div className="gallery__item">
                  <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=900&q=80" alt="Weight training results" loading="lazy" />
                  <div className="gallery__item-overlay" />
                  <span className="gallery__stat">2x strength gains</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── TESTIMONIALS ─── */}
        <section className="testimonials" aria-label="Member Testimonials">
          <div className="testimonials__bg-num" aria-hidden="true">06</div>
          <div className="section-inner">
            <Reveal>
              <span className="section-label">MEMBER VOICES</span>
              <h2 className="section-heading">WHAT OUR<br />MEMBERS SAY</h2>
            </Reveal>
            <div className="testimonials__grid">
              {[
                {
                  quote: "I've tried 6 gyms in Pune. IRONFORGE is the only one that actually changed how I train. The coaching is on another level.",
                  name: 'Vikram S.',
                  since: 'Member since 2023',
                },
                {
                  quote: 'Lost 22kg in 5 months. The coaches here don\'t let you quit. Best decision of my life.',
                  name: 'Ananya M.',
                  since: 'Member since 2022',
                },
                {
                  quote: 'The equipment, the community, the programming — everything is dialed in. This is not a regular gym.',
                  name: 'Rohit K.',
                  since: 'Member since 2021',
                },
              ].map((t, i) => (
                <Reveal key={t.name} className={`testimonial-card ${i === 0 ? 'testimonial-card--featured' : ''}`} delay={i * 0.15}>
                  <span className="testimonial-card__quote-mark">"</span>
                  <p className="testimonial-card__text">{t.quote}</p>
                  <div className="testimonial-card__stars">
                    {[...Array(5)].map((_, si) => <span key={si}>{Icons.star}</span>)}
                  </div>
                  <div className="testimonial-card__author">
                    <span className="testimonial-card__name">{t.name}</span>
                    <span className="testimonial-card__since">{t.since}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── PRICING ─── */}
        <section className="pricing" id="pricing" aria-label="Membership Pricing">
          <div className="pricing__bg-num" aria-hidden="true">07</div>
          <div className="section-inner">
            <Reveal>
              <span className="section-label">MEMBERSHIPS</span>
              <h2 className="section-heading">INVEST IN<br />YOURSELF</h2>
              <p className="pricing__sub">No lock-in contracts. Cancel anytime.</p>
            </Reveal>
            <div className="pricing__grid">
              {[
                {
                  name: 'FORGE STARTER',
                  price: '2,499',
                  popular: false,
                  features: ['Full gym access', 'Basic group classes', 'Locker access', 'IRONFORGE app access'],
                },
                {
                  name: 'FORGE PRO',
                  price: '4,499',
                  popular: true,
                  features: ['Everything in Starter', 'Unlimited classes', '2 PT sessions/month', 'Nutrition guidance', 'Priority booking'],
                },
                {
                  name: 'FORGE ELITE',
                  price: '8,999',
                  popular: false,
                  features: ['Everything in Pro', 'Daily PT sessions', 'Custom meal plan', 'Recovery suite access', 'Priority support'],
                },
              ].map((p, i) => (
                <Reveal key={p.name} className={`pricing-card ${p.popular ? 'pricing-card--popular' : ''}`} delay={i * 0.15}>
                  {p.popular && <span className="pricing-card__badge">MOST POPULAR</span>}
                  <h3 className="pricing-card__name">{p.name}</h3>
                  <div className="pricing-card__price">
                    <span className="pricing-card__currency">₹</span>
                    <span className="pricing-card__amount">{p.price}</span>
                    <span className="pricing-card__period">/mo</span>
                  </div>
                  <ul className="pricing-card__features">
                    {p.features.map((f) => (
                      <li key={f}>{Icons.checkmark}<span>{f}</span></li>
                    ))}
                  </ul>
                  <a href="#contact" className={`btn ${p.popular ? 'btn--amber' : 'btn--ghost-ivory'}`}>
                    {p.popular ? 'GET STARTED →' : 'CHOOSE PLAN'}
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA BANNER ─── */}
        <section className="cta-banner" id="contact" aria-label="Free Trial Signup">
          <div className="cta-banner__bg">
            <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=900&q=80" alt="" loading="lazy" />
          </div>
          <div className="cta-banner__overlay" />
          <div className="cta-banner__ember" />
          <div className="cta-banner__content">
            <Reveal>
              <span className="section-label">LIMITED SPOTS AVAILABLE</span>
              <h2 className="cta-banner__title">YOUR FIRST WEEK IS FREE.</h2>
              <p className="cta-banner__sub">No commitment. No pressure. Just results.</p>
              <form className="cta-banner__form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter your email" className="cta-banner__input" aria-label="Email address" />
                <button type="submit" className="btn btn--amber">CLAIM YOUR FREE WEEK →</button>
              </form>
              <p className="cta-banner__note">Join 2,400+ members already training at IRONFORGE</p>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="footer" aria-label="Site Footer">
        <div className="footer__inner">
          <div className="footer__col footer__col--brand">
            <Logo />
            <p className="footer__tagline">FORGE YOUR LIMITS.</p>
            <div className="footer__socials">
              <a href="#" aria-label="Instagram">{Icons.instagram}</a>
              <a href="#" aria-label="YouTube">{Icons.youtube}</a>
              <a href="#" aria-label="Twitter/X">{Icons.twitter}</a>
            </div>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">QUICK LINKS</h4>
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#training">Programs</a>
            <a href="#classes">Schedule</a>
            <a href="#coaches">Coaches</a>
            <a href="#contact">Blog</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">PROGRAMS</h4>
            <a href="#training">Strength</a>
            <a href="#training">HIIT</a>
            <a href="#training">Boxing</a>
            <a href="#training">Coaching</a>
            <a href="#training">Nutrition</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">CONTACT</h4>
            <p className="footer__contact-line">{Icons.mapPin} 42 Iron Lane, Koregaon Park, Pune 411001</p>
            <p className="footer__contact-line">{Icons.phone} +91-20-4567-8900</p>
            <p className="footer__contact-line">{Icons.email} forge@ironforge.in</p>
            <div className="footer__hours">
              <p>Mon–Sat: 5 AM – 11 PM</p>
              <p>Sun: 6 AM – 10 PM</p>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2025 IRONFORGE GYM. All rights reserved.</span>
          <span className="footer__bottom-center">PUNE, INDIA — EST. 2012</span>
          <span className="footer__bottom-links">
            <a href="#">Privacy Policy</a> · <a href="#">Terms</a> · <a href="#">Careers</a>
          </span>
        </div>
      </footer>
    </>
  );
}
