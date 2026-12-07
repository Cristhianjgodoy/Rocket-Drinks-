/* App shell: hash router, header/footer, preloader, page wipe, cursor. */
const { useState: useStateA, useEffect: useEffectA } = React;

const ROUTES = {
  home: () => window.HomePage, sobre: () => window.SobrePage, equipe: () => window.EquipePage,
  galeria: () => window.GaleriaPage, pacotes: () => window.PacotesPage, faq: () => window.FaqPage,
  contato: () => window.ContatoPage, 'em-breve': () => window.EmBrevePage,
  '404': () => window.NotFoundPage
};

function currentRoute() {
  const r = (location.hash || '#home').slice(1);
  return ROUTES[r] ? r : 'home';
}

function App() {
  const { SiteHeader, SiteFooter, BackToTop } = window.RocketDrinksDesignSystem_3dd082;
  const RD = window.RD;
  const [route, setRoute] = useStateA(currentRoute);
  const [phase, setPhase] = useStateA(null);
  const [loaded, setLoaded] = useStateA(() => sessionStorage.getItem('rd-preloaded') === '1');

  useEffectA(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.getAttribute('href') !== RD.orcamentoUrl) return;
      e.preventDefault();
      if (/^https?:/.test(RD.orcamentoUrl)) window.open(RD.orcamentoUrl, '_blank', 'noopener');
      else console.warn('Rocket Drinks: defina RD.orcamentoUrl em data.js com o link do sistema de orçamentos.');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  const go = (href) => {
    if (!href || href === '#' || href === RD.orcamentoUrl) return;
    const r = href.replace('#', '');
    if (!ROUTES[r]) return;
    if (r === route) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    setPhase('in');
    setTimeout(() => {
      setRoute(r);
      history.replaceState(null, '', '#' + r);
      window.scrollTo(0, 0);
      setPhase('out');
      setTimeout(() => setPhase(null), 750);
    }, 650);
  };

  const links = RD.nav.map((l) => {
    const childActive = l.children && l.children.some((c) => c.href === '#' + route);
    return { ...l, active: l.href === '#' + route || childActive };
  });
  const Page = ROUTES[route]();
  const full = route === 'em-breve' || route === '404';

  return (
    <>
      {!loaded ? <Preloader onDone={() => { sessionStorage.setItem('rd-preloaded', '1'); setLoaded(true); }} /> : null}
      <SiteHeader logoSrc={RD.logoWhite} links={links} ctaLabel="Pedir orçamento" ctaHref={RD.orcamentoUrl} onNavigate={go} />
      <main key={route}><Page go={go} /></main>
      {!full ? <SiteFooter logoSrc={RD.logoCopper} {...RD.footer} /> : null}
      <BackToTop />
      <PageWipe phase={phase} />
      <Cursor />
    </>
  );
}

function bootRD() { if (window.__rdBooted) return; window.__rdBooted = true; ReactDOM.createRoot(document.getElementById('root')).render(<App />); }
if (window.__rdReady) bootRD(); else window.addEventListener('rd-ds-ready', bootRD, { once: true });
