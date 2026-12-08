const { createApp } = Vue;

const app = createApp({
  data() {
    return {
      isScrolled: false,
      scrollProgress: 0,
      menuOpen: false,
      activeSection: 'top',
      lightbox: null,
      lastFocusedElement: null,
      reducedMotion: false,
      navLinks: [
        { id: 'top', number: '00', label: 'start' },
        { id: 'wizytowki', number: '01', label: 'wizytówki' },
        { id: 'logo', number: '02', label: 'logo' },
        { id: 'druk', number: '03', label: 'druk' },
        { id: 'media', number: '04', label: 'media' }
      ],
      marqueeItems: [
        'branding',
        'identyfikacja wizualna',
        'logo',
        'print',
        'social media',
        'art direction'
      ],
      businessCards: [
        {
          id: 'wizytowki-oferta',
          title: 'Kwiaciarnia - oferta',
          subtitle: 'wizytówka / lista usług',
          meta: 'wizytówki',
          badge: '00 / wizytówka',
          image: 'assets/images/biz-kwiaciarnia-01.jpg',
          alt: 'Wizytówka ofertowa kwiaciarni z listą usług i motywem liścia na drewnianym stole',
          bg: '#ded4c5',
          description: 'Rewers wizytówki z czytelną listą usług i dużym motywem liścia. Spokojna typografia i naturalne materiały domykają identyfikację kwiaciarni.'
        },
        {
          id: 'wizytowki-kwiaciarnia',
          title: 'Kwiaciarnia',
          subtitle: 'wizytówka / identyfikacja',
          meta: 'wizytówki',
          badge: '01 / wizytówka',
          image: 'assets/images/biz-kwiaciarnia-02.jpg',
          alt: 'Biała wizytówka kwiaciarni z organicznym znakiem na drewnianym stole',
          bg: '#dbd2c3',
          description: 'Delikatny, organiczny znak i klarowna typografia dla lokalnej kwiaciarni. Projekt łączy naturalny charakter marki z czytelnym układem informacji.'
        },
        {
          id: 'wizytowki-sprzątanie',
          title: 'Sprzątanie',
          subtitle: 'wizytówka / usługi',
          meta: 'wizytówki',
          badge: '02 / wizytówka',
          image: 'assets/images/biz-kamieniarstwo.jpg',
          alt: 'Ciemna wizytówka zakładu sprzątającego groby z cieniami liści',
          bg: '#c9c5bd',
          description: 'Poważny, stonowany projekt dla zakładu sprzątającego groby. Ciemne tło, światło i oszczędna typografia budują charakter premium.'
        },
        {
          id: 'wizytowki-pomoc-drogowa',
          title: 'Pomoc drogowa 24/7',
          subtitle: 'wizytówka / usługi',
          meta: 'wizytówki',
          badge: '03 / wizytówka',
          image: 'assets/images/biz-pomoc-drogowa.jpg',
          alt: 'Wizytówka pomocy drogowej z numerem 24/7 na intensywnie żółtym tle',
          bg: '#e4b834',
          description: 'Mocny, jednoznaczny projekt dla pomocy drogowej. Żółty nośnik, duże numery i wyrazista typografia podkreślają dostępność 24/7.'
        }
      ],
      printWorks: [
        {
          id: 'druk-top-floor',
          title: 'Top Floor World',
          meta: 'szkoła muzyczna / ulotka i oferta',
          badge: 'print / flyer',
          image: 'assets/images/print-top-floor.png',
          alt: 'Ciemna ulotka Top Floor World z ofertą zajęć indywidualnych i grupowych',
          bg: '#171511',
          fit: 'contain',
          dark: true,
          span: 6,
          ratio: '4 / 5',
          description: 'Ulotka i karta ofertowa dla szkoły muzycznej. Ciemna baza, kolorowe akcenty i czytelny podział na zajęcia indywidualne, grupowe oraz studio nagrań.'
        },
        {
          id: 'druk-polkolonie',
          title: 'Półkolonie na fali',
          meta: 'wake park / plakat i oferta',
          badge: 'print / poster',
          image: 'assets/images/print-polakolonie.jpg',
          alt: 'Plakat Półkolonie na fali z leśnym zdjęciem i ofertą wypoczynku',
          bg: '#183a30',
          fit: 'cover',
          dark: true,
          span: 6,
          ratio: '4 / 5',
          description: 'Plakat letniego obozu sportowego. Duża fotografia, wyrazista informacja o wieku uczestników i uporządkowana lista atrakcji.'
        },
        {
          id: 'druk-chess',
          title: 'Chess Set',
          meta: 'produkt / koncept',
          badge: 'print / concept',
          image: 'assets/images/print-chess.jpg',
          alt: 'Minimalistyczna prezentacja szachownicy Chess Set',
          bg: '#f1ede5',
          fit: 'contain',
          dark: false,
          span: 7,
          ratio: '16 / 8',
          description: 'Minimalistyczne opakowanie dla wydrukowanej w 3D szachownicy, w której geometria planszy spotyka się z nowoczesną typografią. Projekt łączy print z językiem 3D.'
        },
        {
          id: 'druk-padel-recepcja',
          title: 'Padel Park - recepcja',
          meta: 'padel park / signage',
          badge: 'print / signage',
          image: 'assets/images/print-padel-recepcja.jpg',
          alt: 'Ciemnozielony szyld recepcji Padel Park',
          bg: '#0a4035',
          fit: 'contain',
          dark: true,
          span: 5,
          ratio: '16 / 9',
          description: 'Projekt nośnika powitalnego do strefy recepcji. Głęboka zieleń i prosta biała typografia budują rozpoznawalny język Padel Parku.'
        },
        {
          id: 'druk-whisky',
          title: 'Whisky & Grill Bar',
          meta: 'gastronomia / identyfikacja nośnika',
          badge: 'print / signage',
          image: 'assets/images/print-whisky.jpg',
          alt: 'Czarny szyld Whisky and Grill Bar z ozdobną białą typografią',
          bg: '#0b0b0a',
          fit: 'contain',
          dark: true,
          span: 7,
          ratio: '16 / 9',
          description: 'Nośnik z ornamentalną typografią i mocnym kontrastem. Elegancja bez nadmiaru - czarne tło, biel i detal.'
        },
        {
          id: 'druk-vouchery',
          title: 'Padel Park - vouchery',
          meta: 'padel park / druk użytkowy',
          badge: 'print / voucher',
          image: 'assets/images/print-vouchery.png',
          alt: 'Dwa ciemnozielone vouchery Padel Park ułożone pod kątem',
          bg: '#103a31',
          fit: 'contain',
          dark: true,
          span: 5,
          ratio: '16 / 9',
          description: 'Komplet voucherów podarunkowych z zachowaniem języka marki Padel Park. Duży, czytelny nośnik i miejsce na indywidualny wpis.'
        },
        {
          id: 'druk-drinki',
          title: 'Drinki - podpowiedzi',
          meta: 'wake park / menu',
          badge: 'print / menu',
          image: 'assets/images/print-drinki.jpg',
          alt: 'Biało-niebieska karta drinków Wake Park dla barmanów z opisami receptur',
          bg: '#e9ebea',
          fit: 'contain',
          dark: false,
          span: 6,
          ratio: '4 / 5',
          description: 'Karta drinków dla strefy gastronomicznej. Niebieskie akcenty, czytelne receptury i lekka, wakacyjna forma.'
        },
        {
          id: 'druk-drinki-zero',
          title: 'Drinki 0%',
          meta: 'wake park / menu bezalkoholowe',
          badge: 'print / menu',
          image: 'assets/images/print-drinki-zero.jpg',
          alt: 'Karta drinków bezalkoholowych z niebieskim nagłówkiem i opisami przepisów',
          bg: '#ecece7',
          fit: 'contain',
          dark: false,
          span: 6,
          ratio: '4 / 5',
          description: 'Bezalkoholowa część menu z tym samym systemem typograficznym i kolorystycznym.'
        }
      ],
      mediaWorks: [
        {
          id: 'media-grill',
          title: 'Głodny? Wpadnij na grilla',
          meta: 'wake park / social media',
          badge: 'social / food',
          image: 'assets/images/media-grill.jpg',
          alt: 'Grafika na tv',
          bg: '#18130f',
          fit: 'cover',
          dark: true,
          span: 7,
          ratio: '16 / 9',
          description: 'Apetyczny post do komunikacji weekendowej oferty. Duże zdjęcie, krótki komunikat i wyraźny call to action.'
        },
        {
          id: 'media-cennik-wake',
          title: 'Cennik Wake Park',
          meta: 'wake park / social media',
          badge: 'social / cennik',
          image: 'assets/images/media-cennik-wake.jpg',
          alt: 'Ciemny cennik Wake Park z pomarańczowymi cenami',
          bg: '#11110f',
          fit: 'contain',
          dark: true,
          span: 5,
          ratio: '16 / 9',
          description: 'Czytelny cennik w formie social mediowej grafiki. Uporządkowane pakiety, sezony i usługi dodatkowe w jednym miejscu.'
        },
        {
          id: 'media-padel',
          title: 'Padel Park × Wake Park',
          meta: 'padel park / social media',
          badge: 'social / sport',
          image: 'assets/images/media-padel.jpg',
          alt: 'Post z piłką do padla na zielonym korcie i logo Padel Park',
          bg: '#255c24',
          fit: 'cover',
          dark: true,
          span: 5,
          ratio: '16 / 9',
          description: 'Wspólna komunikacja dwóch sportowych marek. Zdjęcie kortu, wyraźny produkt i spójny system znaków.'
        },
        {
          id: 'media-cennik-padel',
          title: 'Cennik Padel',
          meta: 'padel park / social media',
          badge: 'social / cennik',
          image: 'assets/images/media-cennik-padel.jpg',
          alt: 'Jasny cennik Padel Park z zielonymi akcentami',
          bg: '#e9e5dc',
          fit: 'contain',
          dark: false,
          span: 7,
          ratio: '16 / 9',
          description: 'Cennik kortów padel w wersji digital. Minimalna forma, jasny podział na godziny i typy gier - bez zbędnych elementów.'
        },
        {
          id: 'media-czubala',
          title: 'Marcin Czubala',
          meta: 'wake park / plakat eventowy',
          badge: 'event / poster',
          image: 'assets/images/media-marcin-czubala.jpg',
          alt: 'Czarno-biały plakat eventowy z portretem Marcina Czubala',
          bg: '#1a1a1a',
          fit: 'cover',
          dark: true,
          span: 4,
          ratio: '16 / 9',
          description: 'Plakat koncertu w Wake Parku. Kontrastowy portret i klasyczna typografia zapowiadają wieczorne wydarzenie muzyczne.'
        },
        {
          id: 'media-season',
          title: 'Zakończenie sezonu 2022',
          meta: 'wake park / plakat eventowy',
          badge: 'event / poster',
          image: 'assets/images/media-zakonczenie-sezonu.jpg',
          alt: 'Kolorowy plakat zakończenia sezonu wake parku z psychodelicznym tłem',
          bg: '#6b2a6a',
          fit: 'cover',
          dark: true,
          span: 4,
          ratio: '16 / 9',
          description: 'Plakat zakończenia sezonu - energetyczna kompozycja, kolorowe tło i informacja o line-upie wydarzenia.'
        },
        {
          id: 'media-novika-wide',
          title: 'Novika & Mr. Lex - 01',
          meta: 'wake park / social media',
          badge: 'social / event',
          image: 'assets/images/media-novika-wide.jpg',
          alt: 'Pozioma grafika Novika and Mr. Lex z miękkim gradientem',
          bg: '#e6b6a2',
          fit: 'cover',
          dark: false,
          span: 4,
          ratio: '16 / 9',
          description: 'Pozioma odsłona komunikacji wydarzenia Novika & Mr. Lex. Miękki gradient i spokojna typografia równoważą muzyczny charakter.'
        },
        {
          id: 'media-billboard',
          title: 'AcademiX - kampania',
          meta: 'academi / billboard',
          badge: 'campaign / OOH',
          image: 'assets/images/media-academi-billboard.jpg',
          alt: 'Billboard AcademiX w przestrzeni miejskiej z hasłem o zarządzaniu energią',
          bg: '#c8c1b4',
          fit: 'cover',
          dark: false,
          span: 4,
          ratio: '4 / 5',
          description: 'Mockup kampanii outdoorowej AcademiX. Hasło „Przestań zarządzać czasem. Zacznij zarządzać energią.” zostało osadzone w miejskim kontekście.'
        },
        {
          id: 'media-app',
          title: 'AcademiX - digital',
          meta: 'academi / aplikacja',
          badge: 'digital / app',
          image: 'assets/images/media-academi-app.jpg',
          alt: 'Smartfon z ekranem aplikacji AcademiX i ikonami kalendarza',
          bg: '#11110f',
          fit: 'cover',
          dark: true,
          span: 4,
          ratio: '4 / 5',
          description: 'Wizualizacja cyfrowego doświadczenia marki. Ekran aplikacji, ikony i detale interfejsu w spójnym systemie AcademiX.'
        },
        {
          id: 'media-novika-tall',
          title: 'Novika & Mr. Lex - 02',
          meta: 'wake park / social media',
          badge: 'social / event',
          image: 'assets/images/media-novika-tall.jpg',
          alt: 'Pionowa grafika Novika and Mr. Lex w formacie story',
          bg: '#e8b29e',
          fit: 'cover',
          dark: false,
          span: 4,
          ratio: '4 / 5',
          description: 'Pionowa wersja komunikacji wydarzenia, przygotowana z myślą o relacjach i formatach story.'
        }
      ]
    };
  },

  computed: {
    lightboxItem() {
      if (!this.lightbox) return null;
      return this.lightbox.items[this.lightbox.index];
    }
  },

  watch: {
    menuOpen(isOpen) {
      this.setBodyLock();
      if (isOpen) {
        this.$nextTick(() => {
          const firstLink = document.querySelector('.mobile-menu__link');
          if (firstLink) firstLink.focus({ preventScroll: true });
        });
      }
    }
  },

  mounted() {
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.updateScrollState();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('keydown', this.onKeydown);
    window.addEventListener('resize', this.onResize);
    this.initSectionObserver();
    this.scrollToInitialHash();
  },

  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('keydown', this.onKeydown);
    window.removeEventListener('resize', this.onResize);
    if (this.sectionObserver) this.sectionObserver.disconnect();
    document.body.classList.remove('is-locked');
  },

  methods: {
    scrollToInitialHash() {
      if (!window.location.hash) return;
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target) return;
      window.setTimeout(() => {
        const root = document.documentElement;
        const previousBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        target.scrollIntoView({ block: 'start' });
        this.activeSection = target.id;
        this.updateScrollState();
        window.requestAnimationFrame(() => {
          root.style.scrollBehavior = previousBehavior;
        });
      }, 80);
    },

    onScroll() {
      this.updateScrollState();
    },

    updateScrollState() {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      this.scrollProgress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      this.isScrolled = window.scrollY > 24;
    },

    initSectionObserver() {
      const sections = document.querySelectorAll('main section[id]');
      if (!('IntersectionObserver' in window) || !sections.length) return;

      this.sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.activeSection = entry.target.id;
          }
        });
      }, {
        rootMargin: '-32% 0px -58% 0px',
        threshold: 0
      });

      sections.forEach((section) => this.sectionObserver.observe(section));
    },

    setBodyLock() {
      const shouldLock = this.menuOpen || Boolean(this.lightbox);
      document.body.classList.toggle('is-locked', shouldLock);
    },

    toggleMenu() {
      if (this.lightbox) this.closeLightbox();
      this.menuOpen = !this.menuOpen;
    },

    closeMenu() {
      this.menuOpen = false;
    },

    openLightbox(items, index) {
      this.lastFocusedElement = document.activeElement;
      this.lightbox = { items, index };
      this.setBodyLock();
      this.$nextTick(() => {
        if (this.$refs.lightboxClose) this.$refs.lightboxClose.focus({ preventScroll: true });
      });
    },

    closeLightbox() {
      this.lightbox = null;
      this.setBodyLock();
      this.$nextTick(() => {
        if (this.lastFocusedElement) {
          this.lastFocusedElement.focus({ preventScroll: true });
        }
      });
    },

    prevImage() {
      if (!this.lightbox) return;
      const total = this.lightbox.items.length;
      this.lightbox.index = (this.lightbox.index - 1 + total) % total;
    },

    nextImage() {
      if (!this.lightbox) return;
      const total = this.lightbox.items.length;
      this.lightbox.index = (this.lightbox.index + 1) % total;
    },

    onKeydown(event) {
      if (event.key === 'Escape') {
        if (this.lightbox) {
          this.closeLightbox();
        } else if (this.menuOpen) {
          this.closeMenu();
        }
        return;
      }

      if (!this.lightbox) return;

      if (event.key === 'Tab') {
        this.trapLightboxFocus(event);
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        this.nextImage();
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        this.prevImage();
      }
    },

    trapLightboxFocus(event) {
      const shell = document.querySelector('.lightbox__shell');
      if (!shell) return;
      const focusable = Array.from(
        shell.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden');

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !shell.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !shell.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    },

    onResize() {
      if (window.innerWidth > 960 && this.menuOpen) {
        this.menuOpen = false;
      }
    },

    moveHeroDecor(event) {
      if (this.reducedMotion) return;
      const hero = this.$refs.hero;
      const blob = this.$refs.heroBlob;
      if (!hero || !blob) return;
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      blob.style.transform = `translate3d(${x * 28}px, ${y * 20}px, 0) rotate(${-6 + x * 4}deg)`;
    },

    resetHeroDecor() {
      const blob = this.$refs.heroBlob;
      if (blob) blob.style.transform = '';
    },

    pad(value) {
      return String(value).padStart(2, '0');
    }
  }
});

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -6% 0px'
  })
  : null;

app.directive('reveal', {
  mounted(element, binding) {
    element.classList.add('reveal');
    if (binding.value) {
      element.style.setProperty('--reveal-delay', `${binding.value}ms`);
    }

    if (!revealObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.classList.add('is-revealed');
      return;
    }

    revealObserver.observe(element);
  },
  unmounted(element) {
    if (revealObserver) revealObserver.unobserve(element);
  }
});

app.mount('#app');
