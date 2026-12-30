(() => {
  const data = window.SHOWCASE_CONTENT;

  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) node.setAttribute(k, v === true ? '' : v);
    });
    node.append(...children.flat(2).filter((c) => c != null && c !== false));
    return node;
  };

  /* Iconos de línea del menú. */
  const ICONS = {
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/>',
    navegacion: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    composer: '<path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/>',
    inicio: '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',
    apariencia: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    burbujas: '<path d="M4 5h11v8H8l-4 3zM18 9h2v10l-3-2h-7v-1.500"/>',
  };
  const menuIcon = (id) => {
    const span = el('span', { class: 'ico', 'aria-hidden': 'true' });
    span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[id]}</svg>`;
    return span;
  };

  const STATUS = window.SHOWCASE_STATUS;
  const statusOf = (number) => STATUS.find((group) => group.prs.includes(number));

  const prLink = (number) =>
    el('a', { class: 'pr', href: `https://github.com/orion-global/django-langraph-frontend/pull/${number}`, target: '_blank', rel: 'noopener noreferrer', title: `${window.SHOWCASE_TITLES[number]} · PR en borrador · ${statusOf(number).label}`, 'aria-label': `PR en borrador ${number}, ${window.SHOWCASE_TITLES[number]}, ${statusOf(number).label} (se abre en una pestaña nueva)` }, `#${number}`);

  const draftIcon = () => {
    const span = el('span', { class: 'pr-ico', 'aria-hidden': 'true' });
    span.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="4" cy="3.5" r="1.75"/><circle cx="4" cy="12.5" r="1.75"/><circle cx="12" cy="12.5" r="1.75"/><path d="M4 5.5v5M12 3v1M12 7v1.500"/></svg>';
    return span;
  };

  const zoom = document.getElementById('zoom');
  const zoomImg = zoom.querySelector('img');
  zoom.addEventListener('click', () => zoom.close());

  /* Imagen que se amplía al pulsarla. */
  const picture = (image) => {
    const img = el('img', { src: image.src, alt: image.alt, loading: 'lazy' });
    const button = el('button', { type: 'button', class: 'shot', title: 'Ampliar', onclick: () => {
      zoomImg.src = img.src;
      zoomImg.alt = img.alt;
      zoom.showModal();
    } }, img);
    button.show = (next) => Object.assign(img, { src: next.src, alt: next.alt });
    return button;
  };

  /* La pantalla usa todo el ancho; solo en «Ampliar» se ajusta a la ventana. */
  const frames = new Set();
  const fit = () => requestAnimationFrame(() => {
    frames.forEach(({ node, cards, bar, screen, caption }) => {
      if (!node.classList.contains('max')) {
        screen.style.width = '';
        return;
      }
      const free = window.innerHeight - cards.offsetHeight - bar.offsetHeight - caption.offsetHeight - 32;
      screen.style.width = `${Math.min(node.clientWidth - 32, Math.max(free, 240) * 1.6)}px`;
    });
  });
  const setMax = (node, on) => {
    node.classList.toggle('max', on);
    document.body.classList.toggle('has-max', on);
    node.querySelector('.expand').textContent = on ? 'Reducir' : 'Ampliar';
    if (on) document.documentElement.requestFullscreen?.().catch(() => {});
    else if (document.fullscreenElement) document.exitFullscreen();
    fit();
  };
  const closeMax = () => document.querySelectorAll('.frame.max').forEach((node) => setMax(node, false));
  const compare = (onPick) => {
    const options = [['Antes', 'Versión actual'], ['Después', 'Propuesta de mejora']];
    const buttons = options.map(([title, text], i) =>
      el('button', { type: 'button', onclick: () => pick(i) }, el('b', {}, title), el('span', {}, text)));
    const pick = (i) => {
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      onPick(i);
    };
    const node = el('div', { class: 'compare', role: 'group', 'aria-label': 'Comparar' }, buttons);
    node.reset = () => pick(0);
    return node;
  };
  const frame = (cards, tools, content, caption) => {
    const expand = el('button', { type: 'button', class: 'expand', onclick: () => setMax(node, !node.classList.contains('max')) }, 'Ampliar');
    const bar = el('div', { class: 'bar' }, tools, expand);
    const screen = el('div', { class: 'screen' }, content);
    const node = el('div', { class: 'frame' }, cards, bar, screen, caption);
    frames.add({ node, cards, bar, screen, caption });
    return node;
  };
  window.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', () => (document.fullscreenElement ? fit() : closeMax()));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && !e.defaultPrevented && closeMax());
  document.fonts?.ready.then(fit);

  /* Prototipo con «Antes» (captura) y «Después» (interactivo). */
  const live = (block) => {
    const proto = window.KRNL.create(block.initial, {
      onView: (view) => {
        sync('view', view);
      },
      onSave: (next) => Object.entries(next).forEach(([k, v]) => sync(k, v)),
    });
    const syncers = new Map();
    const conditional = [];
    /* Algunos controles solo tienen sentido con cierta opción elegida. */
    const reveal = () => conditional.forEach(([when, node]) => (node.hidden = !Object.entries(when).every(([k, v]) => proto.state[k] === v)));
    const sync = (key, value) => {
      syncers.get(key)?.(String(value));
      reveal();
    };
    const controls = (block.controls || []).map((control) => {
      const buttons = control.options.map((option) =>
        el('button', { type: 'button', value: option.value, 'aria-pressed': String(proto.state[control.key] === option.value), onclick: () => {
          proto.set({ [control.key]: option.value });
          sync(control.key, option.value);
        } }, option.label));
      const field = el('div', { class: 'segmented chips' }, buttons);
      syncers.set(control.key, (value) => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.value === value))));
      const node = el('div', { class: 'control' }, el('span', {}, control.label), field);
      if (control.when) conditional.push([control.when, node]);
      return node;
    });
    reveal();

    const stage = el('div', { class: 'stage' }, proto.node);
    // Sin referencia de la versión actual no hay comparación: se muestra solo la propuesta.
    const before = block.before && picture(block.before);
    const caption = el('p', { class: 'caption', 'aria-live': 'polite' });
    const toolbar = el('div', { class: 'toolbar' }, controls);
    const note = el('p', { class: 'note' }, 'Versión publicada v2026.12.4, con datos de demostración.');
    // La pantalla de Apariencia se sitúa en su sección la primera vez que se muestra.
    let placed = !block.scrollTo;
    const show = (i) => {
      const current = i === 0;
      stage.hidden = current;
      toolbar.hidden = current;
      if (before) before.hidden = !current;
      note.hidden = !current;
      caption.textContent = current ? '' : block.hint || '';
      if (!current && !placed) {
        placed = true;
        setTimeout(() => {
          const area = proto.node.querySelector('.ap');
          const title = [...proto.node.querySelectorAll('.ap h3')].find((h) => h.textContent === block.scrollTo);
          if (!area || !title) return;
          // La última tarjeta se muestra al final de la página, junto a «Guardar cambios».
          const card = title.closest('.ap-sec') || title.closest('.ap-card');
          if (!card.nextElementSibling && card.classList.contains('ap-card')) {
            area.scrollTop = area.scrollHeight;
            return;
          }
          const box = area.getBoundingClientRect();
          area.scrollTop += (card.getBoundingClientRect().top - box.top) / (box.width / area.offsetWidth) - 16;
        }, 120);
      }
      fit();
    };
    const cards = before ? compare(show) : el('h3', { class: 'only' }, 'Propuesta de mejora');
    const node = frame(cards, [note, toolbar], [before, stage], caption);
    if (before) cards.reset();
    else show(1);
    return [node];
  };

  const renderers = {
    live,
  };

  const part = (title, ...content) => el('div', { class: 'part' }, el('h3', {}, title), content);
  /* Estado de la sección según sus PR; sin PR, queda como pendiente de evolución. */
  const status = (item) => {
    const group = item.prs.length ? statusOf(item.prs[0]) : STATUS.find((g) => g.id === 'sin-pr');
    return el('p', { class: `status ${group.id}` }, el('b', {}, group.label), ` · ${group.detail} `, item.prs.map(prLink));
  };

  /* Nota de usabilidad: se puede cerrar y volver a mostrar. */
  const insight = (note, id) => {
    const bodyId = `insight-${id}`;
    const toggle = (open, focus) => {
      card.hidden = !open;
      reopen.hidden = open;
      if (focus) (open ? close : reopen).focus();
    };
    const close = el('button', { type: 'button', class: 'insight-close', 'aria-label': 'Cerrar la nota Fundamento de usabilidad', title: 'Cerrar', onclick: () => toggle(false, true) }, '×');
    const reopen = el('button', { type: 'button', class: 'insight-open', 'aria-controls': bodyId, hidden: true, onclick: () => toggle(true, true) }, 'Ver fundamento de usabilidad');
    const card = el('aside', { class: note.paragraphs ? 'insight full' : 'insight', id: bodyId, 'aria-labelledby': `${bodyId}-title`, onkeydown: (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      toggle(false, true);
    } },
      close,
      el('h3', { id: `${bodyId}-title` }, note.title || 'Fundamento de usabilidad'),
      note.paragraphs
        ? [
          note.paragraphs.map((t) => el('p', {}, t)),
          el('ul', {}, note.principles.map(([name, apply]) => el('li', {}, el('b', {}, `${name}:`), ` ${apply}`))),
          note.conclusion && el('p', { class: 'insight-conclusion' }, note.conclusion),
          note.disclaimer && el('p', {}, note.disclaimer),
        ]
        : [
          el('p', {}, note.text),
          el('p', { class: 'insight-label' }, 'Cómo aplicamos las heurísticas de Nielsen'),
          el('ul', {}, note.heuristics.map(([n, name, apply]) => el('li', {}, el('b', {}, `${n}. ${name}.`), ` ${apply}`))),
          el('p', { class: 'insight-label' }, 'Por validar con usuarios'),
          el('p', {}, note.pending),
        ],
      el('p', { class: 'insight-sources' }, note.sourcesLabel || 'Nielsen Norman Group, en inglés:', note.sources.map(([name, href]) =>
        el('a', { href, target: '_blank', rel: 'noopener noreferrer' }, name))));
    return el('div', { class: 'insight-slot' }, card, reopen);
  };

  const story = (item) => {
    const s = item.story;
    const label = (text) => el('h2', { class: 'story-label' }, text);
    return el('div', { class: 'explain story' },
      el('p', { class: 'eyebrow' }, item.title),
      el('h1', {}, s.title),
      el('p', { class: 'lead' }, s.lead),
      status(item),
      label('Problema'),
      el('p', { class: 'say' }, s.problem),
      label('Solución'),
      el('p', { class: 'say' }, s.solution),
      s.why && [label(s.why.title), s.why.text.map((t) => el('p', { class: 'say' }, t)), el('p', { class: 'say' }, el('strong', {}, s.why.strong), ` ${s.why.after}`)],
      label('Beneficios'),
      el('ul', { class: 'benefits' }, s.benefits.map((t) => el('li', {}, t))),
      el('p', { class: 'closing' }, el('strong', {}, s.closing)),
      insight(item.insight, item.id),
      el('details', { class: 'scope' },
        el('summary', {}, 'Evidencias técnicas'),
        el('ul', {}, item.evidence.map(([name, text]) => el('li', {}, el('b', {}, `${name}:`), ` ${text}`))),
        el('p', {}, item.scopeTitle || 'Alcance'),
        el('ul', {}, item.scope ? item.scope.map((t) => el('li', {}, t)) : [
          el('li', {}, 'La navegación del chat (Clásica o Integrada) que aparece en la pantalla es una iniciativa aparte (#844): PR ', prLink(845), ' en Draft, que depende del de Apariencia, ', prLink(839), '.'),
          el('li', {}, 'La paleta y el color de burbuja se guardan solo en este navegador. El PR #839 está en borrador.'),
          item.extras.map(([name, text, pr]) => el('li', {}, el('b', {}, name), `: ${text} `, pr && prLink(pr)))])));
  };

  /* Sello metodológico, igual en todas las secciones. */
  const method = () => {
    const icon = el('span', { class: 'method-ico', 'aria-hidden': 'true' });
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>';
    return el('aside', { class: 'method', 'aria-label': 'Metodología UX/UI' },
      icon,
      el('div', { class: 'method-body' },
        el('p', { class: 'method-label' }, 'Metodología UX/UI'),
        el('p', { class: 'method-title' }, 'Diseño fundamentado en usabilidad'),
        el('p', {}, 'Nuestras propuestas se sustentan en las 10 heurísticas de usabilidad de Jakob Nielsen, orientando cada decisión hacia experiencias más claras, eficientes y centradas en las personas.')),
      el('div', { class: 'method-source' },
        el('p', {}, 'Marco de referencia · Nielsen Norman Group'),
        el('a', { href: 'https://www.nngroup.com/articles/ten-usability-heuristics/', target: '_blank', rel: 'noopener noreferrer' }, 'Conocer las heurísticas')));
  };

  const panel = (item) =>
    el('section', { class: `panel${item.insight ? ' has-insight' : ''}${item.story ? ' has-story' : ''}`, id: `panel-${item.id}`, 'aria-labelledby': `tab-${item.id}` },
      method(),
      item.story ? story(item) : el('div', { class: 'explain' },
        el('h1', {}, item.title),
        status(item),
        part('Problema', el('p', {}, item.problem)),
        item.improvements
          ? part('Solución', ...item.improvements.map(([name, text]) => el('p', { class: 'improvement' }, el('b', {}, name), text)))
          : part('Solución', item.solution ? el('p', {}, item.solution) : el('ul', {}, item.changes.map((t) => el('li', {}, t)))),
        part('Beneficio', el('p', { class: 'gain' }, item.gain)),
        item.insight && insight(item.insight, item.id),
        item.extras && part('Mejoras complementarias', el('ul', {}, item.extras.map(([name, text, pr]) => el('li', {}, el('b', {}, name), `: ${text} `, pr && prLink(pr))))),
        item.note && el('p', { class: 'limit' }, item.note)),
      el('div', { class: 'demo' },
        item.blocks.map((block) =>
          el('div', { class: 'block' },
            block.heading && el('h3', {}, block.heading),
            block.text && el('p', { class: 'intro' }, block.text),
            renderers[block.type](block)))));

  const tablist = document.getElementById('tabs');
  const host = document.getElementById('panels');
  const built = new Map();

  const select = (id, { focus = false, scroll = false } = {}) => {
    const item = data.find((d) => d.id === id) || data[0];
    if (!built.has(item.id)) {
      built.set(item.id, panel(item));
      host.append(built.get(item.id));
    }
    if (built.get(item.id).hidden !== false) built.get(item.id).querySelectorAll('.compare').forEach((c) => c.reset());
    built.forEach((node, key) => (node.hidden = key !== item.id));
    tablist.querySelectorAll('button').forEach((tab) => {
      const active = tab.id === `tab-${item.id}`;
      if (active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
      tab.parentElement.classList.toggle('on', active);
      if (active && focus) tab.focus();
    });
    if (location.hash !== `#${item.id}`) history.replaceState(null, '', `#${item.id}`);
    const tab = document.getElementById(`tab-${item.id}`);
    tablist.scrollLeft = tab.parentElement.offsetLeft - (tablist.clientWidth - tab.parentElement.offsetWidth) / 2;
    if (scroll) window.scrollTo(0, 0);
    fit();
  };

  data.forEach((item, index) => {
    tablist.append(el('div', { class: 'tab-row' },
      el('button', { type: 'button', id: `tab-${item.id}`, 'aria-controls': `panel-${item.id}`,
        onclick: () => select(item.id, { scroll: true }),
        onkeydown: (e) => {
          const last = data.length - 1;
          const down = index === last ? 0 : index + 1;
          const up = index === 0 ? last : index - 1;
          const next = { ArrowDown: down, ArrowRight: down, ArrowUp: up, ArrowLeft: up, Home: 0, End: last }[e.key];
          if (next === undefined) return;
          e.preventDefault();
          select(data[next].id, { focus: true });
        },
      }, menuIcon(item.id), el('span', {}, item.tab)),
      item.prs.length > 0 && el('span', { class: 'prs' }, item.prs.map((number) => {
        const link = prLink(number);
        link.prepend(draftIcon());
        return link;
      })))
    );
  });

  document.getElementById('summary').append(...STATUS.map((group) =>
    el('p', {}, el('b', {}, group.label), ` · ${group.detail}`, el('span', {}, group.prs.map((number) => el('span', {}, prLink(number), ` ${window.SHOWCASE_TITLES[number]}`)), (group.items || []).join(', ')))));

  window.addEventListener('hashchange', () => select(location.hash.slice(1)));
  select(location.hash.slice(1));
})();
