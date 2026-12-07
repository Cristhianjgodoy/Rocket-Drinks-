/* Loads the Rocket Drinks component library for this UI kit.
   Uses the compiled bundle (../../_ds_bundle.js) when present; otherwise transpiles
   the component sources in-browser so the kit still runs before the bundle is built. */
(function () {
  var NS = 'RocketDrinksDesignSystem_3dd082';
  var ROOT = 'components/';
  var FILES = ['core/Button', 'core/Reveal', 'core/ScriptHeading', 'core/SectionHeading',
    'navigation/SiteHeader', 'navigation/SiteFooter', 'navigation/PageBanner', 'navigation/BackToTop',
    'menu/MenuItem', 'cards/EventCard', 'cards/BlogCard', 'cards/TeamCard', 'cards/PricingCard',
    'media/Marquee', 'media/CoverFlow', 'media/GalleryGrid',
    'content/Testimonial', 'content/Accordion', 'content/Countdown'];
  function ready() { window.dispatchEvent(new Event('rd-ds-ready')); window.__rdReady = true; }
  if (window[NS] && window[NS].Button) { ready(); return; }
  Promise.all(FILES.map(function (f) { return fetch(ROOT + f + '.src.js').then(function (r) { return r.text(); }); }))
    .then(function (srcs) {
      var names = FILES.map(function (f) { return f.split('/')[1]; });
      var body = srcs.map(function (s) {
        return s.replace(/^import[^;]+;\s*$/gm, '').replace(/export function /g, 'function ').replace(/^const (SIZES|pad) /gm, 'var $1 ');
      }).join('\n');
      var code = '(function(){var useState=React.useState,useEffect=React.useEffect,useRef=React.useRef;\n' + body +
        '\nwindow.' + NS + '={' + names.join(',') + '};})();';
      var out = Babel.transform(code, { presets: ['react'] }).code;
      (0, eval)(out);
      ready();
    })
    .catch(function (e) { console.error('ds-loader failed', e); });
})();
