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
  const s = (c) => ({ bg: c[0], paper: c[1], sidebar: c[2], neutral: c[3], divider: c[4], outline: c[5], text: c[6], sec: c[7], ter: c[8] });
  const P = (name, menu, light, dark) => ({ name, menu, light: s(light), dark: s(dark) });
  const PALETTES = {
    original: { name: 'Original' },
    pearl: P('Gris perla', '#33353D', ['#ECEDEF', '#FDFDFE', '#E4E5E9', '#E9EAEE', '#D9DBE0', '#CBCDD4', '#1F2126', '#43474F', '#4F535D'], ['#1C1D21', '#26272C', '#17181B', '#2E3036', '#393B42', '#474A53', '#F0F1F4', '#C6C9D1', '#ADB1BB']),
    sand: P('Arena', '#453A27', ['#F3ECDF', '#FFFCF5', '#EBE1CE', '#F0E8D9', '#E0D4BE', '#D2C3A7', '#2C251A', '#514532', '#5C503C'], ['#1D1912', '#282218', '#17140E', '#322B1F', '#3D3526', '#4C4230', '#F5EFE2', '#D2C7B0', '#BBAF95']),
    slate: P('Pizarra', '#223349', ['#E6EBF0', '#FBFCFD', '#D9E1EA', '#E3E9EF', '#C8D3DF', '#B7C4D3', '#17212E', '#35455A', '#425267'], ['#121A24', '#1B2533', '#0E141C', '#243143', '#2F3F54', '#3D5069', '#EAF0F7', '#BDCADA', '#A3B2C5']),
    sage: P('Salvia', '#27402D', ['#E9EFE8', '#FBFDFB', '#DCE5DA', '#E6EDE4', '#CBD8C8', '#BCCBB8', '#1B261C', '#374A39', '#425644'], ['#131B15', '#1C271F', '#0F1611', '#253329', '#304135', '#3E5244', '#EBF3EC', '#BFD1C2', '#A6BAAA']),
    mocha: P('Moka', '#3D2C24', ['#EDE3DC', '#FCF8F5', '#E3D5CA', '#EBDFD7', '#D8C6B9', '#C9B2A3', '#2E201A', '#4F3B31', '#59443A'], ['#1E1613', '#2A201C', '#18110E', '#352822', '#42322B', '#513E35', '#F4EAE4', '#D3C0B5', '#BCA79B']),
    graphite: P('Grafito', '#27272A', ['#E6E6E8', '#FAFAFA', '#DADADD', '#E3E3E5', '#C9C9CD', '#BBBBC0', '#161618', '#38383D', '#46464C'], ['#141415', '#1F1F21', '#0E0E0F', '#29292C', '#343438', '#434348', '#F2F2F3', '#C7C7CB', '#ACACB2']),
    ivory: P('Marfil', '#47432F', ['#F8F5E8', '#FFFEF8', '#F1EDDA', '#F5F2E3', '#E5E0C8', '#D6D0B4', '#27251A', '#494632', '#54503C'], ['#1B1A14', '#25241C', '#151410', '#2F2D23', '#3A382B', '#49462F', '#F4F2E6', '#CFCBB6', '#B7B39E']),
    taupe: P('Topo', '#4A413C', ['#E9E4E0', '#FCFAF9', '#DED7D2', '#E6E0DC', '#D1C8C1', '#C2B7AF', '#27211E', '#453C37', '#4F4540'], ['#1B1817', '#262220', '#151312', '#302B28', '#3B3532', '#4A433F', '#F2EEEC', '#CCC4BF', '#B4ABA5']),
    lavender: P('Lavanda', '#352E57', ['#ECEAF6', '#FCFCFF', '#E2DEF1', '#E9E6F4', '#D3CEE8', '#C3BDDD', '#201C33', '#3F395C', '#4A4468'], ['#17151F', '#211E2D', '#111018', '#2B273B', '#363148', '#453F5C', '#EFEDF8', '#C8C3DE', '#AFA9C8']),
    mist: P('Niebla', '#35454B', ['#EAF2F3', '#FBFDFD', '#DEEAEC', '#E7EFF0', '#CBDCDF', '#BACED2', '#182427', '#35494E', '#40555B'], ['#151C1E', '#1F282B', '#101618', '#293437', '#344144', '#425255', '#ECF3F4', '#C0D0D3', '#A6B9BD']),
    terracotta: P('Terracota', '#5F2D20', ['#F5E3DA', '#FFF9F6', '#EDD3C6', '#F2DED4', '#E3C2B2', '#D5AF9C', '#321B13', '#573226', '#633B2E'], ['#201410', '#2D1D17', '#19100C', '#39251E', '#472F26', '#583B30', '#F8EAE4', '#DBBDB1', '#C5A497']),
    olive: P('Oliva', '#3F4222', ['#EDEDD8', '#FDFDF5', '#E2E2C6', '#E9E9D2', '#D4D4B0', '#C4C49C', '#24250F', '#42441F', '#4D4F29'], ['#191A0F', '#232516', '#131409', '#2D301D', '#383B25', '#474B2F', '#F1F2E2', '#C9CCAA', '#B0B491']),
    petrol: P('Petróleo', '#0E3F49', ['#DCEDEE', '#FAFDFD', '#CBE3E5', '#D8EAEB', '#B7D5D8', '#A2C6CA', '#0C262B', '#1F4A51', '#2A565D'], ['#0C1B1F', '#13272C', '#081417', '#1A333A', '#234048', '#2E515A', '#E6F4F5', '#B2D3D7', '#96BEC3']),
  };
  const BASE = {
    light: { bg: '#F7F7F8', paper: '#FFFFFF', sidebar: '#FFFFFF', neutral: '#EFF1F6', divider: '#ECEDEF', outline: '#E8E9EC', text: '#25272C', sec: '#5F6672', ter: '#676E7A', line: '#EBEBEF', table: '#F7F8FA' },
    dark: { bg: '#0B0F1A', paper: '#111827', sidebar: '#111827', neutral: '#1F2A40', divider: '#1F2D40', outline: '#1F2D40', text: '#E8EDF5', sec: '#CDD5E2', ter: '#9AA6B9', line: '#1F2D40', table: '#111827' },
  };
  const LEVELS = {
    high: {
      light: { text: '#000000', sec: '#1A2335', ter: '#2D3748', divider: '#4A5568', outline: '#4A5568', link: '#A40078', accent: '#740056' },
      dark: { text: '#FFFFFF', sec: '#DDE1EC', ter: '#C3CAD8', divider: '#9AA5B8', outline: '#9AA5B8', link: '#F690D8', accent: '#FDE8F6' },
    },
    reinforced: {
      light: { text: '#141A21', sec: '#38424D', ter: '#434D59', divider: '#98A1AD', outline: '#636D79', link: '#A40078', accent: '#A40078' },
      dark: { text: '#F5F7FA', sec: '#D8DEE6', ter: '#C6CDD6', divider: '#6B7684', outline: '#939DAA', link: '#F690D8', accent: '#F690D8' },
    },
  };
  const PRESETS = [
    ['default', 'Color de la marca', '#DAC8F5', '#4A1BAB'],
    ['gris', 'Gris', '#E9ECF1', '#3A424D'], ['rosa', 'Rosa', '#FBE1F0', '#5A1E46'], ['lavanda', 'Lavanda', '#EBE5FB', '#3B2A6B'],
    ['azul', 'Azul', '#E0EDFD', '#1E3A5F'], ['verde', 'Verde', '#E0F3E8', '#1D4A36'], ['arena', 'Arena', '#F5EDDD', '#4D4128'],
    ['magenta', 'Magenta', '#D4009A', '#D4009A'], ['violeta', 'Violeta', '#5E24D5', '#5E24D5'], ['petroleo', 'Azul petróleo', '#0F5F6E', '#0F5F6E'],
    ['profundo', 'Azul profundo', '#103A8C', '#103A8C'], ['grafito', 'Grafito', '#2B333C', '#2B333C'], ['frambuesa', 'Frambuesa', '#B0124F', '#B0124F'],
  ];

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

  const bubbleColors = (state) => {
    const { id, hex } = state.bubble;
    const dark = scheme(state) === 'dark';
    const preset = PRESETS.find((p) => p[0] === id);
    const background = id === 'custom' ? hex : preset[dark ? 3 : 2];
    const text = colors(state).text;
    return { background, color: id === 'default' && ratio(background, text) >= 4.5 ? text : readableOn(background) };
  };

  function colors(state) {
    const mode = scheme(state);
    const dark = mode === 'dark';
    const palette = PALETTES[state.palette];
    const base = { ...BASE[mode], link: '#D4009A', accent: dark ? '#E566C2' : '#D4009A', header: BASE[mode].bg };
    if (state.palette !== 'original') {
      const c = palette[mode];
      Object.assign(base, c, { line: c.divider, table: c.paper, header: c.paper, sidebar: c.bg, link: dark ? '#F690D8' : '#A40078' });
      base.accent = base.link;
    }
    if (state.tone === 'distinct') {
      base.sidebar = state.palette === 'original' ? (dark ? '#1A2335' : '#ECEEF3') : palette[mode].sidebar;
      base.line = state.palette === 'original' ? (dark ? '#34405A' : '#C9CFDA') : palette[mode].outline;
      base.accent = dark ? '#F690D8' : '#A40078';
    }
    if (state.contrast !== 'normal') {
      Object.assign(base, LEVELS[state.contrast][mode]);
      base.line = base.divider;
    }
    return base;
  }

  const sidebarColors = (state, c) => {
    if (state.tone !== 'contrast') return { bg: c.sidebar, text: c.sec, strong: c.text, line: c.line, accent: c.accent };
    const level = state.contrast !== 'normal' ? LEVELS[state.contrast].dark : null;
    return {
      bg: state.palette === 'original' ? '#0D1524' : PALETTES[state.palette].menu,
      text: level ? level.sec : '#CDD5E2', strong: '#FFFFFF', line: level ? level.divider : '#1F2D40',
      accent: level ? level.accent : '#E566C2',
    };
  };

  const paint = (node, state) => {
    const c = colors(state);
    const side = sidebarColors(state, c);
    const bubble = bubbleColors(state);
    const vars = {
      bg: c.bg, paper: c.paper, neutral: c.neutral, divider: c.divider, outline: c.outline, text: c.text, sec: c.sec, ter: c.ter,
      link: c.link, table: c.table, header: c.header, accent: scheme(state) === 'dark' ? '#E566C2' : c.accent,
      'side-bg': side.bg, 'side-text': side.text, 'side-strong': side.strong, 'side-line': side.line, 'side-accent': side.accent,
      'bubble-bg': bubble.background, 'bubble-text': bubble.color,
    };
    Object.entries(vars).forEach(([k, v]) => node.style.setProperty(`--${k}`, v));
    node.dataset.mode = scheme(state);
    node.dataset.contrast = state.contrast;
    node.dataset.tone = state.tone;
  };

  const DEFAULTS = {
    screen: 'chat', view: 'conversation', nav: 'classic', mode: 'light', palette: 'original', tone: 'blend',
    contrast: 'normal', bubble: { id: 'default' },
  };

  /* ---------- Piezas ---------- */
  const logo = (dark) => el('img', { class: 'logo', src: `proto/logo-${dark ? 'dark' : 'light'}.png`, alt: 'KRNL' });
  const avatar = (cls = '') => el('span', { class: `avatar ${cls}` }, 'A');
  const badge = (n, cls) => el('span', { class: `badge ${cls}` }, n);

  const topbar = (state) =>
    el('header', { class: 'topbar' },
      logo(scheme(state) === 'dark'),
      el('nav', {},
        el('span', { class: 'top-link' }, icon('dashboard', 15), 'Dashboard'),
        el('span', { class: `top-link ${state.screen === 'appearance' ? '' : 'on'}` }, icon('chat', 15), 'Chat'),
        el('span', { class: 'top-link' }, icon('workspace', 15), 'Workspace', badge('5', 'red'))),
      el('div', { class: 'top-actions' }, icon('globe', 16), el('b', {}, 'ES'), icon('chevron', 11), icon('bell', 17), icon('gear', 17), el('i'), avatar()));

  const PREVIEW_RECENTS = ['Plan de incorporación del equipo', 'Resumen de la reunión semanal', 'Ideas para la campaña de marzo', 'Revisión de la política de datos', 'Preguntas frecuentes de soporte'];
  const PRIMARY = [['dashboard', 'Dashboard'], ['chat', 'Chat'], ['workspace', 'Workspace']];
  const SECTIONS = [['new', 'Nuevo chat'], ['kerns', 'Kerns'], ['folder', 'Carpetas'], ['tasks', 'Tareas'], ['skills', 'Skills'], ['canvas', 'Canvas']];

  const row = (name, label, { on, cls = '', tail } = {}) =>
    el('div', { class: `row ${on ? 'on' : ''} ${cls}`, tabindex: 0, title: label }, icon(name), el('span', {}, label), tail);

  const fullSidebar = (state, ctx) => {
    const integrated = state.nav === 'integrated' && state.view === 'conversation';
    const list = ctx.preview ? PREVIEW_RECENTS : recents;
    const current = ctx.preview ? 0 : 1;
    return el('div', { class: 'side-full' },
      el('div', { class: 'side-head' },
        integrated ? logo(scheme(state) === 'dark' || state.tone === 'contrast') : el('span'),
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
    const integrated = state.nav === 'integrated' && state.view === 'conversation';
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
        el('span', { class: 'selector' }, icon('openai'), el('b', {}, 'GPT-4o (demo)'), el('small', {}, '· Modelo'), icon('chevron', 12)),
        el('span', { class: 'spacer' }), enhance, btn('Iniciar grabación de voz', 'round', icon('mic', 18)), send));
    box.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || menu.hidden) return;
      toggleMenu(false);
      plus.focus();
    });
    return box;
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
      el('h2', {}, '¿Qué necesitas resolver hoy?'), el('p', {}, 'Haz preguntas, explora temas y consulta información en la web con este modelo.'), composer(state, ctx));

  /* ---------- Lienzo de 1440 × 900 ---------- */
  function create(initial = {}, options = {}) {
    let state = { ...DEFAULTS, ...initial };
    const [W, H] = options.preview ? [1024, 764] : [1440, 900];
    const canvas = el('div', { class: 'k', style: `width:${W}px;height:${H}px` });
    const host = el('div', { class: `k-host ${options.preview ? 'is-preview' : ''}` }, canvas);
    const ctx = {
      preview: options.preview,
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
      ctx.open = state.view === 'home' || Boolean(options.preview);
      ctx.peek = false;
    };

    let aside;
    let body;
    // La navegación integrada solo rige en conversaciones activas; el inicio es siempre clásico.
    const integrated = () => state.nav === 'integrated' && state.view === 'conversation';
    const canPeek = () => integrated() && !ctx.open;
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
      canvas.replaceChildren(...[top && topbar(state), body].filter(Boolean));
    };

    const fit = () => {
      const width = host.clientWidth;
      if (!width) return;
      const scale = width / W;
      canvas.style.transform = `scale(${scale})`;
      host.style.height = `${H * scale}px`;
      if ((options.preview || state.atEnd) && ctx.thread) ctx.thread.scrollTop = ctx.thread.scrollHeight;
    };
    if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(fit)).observe(host);

    const api = {
      node: host,
      get state() {
        return state;
      },
      set(patch) {
        const moved = ('view' in patch && patch.view !== state.view) || ('nav' in patch && patch.nav !== state.nav);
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
    resetSidebar();
    render();
    return api;
  }

  window.KRNL = { create, el, icon, btn, avatar, badge, logo, paint, PALETTES, PRESETS, BASE, LEVELS, bubbleColors, DEFAULTS };
})();
