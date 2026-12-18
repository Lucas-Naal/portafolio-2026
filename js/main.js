(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const EMAIL = 'luisfernandonaalpacheco@gmail.com';

  /* ============================================================
     Translations (ES / EN)
     ============================================================ */
  const I18N = {
    es: {
      'meta.title': 'Luis Naal | Ingeniero de Software Full Stack',
      'meta.description': 'Portafolio de Luis Naal Pacheco, Ingeniero de Software y Desarrollador Full Stack con experiencia en desarrollo web, móvil, APIs, microservicios y servicios en la nube.',

      'a11y.skip': 'Saltar al contenido',

      'nav.aria': 'Navegación principal',
      'nav.home': 'AureumDev, inicio',
      'nav.about': 'Sobre mí',
      'nav.skills': 'Habilidades',
      'nav.projects': 'Proyectos',
      'nav.experience': 'Experiencia',
      'nav.contact': 'Contacto',
      'nav.langAria': 'Seleccionar idioma',
      'nav.langEsTitle': 'Español',
      'nav.langEnTitle': 'English',
      'nav.open': 'Abrir menú',
      'nav.close': 'Cerrar menú',

      'hero.aria': 'Presentación',
      'hero.status': 'Disponible para nuevas oportunidades',
      'hero.kicker': '// Luis Naal Pacheco',
      'hero.titleHtml': 'Ingeniero de Software <span class="grad">Full Stack</span>.',
      'hero.lead': 'Desarrollo aplicaciones full stack de punta a punta: frontend, backend, APIs, bases de datos y servicios en la nube, con experiencia en desarrollo móvil y automatización de procesos.',
      'hero.stackAria': 'Stack principal',
      'hero.ctaProjects': 'Ver proyectos',
      'hero.ctaContact': 'Contáctame',
      'hero.linksAria': 'Enlaces profesionales',
      'hero.githubTitle': 'GitHub de Luis Naal',
      'hero.linkedinTitle': 'LinkedIn de Luis Naal',
      'hero.cvTitle': 'Descargar CV',
      'hero.cvHref': 'docs/Luis_Naal_CV_Full_Stack_ES.pdf',
      'hero.cvDownload': 'Luis_Naal_CV_Full_Stack_ES.pdf',
      'hero.photoAlt': 'Foto de perfil de Luis Naal Pacheco',
      'hero.badge': 'Desarrollador Full Stack',
      'hero.codeRole': 'Desarrollador Full Stack',
      'hero.codeFocus': 'automatización de procesos',
      'hero.codeLocation': 'México',
      'hero.interestRpg': 'RPGs',
      'hero.interestGaming': 'Videojuegos',
      'hero.interestTcg': 'TCG',
      'hero.interestMusic': 'Música',
      'hero.interestCoding': 'Programación',
      'hero.interestMovies': 'Películas',

      'about.eyebrow': '01 — Sobre mí',
      'about.titleHtml': 'Sobre <span class="grad">mí</span>',
      'about.subtitle': 'Ingeniero en Desarrollo y Gestión de Software · Desarrollo web, móvil y automatización',
      'about.p1Html': 'Soy Ingeniero en Desarrollo y Gestión de Software egresado de la <strong>Universidad Tecnológica Metropolitana</strong>, con formación técnica en Informática desde 2018 que me ha dado una base sólida en sistemas.',
      'about.p2Html': 'Mi experiencia combina el desarrollo <strong>full-stack</strong> con la <strong>automatización de procesos</strong>, incluyendo proyectos contables y fiscales. He trabajado con tecnologías modernas como React, Node.js, AWS (Lambda, S3) y bases de datos SQL, desarrollando soluciones que han reducido tiempos de procesos hasta en un <strong>80%</strong>.',
      'about.p3Html': 'Lo que me diferencia es mi capacidad para <strong>entender el negocio</strong> y traducirlo en código funcional. He modificado librerías open-source para adaptarlas a necesidades específicas, implementado microservicios con NestJS, y desarrollado aplicaciones multiplataforma con Flutter.',
      'about.statYears': 'Años de experiencia',
      'about.statTech': 'Tecnologías en mi stack',
      'about.statCompanies': 'Empresas colaboradas',
      'about.statTime': 'Reducción de tiempos',
      'about.statAccuracy': 'Precisión en cálculos',
      'about.statEnglish': 'Inglés intermedio',

      'skills.eyebrow': '02 — Stack',
      'skills.titleHtml': 'Mis <span class="grad">habilidades</span>',
      'skills.subtitle': 'Tecnologías que uso para construir soluciones',
      'skills.frontendTitle': 'Frontend',
      'skills.frontendDesc': 'Interfaces rápidas, accesibles y responsivas.',
      'skills.backendTitle': 'Backend',
      'skills.backendDesc': 'APIs robustas y microservicios escalables.',
      'skills.cloudTitle': 'Cloud & DevOps',
      'skills.cloudDesc': 'Servicios en la nube y entornos Linux.',
      'skills.dataTitle': 'Data & Testing',
      'skills.dataDesc': 'Bases de datos relacionales y pruebas automatizadas.',

      'projects.eyebrow': '03 — Proyectos',
      'projects.titleHtml': 'Mis <span class="grad">proyectos</span>',
      'projects.subtitle': 'Soluciones que he desarrollado en mi experiencia profesional',
      'projects.tagCurrent': 'Rol actual',
      'projects.inProduction': 'En producción',
      'projects.p1Desc': 'Desarrollo y mantenimiento de aplicaciones web con TypeScript, React y NestJS. Integración de APIs, persistencia en PostgreSQL y comunicación asíncrona con RabbitMQ en entornos Linux. Colaboración en un sistema confidencial en producción.',
      'projects.tagWork': 'Experiencia laboral',
      'projects.p2Title': 'Sistema de Automatización Contable',
      'projects.p2Desc': 'Sistema integral para la gestión fiscal y contable de empresas mexicanas. Automatiza el cálculo de impuestos (IVA, ISR), genera facturas CFDI y realiza conciliaciones bancarias automáticas. Reducción del cierre mensual de 5 días a 6 horas.',
      'projects.p2MetricValue': '5 días → 6 horas',
      'projects.p2MetricLabel': 'Cierre mensual',
      'projects.p3Title': 'Plataforma Multiplataforma de Gestión',
      'projects.p3Desc': 'Aplicación de gestión empresarial disponible en web (React) y dispositivos móviles (Flutter). Arquitectura basada en microservicios con NestJS. Implementación de 3 microservicios independientes para escalabilidad.',
      'projects.p3MetricValue': '3 microservicios',
      'projects.p3MetricLabel': 'Arquitectura',
      'projects.p4Alt': 'Vista previa del sistema de fidelización con puntos y QR',
      'projects.tagFeatured': 'Proyecto destacado',
      'projects.p4Title': 'Sistema de Fidelización de Clientes',
      'projects.p4Desc': 'Sistema de fidelización que permite acumular puntos por cliente y registrar visitas o canjear recompensas mediante un código QR, simplificando la gestión del programa.',
      'projects.p4Tech3': 'Fidelización',
      'projects.p4Tech4': 'Gestión de clientes',
      'projects.p5Alt': 'Vista previa del generador de facturas y declaraciones RESICO',
      'projects.p5Title': 'Generador de Facturas y Declaraciones RESICO',
      'projects.p5Desc': 'Desarrollé un sitio para generar facturas y declaraciones mensuales como persona física bajo el régimen RESICO, simplificando el cálculo de impuestos y la organización de la información fiscal.',
      'projects.p5Tech1': 'Facturación',
      'projects.p5Tech3': 'Declaraciones',
      'projects.p5Tech4': 'Cálculo de ISR',

      'experience.eyebrow': '04 — Trayectoria',
      'experience.titleHtml': 'Mi <span class="grad">trayectoria</span>',
      'experience.subtitle': 'Experiencia profesional y formación académica',
      'exp.current': 'Actual',
      'exp.work': 'Trabajo',
      'exp.education': 'Formación',
      'exp1.date': 'Nov 2026 – Actualidad · Presencial',
      'exp1.desc': 'Desarrollo y mantenimiento de aplicaciones web con TypeScript, React y NestJS. Integración de APIs, persistencia en PostgreSQL y comunicación asíncrona con RabbitMQ en entornos Linux. Colaboración en un sistema confidencial en producción.',
      'exp2.date': '2025 – 2026 · 1 año',
      'exp2.desc': 'Desarrollo Front End con React, Tailwind y Hero UI. Backend con Node.js. Modificación de librerías, AWS (Lambda, S3), pruebas directas a Lambda. Reportes de IVA, ISR, módulos de timbrados, facturación y automatización de procesos contables.',
      'exp3.date': '2025 · 5 meses',
      'exp3.role': 'Desarrollador Full Stack',
      'exp3.desc': 'Servicios profesionales. Backend con NestJS y desarrollo de microservicios. Frontend con React. Pruebas unitarias con Jest.',
      'exp4.date': '2023 · 6 meses',
      'exp4.role': 'Desarrollador Frontend Multiplataforma',
      'exp4.desc': 'Desarrollo frontend multiplataforma con Dart y Flutter.',
      'exp5.role': 'Ingeniería en Desarrollo y Gestión de Software',
      'exp5.desc': 'Formación universitaria con enfoque en desarrollo de software, gestión de proyectos y metodologías ágiles.',
      'exp6.company': 'Carrera Técnica en Informática',
      'exp6.role': 'Técnico en Informática',
      'exp6.desc': 'Formación técnica en sistemas, programación y soporte informático.',

      'contact.eyebrow': '05 — Contacto',
      'contact.titleHtml': 'Hablemos<span class="grad">.</span>',
      'contact.subtitle': '¿Tienes un proyecto o una vacante? Estoy abierto a nuevas oportunidades y colaboraciones.',
      'contact.lead': 'Estoy abierto a nuevas oportunidades y colaboraciones. Si tienes un proyecto en mente o quieres platicar sobre automatización de procesos, ¡no dudes en contactarme!',
      'contact.emailAria': 'Copiar correo electrónico',
      'contact.emailTitle': 'Copiar correo',
      'contact.linkedinTitle': 'LinkedIn de Luis Naal',
      'contact.githubTitle': 'GitHub de Luis Naal',
      'contact.mailTitle': 'Correo electrónico',
      'contact.mailAria': 'Enviar correo electrónico',
      'form.nameLabel': 'Tu nombre',
      'form.namePlaceholder': 'Tu nombre',
      'form.emailLabel': 'Tu correo electrónico',
      'form.emailPlaceholder': 'Tu correo electrónico',
      'form.subjectLabel': 'Asunto',
      'form.subjectPlaceholder': 'Asunto',
      'form.messageLabel': 'Mensaje',
      'form.messagePlaceholder': 'Cuéntame sobre tu proyecto...',
      'form.submit': 'Enviar mensaje',

      'toast.copied': '¡Correo copiado!',
      'toast.error': 'No se pudo copiar el correo',
      'footer.built': 'Diseñado y desarrollado por',
      'footer.top': 'Volver arriba'
    },

    en: {
      'meta.title': 'Luis Naal | Full Stack Software Engineer',
      'meta.description': 'Portfolio of Luis Naal Pacheco, Software Engineer and Full Stack Developer experienced in web, mobile, APIs, microservices and cloud services.',

      'a11y.skip': 'Skip to content',

      'nav.aria': 'Main navigation',
      'nav.home': 'AureumDev, home',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.contact': 'Contact',
      'nav.langAria': 'Select language',
      'nav.langEsTitle': 'Spanish',
      'nav.langEnTitle': 'English',
      'nav.open': 'Open menu',
      'nav.close': 'Close menu',

      'hero.aria': 'Introduction',
      'hero.status': 'Available for new opportunities',
      'hero.kicker': '// Luis Naal Pacheco',
      'hero.titleHtml': 'Software Engineer <span class="grad">Full Stack</span>.',
      'hero.lead': 'I build full-stack applications end to end: frontend, backend, APIs, databases and cloud services, with experience in mobile development and process automation.',
      'hero.stackAria': 'Core stack',
      'hero.ctaProjects': 'View projects',
      'hero.ctaContact': 'Contact me',
      'hero.linksAria': 'Professional links',
      'hero.githubTitle': 'Luis Naal on GitHub',
      'hero.linkedinTitle': 'Luis Naal on LinkedIn',
      'hero.cvTitle': 'Download CV',
      'hero.cvHref': 'docs/Luis_Naal_CV_Full_Stack_EN.pdf',
      'hero.cvDownload': 'Luis_Naal_CV_Full_Stack_EN.pdf',
      'hero.photoAlt': 'Profile photo of Luis Naal Pacheco',
      'hero.badge': 'Full Stack Developer',
      'hero.codeRole': 'Full Stack Developer',
      'hero.codeFocus': 'process automation',
      'hero.codeLocation': 'Mexico',
      'hero.interestRpg': 'RPGs',
      'hero.interestGaming': 'Gaming',
      'hero.interestTcg': 'TCG',
      'hero.interestMusic': 'Music',
      'hero.interestCoding': 'Coding',
      'hero.interestMovies': 'Movies',

      'about.eyebrow': '01 — About me',
      'about.titleHtml': 'About <span class="grad">me</span>',
      'about.subtitle': 'Software Development & Management Engineer · Web, mobile and automation',
      'about.p1Html': "I'm a Software Development and Management Engineer graduated from <strong>Universidad Tecnológica Metropolitana</strong>, with a technical background in Computer Science since 2018 that gave me a solid foundation in systems.",
      'about.p2Html': "My experience combines <strong>full-stack</strong> development with <strong>process automation</strong>, including accounting and tax projects. I've worked with modern technologies such as React, Node.js, AWS (Lambda, S3) and SQL databases, building solutions that have reduced process times by up to <strong>80%</strong>.",
      'about.p3Html': "What sets me apart is my ability to <strong>understand the business</strong> and translate it into working code. I've modified open-source libraries to fit specific needs, implemented microservices with NestJS, and built cross-platform applications with Flutter.",
      'about.statYears': 'Years of experience',
      'about.statTech': 'Technologies in my stack',
      'about.statCompanies': 'Companies worked with',
      'about.statTime': 'Time reduction',
      'about.statAccuracy': 'Calculation accuracy',
      'about.statEnglish': 'Intermediate English',

      'skills.eyebrow': '02 — Stack',
      'skills.titleHtml': 'My <span class="grad">skills</span>',
      'skills.subtitle': 'Technologies I use to build solutions',
      'skills.frontendTitle': 'Frontend',
      'skills.frontendDesc': 'Fast, accessible, responsive interfaces.',
      'skills.backendTitle': 'Backend',
      'skills.backendDesc': 'Robust APIs and scalable microservices.',
      'skills.cloudTitle': 'Cloud & DevOps',
      'skills.cloudDesc': 'Cloud services and Linux environments.',
      'skills.dataTitle': 'Data & Testing',
      'skills.dataDesc': 'Relational databases and automated testing.',

      'projects.eyebrow': '03 — Projects',
      'projects.titleHtml': 'My <span class="grad">projects</span>',
      'projects.subtitle': "Solutions I've built throughout my professional experience",
      'projects.tagCurrent': 'Current role',
      'projects.inProduction': 'In production',
      'projects.p1Desc': 'Development and maintenance of web applications with TypeScript, React and NestJS. API integrations, PostgreSQL persistence and asynchronous messaging with RabbitMQ in Linux environments. Contributing to a confidential production system.',
      'projects.tagWork': 'Work experience',
      'projects.p2Title': 'Accounting Automation System',
      'projects.p2Desc': 'End-to-end system for tax and accounting management for Mexican companies. Automates tax calculations (VAT, income tax), generates CFDI invoices and performs automatic bank reconciliations. Reduced monthly closing from 5 days to 6 hours.',
      'projects.p2MetricValue': '5 days → 6 hours',
      'projects.p2MetricLabel': 'Monthly close',
      'projects.p3Title': 'Cross-Platform Management Platform',
      'projects.p3Desc': 'Business management application available on web (React) and mobile (Flutter). Microservice architecture with NestJS, featuring 3 independent microservices for scalability.',
      'projects.p3MetricValue': '3 microservices',
      'projects.p3MetricLabel': 'Architecture',
      'projects.p4Alt': 'Preview of the customer loyalty system with points and QR code',
      'projects.tagFeatured': 'Featured project',
      'projects.p4Title': 'Customer Loyalty System',
      'projects.p4Desc': 'Loyalty system that lets businesses accumulate points per customer and log visits or redeem rewards through a QR code, simplifying program management.',
      'projects.p4Tech3': 'Loyalty',
      'projects.p4Tech4': 'Customer management',
      'projects.p5Alt': 'Preview of the RESICO invoice and tax return generator',
      'projects.p5Title': 'RESICO Invoice & Tax Return Generator',
      'projects.p5Desc': "I built a website to generate invoices and monthly tax returns for individuals under Mexico's RESICO regime, simplifying tax calculations and organizing fiscal information.",
      'projects.p5Tech1': 'Invoicing',
      'projects.p5Tech3': 'Tax returns',
      'projects.p5Tech4': 'Income tax calculation',

      'experience.eyebrow': '04 — Experience',
      'experience.titleHtml': 'My <span class="grad">journey</span>',
      'experience.subtitle': 'Professional experience and academic background',
      'exp.current': 'Current',
      'exp.work': 'Work',
      'exp.education': 'Education',
      'exp1.date': 'Nov 2026 – Present · On-site',
      'exp1.desc': 'Development and maintenance of web applications with TypeScript, React and NestJS. API integrations, PostgreSQL persistence and asynchronous messaging with RabbitMQ in Linux environments. Contributing to a confidential production system.',
      'exp2.date': '2025 – 2026 · 1 year',
      'exp2.desc': 'Frontend development with React, Tailwind and Hero UI. Backend with Node.js. Library customization, AWS (Lambda, S3), direct testing on Lambda. VAT and income tax reports, invoicing and stamping modules, and automation of accounting processes.',
      'exp3.date': '2025 · 5 months',
      'exp3.role': 'Full Stack Developer',
      'exp3.desc': 'Professional services. Backend with NestJS and microservice development. Frontend with React. Unit testing with Jest.',
      'exp4.date': '2023 · 6 months',
      'exp4.role': 'Cross-Platform Frontend Developer',
      'exp4.desc': 'Cross-platform frontend development with Dart and Flutter.',
      'exp5.role': 'Software Development & Management Engineering',
      'exp5.desc': 'University degree focused on software development, project management and agile methodologies.',
      'exp6.company': 'Technical Degree in Computer Science',
      'exp6.role': 'IT Technician',
      'exp6.desc': 'Technical training in systems, programming and IT support.',

      'contact.eyebrow': '05 — Contact',
      'contact.titleHtml': 'Let\'s talk<span class="grad">.</span>',
      'contact.subtitle': "Have a project or a role in mind? I'm open to new opportunities and collaborations.",
      'contact.lead': "I'm open to new opportunities and collaborations. If you have a project in mind or want to talk about process automation, don't hesitate to reach out!",
      'contact.emailAria': 'Copy email address',
      'contact.emailTitle': 'Copy email',
      'contact.linkedinTitle': 'Luis Naal on LinkedIn',
      'contact.githubTitle': 'Luis Naal on GitHub',
      'contact.mailTitle': 'Email address',
      'contact.mailAria': 'Send email',
      'form.nameLabel': 'Your name',
      'form.namePlaceholder': 'Your name',
      'form.emailLabel': 'Your email address',
      'form.emailPlaceholder': 'Your email address',
      'form.subjectLabel': 'Subject',
      'form.subjectPlaceholder': 'Subject',
      'form.messageLabel': 'Message',
      'form.messagePlaceholder': 'Tell me about your project...',
      'form.submit': 'Send message',

      'toast.copied': 'Email copied!',
      'toast.error': "Couldn't copy the email",
      'footer.built': 'Designed and built by',
      'footer.top': 'Back to top'
    }
  };

  const isSupportedLang = (lang) => lang === 'es' || lang === 'en';
  let currentLang = 'es';
  let currentDict = I18N.es;
  let onLayoutChange = null;
  const t = (key) => currentDict[key] ?? I18N.es[key] ?? key;

  /* ============================================================
     Elements
     ============================================================ */
  const menuButton = document.getElementById('menuToggle');
  const navigation = document.getElementById('primaryNavigation');
  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));
  const metaDescription = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  const toast = document.getElementById('toast');

  // Cache i18n bindings once to avoid repeated DOM scans on language changes.
  const collectBindings = (selector, dataKey) =>
    Array.from(document.querySelectorAll(selector), (el) => [el, el.dataset[dataKey]]);
  const textBindings = collectBindings('[data-i18n]', 'i18n');
  const htmlBindings = collectBindings('[data-i18n-html]', 'i18nHtml');
  const attrBindings = [
    ['placeholder', collectBindings('[data-i18n-placeholder]', 'i18nPlaceholder')],
    ['aria-label', collectBindings('[data-i18n-aria-label]', 'i18nAriaLabel')],
    ['title', collectBindings('[data-i18n-title]', 'i18nTitle')],
    ['alt', collectBindings('[data-i18n-alt]', 'i18nAlt')],
    ['href', collectBindings('[data-i18n-href]', 'i18nHref')],
    ['download', collectBindings('[data-i18n-download]', 'i18nDownload')]
  ];

  /* ============================================================
     Language switching
     ============================================================ */
  const applyLanguage = (lang, options = {}) => {
    if (!isSupportedLang(lang)) lang = 'es';
    currentLang = lang;
    currentDict = I18N[lang];

    const title = t('meta.title');
    const description = t('meta.description');
    document.documentElement.lang = lang;
    document.title = title;
    if (metaDescription) metaDescription.setAttribute('content', description);
    if (ogTitle) ogTitle.setAttribute('content', title);
    if (ogDescription) ogDescription.setAttribute('content', description);

    for (const [el, key] of textBindings) el.textContent = t(key);
    for (const [el, key] of htmlBindings) el.innerHTML = t(key);
    for (const [attr, items] of attrBindings) {
      for (const [el, key] of items) el.setAttribute(attr, t(key));
    }

    for (const btn of langButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    }

    updateMenuLabel();
    onLayoutChange?.();

    if (options.persist) {
      try { localStorage.setItem('aureum-lang', lang); } catch (error) { /* storage unavailable */ }
    }
    if (options.updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url);
      } catch (error) { /* ignore URL update issues */ }
    }
  };

  for (const btn of langButtons) {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang === currentLang) return;
      applyLanguage(btn.dataset.lang, { persist: true, updateUrl: true });
    });
  }

  const initialLanguage = (() => {
    const param = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
    if (isSupportedLang(param)) return param;
    try {
      const stored = localStorage.getItem('aureum-lang');
      if (isSupportedLang(stored)) return stored;
    } catch (error) { /* storage unavailable */ }
    const browser = (navigator.language || 'es').toLowerCase();
    return browser.startsWith('en') ? 'en' : 'es';
  })();

  /* ============================================================
     Mobile menu
     ============================================================ */
  let menuOpen = false;

  function updateMenuLabel() {
    if (!menuButton) return;
    menuButton.setAttribute('aria-label', t(menuOpen ? 'nav.close' : 'nav.open'));
  }

  const setMenuOpen = (isOpen) => {
    if (!menuButton || !navigation || menuOpen === isOpen) return;
    menuOpen = isOpen;
    navigation.classList.toggle('open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    updateMenuLabel();
    const icon = menuButton.querySelector('i');
    if (icon) icon.className = isOpen ? 'fas fa-xmark' : 'fas fa-bars';
  };

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => setMenuOpen(!menuOpen));

    navigation.addEventListener('click', (event) => {
      if (menuOpen && event.target.closest('a')) setMenuOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (menuOpen && event.key === 'Escape') setMenuOpen(false);
    });

    document.addEventListener('click', (event) => {
      if (!menuOpen || navigation.contains(event.target) || menuButton.contains(event.target)) return;
      setMenuOpen(false);
    });

    window.addEventListener('resize', () => {
      if (menuOpen && window.innerWidth > 820) setMenuOpen(false);
    }, { passive: true });
  }

  // Apply initial language after menu helpers exist
  applyLanguage(initialLanguage, { persist: false, updateUrl: false });

  /* ============================================================
     Scroll: progress bar, navbar state, active nav link
     ============================================================ */
  const navbar = document.getElementById('navbar');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const navItems = navLinks.map((link) => ({
    link,
    target: link.getAttribute('href').slice(1)
  }));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const layout = {
    scrollable: 0,
    viewportHeight: window.innerHeight,
    sections: []
  };
  let layoutDirty = true;
  let lastProgress = null;
  let navbarScrolled = navbar ? navbar.classList.contains('scrolled') : false;
  let activeSectionId;

  const measureLayout = (scrollY) => {
    layout.viewportHeight = window.innerHeight;
    layout.scrollable = document.documentElement.scrollHeight - layout.viewportHeight;
    layout.sections = sections.map((section) => ({
      id: section.id,
      top: section.getBoundingClientRect().top + scrollY
    }));
    layoutDirty = false;
  };

  const updateProgress = (scrollY) => {
    const progress = layout.scrollable > 0 ? (scrollY / layout.scrollable) * 100 : 0;
    const value = `${Math.max(0, Math.min(100, progress))}%`;
    if (value === lastProgress) return;
    lastProgress = value;
    document.documentElement.style.setProperty('--progress', value);
  };

  const updateNavbar = (scrollY) => {
    if (!navbar) return;
    const scrolled = scrollY > 12;
    if (scrolled === navbarScrolled) return;
    navbarScrolled = scrolled;
    navbar.classList.toggle('scrolled', scrolled);
  };

  const updateActiveNav = (scrollY) => {
    if (!layout.sections.length || !navItems.length) return;
    const marker = scrollY + layout.viewportHeight * 0.38;
    let currentId = '';
    for (const section of layout.sections) {
      if (section.top <= marker) currentId = section.id;
    }
    if (currentId === activeSectionId) return;
    activeSectionId = currentId;
    for (const { link, target } of navItems) {
      const isActive = currentId !== '' && target === currentId;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  let scrollTicking = false;
  const refreshScrollUI = () => {
    const scrollY = window.scrollY;
    if (layoutDirty) measureLayout(scrollY);
    updateProgress(scrollY);
    updateNavbar(scrollY);
    updateActiveNav(scrollY);
    scrollTicking = false;
  };

  const requestScrollUpdate = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(refreshScrollUI);
  };

  const handleLayoutChange = () => {
    layoutDirty = true;
    requestScrollUpdate();
  };

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', handleLayoutChange, { passive: true });
  if ('ResizeObserver' in window) {
    new ResizeObserver(handleLayoutChange).observe(document.body);
  }
  onLayoutChange = handleLayoutChange;
  if (document.fonts?.ready) document.fonts.ready.then(handleLayoutChange);

  const initialScrollY = window.scrollY;
  measureLayout(initialScrollY);
  updateProgress(initialScrollY);
  updateNavbar(initialScrollY);
  updateActiveNav(initialScrollY);

  /* ============================================================
     Reveal on scroll
     ============================================================ */
  const revealElements = document.querySelectorAll('[data-reveal]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    for (const el of revealElements) el.classList.add('is-visible');
  } else if (revealElements.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -7% 0px' });
    for (const el of revealElements) revealObserver.observe(el);
  }

  /* ============================================================
     Pointer spotlight on cards (desktop fine pointers only)
     ============================================================ */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    for (const card of document.querySelectorAll('.project-card, .skill-group')) {
      let spotlightFrame = 0;
      let pointerX = 0;
      let pointerY = 0;

      card.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (spotlightFrame) return;
        spotlightFrame = window.requestAnimationFrame(() => {
          spotlightFrame = 0;
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${pointerX - rect.left}px`);
          card.style.setProperty('--my', `${pointerY - rect.top}px`);
        });
      }, { passive: true });
    }
  }

  /* ============================================================
     Copy email + toast
     ============================================================ */
  const copyButton = document.getElementById('copyEmail');
  let toastTimer = null;
  let iconTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2200);
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) { /* fall through to legacy method */ }
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
    textarea.remove();
    return copied;
  };

  if (copyButton) {
    const icon = copyButton.querySelector('i');
    const originalIconClass = icon ? icon.className : '';
    copyButton.addEventListener('click', async () => {
      const copied = await copyText(EMAIL);
      showToast(t(copied ? 'toast.copied' : 'toast.error'));
      if (copied && icon) {
        icon.className = 'fas fa-check';
        window.clearTimeout(iconTimer);
        iconTimer = window.setTimeout(() => { icon.className = originalIconClass; }, 1600);
      }
    });
  }
})();
