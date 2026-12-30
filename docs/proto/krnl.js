/* Prototipo demostrativo de KRNL, escrito para esta presentación. No usa código del producto
   ni se conecta a ningún servicio: todo lo que ocurre vive en esta página. */
(() => {
  const { icons, answer, question, recents } = window.KRNL_DATA;

  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v === false || v == null) return;
      if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else if (k === 'html') node.innerHTML = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    node.append(...children.flat().filter((c) => c != null && c !== false));
    return node;
  };
  const icon = (name, size = 16, cls = '') =>
    el('span', { class: `ic ${cls}`, style: `width:${size}px;height:${size}px`, html: icons[name] || '' });
  const btn = (label, cls, children, onclick, extra = {}) =>
    el('button', { type: 'button', class: cls, 'aria-label': label, title: label, onclick, ...extra }, children);

  /* ---------- Color ---------- */
  const BASE = {
    light: { bg: '#F7F7F8', paper: '#FFFFFF', sidebar: '#FFFFFF', neutral: '#EFF1F6', divider: '#ECEDEF', outline: '#E8E9EC', text: '#25272C', sec: '#5F6672', ter: '#676E7A', line: '#EBEBEF', table: '#F7F8FA' },
    dark: { bg: '#0B0F1A', paper: '#111827', sidebar: '#111827', neutral: '#1F2A40', divider: '#1F2D40', outline: '#1F2D40', text: '#E8EDF5', sec: '#CDD5E2', ter: '#9AA6B9', line: '#1F2D40', table: '#111827' },
  };
  /** Fondo de página de «Alto». */
  const HIGH_BG = '#DDE1EC';

  const luminance = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => {
    const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
  };
  const readableOn = (bg) => {
    const pick = ratio(bg, '#FFFFFF') >= ratio(bg, '#1C252E') ? '#FFFFFF' : '#1C252E';
    if (ratio(bg, pick) >= 4.5) return pick;
    return ratio(bg, '#000000') >= ratio(bg, '#FFFFFF') ? '#000000' : '#FFFFFF';
  };

  const scheme = (state) =>
    state.mode === 'system' ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : state.mode;

  const IDENTITIES = window.KRNL_IDENTITIES;
  /** «Alto» actúa en claro, como en producción. */
  const highLight = (state) => state.contrast === 'high' && scheme(state) === 'light';

  const bubbleColors = (state) => {
    const { id } = state.bubble;
    const mode = scheme(state);
    const identity = IDENTITIES[state.identity];
    if (identity) {
      const list = identity.bubbles[state.contrast === 'high' ? `${mode}-high` : mode];
      const [, background, color] = list.find((b) => b[0] === id);
      return { background, color };
    }
    // Las demás propuestas conservan su burbuja.
    const background = mode === 'dark' ? '#4A1BAB' : '#DAC8F5';
    const text = colors(state).text;
    return { background, color: ratio(background, text) >= 4.5 ? text : readableOn(background) };
  };

  /** Paleta Suave o Pastel de la identidad, en su versión normal o de «Alto». */
  const brandPalette = (state, id = state.palette) =>
    IDENTITIES[state.identity]?.palettes[id]?.[highLight(state) ? 'high' : 'normal'];

  function colors(state) {
    const mode = scheme(state);
    const dark = mode === 'dark';
    const identity = IDENTITIES[state.identity];
    const base = { ...BASE[mode], link: '#D4009A', accent: dark ? '#E566C2' : '#D4009A', header: BASE[mode].bg };
    const palette = brandPalette(state);
    if (palette) {
      const c = palette[mode];
      const accent = palette.accent[mode];
      Object.assign(base, {
        bg: c.bg, paper: c.paper, neutral: c.neutral, divider: c.divider, outline: c.outline, text: c.text,
        sec: c.textSecondary, ter: c.textTertiary, line: c.divider, table: c.paper, header: c.paper,
        sidebar: c.bg, link: accent, accent,
      });
    } else if (identity) {
      base.link = base.accent = dark ? identity.accentDark : identity.seed;
      if (highLight(state)) base.bg = base.header = HIGH_BG;
    }
    return base;
  }

  const sidebarColors = (state, c) => {
    if (state.tone !== 'contrast') return { bg: c.sidebar, text: c.sec, strong: c.text, line: c.line, accent: c.accent };
    return {
      bg: brandPalette(state)?.menu || '#0D1524', text: '#CDD5E2', strong: '#FFFFFF', line: '#1F2D40',
      accent: IDENTITIES[state.identity]?.accentDark || '#E566C2',
    };
  };

  const paint = (node, state) => {
    const c = colors(state);
    const side = sidebarColors(state, c);
    const bubble = bubbleColors(state);
    const vars = {
      bg: c.bg, paper: c.paper, neutral: c.neutral, divider: c.divider, outline: c.outline, text: c.text, sec: c.sec, ter: c.ter,
      link: c.link, table: c.table, header: c.header, accent: c.accent,
      'side-bg': side.bg, 'side-text': side.text, 'side-strong': side.strong, 'side-line': side.line, 'side-accent': side.accent,
      'bubble-bg': bubble.background, 'bubble-text': bubble.color,
      ...(state.identity && { brand: c.accent, 'on-brand': readableOn(c.accent) }),
    };
    Object.entries(vars).forEach(([k, v]) => node.style.setProperty(`--${k}`, v));
    if (state.identity) node.dataset.identity = state.identity;
    node.dataset.mode = scheme(state);
    node.dataset.contrast = state.contrast;
    node.dataset.tone = state.tone;
  };

  const DEFAULTS = {
    screen: 'chat', view: 'conversation', nav: 'classic', opening: 'manual', mode: 'light', palette: 'original', tone: 'blend',
    contrast: 'normal', bubble: { id: 'default' },
  };

  /* ---------- Piezas ---------- */
  const logo = (dark, identity) => {
    const brand = IDENTITIES[identity];
    return el('img', { class: 'logo', src: brand?.logo || `proto/logo-${dark ? 'dark' : 'light'}.png`, alt: brand?.name || 'KRNL' });
  };
  const avatar = (cls = '') => el('span', { class: `avatar ${cls}` }, 'A');
  const badge = (n, cls) => el('span', { class: `badge ${cls}` }, n);

  const topbar = (state, preview) =>
    el('header', { class: 'topbar' },
      logo(scheme(state) === 'dark', state.identity),
      el('nav', {},
        el('span', { class: 'top-link' }, icon('dashboard', 15), 'Dashboard'),
        el('span', { class: `top-link ${state.screen === 'appearance' ? '' : 'on'}` }, icon('chat', 15), 'Chat'),
        el('span', { class: 'top-link' }, icon('workspace', 15), 'Workspace', !preview && badge('5', 'red'))),
      el('div', { class: 'top-actions' }, icon('globe', 16), el('b', {}, 'ES'), icon('chevron', 11), icon('bell', 17), icon('gear', 17), el('i'), avatar()));

  const PREVIEW_RECENTS = ['Plan de incorporación del equipo', 'Resumen de la reunión semanal', 'Ideas para la campaña de marzo', 'Revisión de la política de datos', 'Preguntas frecuentes de soporte'];
  const PRIMARY = [['dashboard', 'Dashboard'], ['chat', 'Chat'], ['workspace', 'Workspace']];
  const SECTIONS = [['new', 'Nuevo chat'], ['kerns', 'Kerns'], ['folder', 'Carpetas'], ['tasks', 'Tareas'], ['skills', 'Skills'], ['canvas', 'Canvas']];

  const row = (name, label, { on, cls = '', tail } = {}) =>
    el('div', { class: `row ${on ? 'on' : ''} ${cls}`, tabindex: 0, title: label }, icon(name), el('span', {}, label), tail);

  const fullSidebar = (state, ctx) => {
    const integrated = state.nav === 'integrated' && ['home', 'conversation'].includes(state.view);
    const list = ctx.preview ? PREVIEW_RECENTS : recents;
    const current = ctx.preview ? 0 : 1;
    return el('div', { class: 'side-full' },
      el('div', { class: 'side-head' },
        integrated ? logo(scheme(state) === 'dark' || state.tone === 'contrast', state.identity) : el('span'),
        el('div', {}, btn('Buscar conversaciones', 'ib', icon('search')), btn(ctx.open ? 'Contraer menú lateral' : 'Expandir menú lateral', 'ib', icon('panel'), ctx.toggle))),
      integrated && el('div', { class: 'side-group primary' }, PRIMARY.map(([i, l]) => row(i, l, { on: l === 'Chat', tail: l === 'Workspace' && badge('5', 'red') }))),
      el('div', { class: 'side-group' }, SECTIONS.map(([i, l]) => row(i, l, { cls: l === 'Nuevo chat' ? 'new' : '', tail: l === 'Canvas' && !ctx.preview && badge('2', 'pink') }))),
      el('div', { class: 'recent-head' }, el('b', {}, 'Recientes'), icon('down'), icon('dots', 16, 'end')),
      el('div', { class: 'recents' }, list.map((t, i) =>
        el('div', { class: `row plain ${i === current && state.view === 'conversation' ? 'on' : ''}`, tabindex: 0 }, el('span', {}, t), !ctx.preview && [0, 3, 4, 9].includes(i) && el('i', { class: 'unread' })))),
      row('archive', 'Archivadas', { cls: 'archived' }),
      integrated && el('div', { class: 'side-foot' }, icon('globe', 18), icon('bell', 18), icon('gear', 18), avatar('small')));
  };

  const rail = (state, ctx) => {
    const integrated = state.nav === 'integrated' && ['home', 'conversation'].includes(state.view);
    const item = (name, label, extra = {}) =>
      btn(label, `ib ${extra.cls || ''}`, [icon(name), extra.badge], extra.onclick);
    return el('div', { class: 'side-rail' },
      item('panel', 'Expandir menú lateral', { cls: 'head', onclick: ctx.toggle }),
      integrated && [item('dashboard', 'Dashboard'), item('chat', 'Chat', { cls: 'on' }), item('workspace', 'Workspace', { badge: badge('5', 'red') }), el('hr')],
      item('new', 'Nuevo chat', { cls: 'new' }), item('search', 'Buscar conversaciones'), el('hr'),
      item('kerns', 'Kerns'), item('folder', 'Carpetas'), item('tasks', 'Tareas'), item('skills', 'Skills'), item('canvas', 'Canvas', { badge: badge('2', 'pink') }),
      el('div', { class: 'grow' }), item('archive', 'Archivadas'),
      integrated && el('div', { class: 'rail-foot' }, icon('globe', 18), icon('bell', 18), icon('gear', 18), avatar('small')));
  };

  const CONNECTIONS = [
    { name: 'Zendesk (demo)', tag: 'OK', kind: 'ok', on: true },
    { name: 'Google Drive (de…', tag: 'Fallo', kind: 'fail', on: false, note: 'Esta conexión falló su última prueba. Reintenta la conexión para usarla en el chat.' },
    { name: 'CRM interno (de…', tag: 'Sin probar', kind: 'none', on: true },
  ];

  const composer = (state, ctx) => {
    // La sección «Composer» usa la versión del #815 (composer815.js); el resto no cambia.
    if (state.v815) return window.KRNL_COMPOSER815(state, ctx, { el, icon, btn });
    const menu = el('div', { class: 'menu', hidden: true, role: 'menu' });
    const veil = el('div', { class: 'veil', hidden: true, onclick: () => toggleMenu(false) });
    const toggleMenu = (open) => {
      menu.hidden = veil.hidden = !open;
      plus.setAttribute('aria-expanded', String(open));
      if (open) renderMenu();
    };
    const renderMenu = () => {
      const count = el('span', { class: 'count' }, String(ctx.connections.filter((c) => c.on).length));
      menu.replaceChildren(
        el('div', { class: 'menu-item', tabindex: 0, role: 'menuitem' }, icon('clip', 18), 'Adjuntar archivos'),
        el('div', { class: 'menu-title' }, el('span', {}, 'Herramientas'), count),
        el('div', { class: 'menu-sub' }, 'Mis conexiones'),
        ...ctx.connections.map((c) =>
          el('div', { class: `conn ${c.on ? 'on' : ''}` },
            el('span', { class: `conn-ic ${c.kind}` }, icon(c.kind === 'fail' ? 'warn' : 'plug', 15)),
            el('div', {}, el('p', {}, el('b', {}, c.name), el('em', { class: c.kind }, c.tag)), c.note && el('small', {}, c.note)),
            c.kind === 'fail' && icon('retry', 14),
            icon('edit', 14),
            btn(`Activar ${c.name}`, 'switch', el('i'), () => {
              if (c.kind === 'fail') return;
              c.on = !c.on;
              renderMenu();
            }, { role: 'switch', 'aria-checked': String(c.on), disabled: c.kind === 'fail' }))),
        el('div', { class: 'menu-new', tabindex: 0, role: 'menuitem' }, el('span', {}, icon('add', 15)), 'Nueva conexión'),
        el('p', { class: 'menu-note' }, 'El asistente usa automáticamente las herramientas activas cuando las necesita.'));
    };
    const area = el('textarea', { rows: 1, placeholder: 'Escribe tu mensaje...', 'aria-label': 'Mensaje' });
    const enhance = btn('Mejorar prompt', 'round', icon('enhance', 18), null, { hidden: true });
    const send = btn('Enviar', 'round send', icon('send', 18), () => submit(), { disabled: true });
    const grow = () => {
      area.style.height = '21px';
      area.style.height = `${Math.min(area.scrollHeight, 147)}px`;
      const has = area.value.trim() !== '';
      enhance.hidden = area.value === '';
      send.disabled = !has;
    };
    const submit = () => {
      const text = area.value.trim();
      if (!text) return;
      area.value = '';
      grow();
      ctx.send(text);
    };
    area.addEventListener('input', grow);
    area.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || e.shiftKey) return;
      e.preventDefault();
      submit();
    });
    const plus = btn('Añadir archivos y herramientas', 'round plus', icon('plus', 18), () => {
      toggleMenu(menu.hidden);
    }, { 'aria-expanded': 'false' });
    const box = el('div', { class: 'composer' }, veil, menu, area,
      el('div', { class: 'composer-row' }, plus,
        el('span', { class: 'selector' }, icon('openai'), el('b', {}, ctx.preview ? 'GPT-4o' : 'GPT-4o (demo)'), el('small', {}, '· Modelo'), icon('chevron', 12)),
        el('span', { class: 'spacer' }), enhance, btn('Iniciar grabación de voz', 'round', icon('mic', 18)), send));
    box.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || menu.hidden) return;
      toggleMenu(false);
      plus.focus();
    });
    return box;
  };

  /* Composer actual (v2026.12.4), para las propuestas que no lo cambian. */
  const glyph = (body) =>
    el('span', { class: 'ic', style: 'width:18px;height:18px', html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>` });
  const currentComposer = () => {
    const area = el('textarea', { rows: 1, placeholder: 'Escribe tu mensaje...', 'aria-label': 'Mensaje' });
    return el('div', { class: 'current' },
      el('div', { class: 'composer' }, area,
        el('div', { class: 'composer-row' },
          btn('Adjuntar archivo', 'ib', icon('clip', 18)),
          el('span', { class: 'tools' }, btn('Herramientas', 'ib', glyph('<path d="M4 7h8M18 7h2M4 17h2M12 17h8"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>')), el('em', {}, '2')),
          el('span', { class: 'selector two' }, icon('openai'), el('span', {}, el('b', {}, 'GPT-4o (demo)'), el('small', {}, 'OpenAI')), icon('chevron', 12)),
          el('span', { class: 'spacer' }),
          btn('Ampliar', 'ib', glyph('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>')),
          btn('Mejorar prompt', 'ib', icon('enhance', 18)),
          btn('Iniciar grabación de voz', 'ib', icon('mic', 18)),
          btn('Enviar', 'ib plane', glyph('<path d="M4 11.5 20 4l-6 16-3-6.5z"/>'), null, { disabled: true }))),
      el('p', { class: 'hint' }, 'Presiona Enter para enviar · Shift+Enter para nueva línea'));
  };

  const actions = () => el('div', { class: 'actions' }, btn('Copiar respuesta', 'ib s', icon('copy', 15)), btn('Escuchar respuesta', 'ib s', icon('volume', 15)), btn('Compartir conversación', 'ib s', icon('share', 15)));
  const userBubble = (text) => el('div', { class: 'user' }, text);

  const PREVIEW_ANSWER = '<p>Conviene combinar <strong>acompañamiento</strong> y práctica. Puedes apoyarte en la <a href="#" tabindex="-1">guía de incorporación</a>.</p><table><thead><tr><th>Día</th><th>Actividad</th><th>Responsable</th></tr></thead><tbody><tr><td>Lunes</td><td>Presentación y accesos</td><td>Personas</td></tr><tr><td>Miércoles</td><td>Taller con casos reales</td><td>Líder del área</td></tr></tbody></table><ul><li>Define un objetivo por persona.</li><li>Revisa avances el <code>viernes</code>.</li></ul><blockquote>Si el equipo es remoto, graba el taller.</blockquote>';

  const conversation = (state, ctx) => {
    const preview = ctx.preview;
    const list = el('div', { class: 'thread', tabindex: 0, 'aria-label': 'Conversación de ejemplo' },
      preview
        ? [el('div', { class: 'assistant', 'data-role': 'assistant', html: PREVIEW_ANSWER }), actions(),
           userBubble('Gracias. ¿Puedes resumirlo en una línea?'),
           el('div', { class: 'assistant' }, el('p', {}, 'Accesos el lunes, práctica el miércoles y revisión de avances el viernes.')), actions()]
        : ctx.fresh
          ? ctx.sent.map(userBubble)
          : [userBubble(question), el('div', { class: 'assistant', html: answer }), actions(), ...ctx.sent.map(userBubble)]);
    list.addEventListener('click', (e) => e.target.closest('a') && e.preventDefault());
    ctx.thread = list;
    return [
      el('div', { class: 'conv-head' }, el('span', { class: 'conv-icon' }, icon('openai')),
        el('div', {}, el('b', {}, preview ? 'Plan de incorporación del equipo' : ctx.fresh ? 'Nuevo chat' : 'Preparar al equipo para usar el asistente de IA', icon('chevron', 14)),
          el('small', {}, `Modelo · GPT-4o${preview ? '' : ' (demo)'}`))),
      list,
      el('div', { class: 'dock' }, composer(state, ctx)),
    ];
  };

  const home = (state, ctx) =>
    el('div', { class: 'home' }, el('div', { class: 'glow' }), el('p', { class: 'hello' }, 'Hola, Alex'),
      el('h2', {}, '¿Qué necesitas resolver hoy?'), el('p', {}, 'Haz preguntas, explora temas y consulta información en la web con este modelo.'), state.current ? currentComposer() : composer(state, ctx));

  /* ---------- Lienzo de 1440 × 900 ---------- */
  function create(initial = {}, options = {}) {
    let state = { ...DEFAULTS, ...initial };
    const [W, H] = options.preview ? [1024, 764] : [1440, 900];
    const canvas = el('div', { class: 'k', style: `width:${W}px;height:${H}px` });
    const host = el('div', { class: `k-host ${options.preview ? 'is-preview' : ''}` }, canvas);
    const ctx = {
      preview: options.preview,
      rerender: () => render(),
      connections: CONNECTIONS.map((c) => ({ ...c })),
      sent: [],
      open: false,
      peek: false,
      toggle: () => {
        ctx.open = ctx.peek ? true : !ctx.open;
        ctx.peek = false;
        drawSidebar();
      },
      send: (text) => {
        ctx.sent.push(text);
        if (state.view === 'home') {
          state.view = 'conversation';
          ctx.fresh = true;
          resetSidebar();
          render();
          options.onView?.('conversation');
        } else {
          ctx.thread.append(userBubble(text));
        }
        ctx.thread.scrollTop = ctx.thread.scrollHeight;
      },
    };
    const resetSidebar = () => {
      // En automático el menú parte contraído, también en el inicio y en la vista previa.
      const restsClosed = integrated() && state.opening === 'hover';
      ctx.open = !restsClosed && (state.view === 'home' || Boolean(options.preview));
      ctx.peek = false;
    };

    let aside;
    let body;
    // La navegación integrada rige en todo el Chat: inicio y conversaciones.
    const integrated = () => state.nav === 'integrated' && ['home', 'conversation'].includes(state.view);
    const canPeek = () => integrated() && state.opening === 'hover' && !ctx.open;
    const setPeek = (value) => {
      if (value === ctx.peek || (value && !canPeek())) return;
      ctx.peek = value;
      drawSidebar();
      options.onPeek?.(value);
    };
    const drawSidebar = () => {
      if (!aside) return;
      const expanded = ctx.open || ctx.peek;
      aside.className = `side ${expanded ? 'expanded' : ''} ${ctx.peek ? 'peek' : ''}`;
      aside.replaceChildren(expanded ? fullSidebar(state, ctx) : rail(state, ctx));
      body.style.setProperty('--side', ctx.open ? '280px' : '52px');
    };

    const render = () => {
      paint(canvas, state);
      if (state.screen === 'appearance') {
        canvas.replaceChildren(topbar(state), window.KRNL_APPEARANCE(state, ctx, options, api));
        return;
      }
      const top = !integrated();
      aside = el('aside', { class: 'side' });
      body = el('div', { class: 'body' }, aside, el('main', { class: `main v-${state.view}` }, state.view === 'home' ? home(state, ctx) : conversation(state, ctx)));
      drawSidebar();
      // Como en la demo: despliega tras 200 ms y nunca con el dedo.
      aside.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        clearTimeout(ctx.peekTimer);
        ctx.peekTimer = setTimeout(() => setPeek(true), 200);
      });
      aside.addEventListener('pointerleave', () => {
        clearTimeout(ctx.peekTimer);
        if (!aside.querySelector(':focus-visible')) setPeek(false);
      });
      aside.addEventListener('focusin', (e) => e.target.matches(':focus-visible') && setPeek(true));
      aside.addEventListener('focusout', (e) => !aside.contains(e.relatedTarget) && setPeek(false));
      aside.addEventListener('keydown', (e) => e.key === 'Escape' && setPeek(false));
      canvas.classList.toggle('no-top', !top);
      canvas.replaceChildren(...[top && topbar(state, options.preview), body].filter(Boolean));
    };

    const [cw, ch] = options.size || [W, H];
    if (options.size) Object.assign(canvas.style, { width: `${cw}px`, height: `${ch}px` });

    const fit = () => {
      const width = host.clientWidth;
      if (!width) return;
      const scale = width / cw;
      canvas.style.transform = `scale(${scale})`;
      host.style.height = `${ch * scale}px`;
      if ((options.preview || state.atEnd) && ctx.thread) ctx.thread.scrollTop = ctx.thread.scrollHeight;
    };
    if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(fit)).observe(host);

    const api = {
      node: host,
      get state() {
        return state;
      },
      set(patch) {
        const moved = ('view' in patch && patch.view !== state.view) || ('nav' in patch && patch.nav !== state.nav) || ('opening' in patch && patch.opening !== state.opening);
        state = { ...state, ...patch };
        if ('view' in patch) {
          ctx.fresh = false;
          ctx.sent = [];
        }
        if (moved) resetSidebar();
        render();
        if ((options.preview || state.atEnd) && ctx.thread) ctx.thread.scrollTop = ctx.thread.scrollHeight;
      },
      peek: setPeek,
      fit,
    };
    if (state.identity && !options.preview) {
      // La identidad elegida vale para todas las pantallas de Apariencia, también las ya abiertas.
      window.KRNL_IDENTITY = window.KRNL_IDENTITY || state.identity;
      state.identity = window.KRNL_IDENTITY;
      let pending;
      const apply = () => {
        const scroll = canvas.querySelector('.ap')?.scrollTop;
        ctx.scroll = ctx.scroll || scroll;
        api.set({ identity: pending });
        pending = undefined;
      };
      window.addEventListener('krnl-identity', (e) => {
        window.KRNL_IDENTITY = pending = e.detail;
        // Una pantalla oculta se pone al día al volver a verse, sin perder su posición.
        if (!window.ResizeObserver || host.clientWidth) apply();
      });
      if (window.ResizeObserver) new ResizeObserver(() => pending && host.clientWidth && apply()).observe(host);
    }
    resetSidebar();
    render();
    return api;
  }

  window.KRNL = { create, el, icon, btn, avatar, badge, logo, paint, BASE, HIGH_BG, readableOn, bubbleColors, DEFAULTS };
})();
