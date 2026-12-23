const projects = [
  {
    "slug": "web-gelistirme",
    "name": [
      "Fabor",
      "Fabor"
    ],
    "type": [
      "Web geliştirme",
      "Web development"
    ],
    "summary": [
      "Fabor Kuyumculuk’un İstanbul’dan dünyaya uzanan hikâyesini, üretim çalışmalarını ve fuar takvimini bir araya getiren kurumsal web sitesi.",
      "A corporate website presenting Fabor’s Istanbul roots, jewellery production and international trade shows."
    ],
    "image": "/fabor.webp",
    "url": "https://fabor.com.tr/",
    "tech": [
      "Fabor Kuyumculuk",
      "fabor.com.tr"
    ],
    "kind": "web",
    "color": "#d4e6f2"
  },
  {
    "slug": "web-gelistirme",
    "name": [
      "FB Jewellery",
      "FB Jewellery"
    ],
    "type": [
      "Web geliştirme",
      "Web development"
    ],
    "summary": [
      "Golden Silhouettes koleksiyonunu ve markanın tasarım yaklaşımını görsel bir anlatımla tanıtan web sitesi.",
      "A visual introduction to the Golden Silhouettes collection and the design approach behind FB Jewellery."
    ],
    "image": "/fbjewellery.webp",
    "url": "https://fbjewellery.com/",
    "tech": [
      "Golden Silhouettes",
      "fbjewellery.com"
    ],
    "kind": "web",
    "color": "#d4e6f2"
  },
  {
    "slug": "mobil-uygulama-gelistirme",
    "name": [
      "Nova ERP Mobil",
      "Nova ERP Mobile"
    ],
    "type": [
      "Mobil uygulama",
      "Mobile app"
    ],
    "summary": [
      "QR kodla ürün bulma, sipariş oluşturma ve PDF katalog hazırlama işlemlerini telefona taşıyan uygulama. Çevrimdışı kayıtlar bağlantı geri geldiğinde eşitlenir.",
      "Find products by QR code, place orders and generate PDF catalogues on mobile. Offline changes sync when connectivity returns."
    ],
    "image": "/nova-erp-preview.png",
    "url": "/nova-erp-preview.png",
    "tech": [
      "Flutter",
      "ERP",
      "QR"
    ],
    "kind": "mobile",
    "color": "#c0e8c8"
  },
  {
    "slug": "mobil-uygulama-gelistirme",
    "name": [
      "Bycle",
      "Bycle"
    ],
    "type": [
      "Mobil uygulama",
      "Mobile app"
    ],
    "summary": [
      "Bisikletçiler için GPS navigasyonu, sürüş kaydı ve Bluetooth sensör verilerini tek ekranda birleştiren Flutter uygulaması.",
      "A Flutter app combining GPS navigation, ride tracking and Bluetooth sensor data for cyclists."
    ],
    "image": "/bycle-preview.jpg",
    "url": "/bycle-preview.jpg",
    "tech": [
      "Flutter",
      "GPS",
      "Bluetooth"
    ],
    "kind": "mobile",
    "color": "#d4e6f2"
  },
  {
    "slug": "erp-gelistirme",
    "name": [
      "Kütüphane Stok Takibi",
      "Library Inventory"
    ],
    "type": [
      "Kütüphane yönetimi",
      "Library management"
    ],
    "summary": [
      "Kütüphanedeki kitapların stok durumunu takip etmek için geliştirdiğim uygulama. Görevliler hangi kitaptan kaç kopya bulunduğunu tek ekranda görebilir.",
      "I built this application to track library inventory. Staff can check how many copies of each book are in the collection."
    ],
    "image": "/bookshelves.svg",
    "url": "/erp-gelistirme/#library",
    "tech": [
      "Envanter",
      "Stok takibi"
    ],
    "kind": "library",
    "color": "#e1f3eb",
    "view": 0
  },
  {
    "slug": "ozel-yazilim-gelistirme",
    "name": [
      "İş takibi",
      "Task board"
    ],
    "type": [
      "Özel yazılım",
      "Custom software"
    ],
    "summary": [
      "Ekiplerin görev dağılımını ve öncelikleri takip edebileceği ortak bir çalışma panosu örneği.",
      "A shared board concept for assigning tasks and tracking priorities."
    ],
    "image": "/scrum-board.svg",
    "url": "/ozel-yazilim-gelistirme/",
    "tech": [
      "React",
      "SignalR"
    ],
    "kind": "example",
    "color": "#edeafa",
    "view": 3
  },
  {
    "slug": "api-entegrasyon",
    "name": [
      "Sipariş akışı",
      "Order sync"
    ],
    "type": [
      "API entegrasyonu",
      "API integration"
    ],
    "summary": [
      "Mağaza, ERP ve kargo sistemleri arasında sipariş aktarımını izleyen bir entegrasyon senaryosu.",
      "An integration concept for syncing orders between stores, ERP and shipping systems."
    ],
    "image": "/order-status.svg",
    "url": "/api-entegrasyon/",
    "tech": [
      "REST API",
      "Docker"
    ],
    "kind": "example",
    "color": "#e5efff",
    "view": 5
  },
  {
    "slug": "is-sureci-otomasyonu",
    "name": [
      "Onay süreçleri",
      "Approvals"
    ],
    "type": [
      "İş süreci otomasyonu",
      "Workflow automation"
    ],
    "summary": [
      "Satın alma taleplerini ilgili yöneticiye yönlendiren ve bekleyen işlemleri hatırlatan örnek iş akışı.",
      "A sample workflow that routes purchasing requests to managers and sends reminders for pending approvals."
    ],
    "image": "/signed-document.svg",
    "url": "/is-sureci-otomasyonu/",
    "tech": [
      "ASP.NET Core",
      "SQL"
    ],
    "kind": "example",
    "color": "#fff0de",
    "view": 4
  }
];

const showcase = document.querySelector('#projects');
if (showcase) {
  const lang = Number(currentLang === 'en');
  const find = selector => showcase.querySelector(selector);
  const pad = n => String(n).padStart(2,'0');
  const choices = projects.map((project, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = project.name[lang];
    button.addEventListener('click', () => selectProject(index));
    find('.project-options').append(button);
    return button;
  });
  let active = 0;
  const toggle = find('.auto-toggle');
  const copy = find('.project-copy');
  const progress = find('.project-progress div');
  let stopped = motion.matches;
  let hovering = showcase.matches(':hover') && matchMedia('(hover: hover)').matches;
  let touching = false;
  let keyboardFocus = false;
  let timer;
  let transitions = [];

  function syncPlayback() {
    const paused = stopped || hovering || touching || keyboardFocus || document.hidden;
    toggle.textContent = stopped ? '▶' : 'Ⅱ';
    toggle.setAttribute('aria-label', stopped
      ? (lang ? 'Play slideshow' : 'Otomatik geçişi başlat')
      : (lang ? 'Pause slideshow' : 'Otomatik geçişi duraklat'));
    copy.setAttribute('aria-live', paused ? 'polite' : 'off');
    if (paused) timer.pause();
    else timer.play();
  }

  function restartTimer() {
    timer?.cancel();
    timer = progress.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],
      {duration:5000,fill:'both'});
    timer.onfinish = event => {
      if (event.target === timer) selectProject(active + 1);
    };
    syncPlayback();
  }

  toggle.addEventListener('click', () => {
    stopped = !stopped;
    syncPlayback();
  });
  showcase.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') { hovering = true; syncPlayback(); }
  });
  showcase.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') { hovering = false; syncPlayback(); }
  });
  showcase.addEventListener('focusin', event => {
    keyboardFocus = event.target.matches(':focus-visible') && event.target !== toggle;
    syncPlayback();
  });
  showcase.addEventListener('focusout', () => {
    keyboardFocus = false;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  motion.addEventListener('change', () => {
    stopped = motion.matches;
    syncPlayback();
  });
  for (const type of ['touchstart','touchend','touchcancel']) {
    showcase.addEventListener(type, event => {
      touching = event.touches.length > 0;
      syncPlayback();
    }, {passive:true});
  }

  function selectProject(index) {
    const direction = index < active ? -1 : 1;
    active = (index + projects.length) % projects.length;
    const project = projects[active];
    choices.forEach((button,i) => button.setAttribute('aria-pressed',String(i === active)));
    find('#project-position').textContent = pad(active+1) + ' / ' + pad(projects.length);
    find('.project-copy small').textContent = project.type[lang];
    find('h2').textContent = project.name[lang];
    find('p').textContent = project.summary[lang];
    find('ul').replaceChildren(...(project.kind === 'library' && lang ? ['Inventory','Stock tracking'] : project.tech).map(name => {
      const item = document.createElement('li');
      item.textContent = name;
      return item;
    }));
    const link = document.createElement(project.url ? 'a' : 'span');
    if (project.url) {
      link.href = project.url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = project.kind === 'library' ? (lang ? 'Project details (TR) ↗' : 'Proje detayları ↗') : project.kind === 'mobile' ? (lang ? 'Open screenshot ↗' : 'Ekran görüntüsünü aç ↗')
        : project.kind === 'example' ? (lang ? 'Explore service (TR) ↗' : 'Hizmeti incele ↗')
        : new URL(project.url).hostname + ' ↗';
    } else {
      link.textContent = lang ? 'Link coming soon' : 'Bağlantı yakında';
    }
    find('.project-link').replaceChildren(link);
    const art = find('.project-art');
    const stage = find('.project-stage');
    transitions.forEach(animation => animation.cancel());
    transitions = [];
    stage.querySelector('[data-previous]')?.remove();
    let previous;
    if (art.childElementCount && !motion.matches) {
      previous = art.cloneNode(true);
      previous.dataset.previous = '';
      previous.setAttribute('aria-hidden', 'true');
      stage.append(previous);
    }
    art.style.setProperty('--accent',project.color);
    if (project.image) {
      const img = new Image();
      img.className = project.kind;
      img.src = project.image;
      img.alt = project.name[lang];
      if (project.kind === 'mobile') {
        const phone = document.createElement('div');
        phone.className = 'phone-frame';
        phone.append(img);
        art.replaceChildren(phone);
      } else {
        art.replaceChildren(img);
      }
    } else {
      const mock = document.createElement('div');
      mock.className = 'prototype';
      mock.setAttribute('aria-hidden','true');
      mock.dataset.view = project.view;
      for(let i=0;i<6;i++) mock.append(document.createElement('i'));
      art.replaceChildren(mock);
    }
    if (!motion.matches) {
      const easing = 'cubic-bezier(.22,1,.36,1)';
      if (previous) {
        const exit = previous.animate([
          {clipPath:'inset(0 0 0 0)'},
          {clipPath:direction > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)'}
        ], {duration:760,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'});
        exit.onfinish = () => previous.remove();
        transitions.push(exit, previous.firstElementChild.animate([
          {scale:1,translate:'0 0'},
          {scale:.84,translate:-direction * 42 + 'px 0'}
        ], {duration:740,easing}));
      }
      transitions.push(art.firstElementChild.animate([
        {opacity:0, translate:direction * 60 + 'px 0', scale:'1.12'},
        {opacity:1, translate:'0 0', scale:'1'}
      ], {duration:850,delay:previous ? 170 : 0,easing,fill:'backwards'}));
      Array.from(copy.children).forEach((element, i) => {
        transitions.push(element.animate([
          {opacity:0, transform:'translate(' + direction * 18 + 'px, 8px)'},
          {opacity:1, transform:'translate(0,0)'}
        ], {duration:550,delay:90+i*68,easing,fill:'backwards'}));
      });
    }
    restartTimer();
  }
  showcase.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => selectProject(active + Number(button.dataset.step)));
  });
  showcase.addEventListener('keydown',event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    selectProject(active + (event.key === 'ArrowRight' ? 1 : -1));
    if (choices.includes(event.target)) choices[active].focus();
  });
  let start;
  find('.project-panel').addEventListener('touchstart',event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  },{passive:true});
  find('.project-panel').addEventListener('touchend',event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5) selectProject(active + Math.sign(-dx));
    start = null;
  },{passive:true});
  selectProject(0);
}
