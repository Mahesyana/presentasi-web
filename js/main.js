const CHAPTER_STORAGE_KEY = 'pkl_visited_chapters';
const INTRO_LOADER_KEY = 'pkl_intro_seen';
const CHAPTER_PAGES = [
  'pendahuluan.html',
  'tinjauan-perusahaan.html',
  'pelaksanaan-pkl.html',
  'kesimpulan.html'
];

function getCurrentPageName() {
  const currentPath = window.location.pathname;
  return currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';
}

function runIntroLoaderIfNeeded() {
  const loader = document.getElementById('introLoader');
  if (!loader) return;

  const shouldShow = document.documentElement.classList.contains('show-intro-loader');
  if (!shouldShow) return;

  try {
    sessionStorage.setItem(INTRO_LOADER_KEY, '1');
  } catch (e) {}

  setTimeout(() => {
    loader.classList.add('is-hiding');
    setTimeout(() => {
      document.documentElement.classList.remove('show-intro-loader');
      loader.classList.remove('is-hiding');
    }, 460);
  }, 5200);
}

function getVisitedChapters() {
  try {
    const raw = sessionStorage.getItem(CHAPTER_STORAGE_KEY);
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function recordCurrentChapterAccess() {
  const currentPage = getCurrentPageName();

  if (CHAPTER_PAGES.includes(currentPage)) {
    try {
      const visited = getVisitedChapters();
      if (!visited.includes(currentPage)) {
        visited.push(currentPage);
        sessionStorage.setItem(CHAPTER_STORAGE_KEY, JSON.stringify(visited));
      }
    } catch (e) {}
  }
}

function updateMenuLockState() {
  const cards = document.querySelectorAll('.menu-cards-grid .menu-card');
  if (!cards.length) return;

  const visited = getVisitedChapters();

  cards.forEach((card, index) => {
    const href = card.getAttribute('href');
    const prevVisited = index === 0 || CHAPTER_PAGES.slice(0, index).every((page) => visited.includes(page));

    if (prevVisited) {
      card.classList.remove('is-locked');
      card.removeAttribute('aria-disabled');
    } else {
      card.classList.add('is-locked');
      card.setAttribute('aria-disabled', 'true');
    }

    if (href && visited.includes(href)) {
      card.classList.add('is-visited');
    } else {
      card.classList.remove('is-visited');
    }
  });

  const finishWrap = document.getElementById('menuFinishWrap');
  if (finishWrap) {
    const allUnlockedAndVisited = CHAPTER_PAGES.every((page) => visited.includes(page));
    if (allUnlockedAndVisited) {
      finishWrap.classList.add('is-visible');
      finishWrap.setAttribute('aria-hidden', 'false');
    } else {
      finishWrap.classList.remove('is-visible');
      finishWrap.setAttribute('aria-hidden', 'true');
    }
  }
}

let isNavigating = false;

function navigateWithTransition(href, isBack) {
  if (!href || isNavigating) return;
  isNavigating = true;

  if (isBack) {
    document.body.classList.add('page-exiting-back');
  } else {
    document.body.classList.add('page-exiting');
  }

  setTimeout(() => {
    window.location.href = href;
  }, 240);
}

function unlockAllChapters() {
  try {
    sessionStorage.setItem(CHAPTER_STORAGE_KEY, JSON.stringify(CHAPTER_PAGES.slice()));
  } catch (e) {}
  updateMenuLockState();
}

function isEditableTarget(target) {
  if (!target || !target.tagName) return false;
  const tag = target.tagName.toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function getArrowTarget(direction) {
  if (direction === 'prev') {
    return (
      document.querySelector('.btn-slide-prev') ||
      document.querySelector('.btn-back') ||
      document.querySelector('.btn-penutup-primary')
    );
  }

  const startBtn = document.getElementById('btn-start');
  if (startBtn) return startBtn;

  const slideNext = document.querySelector('.btn-slide-next');
  if (slideNext) return slideNext;

  if (document.querySelector('.menu-cards-grid')) {
    const finishWrap = document.getElementById('menuFinishWrap');
    if (finishWrap && finishWrap.classList.contains('is-visible')) {
      return document.getElementById('btnPenutup');
    }
    return (
      document.querySelector('.menu-card:not(.is-locked):not(.is-visited)') ||
      document.querySelector('.menu-card:not(.is-locked)')
    );
  }

  return null;
}

document.addEventListener('DOMContentLoaded', () => {
  try {
    localStorage.removeItem(CHAPTER_STORAGE_KEY);
  } catch (e) {}

  recordCurrentChapterAccess();
  updateMenuLockState();
  runIntroLoaderIfNeeded();

  const links = document.querySelectorAll('a[href]');
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      if (link.classList.contains('is-locked')) {
        e.preventDefault();
        link.classList.remove('is-shake');
        void link.offsetWidth;
        link.classList.add('is-shake');
        return;
      }

      const href = link.getAttribute('href');
      const target = link.getAttribute('target');

      if (!href || href.startsWith('#') || href.startsWith('javascript:') || target === '_blank') {
        return;
      }

      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      e.preventDefault();

      const isBack = link.classList.contains('btn-back') || link.getAttribute('data-direction') === 'back';
      navigateWithTransition(href, isBack);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (isEditableTarget(e.target)) return;

    if (e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey && e.key && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      unlockAllChapters();
      return;
    }

    if (e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;

    if (
      document.body.classList.contains('ch-lightbox-open') ||
      document.documentElement.classList.contains('finale-active') ||
      document.documentElement.classList.contains('show-intro-loader')
    ) {
      return;
    }

    const dir = e.key === 'ArrowLeft' ? 'prev' : 'next';
    const target = getArrowTarget(dir);
    if (!target || target.classList.contains('is-locked')) return;

    const href = target.getAttribute('href');
    if (!href || href.startsWith('#') || target.getAttribute('target') === '_blank') return;

    e.preventDefault();
    const isBack =
      dir === 'prev' ||
      target.classList.contains('btn-back') ||
      target.getAttribute('data-direction') === 'back';
    navigateWithTransition(href, isBack);
  });
});

window.addEventListener('pageshow', () => {
  isNavigating = false;
  document.body.classList.remove('page-exiting', 'page-exiting-back');
  recordCurrentChapterAccess();
  updateMenuLockState();
  runIntroLoaderIfNeeded();
});
