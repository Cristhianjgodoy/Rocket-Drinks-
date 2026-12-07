/* Home page — blocks 1–10 of the model, top to bottom. */
const { useState: useStateH, useEffect: useEffectH } = React;
const DS = () => window.RocketDrinksDesignSystem_3dd082;

function Hero() {
  const { ScriptHeading, Reveal } = DS();
  const h = window.RD.hero;
  const [i, setI] = useStateH(0);
  const [m, setM] = useStateH({ x: 0, y: 0 });
  useEffectH(() => { const t = setInterval(() => setI((v) => (v + 1) % h.slides.length), 6500); return () => clearInterval(t); }, []);
  const onMove = (e) => { const r = e.currentTarget.getBoundingClientRect(); setM({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 }); };
  const drift = useParallax(0.35);
  return (
    <section className="hm-hero" onMouseMove={onMove} data-screen-label="Home · Banner">
      {h.slides.map((src, k) => (
        <div key={k} className={'hm-hero__slide' + (k === i ? ' is-on' : '')}>
          <div className="hm-hero__img" key={k === i ? 'on' + i : 'off'} style={{ backgroundImage: 'url(' + src + ')' }} />
        </div>
      ))}
      <div className="hm-hero__shade" />
      <div ref={drift} className="hm-hero__content">
        <div style={{ transform: 'translate3d(' + (m.x * -24) + 'px,' + (m.y * -14) + 'px,0)', transition: 'transform 1.2s var(--ease-out)' }}>
          <ScriptHeading key={i} script={h.script} text={h.text} animate delay={200} />
        </div>
        <Reveal delay={900} effect="fade"><p className="rd-ui" style={{ margin: 0, fontSize: 13, letterSpacing: 4 }}>{h.tagline}</p></Reveal>
      </div>
      <div className="hm-hero__count rd-ui">
        <span>{'0' + (i + 1)}</span>
        <span className="hm-hero__track"><span key={i} /></span>
        <span style={{ opacity: .5 }}>{'0' + h.slides.length}</span>
      </div>
      <div className="hm-hero__scroll"><span /></div>
    </section>
  );
}

function About({ go }) {
  const { Button, Reveal } = DS();
  const a = window.RD.about;
  return (
    <section className="hm-about" data-screen-label="Home · Sobre">
      <Drift speed={0.08} className="hm-about__ph hm-about__ph--l"><Photo src={a.left} ratio="550/725" reveal="clip" /></Drift>
      <Drift speed={-0.05} className="hm-about__ph hm-about__ph--r"><Photo src={a.right} ratio="550/663" reveal="clip" delay={200} /></Drift>
      <div className="hm-about__card">
        <Reveal><h2 className="rd-h2" style={{ maxWidth: 470, margin: '0 auto' }}>{a.title}</h2></Reveal>
        <Reveal delay={150} effect="zoom"><img src={window.RD.logoCopper} alt="" className="hm-about__mark" /></Reveal>
        <Reveal delay={250}><p className="rd-body" style={{ maxWidth: 380, margin: '0 auto' }}>{a.body}</p></Reveal>
        <Reveal delay={350}><Button href={window.RD.orcamentoUrl}>Pedir orçamento</Button></Reveal>
      </div>
    </section>
  );
}

function Events() {
  const { SectionHeading, EventCard, Reveal } = DS();
  const e = window.RD.events;
  return (
    <section className="rd-section" data-screen-label="Home · Eventos">
      <div className="rd-container">
        <SectionHeading title={e.title}>{e.body}</SectionHeading>
        <div className="hm-grid4" style={{ marginTop: 60 }}>
          {e.items.map((it, k) => <Reveal key={k} delay={k * 130}><EventCard {...it} /></Reveal>)}
        </div>
      </div>
    </section>
  );
}

function House() {
  const { MenuItem, Reveal } = DS();
  const h = window.RD.house;
  return (
    <section className="rd-band" style={{ padding: '80px 0' }} data-screen-label="Home · Coquetéis da casa">
      <div className="rd-container hm-split">
        <Photo src={h.image} ratio="715/650" parallax={0.06} reveal="clip-side" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <Reveal><h2 className="rd-h2">{h.title}</h2></Reveal>
          {h.items.map((it, k) => <Reveal key={k} delay={120 + k * 120}><MenuItem {...it} /></Reveal>)}
        </div>
      </div>
    </section>
  );
}

function Specials() {
  const { MenuItem, Reveal } = DS();
  const s = window.RD.specials;
  return (
    <section className="rd-section" data-screen-label="Home · Especiais">
      <div className="rd-container hm-specials">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <Reveal><h2 className="rd-h2">{s.title}</h2></Reveal>
          {s.items.map((it, k) => <Reveal key={k} delay={120 + k * 120}><MenuItem {...it} /></Reveal>)}
        </div>
        <Drift speed={0.04}><Photo src={s.tall} ratio="375/590" reveal="clip" /></Drift>
        <Drift speed={-0.06} style={{ marginTop: 40 }}><Photo src={s.short} ratio="300/490" reveal="clip" delay={200} /></Drift>
      </div>
    </section>
  );
}

function MarqueeBand() {
  const { Marquee, CoverFlow } = DS();
  const rows = window.RD.marquee;
  return (
    <section style={{ paddingBottom: 100, overflowX: 'clip' }} data-screen-label="Home · Faixa rolante">
      <div style={{ borderTop: '1px solid var(--line)' }}>
        <Marquee items={rows[0]} duration={38} />
        <Marquee items={rows[1]} direction="right" duration={42} outline />
      </div>
      <div className="rd-container" style={{ marginTop: 80 }}>
        <CoverFlow height={400} images={window.RD.cover.map((src) => ({ src }))} />
      </div>
    </section>
  );
}

function Experience() {
  const { Reveal } = DS();
  const x = window.RD.experience;
  return (
    <section className="rd-band hm-exp" data-screen-label="Home · Experiência">
      <img src={window.RD.lineArt} alt="" className="hm-exp__art" />
      <div className="rd-container hm-exp__grid">
        <div className="hm-exp__left">
          <Reveal><h2 className="rd-h2" style={{ maxWidth: 440 }}>{x.title}</h2></Reveal>
          <Drift speed={0.07} style={{ marginTop: 70, paddingLeft: '22%' }}><Photo src={x.a} ratio="430/570" reveal="clip" /></Drift>
        </div>
        <div className="hm-exp__right">
          <Drift speed={-0.04}><Photo src={x.b} ratio="520/630" reveal="clip" delay={150} /></Drift>
          <Reveal delay={200}><p className="rd-body" style={{ marginTop: 32 }}>{x.body}</p></Reveal>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  const { Testimonial } = DS();
  return (
    <section style={{ padding: '100px 0 40px' }} data-screen-label="Home · Depoimento">
      <div className="rd-container"><Testimonial items={window.RD.testimonials} /></div>
    </section>
  );
}

function HomePage({ go }) {
  return (
    <>
      <Hero />
      <About go={go} />
      <Events />
      <House />
      <Specials />
      <MarqueeBand />
      <Experience />
      <Quote />
    </>
  );
}

Object.assign(window, { HomePage, Hero, About, Events, House, Specials, MarqueeBand, Experience, Quote });
