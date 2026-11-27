'use strict';

const SEARCH_URL = 'https://duckduckgo.com/?q=';
const BOOKMARKS_KEY = 'hexos.bookmarks';

const tabStrip = document.getElementById('tab-strip');
const viewport = document.getElementById('viewport');
const startPage = document.getElementById('start-page');
const addressForm = document.getElementById('address-form');
const address = document.getElementById('address');
const bookmarkBtn = document.getElementById('bookmark');
const bookmarksBar = document.getElementById('bookmarks-bar');

let tabs = [];
let activeId = null;
let nextId = 1;

function normalizeInput(raw) {
  const value = raw.trim();
  if (!value) return '';
  const lower = value.toLowerCase();
  if (lower.startsWith('http://') || lower.startsWith('https://')) return value;
  if (!value.includes(' ') && value.includes('.')) return 'https://' + value;
  return SEARCH_URL + encodeURIComponent(value);
}

function hostOf(url) {
  try {
    return new URL(url).hostname || url;
  } catch (err) {
    return url;
  }
}

function activeTab() {
  return tabs.find((t) => t.id === activeId) || null;
}

function currentUrl(tab) {
  return tab && tab.index >= 0 ? tab.history[tab.index] : '';
}

function createTab(url) {
  const tab = { id: nextId++, title: 'New Tab', history: [], index: -1, frame: null };
  tabs.push(tab);
  activeId = tab.id;
  if (url) {
    navigate(tab, url);
  } else {
    render();
  }
  return tab;
}

function navigate(tab, url, fromHistory) {
  if (!fromHistory) {
    tab.history = tab.history.slice(0, tab.index + 1);
    tab.history.push(url);
    tab.index = tab.history.length - 1;
  }
  if (!tab.frame) {
    tab.frame = document.createElement('iframe');
    tab.frame.className = 'page-frame';
    tab.frame.title = 'Tab ' + tab.id;
    tab.frame.setAttribute('sandbox', 'allow-scripts allow-forms allow-popups allow-same-origin');
    viewport.appendChild(tab.frame);
  }
  tab.frame.src = url;
  tab.title = hostOf(url);
  render();
}

function closeTab(id) {
  const idx = tabs.findIndex((t) => t.id === id);
  if (idx === -1) return;
  const tab = tabs[idx];
  if (tab.frame) tab.frame.remove();
  tabs.splice(idx, 1);
  if (tabs.length === 0) {
    createTab();
    return;
  }
  if (activeId === id) {
    activeId = tabs[Math.max(0, idx - 1)].id;
  }
  render();
}

function goBack() {
  const tab = activeTab();
  if (tab && tab.index > 0) {
    tab.index -= 1;
    navigate(tab, tab.history[tab.index], true);
  }
}

function goForward() {
  const tab = activeTab();
  if (tab && tab.index < tab.history.length - 1) {
    tab.index += 1;
    navigate(tab, tab.history[tab.index], true);
  }
}

function reload() {
  const tab = activeTab();
  if (tab && tab.frame) tab.frame.src = currentUrl(tab);
}

function goHome() {
  const tab = activeTab();
  if (!tab) return;
  if (tab.frame) {
    tab.frame.remove();
    tab.frame = null;
  }
  tab.history = [];
  tab.index = -1;
  tab.title = 'New Tab';
  render();
}

function loadBookmarks() {
  try {
    return JSON.parse(localStorage.getItem(BOOKMARKS_KEY)) || [];
  } catch (err) {
    return [];
  }
}

function saveBookmarks(list) {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(list));
}

function toggleBookmark() {
  const url = currentUrl(activeTab());
  if (!url) return;
  const list = loadBookmarks();
  const exists = list.some((b) => b.url === url);
  saveBookmarks(exists ? list.filter((b) => b.url !== url) : list.concat([{ url: url, title: hostOf(url) }]));
  render();
}

function renderTabs() {
  tabStrip.textContent = '';
  tabs.forEach((tab) => {
    const el = document.createElement('div');
    el.className = 'tab' + (tab.id === activeId ? ' active' : '');
    el.setAttribute('role', 'tab');
    const title = document.createElement('button');
    title.className = 'tab-title';
    title.textContent = tab.title;
    title.addEventListener('click', () => {
      activeId = tab.id;
      render();
    });
    const close = document.createElement('button');
    close.className = 'tab-close';
    close.textContent = 'x';
    close.setAttribute('aria-label', 'Close tab');
    close.addEventListener('click', () => closeTab(tab.id));
    el.appendChild(title);
    el.appendChild(close);
    tabStrip.appendChild(el);
  });
}

function renderBookmarks() {
  bookmarksBar.textContent = '';
  loadBookmarks().forEach((b) => {
    const btn = document.createElement('button');
    btn.textContent = b.title;
    btn.title = b.url;
    btn.addEventListener('click', () => {
      const tab = activeTab();
      if (tab) navigate(tab, b.url);
    });
    bookmarksBar.appendChild(btn);
  });
}

function render() {
  const tab = activeTab();
  tabs.forEach((t) => {
    if (t.frame) t.frame.style.display = t.id === activeId ? 'block' : 'none';
  });
  startPage.style.display = tab && tab.frame ? 'none' : 'flex';
  address.value = currentUrl(tab);
  const url = currentUrl(tab);
  const marked = url && loadBookmarks().some((b) => b.url === url);
  bookmarkBtn.textContent = marked ? '\u2605' : '\u2606';
  renderTabs();
  renderBookmarks();
}

addressForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const url = normalizeInput(address.value);
  const tab = activeTab();
  if (url && tab) navigate(tab, url);
});

document.getElementById('new-tab').addEventListener('click', () => createTab());
document.getElementById('back').addEventListener('click', goBack);
document.getElementById('forward').addEventListener('click', goForward);
document.getElementById('reload').addEventListener('click', reload);
document.getElementById('home').addEventListener('click', goHome);
bookmarkBtn.addEventListener('click', toggleBookmark);

createTab();
