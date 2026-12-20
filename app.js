(() => {
  'use strict';
  const data = window.MOBI_CRAFT || {};
  const $ = (selector, node = document) => node.querySelector(selector);
  const $$ = (selector, node = document) => [...node.querySelectorAll(selector)];
  const games = Array.isArray(data.games) ? data.games.filter(g => g && typeof g.title === 'string' && g.title.trim()) : [];
  const publisherUrl = validUrl(data.amazonDeveloperUrl) || 'https://www.amazon.com/s?i=mobile-apps&rh=p_4%3AMobi%2BCraft';
  let selectedCategory = 'All';
  let selectedSearch = '';

  function validUrl(value) {
    try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) ? u.href : null; }
    catch { return null; }
  }
  function node(tag, className, textValue) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (textValue != null) result.textContent = String(textValue);
    return result;
  }
  function link(textValue, href, className) {
    const a = node('a', className, textValue);
    a.href = href;
    if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  }
  function changeContact() {
    const email = typeof data.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) ? data.email.trim() : 'awais133121@gmail.com';
    $$('.external-profile').forEach(a => { a.href = publisherUrl; });
    const contactMail = $('.contact-mail');
    if (contactMail) { contactMail.replaceChildren(document.createTextNode(email + ' '), node('span', '', '↗')); contactMail.href = `mailto:${email}`; }
    const contactCardLink = $('.contact-card a[href^="mailto:"]');
    if (contactCardLink) contactCardLink.href = `mailto:${email}?subject=Mobi%20Craft%20Inquiry`;
    const socials = $('#social-links');
    if (socials && data.socialLinks && typeof data.socialLinks === 'object') {
      socials.replaceChildren();
      for (const [name, url] of Object.entries(data.socialLinks)) {
        const safe = validUrl(url);
        if (safe) socials.append(link(name.charAt(0).toUpperCase() + name.slice(1) + ' ↗', safe, 'social-link'));
      }
    }
    const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
  }
  function gameUrl(game) { return validUrl(game.amazonUrl) || publisherUrl; }
  function renderFilters() {
    const root = $('#game-filters');
    if (!root) return;
    const categories = ['All', ...new Set(games.map(g => String(g.category || 'Other').trim()).filter(Boolean))];
    root.replaceChildren();
    for (const cat of categories) {
      const b = node('button', 'filter' + (cat === selectedCategory ? ' active' : ''), cat === 'All' ? 'All games' : cat);
      b.type = 'button'; b.dataset.filter = cat; b.setAttribute('aria-pressed', String(cat === selectedCategory));
      b.addEventListener('click', () => { selectedCategory = cat; renderFilters(); renderGames(); });
      root.append(b);
    }
  }
  function gameCard(game, index) {
    const card = node('article', 'game-card');
    const art = node('div', 'game-art art-tone-' + (index % 4));
    const artImg = validUrl(game.image) || (typeof game.image === 'string' && game.image.startsWith('assets/') ? game.image : null);
    if (artImg) {
      const img = node('img'); img.src = artImg; img.alt = String(game.title) + ' artwork'; img.loading = 'lazy'; img.onerror = () => {
        img.remove(); art.append(node('span', 'game-art-placeholder', 'MC ✳'));
        art.append(node('small', 'placeholder-label', 'ARTWORK PLACEHOLDER'));
      }; art.append(img);
    } else {
      art.append(node('span', 'game-art-placeholder', 'MC ✳'));
      art.append(node('small', 'placeholder-label', 'ARTWORK PLACEHOLDER'));
    }
    const category = node('div', 'game-category', String(game.category || 'Game'));
    const body = node('div', 'game-card-body');
    body.append(category, node('h3', '', game.title), node('p', '', game.shortDescription || 'Explore this title on Amazon Appstore.'));
    const actions = node('div', 'game-actions');
    const details = node('button', 'game-details', 'View details ↗'); details.type = 'button'; details.addEventListener('click', () => openDetails(game));
    actions.append(details, link('Amazon ↗', gameUrl(game), 'game-amazon')); body.append(actions);
    card.append(art, body);
    return card;
  }
  function emptyState(noResults) {
    const box = node('div', 'empty-state');
    const art = node('div', 'empty-illustration'); art.setAttribute('aria-hidden', 'true');
    for (const char of ['✳', '◆', '✦']) art.append(node('span', '', char));
    box.append(art, node('p', 'empty-label', noResults ? 'NOTHING MATCHED YOUR SEARCH' : 'THE NEXT LEVEL IS A CLICK AWAY'), node('h3', '', noResults ? 'No games found.' : 'Our collection lives on Amazon.'), node('p', '', noResults ? 'Try another title or category.' : 'Browse our official publisher results to see the games currently available.'));
    if (!noResults) box.append(link('Explore on Amazon ↗', publisherUrl, 'button button-dark'));
    return box;
  }
  function renderGames() {
    const grid = $('#game-grid'); if (!grid) return;
    const query = selectedSearch.toLowerCase();
    const filtered = games.filter(g => (selectedCategory === 'All' || String(g.category || 'Other') === selectedCategory) && `${g.title} ${g.shortDescription || ''} ${g.category || ''}`.toLowerCase().includes(query));
    grid.replaceChildren();
    if (!filtered.length) { grid.append(emptyState(games.length !== 0)); return; }
    filtered.forEach((game, idx) => grid.append(gameCard(game, idx)));
  }
  function openDetails(game) {
    const dlg = $('#game-dialog'), target = $('#dialog-content');
    if (!dlg || !target || !dlg.showModal) { window.open(gameUrl(game), '_blank', 'noopener'); return; }
    target.replaceChildren();
    target.append(node('span', 'dialog-kicker', String(game.category || 'MOBI CRAFT GAME')), node('h2', '', game.title), node('p', '', game.longDescription || game.shortDescription || 'View the official store listing for more information.'));
    if (Array.isArray(game.features) && game.features.length) {
      const ul = node('ul', 'detail-features'); game.features.forEach(item => ul.append(node('li', '', String(item)))); target.append(ul);
    }
    target.append(link('View on Amazon Appstore ↗', gameUrl(game), 'button button-dark')); dlg.showModal();
  }
  function initNav() {
    const toggle = $('.menu-toggle'), nav = $('#site-nav'); if (!toggle || !nav) return;
    toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
    $$('a', nav).forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); } });
  }
  function initDialog() {
    const dlg = $('#game-dialog'), close = $('.dialog-close');
    if (dlg && close) { close.addEventListener('click', () => dlg.close()); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); }
  }
  const search = $('#game-search');
  if (search) search.addEventListener('input', e => { selectedSearch = e.target.value.trim(); renderGames(); });
  changeContact(); initNav(); initDialog(); renderFilters(); renderGames();
})();
