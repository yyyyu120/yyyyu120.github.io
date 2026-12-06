const navigationLinks = [...document.querySelectorAll('.site-header nav a[data-section]')];
const trackedSections = ['about', 'news', 'publications', 'service']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateActiveSection() {
  const marker = window.scrollY + Math.min(180, window.innerHeight * 0.32);
  let activeId = 'about';

  for (const section of trackedSections) {
    if (section.offsetTop <= marker) activeId = section.id;
  }

  for (const link of navigationLinks) {
    if (link.dataset.section === activeId) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

let updateScheduled = false;
window.addEventListener('scroll', () => {
  if (updateScheduled) return;
  updateScheduled = true;
  requestAnimationFrame(() => {
    updateActiveSection();
    updateScheduled = false;
  });
}, { passive: true });

window.addEventListener('resize', updateActiveSection);
updateActiveSection();


const newsScroll = document.querySelector('.news-scroll');
const newsList = newsScroll?.querySelector('.news-list');
const newsScrollHint = document.getElementById('news-scroll-hint');

if (newsScroll && newsList) {
  function sizeNewsScroll() {
    const entries = newsList.querySelectorAll('.news-item');
    const hasEarlierNews = entries.length > 6;
    if (newsScrollHint) newsScrollHint.hidden = !hasEarlierNews;
    if (!hasEarlierNews) {
      newsScroll.style.removeProperty('--news-visible-height');
      return;
    }
    const sixthEntry = entries[5];
    const height = sixthEntry.getBoundingClientRect().bottom
      - newsList.getBoundingClientRect().top
      + parseFloat(getComputedStyle(sixthEntry).marginBottom);
    newsScroll.style.setProperty('--news-visible-height', `${Math.ceil(height)}px`);
  }

  sizeNewsScroll();
  new ResizeObserver(sizeNewsScroll).observe(newsList);
  document.fonts.ready.then(sizeNewsScroll);
}
