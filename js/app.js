(() => {
  const data = window.MITICA_MENU;
  const panel = document.querySelector('#menu-content');
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const search = document.querySelector('#menu-search');
  let active = 'desayunos';
  const esc = value => String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
  function itemHTML(item) {
    const [name, description, price, badge] = item;
    const badgeClass = badge === 'Happy Hour' ? ' hh' : '';
    return `<article class="menu-item"><div class="item-top"><span class="item-name">${esc(name)}${badge ? `<small class="badge${badgeClass}">${esc(badge)}</small>` : ''}</span>${price ? `<span class="item-price">${esc(price)}</span>` : ''}</div>${description ? `<p class="item-description">${esc(description)}</p>` : ''}</article>`;
  }
  function render(filter = '') {
    const section = data[active]; const query = filter.trim().toLocaleLowerCase('es');
    let shown = 0;
    const groups = section.groups.map(group => {
      if (group.table) return `<section class="menu-group"><h3 class="menu-group-title">${esc(group.title)}</h3><table class="glass-table"><thead><tr>${group.table[0].map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${group.table.slice(1).map(row => `<tr>${row.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>${group.after ? `<p class="menu-note">${esc(group.after)}</p>` : ''}</section>`;
      const items = group.items.filter(i => !query || i.join(' ').toLocaleLowerCase('es').includes(query)); shown += items.length;
      if (!items.length) return '';
      const gridClass = active === 'vinos' && items.length > 12 ? 'menu-grid wine-columns' : 'menu-grid';
      return `<section class="menu-group"><h3 class="menu-group-title">${esc(group.title)}</h3><div class="${gridClass}">${items.map(itemHTML).join('')}</div></section>`;
    }).join('');
    panel.className = `menu-content ${active === 'desayunos' ? 'desayunos' : ''}`;
    panel.setAttribute('aria-labelledby', `tab-${active}`);
    panel.innerHTML = `<div class="menu-panel"><div class="menu-intro"><h3>${esc(section.intro)}</h3><p>${esc(section.sub)}</p></div>${groups || '<p class="menu-empty">No encontramos resultados en esta carta.</p>'}${section.note ? `<p class="menu-note">${esc(section.note)}</p>` : ''}</div>`;
  }
  tabs.forEach(tab => tab.addEventListener('click', () => { active = tab.dataset.tab; tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab))); search.value = ''; render(); }));
  search.addEventListener('input', () => render(search.value)); render();
  const header = document.querySelector('.site-header'), back = document.querySelector('.back-to-top');
  const onScroll = () => { header.classList.toggle('scrolled', scrollY > 25); back.classList.toggle('visible', scrollY > 500); };
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  back.addEventListener('click', () => scrollTo({top:0,behavior:'smooth'}));
  const toggle = document.querySelector('.menu-toggle'), links = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => { const isOpen = links.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(isOpen)); });
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { links.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }));
  const observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('is-visible'); observer.unobserve(e.target); }}), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
