/* Inner pages: Sobre, Equipe, Galeria, Pacotes, Perguntas, Contato, Em breve, 404. */
const DSP = () => window.RocketDrinksDesignSystem_3dd082;
const BANNER = window.RD.P + 'aperol-bar.jpg';

function Inner({ title, crumb, image, go, children, label }) {
  const { PageBanner } = DSP();
  return (
    <div data-screen-label={label || title}>
      <PageBanner title={title} image={image || BANNER} crumbs={[{ label: 'Início', href: '#home' }, { label: crumb || title }]} onNavigate={go} />
      {children}
    </div>
  );
}

function SobrePage({ go }) {
  return (
    <Inner title="Sobre nós" crumb="Sobre" image={window.RD.P + 'bar-enjoy-the-moment.jpg'} go={go}>
      <Experience />
      <div style={{ paddingTop: 100 }}><MarqueeBand /></div>
      <About go={go} />
      <div style={{ height: 100 }} />
    </Inner>
  );
}

function EquipePage({ go }) {
  const { TeamCard, Reveal } = DSP();
  return (
    <Inner title="Nossa equipe" crumb="Equipe" image={window.RD.P + 'bartenders.jpg'} go={go}>
      <section className="rd-section"><div className="rd-container hm-grid4" style={{ rowGap: 56 }}>
        {window.RD.team.map((t, k) => <Reveal key={k} delay={(k % 4) * 120}><TeamCard {...t} /></Reveal>)}
      </div></section>
    </Inner>
  );
}

function GaleriaPage({ go }) {
  const { GalleryGrid } = DSP();
  return (
    <Inner title="Galeria" image={window.RD.P + 'champagne-tower.jpg'} go={go}>
      <section className="rd-section"><div className="rd-container">
        <GalleryGrid images={window.RD.gallery.map((src) => ({ src }))} />
      </div></section>
    </Inner>
  );
}

function PacotesPage({ go }) {
  const { SectionHeading, PricingCard, Reveal } = DSP();
  return (
    <Inner title="Pacotes" image={window.RD.P + 'aperol-station.jpg'} go={go}>
      <section className="rd-section"><div className="rd-container">
        <SectionHeading title="Escolha seu bar">Todos os pacotes incluem estrutura, insumos e equipe. O valor final depende do número de convidados e da duração do evento.</SectionHeading>
        <div className="hm-grid3" style={{ marginTop: 60, gap: 24 }}>
          {window.RD.plans.map((p, k) => <Reveal key={k} delay={k * 130}><PricingCard {...p} ctaHref={window.RD.orcamentoUrl} /></Reveal>)}
        </div>
      </div></section>
    </Inner>
  );
}

function FaqPage({ go }) {
  const { Accordion, Reveal, Button } = DSP();
  return (
    <Inner title="Perguntas frequentes" crumb="Perguntas" image={window.RD.P + 'copper-mugs-foam.jpg'} go={go}>
      <section className="rd-section"><div className="rd-container hm-faq">
        <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' }}>
          <h2 className="rd-h2">Tudo o que você precisa saber antes do brinde</h2>
          <p className="rd-body">Não encontrou sua dúvida? Fale com a gente e respondemos rapidinho.</p>
          <Button href="#contato" onClick={(e) => { e.preventDefault(); go('#contato'); }}>Falar com a gente</Button>
        </Reveal>
        <Reveal delay={150}><Accordion items={window.RD.faq} /></Reveal>
      </div></section>
    </Inner>
  );
}

function ContatoPage({ go }) {
  const { Reveal, Button } = DSP();
  const f = window.RD.footer;
  return (
    <Inner title="Contato" image={window.RD.P + 'whiskey-sour.jpg'} go={go}>
      <section className="rd-section"><div className="rd-container hm-split" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <Reveal><h2 className="rd-h2">Vamos brindar juntos?</h2></Reveal>
          <Reveal delay={120}><p className="rd-body" style={{ maxWidth: 460 }}>Conte a data, o local e o número de convidados. A gente monta a proposta do seu bar.</p></Reveal>
          <Reveal delay={220} className="hm-contact">
            <div><h3 className="rd-h4">{f.left.title}</h3>{f.left.lines.map((l, k) => <p key={k} className="rd-small">{l}</p>)}</div>
            <div><h3 className="rd-h4">{f.right.title}</h3>{f.right.lines.map((l, k) => <p key={k} className="rd-small">{l}</p>)}</div>
          </Reveal>
          <Reveal delay={320}><Button href={window.RD.orcamentoUrl}>Pedir orçamento</Button></Reveal>
        </div>
        <Photo src={window.RD.P + 'bar-cloche.jpg'} ratio="1/1" parallax={0.06} reveal="clip-side" />
      </div></section>
      <Photo src={window.RD.P + 'bar-enjoy-the-moment.jpg'} height={420} parallax={0.12} reveal="fade" hover={false} />
    </Inner>
  );
}

function FullScreen({ image, children, label }) {
  return (
    <section className="hm-full" data-screen-label={label}>
      <div className="hm-full__bg" style={{ backgroundImage: 'url(' + image + ')' }} />
      <div className="hm-hero__shade" />
      <div className="hm-full__in">{children}</div>
    </section>
  );
}

function EmBrevePage({ go }) {
  const { ScriptHeading, Countdown, Reveal } = DSP();
  const target = new Date(Date.now() + 1000 * 60 * 60 * 24 * 21).toISOString();
  return (
    <FullScreen image={window.RD.P + 'grapefruit-signature.jpg'} label="Em breve">
      <ScriptHeading script="Em" text="Breve" size="xl" animate />
      <Reveal delay={600}><p className="rd-body" style={{ maxWidth: 460, textAlign: 'center' }}>Um drink novo está saindo do forno. Volte logo para conhecer o próximo lançamento da carta Rocket.</p></Reveal>
      <Reveal delay={800}><Countdown target={target} /></Reveal>
    </FullScreen>
  );
}

function NotFoundPage({ go }) {
  const { Button, Reveal } = DSP();
  return (
    <FullScreen image={window.RD.P + 'champagne-tower.jpg'} label="404">
      <Reveal effect="zoom"><div style={{ font: '400 200px/1 var(--font-sans)', letterSpacing: '-0.02em' }}>404</div></Reveal>
      <Reveal delay={200}><h2 className="rd-h2">Ops! Essa página saiu pra dançar</h2></Reveal>
      <Reveal delay={350}><Button href="#home" onClick={(e) => { e.preventDefault(); go('#home'); }}>Voltar ao início</Button></Reveal>
    </FullScreen>
  );
}

Object.assign(window, { SobrePage, EquipePage, GaleriaPage, PacotesPage, FaqPage, ContatoPage, EmBrevePage, NotFoundPage });
