// Vanilla JS, sem dependências externas.
// 1) Anima uma rede de pontos conectados no <canvas id="bg-network">, remetendo a tecnologia.
// 2) Destaca no menu o link da seção visível na tela.

(function () {
  var canvas = document.getElementById('bg-network');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var width, height, dpr;
  var nodes = [];
  var colors = ['#8B5CF6', '#22D3EE', '#F472B6', '#FBBF24'];
  var NODE_COUNT = 60;
  var LINK_DIST = 130;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeNodes() {
    nodes = [];
    var count = width < 640 ? Math.round(NODE_COUNT * 0.5) : NODE_COUNT;
    for (var i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length]
      });
    }
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      for (var j = i + 1; j < nodes.length; j++) {
        var m = nodes[j];
        var dx = n.x - m.x;
        var dy = n.y - m.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          ctx.strokeStyle = 'rgba(255,255,255,' + (0.12 * (1 - dist / LINK_DIST)) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }
    }

    for (var k = 0; k < nodes.length; k++) {
      var node = nodes[k];
      ctx.fillStyle = node.color;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (!reduceMotion) {
      requestAnimationFrame(step);
    }
  }

  resize();
  makeNodes();

  if (reduceMotion) {
    // Desenha um único frame estático e para — respeita a preferência do usuário.
    step();
  } else {
    step();
  }

  window.addEventListener('resize', function () {
    resize();
    makeNodes();
  });

  // ---- Destaque de navegação ----
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
  var sections = navLinks
    .map(function (link) {
      return document.getElementById(link.getAttribute('href').replace('#', ''));
    })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
              link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s); });
  }
})();

// ============================================================
// Sistema de tradução (i18n)
// ============================================================
(function () {
  var translations = {
    pt: {
      page_title: 'Paulo Rogerio Olivetti Junior — Portfólio',
      skip_link: 'Ir para o conteúdo',
      nav_aria: 'Navegação principal',
      lang_toggle: 'Alternar idioma',
      chips_aria: 'Áreas de atuação',
      nav_about: 'Sobre',
      nav_projects: 'Projetos',
      nav_info: 'Info',
      nav_contact: 'Contato',
      hero_semester: '2º semestre 2026 · DSM · Fatec Jacareí',
      hero_hi: 'Oi, eu sou o',
      hero_lead: 'Analista de Suporte migrando de cabeça pro desenvolvimento web — curioso, cheio de ideias e sempre testando alguma coisa nova.',
      hero_body: 'Há mais de 10 anos em TI corporativa, com forte atuação em suporte N2/N3 e Citrix XenApp/XenDesktop, e agora tô construindo minhas habilidades de front-end e back-end na Fatec. O plano é juntar essas duas bagagens pra criar coisas completas, do servidor até a tela.',
      chip_dev: 'Dev em formação',
      chip_support: 'Suporte técnico',
      chip_citrix: 'Citrix XenApp/XenDesktop',
      stack_title: 'Tecnologias que já usei',
      stack_aria: 'Tecnologias',
      projects_title: 'Meus projetos',
      projects_intro: 'Separados por origem. O que fiz, minha contribuição e as tecnologias usadas em cada um.',
      projects_academic: '🎓 Acadêmicos',
      projects_professional: '💼 Profissionais',
      projects_personal: '🚀 Pessoais',
      card_badge: 'exemplo — edite este bloco',
      card_title_academic: 'Scrum do Zero (Projeto Integrador 1DSM)',
      card_sem_academic: '1DSM · 1º Sem. 2026',
      card_desc_academic: 'Portal web de certificação interna em Scrum, com cadastro, provas por nível, acompanhamento de progresso e emissão de certificado. Time de 7 pessoas ao longo de 3 sprints.',
      card_contrib_label: 'Contribuição pessoal:',
      card_contrib_academic: 'Scrum Master do time e, com um colega, responsável pelo front-end: wireframes, identidade visual, telas de autenticação, progresso e resultados, e a integração do login com a navegação.',
      card_title_professional: 'Barbearia Seu Geraldo: sistema de agendamento',
      card_sem_professional: 'Projeto para cliente · 2026',
      card_desc_professional: 'Site que funciona como aplicativo (PWA): o cliente escolhe serviço, dia e horário pelo celular, paga um sinal no Pix quando o barbeiro liga essa opção e recebe a confirmação no WhatsApp. O barbeiro tem um painel com agenda, comandas, clientes, financeiro e lembretes.',
      card_contrib_professional: 'Desenvolvi o sistema de ponta a ponta para a barbearia: levantamento com o cliente, agendamento sem conflito de horário, sinal no Pix com reserva que expira, painel do barbeiro, banco no Supabase e homologação com testes automatizados no navegador.',
      card_title_personal: 'encurta: encurtador de links',
      card_sem_personal: 'Projeto pessoal · 2º Sem. 2026',
      card_desc_personal: 'Encurtador de links com painel de métricas: cada clique vira um gráfico por dia, de cada link ou de todos somados. Interface em português e inglês.',
      card_contrib_personal: 'Do zero ao ar: API em Node.js e Express, banco PostgreSQL, painel em JavaScript puro servido por nginx, tudo em Docker Compose e publicado numa VM gratuita da Oracle Cloud.',
      card_link: 'Ver repositório →',
      card_link_professional: 'Ver apresentação do sistema →',
      card_title_greener: 'GreenER (Projeto Integrador 2DSM)',
      card_sem_greener: '2DSM · 2º Sem. 2026',
      card_desc_greener: 'Aplicação web que monitora CPU, memória, armazenamento e rede de serviços digitais e estima o impacto ambiental de cada um (CO₂ equivalente) com base na intensidade de carbono da região. Time de 5 pessoas ao longo de 3 sprints.',
      card_contrib_greener: 'Scrum Master do time e um dos que mais programaram: painel personalizável com widgets que se arrastam e redimensionam, templates prontos, modo tela cheia e layout para celular; rotas do backend que salvam o painel de cada usuário; relatório em PDF; e a configuração do deploy (Vercel, Render e Supabase).',
      info_title: 'Informações complementares',
      info_education_title: '🎓 Formação acadêmica',
      info_education_desc: 'Desenvolvimento de Software Multiplataforma — Fatec Jacareí (em andamento, fev. 2026 a dez. 2028). Antes: Técnico em TI (Universidade Paulista, 2014–2018) e Empreendedorismo (Universidade Anhanguera, 2018–2020).',
      info_skills_title: '🛠️ Conhecimentos técnicos',
      info_skills_desc: 'JavaScript, Node.js, Express, APIs REST, PostgreSQL, HTML e CSS, Docker e Docker Compose, nginx, Git e GitHub, Linux. Base em infraestrutura e suporte: Citrix XenApp/XenDesktop, Active Directory, O365 e RSA.',
      info_courses_title: '📜 Cursos e certificações',
      info_courses_desc: 'IT Essentials; Fundamentos da Experiência do Cliente; Introdução ao Customer Experience.',
      info_languages_title: '🌎 Idiomas',
      info_languages_desc: 'Português: nativo. Inglês: intermediário, com foco técnico.',
      contact_title: 'Bora trocar uma ideia?',
      footer_text: 'Feito com curiosidade por Paulo · Fatec Jacareí — DSM'
    },
    en: {
      page_title: 'Paulo Rogerio Olivetti Junior — Portfolio',
      skip_link: 'Skip to content',
      nav_aria: 'Main navigation',
      lang_toggle: 'Switch language',
      chips_aria: 'Areas of expertise',
      nav_about: 'About',
      nav_projects: 'Projects',
      nav_info: 'Info',
      nav_contact: 'Contact',
      hero_semester: '2nd semester 2026 · DSM · Fatec Jacareí',
      hero_hi: 'Hi, I\'m',
      hero_lead: 'Support Analyst transitioning to web development — curious, full of ideas, and always testing something new.',
      hero_body: 'I\'ve spent more than 10 years in corporate IT, with strong experience in L2/L3 support and Citrix XenApp/XenDesktop, and now I\'m building my front-end and back-end skills at Fatec. The plan is to combine these two backgrounds to create complete solutions, from server to screen.',
      chip_dev: 'Developer in training',
      chip_support: 'Technical support',
      chip_citrix: 'Citrix XenApp/XenDesktop',
      stack_title: 'Technologies I\'ve used',
      stack_aria: 'Technologies',
      projects_title: 'My projects',
      projects_intro: 'Separated by origin. What I did, my contribution, and the technologies used in each one.',
      projects_academic: '🎓 Academic',
      projects_professional: '💼 Professional',
      projects_personal: '🚀 Personal',
      card_badge: 'example — edit this block',
      card_title_academic: 'Scrum do Zero (Integrator Project 1DSM)',
      card_sem_academic: '1DSM · 1st Sem. 2026',
      card_desc_academic: 'Web portal for internal Scrum certification, with sign-up, level-based exams, progress tracking and certificate issuing. A team of 7 over 3 sprints.',
      card_contrib_label: 'Personal contribution:',
      card_contrib_academic: 'Team Scrum Master and, together with a teammate, responsible for the front-end: wireframes, visual identity, authentication, progress and results screens, and the login-to-navigation integration.',
      card_title_professional: 'Barbearia Seu Geraldo: booking system',
      card_sem_professional: 'Client project · 2026',
      card_desc_professional: 'A website that works like an app (PWA): customers pick a service, day and time on their phone, pay a Pix deposit when the barber turns that option on, and get the confirmation on WhatsApp. The barber has a dashboard with schedule, tabs, customers, finances and reminders.',
      card_contrib_professional: 'I built the system end to end for the barbershop: requirements with the client, booking with no double-booked slots, Pix deposit with an expiring hold, barber dashboard, Supabase database and acceptance testing with automated browser tests.',
      card_title_personal: 'encurta: link shortener',
      card_sem_personal: 'Personal project · 2nd Sem. 2026',
      card_desc_personal: 'Link shortener with a metrics dashboard: every click becomes a chart by day, for each link or all of them combined. Interface in Portuguese and English.',
      card_contrib_personal: 'From scratch to production: Node.js and Express API, PostgreSQL database, plain JavaScript dashboard served by nginx, all in Docker Compose and deployed on a free Oracle Cloud VM.',
      card_link: 'View repository →',
      card_link_professional: 'See the system presentation →',
      card_title_greener: 'GreenER (Integrator Project 2DSM)',
      card_sem_greener: '2DSM · 2nd Sem. 2026',
      card_desc_greener: 'Web app that monitors CPU, memory, storage and network usage of digital services and estimates the environmental impact of each one (CO₂ equivalent) based on the carbon intensity of the region. A team of 5 over 3 sprints.',
      card_contrib_greener: 'Team Scrum Master and one of the main coders: customizable dashboard with drag-and-resize widgets, ready-made templates, full-screen mode and mobile layout; backend routes that save each user\'s dashboard; PDF report; and the deploy setup (Vercel, Render and Supabase).',
      info_title: 'Additional information',
      info_education_title: '🎓 Education',
      info_education_desc: 'Multiplatform Software Development — Fatec Jacareí (in progress, Feb 2026 to Dec 2028). Before: IT technical program (Universidade Paulista, 2014–2018) and Entrepreneurship (Universidade Anhanguera, 2018–2020).',
      info_skills_title: '🛠️ Technical knowledge',
      info_skills_desc: 'JavaScript, Node.js, Express, REST APIs, PostgreSQL, HTML and CSS, Docker and Docker Compose, nginx, Git and GitHub, Linux. Background in infrastructure and support: Citrix XenApp/XenDesktop, Active Directory, O365 and RSA.',
      info_courses_title: '📜 Courses and certifications',
      info_courses_desc: 'IT Essentials; Customer Experience Fundamentals; Introduction to Customer Experience.',
      info_languages_title: '🌎 Languages',
      info_languages_desc: 'Portuguese: native. English: intermediate, technical focus.',
      contact_title: 'Let\'s chat?',
      footer_text: 'Made with curiosity by Paulo · Fatec Jacareí — DSM'
    }
  };

  function readStoredLanguage() {
    try {
      return localStorage.getItem('language');
    } catch (e) {
      return null; // navegação privada ou armazenamento bloqueado
    }
  }

  function setLanguage(lang) {
    if (!translations[lang]) return;

    try {
      localStorage.setItem('language', lang);
    } catch (e) {}

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = translations[lang][el.getAttribute('data-i18n')] || '';
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', translations[lang][el.getAttribute('data-i18n-aria')] || '');
    });

    document.title = translations[lang].page_title;
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

    var checkbox = document.getElementById('lang-checkbox');
    if (checkbox) checkbox.checked = (lang === 'en');
  }

  var saved = readStoredLanguage();
  setLanguage(translations[saved] ? saved : 'pt');

  var toggle = document.getElementById('lang-checkbox');
  if (toggle) {
    toggle.addEventListener('change', function () {
      setLanguage(this.checked ? 'en' : 'pt');
    });
  }
})();

// ============================================================
// GIFs de demonstração nas capas dos cards
// Para trocar a capa de um projeto por um GIF, basta salvar o arquivo com o nome indicado
// em data-cover-gif (ex.: img/encurta.gif). Se o arquivo não existir, a capa de texto continua.
// ============================================================
(function () {
  // Quem prefere menos movimento fica com a capa estática
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('[data-cover-gif]').forEach(function (cover) {
    var img = new Image();
    img.className = 'card__cover-media';
    img.alt = '';
    img.decoding = 'async';
    img.onload = function () {
      cover.appendChild(img);
      cover.classList.add('has-media');
    };
    img.src = cover.getAttribute('data-cover-gif');
  });
})();

// ============================================================
// Carrossel de projetos
// Categorias com mais de um card viram carrossel (setas + bolinhas).
// As que têm um card só ganham um espaço vazio do mesmo tamanho,
// para as três colunas continuarem alinhadas.
// ============================================================
(function () {
  var en = function () { return document.documentElement.lang === 'en'; };

  document.querySelectorAll('.project-category .card-grid').forEach(function (grid) {
    var cards = grid.querySelectorAll('.card');
    var nav = document.createElement('div');
    nav.className = 'carousel-nav';
    grid.parentNode.appendChild(nav);

    if (cards.length < 2) {
      nav.classList.add('carousel-nav--empty');
      nav.setAttribute('aria-hidden', 'true');
      return;
    }

    grid.classList.add('is-carousel');
    grid.setAttribute('tabindex', '0');

    var prev = document.createElement('button');
    var next = document.createElement('button');
    prev.type = next.type = 'button';
    prev.className = next.className = 'carousel-btn';
    prev.textContent = '‹';
    next.textContent = '›';

    var dots = document.createElement('div');
    dots.className = 'carousel-dots';
    var dotEls = [];
    cards.forEach(function (card, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.className = 'carousel-dot';
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d);
      dotEls.push(d);
    });

    nav.appendChild(prev);
    nav.appendChild(dots);
    nav.appendChild(next);

    function current() {
      return Math.round(grid.scrollLeft / grid.clientWidth);
    }
    function go(i) {
      i = Math.max(0, Math.min(cards.length - 1, i));
      grid.scrollTo({ left: i * grid.clientWidth });
    }
    function update() {
      var i = current();
      prev.disabled = i <= 0;
      next.disabled = i >= cards.length - 1;
      prev.setAttribute('aria-label', en() ? 'Previous project' : 'Projeto anterior');
      next.setAttribute('aria-label', en() ? 'Next project' : 'Próximo projeto');
      dotEls.forEach(function (d, k) {
        d.setAttribute('aria-current', k === i ? 'true' : 'false');
        d.setAttribute('aria-label', (en() ? 'Project ' : 'Projeto ') + (k + 1));
      });
      cards.forEach(function (c, k) {
        if (k === i) c.removeAttribute('inert'); else c.setAttribute('inert', '');
      });
    }

    prev.addEventListener('click', function () { go(current() - 1); });
    next.addEventListener('click', function () { go(current() + 1); });
    grid.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
    });
    var t;
    grid.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(update, 80); });
    window.addEventListener('resize', update);
    var toggle = document.getElementById('lang-checkbox');
    if (toggle) toggle.addEventListener('change', update);
    update();
  });
})();
