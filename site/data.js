/* Rocket Drinks website — copy & image map (pt-BR). Replace placeholders marked [PH]. */
(function () {
  var P = 'assets/photos/';
  window.RD = {
    P: P,
    logoWhite: 'assets/logo/rocket-logo-white.png',
    logoCopper: 'assets/logo/rocket-logo-copper.png',
    lineArt: 'assets/illustrations/line-glasses.png',
    // Link do sistema de orçamentos — TODOS os botões "Pedir orçamento" usam este valor e abrem em nova aba.
    orcamentoUrl: 'https://rocketdrinks.com.br/orcamentos',
    nav: [
      { label: 'Início', href: '#home' },
      { label: 'Páginas', href: '#', children: [
        { label: 'Galeria', href: '#galeria' },
        { label: 'Pacotes', href: '#pacotes' }, { label: 'Perguntas', href: '#faq' },
        { label: 'Em breve', href: '#em-breve' }] },
      { label: 'Sobre', href: '#sobre' },
      { label: 'Contato', href: '#contato' }
    ],
    hero: {
      slides: [P + 'bar-enjoy-the-moment.jpg', P + 'aperol-bar.jpg', P + 'whiskey-sour.jpg'],
      script: 'Rocket', text: 'Drinks',
      tagline: 'Bar de drinks para casamentos & eventos'
    },
    about: {
      title: 'O bar que leva drinks, bartenders e boas histórias até a sua festa',
      body: 'A Rocket Drinks monta um bar completo no seu evento: balcão, carta de drinks, copos e uma equipe uniformizada que cuida de tudo, do primeiro ao último brinde.',
      left: P + 'grapefruit-signature.jpg', right: P + 'copper-mug-guest.jpg'
    },
    events: {
      title: 'Para todo tipo de celebração',
      body: 'Casamentos, aniversários, formaturas e eventos de empresa. Cada festa ganha um bar do seu jeito.',
      items: [
        { title: 'Casamentos', image: P + 'champagne-tower.jpg', lines: ['Torre de taças', 'Carta pensada com os noivos'] },
        { title: 'Aniversários', image: P + 'guest-green-dress.jpg', lines: ['15 anos, 30, 50…', 'Drinks com a cara da festa'] },
        { title: 'Corporativo', image: P + 'bartenders.jpg', lines: ['Happy hours e confraternizações', 'Atendimento personalizado'] },
        { title: 'Formaturas', image: P + 'bar-cloche.jpg', lines: ['Open bar a noite inteira', 'Equipe dimensionada por convidado'] }
      ]
    },
    house: {
      title: 'Coquetéis da casa', image: P + 'copper-mugs-foam.jpg',
      items: [
        { name: 'Moscow Mule', price: 'Clássico', description: 'Vodka, limão, xarope de gengibre e espuma cítrica, servido na caneca de cobre.' },
        { name: 'Sunset Spritz', price: 'Autoral', description: 'Aperol, xarope de morango e suco de limão.' },
        { name: 'Whiskey Sour', price: 'Clássico', description: 'Whiskey, limão siciliano, xarope de açúcar e albumina.' }
      ]
    },
    specials: {
      title: 'Experiências Rocket', tall: P + 'copper-mug-hand.jpg', short: P + 'gin-splash.jpg',
      items: [
        { name: 'Torre de taças', description: 'O brinde mais fotografado da noite, montado e servido pela nossa equipe.' },
        { name: 'Estação de Aperol', description: 'Spritz à vontade, com laranja fresca e taças geladas o tempo todo.' },
        { name: 'Whiskey Bar', description: 'Um bar pensado para os amantes de whiskey.' }
      ]
    },
    marquee: [
      [{ word: 'Moscow Mule', image: P + 'copper-mug-hand.jpg' }, { word: 'Aperol Spritz', image: P + 'aperol-station.jpg' }, { word: 'Gin Tônica', image: P + 'gin-splash.jpg' }, { word: 'Whiskey Sour', image: P + 'whiskey-sour.jpg' }],
      [{ word: 'Torre de taças', image: P + 'champagne-tower.jpg' }, { word: 'Open bar', image: P + 'bar-cloche.jpg' }, { word: 'Enjoy the moment', image: P + 'grapefruit-signature.jpg' }, { word: 'Bar itinerante', image: P + 'copper-mugs-foam.jpg' }]
    ],
    cover: [P + 'aperol-bar.jpg', P + 'wedding-tower-wide.jpg', P + 'bar-enjoy-the-moment.jpg', P + 'aperol-station.jpg', P + 'team.jpg'],
    experience: {
      title: 'Uma experiência que começa no primeiro brinde',
      body: 'Da montagem do bar à última dose, nossa equipe cuida de cada detalhe para você aproveitar a festa ao lado dos seus convidados.',
      a: P + 'aperol-station.jpg', b: P + 'whiskey-sour.jpg'
    },
    testimonials: [
      { quote: 'Aaah, eu amo essa parceria!!! Fico muito feliz em fazer parte dessa história, vendo a empresa crescer e manter a excelência no atendimento e a qualidade que me encantou desde o primeiro encontro! A Rocket sempre esteve presente em momentos especiais da minha vida, dos meus familiares e amigos! E que nossos reencontros permaneçam constantes!', author: 'Natalie', role: 'Formatura' },
      { quote: 'Gostaríamos de agradecer imensamente ao serviço prestado em nosso casamento! Vocês foram impecáveis, atenciosos, animados!!! Bebidas ótimas!!!! Obrigada por tudo! Estarão sempre em nossos corações, fazendo parte desse dia tão especial para nós.', author: 'Gabriela', role: 'Casamento' },
      { quote: 'Não poderíamos deixar de agradecer ao bar que foi simplesmente impecável! Cada drink preparado com capricho, cada detalhe do serviço fez toda a diferença na nossa festa. Vocês entregaram os melhores drinks que poderíamos ter, com uma equipe atenciosa, animada e sempre pronta para brindar com a gente esse momento tão especial em mais um momento lindo da nossa família. Sempre a Rocket com a gente. Obrigada por levarem tanta energia boa e por ajudarem a tornar nossa noite inesquecível!', author: 'Ana', role: 'Casamento' },
      { quote: 'Todo mundo amou os drinks; os bartenders sacaram rápido os gostos de cada um. Eu e minha namorada, quando íamos nos aproximar da bancada, eles nos viam nos aproximando e já iam preparando o drink que mais gostamos, super rápidos e simpáticos. Com toda certeza a próxima festa que fizer, vou chamar vocês de novo! E o drink que criaram a pedido meu... Acredito que foi um dos mais pedidos da noite!', author: 'Guilherme', role: 'Formatura' },
      { quote: 'Tudo incrível como sempre. Atendimento impecável e bartenders atenciosos.', author: 'Sicredi', role: 'Evento corporativo' }
    ],
    // Galeria: 37 fotos (pasta assets/photos/galeria). NN-p.jpg = versão leve da grade; NN.jpg = foto inteira ao ampliar.
    gallery: Array.from({ length: 37 }, function (_, i) {
      var n = String(i + 1).padStart(2, '0');
      return { src: P + 'galeria/' + n + '-p.jpg', full: P + 'galeria/' + n + '.jpg', alt: 'Rocket Drinks em evento, foto ' + (i + 1) };
    }),
    // Pacotes vêm do sistema de orçamentos (rocket-config.json, editado pelo admin).
    // Esta lista é só a reserva, caso o arquivo não carregue.
    plansUrl: ['/rocket-config.json', 'https://rocketdrinks.com.br/rocket-config.json'],
    plans: [
      { name: 'Plano Caipirinhas', description: 'Uma opção prática e acessível.', price: 'Sob consulta', features: ['Até 6 sabores de caipirinhas', '05h de serviço', 'Equipe por faixa de convidados', 'Copos de vidro, utensílios e insumos de bar', 'Vodka, Saquê e Cachaça'] },
      { name: 'Plano Rocket', description: 'Completo, variado e equilibrado.', price: 'Sob consulta', featured: true, features: ['6 opções de drinks + 2 caipirinhas', '05h de serviço', 'Equipe por faixa de convidados', 'Copos de vidro, utensílios e insumos de bar', 'Destilados nacionais'] },
      { name: 'Plano Gold', description: 'Exclusividade premium para impressionar seus convidados.', price: 'Sob consulta', features: ['6 opções de drinks + 2 caipirinhas', '05h de serviço', 'Equipe por faixa de convidados', 'Copos de vidro, utensílios e insumos de bar', 'Destilados importados'] }
    ],
    faq: [
      { q: 'Vocês levam toda a estrutura do bar?', a: 'Sim. Levamos balcão, utensílios, copos, insumos e a equipe de bartenders. O gelo não está incluso e fica por conta do contratante.' },
      { q: 'Com quanto tempo devo pedir o orçamento?', a: 'Quanto antes, melhor. Datas de alta temporada costumam fechar com meses de antecedência.' },
      { q: 'Dá para montar uma carta personalizada?', a: 'Sim, a carta é montada de acordo com seus gostos e preferências. A ideia é deixar o bar a cara do seu evento.' },
      { q: 'Vocês têm opções sem álcool?', a: 'Temos drinks sem álcool em todos os pacotes, dessa forma proporcionamos um atendimento personalizado para todos os convidados.' },
      { q: 'Atendem eventos corporativos?', a: 'Atendemos casamentos, aniversários, formaturas, happy hours e confraternizações de empresa.' }
    ],
    footer: { // [PH] dados de contato reais
      left: { title: 'Contato', lines: ['WhatsApp (51) 99675-3692', 'rocketdrinkss@gmail.com'] },
      center: { title: 'Atendimento', lines: ['Bar itinerante para eventos', 'Sua festa, nosso bar'] },
      right: { title: 'Horário', lines: ['Eventos todos os dias'] },
      copyright: '© 2026 Rocket Drinks · Todos os direitos reservados'
    }
  };
})();
