if (new URLSearchParams(location.search).get('lang') === 'en' && location.pathname === '/') {
  location.replace('/en/' + location.hash);
}

const menu = document.querySelector('header details');
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const visitorCounterElement = document.getElementById("visitor-counter");
const visitorCountElement = document.getElementById("visitor-count");
const visitorCounterApi = "https://api.counterapi.dev/v2/sb-counter/first-counter-6199";
const visitorCountedKey = "portfolio:visitor-counted:v1";
const visitorCachedCountKey = "portfolio:visitor-count:v1";
const currentLang = document.documentElement.lang;
let visitorCount = null;

function renderVisitorCount() {
  if (!visitorCounterElement || !visitorCountElement) return;
  const label = currentLang === "en" ? "Total visitors" : "Toplam ziyaretçi";
  visitorCounterElement.title = label;
  if (visitorCount === null) return;
  const formattedCount = new Intl.NumberFormat(currentLang === "en" ? "en-US" : "tr-TR").format(visitorCount);
  visitorCountElement.textContent = formattedCount;
  visitorCounterElement.setAttribute("aria-label", `${label}: ${formattedCount}`);
}

async function fetchVisitorCount(increment = false) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);
  try {
    // The trailing-slash read URL redirects without CORS headers.
    const response = await fetch(increment ? `${visitorCounterApi}/up` : visitorCounterApi, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      credentials: "omit",
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`Visitor counter request failed: ${response.status}`);
    const payload = await response.json();
    const upCount = Number(payload?.data?.up_count);
    const downCount = Number(payload?.data?.down_count);
    if (!Number.isFinite(upCount) || !Number.isFinite(downCount)) throw new Error("Visitor counter response is invalid");
    return Math.max(0, upCount - downCount);
  } finally {
    window.clearTimeout(timeout);
  }
}

async function initVisitorCounter() {
  if (!visitorCounterElement) return;
  let storageAvailable = true;
  let hasCounted = false;
  let cachedCount = 0;
  try {
    hasCounted = localStorage.getItem(visitorCountedKey) !== null;
    const storedCount = Number(localStorage.getItem(visitorCachedCountKey));
    cachedCount = Number.isFinite(storedCount) && storedCount > 0 ? storedCount : 0;
  } catch (error) {
    storageAvailable = false;
  }
  if (cachedCount > 0) {
    visitorCount = cachedCount;
    renderVisitorCount();
  }
  try {
    const currentCount = await fetchVisitorCount();
    let nextCount = currentCount;
    const isProduction = ["seckinbulgur.com", "www.seckinbulgur.com"].includes(window.location.hostname);
    // Without persistent storage, read only instead of inflating the count on every reload.
    if (isProduction && storageAvailable && !hasCounted) {
      try {
        // Claim the visit before the request so simultaneous tabs cannot increment twice.
        localStorage.setItem(visitorCountedKey, "pending");
        const updatedCount = await fetchVisitorCount(true);
        // CounterAPI can briefly return a buffered value after an increment.
        nextCount = Math.max(updatedCount, currentCount + 1);
        localStorage.setItem(visitorCountedKey, "1");
      } catch (error) {
        nextCount = currentCount;
        try {
          localStorage.removeItem(visitorCountedKey);
        } catch (error) {
          storageAvailable = false;
        }
      }
    }
    visitorCount = Math.max(nextCount, cachedCount);
    try {
      localStorage.setItem(visitorCachedCountKey, String(visitorCount));
    } catch (error) {
      storageAvailable = false;
    }
    renderVisitorCount();
  } catch (error) {
    if (cachedCount === 0 && visitorCountElement) visitorCountElement.textContent = "—";
  } finally {
    visitorCounterElement.setAttribute("aria-busy", "false");
  }
}


initVisitorCounter();

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pause = document.querySelector('.motion');
if (pause) {
  pause.addEventListener('click', () => {
    const stopped = pause.closest('.tools').classList.toggle('paused');
    pause.setAttribute('aria-pressed', String(stopped));
    pause.textContent = stopped ? '▶' : 'Ⅱ';
  });
}

if (!motion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('enter');
      reveal.unobserve(target);
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.card, article, #contact, .footer-brand').forEach(el => reveal.observe(el));
}
