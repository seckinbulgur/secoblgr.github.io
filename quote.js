(() => {
  const en = document.documentElement.lang === 'en';
  const t = (tr, eng) => en ? eng : tr;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const heading = document.querySelector('.hero h1 em');
  if (heading) {
    const words = en ? ['web solutions','ERP systems','mobile apps','API integrations','custom software']
      : ['web çözümleri','ERP sistemleri','mobil uygulamalar','API entegrasyonları','yazılım geliştirme'];
    const title = heading.parentElement;
    title.setAttribute('aria-label',title.textContent);

    heading.textContent = words.at(-1);
    if (en) title.replaceChildren('I build ',heading);
    const pause = document.createElement('button');
    pause.className = 'title-toggle';
    pause.type = 'button';
    title.before(pause);
    let stopped = reduced.matches, next = 0;
    function update() {
      pause.textContent = stopped ? '▶' : 'Ⅱ';
      pause.setAttribute('aria-label',stopped ? t('Başlığı oynat','Play headline') : t('Başlığı duraklat','Pause headline'));
    }
    update();
    pause.onclick = () => { stopped = !stopped; update(); };
    reduced.addEventListener('change', () => { stopped = reduced.matches; update(); });
    setInterval(() => {
      if (stopped || document.hidden || title.getBoundingClientRect().bottom < 0) return;
      heading.textContent = words[next];
      next = (next+1)%words.length;
      if (!reduced.matches) heading.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:520,easing:'ease-out'});
    },3400);
  }

  const quick = document.querySelector('.quick-wa');
  const edge = document.querySelector('#contact') || document.querySelector('footer');
  function checkPosition() {
    quick.hidden = edge.getBoundingClientRect().top < innerHeight;
  }
  checkPosition();
  window.addEventListener('scroll',checkPosition,{passive:true});
  window.addEventListener('resize',checkPosition);
  window.addEventListener('load',checkPosition);

  const services = t(['Web geliştirme','ERP geliştirme','Mobil uygulama','Özel yazılım','API entegrasyonu','İş süreci otomasyonu','Diğer'],
                     ['Web development','ERP development','Mobile app','Custom software','API integration','Workflow automation','Other']);
  const routes = ['web-gelistirme','erp-gelistirme','mobil-uygulama-gelistirme','ozel-yazilim-gelistirme','api-entegrasyon','is-sureci-otomasyonu'];
  const types = t(['Yeni proje','Mevcut sistemi geliştirme','Bakım ve destek','Danışmanlık'],['New project','Extend an existing system','Maintenance and support','Consulting']);
  const budgets = t(['Henüz belirlemedim','25.000 TL altı','25.000 – 50.000 TL','50.000 – 100.000 TL','100.000 TL üzeri'],['Undecided','Under ₺25,000','₺25,000 – ₺50,000','₺50,000 – ₺100,000','Over ₺100,000']);
  const titles = t(['Neye ihtiyacınız var?','Projeniz hangi aşamada?','Tahmini bütçeniz nedir?','Projenizi kısaca anlatın','Mesajınızı kontrol edin'],
    ['What do you need?','What type of work?','Estimated budget','Describe your project','Review your message']);
  const dialog = document.createElement('dialog');
  dialog.className = 'quote';
  dialog.setAttribute('aria-labelledby','quote-title');
  document.body.append(dialog);
  const options = (items,i) => '<div class="quote-list">'+items.map((text,j) =>
    '<label><input type="radio" name="field'+i+'" value="'+j+'">'+text+'</label>').join('')+'</div>';
  dialog.innerHTML = `
    <form>
      <div class="quote-row"><small></small><button type="button" class="dismiss" aria-label="${t('Kapat','Close')}">×</button></div>
      <progress max="5"></progress>
      <h2 id="quote-title" tabindex="-1"></h2>
      ${[services,types,budgets].map(options).join('')}
      <div class="quote-fields">
        <label>${t('İhtiyaç ve hedef tarih (isteğe bağlı)','Requirements and target date (optional)')}
          <textarea rows="4" maxlength="600" placeholder="${t('Örn. Depo ekibim için barkodlu stok takibi…','E.g. Barcode scanning for warehouse staff…')}"></textarea>
        </label>
      </div>
      <div class="quote-review"><p></p>${t('WhatsApp açıldığında mesajı düzenleyip gönderebilirsiniz.','You can edit and send this message in WhatsApp.')}</div>
      <div class="quote-row"><button type="button" class="back">← ${t('Geri','Back')}</button>
      <button class="btn next">${t('Devam','Next')} →</button>
      <a class="btn send" href="${quick.href}" target="_blank" rel="noopener noreferrer">${t('WhatsApp’ta aç','Open WhatsApp')} ↗</a></div>
    </form>`;
  const q = selector => dialog.querySelector(selector);
  const form = q('form');
  const steps = dialog.querySelectorAll('.quote-list,.quote-fields,.quote-review');
  let step = 0;
  function display() {
    steps.forEach((box,i) => box.hidden = step !== i);
    q('small').textContent = t('Teklif iste','Request a quote')+' · '+(step+1)+' / 5';
    q('progress').value = step+1;
    q('h2').textContent = titles[step];
    q('.back').hidden = !step;
    q('.next').hidden = step === 4;
    q('.send').hidden = step !== 4;
    q('.next').disabled = step < 3 && !steps[step].querySelector(':checked');
    if (step === 4) {
      const data = new FormData(form);
      const message = [
        t('Merhaba Seçkin Bey, yazılım projem için teklif almak istiyorum.','Hello Seçkin, I would like a quote for my project.'),
        t('Hizmet: ','Service: ')+services[data.get('field0')],
        t('Kapsam: ','Scope: ')+types[data.get('field1')],
        t('Bütçe: ','Budget: ')+budgets[data.get('field2')],
        q('textarea').value.trim()
      ].filter(Boolean).join('\n');
      q('.quote-review p').textContent = message;
      q('.send').href = 'https://wa.me/905467355117?text='+encodeURIComponent(message);
    }
    q('h2').focus();
  }
  form.onchange = () => { q('.next').disabled = false; };
  form.onsubmit = event => {
    event.preventDefault();
    if (step < 4 && !q('.next').disabled) { step++; display(); }
  };
  q('.back').onclick = () => { step--; display(); };
  q('.dismiss').onclick = () => dialog.close();
  document.querySelectorAll('header .btn, .mobile-quote, .hero .btn, .faq .btn').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      if (!form.elements.field0.value) {
        const index = routes.indexOf(location.pathname.split('/')[1]);
        if (index >= 0) form.elements.field0.value = String(index);
        form.elements.field2.value = '0';
      }
      dialog.showModal();
      display();
    });
  });
})();