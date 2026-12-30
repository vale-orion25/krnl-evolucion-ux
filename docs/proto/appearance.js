/* Pantalla «Apariencia» del prototipo: copia de la versión aprobada (laboratorio integrado y ajustes
   del #839). Las opciones cambian la vista previa; solo «Guardar cambios» las aplica al resto de la
   pantalla y «Cancelar» las descarta. Medidas en appearance.css. */
(() => {
  const { el, btn, BASE, HIGH_BG } = window.KRNL;
  const IDENTITIES = window.KRNL_IDENTITIES;
  const KEYS = ['mode', 'nav', 'opening', 'palette', 'tone', 'contrast', 'bubble'];
  const pick = (state) => Object.fromEntries(KEYS.map((k) => [k, state[k]]));
  const BUBBLES = { 'tone-1': 'Muy tenue', 'tone-2': 'Tenue', 'tone-3': 'Medio', default: 'Corporativo', 'tone-5': 'Oscuro', gris: 'Gris neutro' };
  const MENU = '#0D1524';
  /** La vista previa dibuja KRNL a 1024×768, como la aplicación. */
  const PREVIEW = [1024, 768];
  const ICONS = {"Perfil": "<svg aria-hidden=\"true\" role=\"img\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><circle cx=\"12\" cy=\"8\" r=\"5\"></circle><path d=\"M20 21a8 8 0 0 0-16 0\"></path></g></svg>", "Preferencias": "<svg aria-hidden=\"true\" role=\"img\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M10 5H3m9 14H3M14 3v4m2 10v4m5-9h-9m9 7h-5m5-14h-7m-6 5v4m0-2H3\"></path></svg>", "Apariencia": "<svg aria-hidden=\"true\" role=\"img\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"></path><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"></circle></g></svg>", "Seguridad": "<svg aria-hidden=\"true\" role=\"img\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"></rect><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></path></g></svg>", "Conectores": "<svg aria-hidden=\"true\" role=\"img\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2\"></path><rect width=\"8\" height=\"8\" x=\"14\" y=\"2\" rx=\"1\"></rect></g></svg>", "Notificaciones": "<svg aria-hidden=\"true\" role=\"img\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M10.268 21a2 2 0 0 0 3.464 0m-10.47-5.674A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"></path></svg>", "Uso": "<svg aria-hidden=\"true\" role=\"img\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M5 21v-6m7 6V3m7 18V9\"></path></svg>", "Desarrolladores": "<svg aria-hidden=\"true\" role=\"img\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m16 18l6-6l-6-6M8 6l-6 6l6 6\"></path></svg>", "Ampliar": "<svg aria-hidden=\"true\" role=\"img\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M20 5a1 1 0 0 0-1-1h-5a1 1 0 0 0 0 2h2.57l-3.28 3.29a1 1 0 0 0 0 1.42a1 1 0 0 0 1.42 0L18 7.42V10a1 1 0 0 0 1 1a1 1 0 0 0 1-1Zm-9.29 8.29a1 1 0 0 0-1.42 0L6 16.57V14a1 1 0 0 0-1-1a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 0-2H7.42l3.29-3.29a1 1 0 0 0 0-1.42\"></path></svg>"};
  const CHECK = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9.86 18a1 1 0 0 1-.73-.32l-4.86-5.17a1 1 0 1 1 1.46-1.37l4.12 4.39l8.41-9.2a1 1 0 1 1 1.48 1.34l-9.14 10a1 1 0 0 1-.73.33Z"/></svg>';
  const CURSOR = '<svg viewBox="0 0 16 16"><path d="M2 1l11 7-5 1-3 5z" fill="var(--text)" stroke="var(--paper)"/></svg>';

  const svg = (markup, cls) => el('span', { class: cls, 'aria-hidden': 'true', html: markup });

  /** Miniatura de menú, título, tarjeta y acento. */
  const thumb = (c, { side = c.sidebar, line = c.sec, accent, lifted } = {}) => {
    const block = (left, top, width, height, color) =>
      el('i', { style: `left:${left};top:${top};width:${width};height:${height};background:${color}` });
    return el('span', { class: 'pt', style: `background:${c.bg}` },
      block('0', '0', '28%', '100%', side),
      block('5%', '14%', '17%', '7%', accent),
      block('5%', '30%', '18%', '5%', line),
      block('5%', '42%', '13%', '5%', line),
      block('36%', '12%', '34%', '8%', c.text),
      el('i', { class: `box ${lifted ? 'lifted' : ''}`, style: `background:${c.paper};border-color:${c.divider}` }),
      block('42%', '40%', '42%', '7%', c.sec),
      block('42%', '53%', '32%', '7%', c.sec),
      block('66%', '70%', '22%', '11%', accent));
  };

  const blocks = (cls, list) => list.map((width) => el('b', { class: cls, style: width && `width:${width}%` }));

  const navThumb = (integrated) => {
    const page = el('span', { class: 'dt-page' },
      el('span', { class: 'dt-side' }, blocks('dt-bar', [90, 70, 80])),
      el('span', { class: 'dt-main' }, blocks('dt-bar', [55, 92, 80]), el('b', { class: 'dt-input' })));
    return el('span', { class: `dt ${integrated ? 'int' : ''}` },
      integrated ? el('span', { class: 'dt-rail' }, blocks('dt-icon', [0, 0, 0])) : el('span', { class: 'dt-top' }, blocks('dt-link', [0, 0, 0])),
      page);
  };

  const openingThumb = (mode) =>
    el('span', { class: 'dt int' },
      el('span', { class: 'dt-rail' }, mode === 'manual' && el('b', { class: 'dt-toggle' }), blocks('dt-icon', [0, 0, 0])),
      el('span', { class: 'dt-main' }, blocks('dt-bar', [60, 90, 75])),
      mode === 'hover' && el('span', { class: 'dt-peek' }, blocks('dt-bar', [85, 65, 75])),
      mode === 'hover' && svg(CURSOR, 'dt-cursor'));

  window.KRNL_APPEARANCE = (state, ctx, options, api) => {
    ctx.draft = ctx.draft || pick(state);
    ctx.saved = pick(state);
    const identity = IDENTITIES[state.identity];
    const chat = () => ({ ...state, ...ctx.draft, screen: 'chat', view: 'conversation' });
    const preview = window.KRNL.create(chat(), { preview: true, size: PREVIEW });
    const cards = el('div', { class: 'ap-cards' });
    const dirty = () => KEYS.some((k) => JSON.stringify(ctx.draft[k]) !== JSON.stringify(ctx.saved[k]));
    const save = btn('Guardar cambios', 'ap-save', 'Guardar cambios', () => {
      const next = { ...ctx.draft };
      ctx.scroll = root.scrollTop;
      api.set(next);
      options.onSave?.(next);
    });
    const cancel = btn('Cancelar', 'ap-cancel', 'Cancelar', () => {
      ctx.draft = { ...ctx.saved };
      update();
    });
    const change = (patch) => {
      Object.assign(ctx.draft, patch);
      update();
    };

    /** Tarjetas con miniatura. Con `cols`, en rejilla y con la marca sobre la miniatura. */
    const choices = (key, label, list, render, cols) =>
      el('div', { class: `oc ${cols ? `grid cols-${cols}` : ''}`, role: 'radiogroup', 'aria-label': label },
        list.map(([value, name, desc, swatches]) => {
          const on = ctx.draft[key] === value;
          return el('button', { type: 'button', role: 'radio', 'aria-checked': String(on), class: on ? 'on' : '', 'data-key': `${key}-${value}`, onclick: () => change({ [key]: value }) },
            el('span', { class: 'shot', 'aria-hidden': 'true' }, render(value), cols && on && svg(CHECK, 'check')),
            swatches && el('span', { class: 'dots', 'aria-hidden': 'true' }, swatches.map((color) => el('i', { style: `background:${color}` }))),
            el('span', { class: 'name' }, on && !cols && el('span', { 'aria-hidden': 'true' }, '✓ '), name),
            desc && el('span', { class: 'desc' }, desc));
        }));

    const effect = (key, texts) => el('p', { class: 'ap-effect', role: 'status' }, texts[ctx.draft[key]]);
    const card = (title, text, ...content) =>
      el('section', { class: 'ap-card', 'aria-label': title }, el('h2', {}, title), text && el('p', { class: 'ap-desc' }, text), content);

    const draw = () => {
      const mode = ctx.draft.mode === 'system' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : ctx.draft.mode;
      // En oscuro KRNL conserva su color corporativo, como la aplicación.
      const dark = state.identity === 'krnl' ? identity.seed : identity.accentDark;
      const own = mode === 'dark' ? dark : identity.seed;
      const plain = (scheme, high) => ({ ...BASE[scheme], sidebar: BASE[scheme].paper, ...(high && { bg: HIGH_BG }) });
      /** Colores de una paleta en el tema que se ve. */
      const paletteOf = (id) => {
        if (id === 'original') return { c: plain(mode), accent: own, menu: MENU };
        const p = identity.palettes[id].normal;
        const c = p[mode];
        return { c: { ...c, sec: c.textSecondary }, accent: p.accent[mode], menu: p.menu };
      };
      const current = paletteOf(ctx.draft.palette);
      const menuThumb = (value) =>
        thumb(current.c, value === 'contrast'
          ? { side: current.menu, line: '#FFFFFF', accent: current.accent }
          : { side: ctx.draft.palette === 'original' ? current.c.paper : current.c.bg, accent: current.accent });
      const contrastThumb = (value) => {
        const high = value === 'high';
        if (ctx.draft.palette === 'original') return thumb(plain('light', high), { accent: identity.seed, lifted: high });
        const p = identity.palettes[ctx.draft.palette][high ? 'high' : 'normal'];
        return thumb({ ...p.light, sec: p.light.textSecondary }, { accent: p.accent.light, lifted: high });
      };

      const select = el('select', { class: 'ap-identity', autocomplete: 'off', 'aria-label': 'Identidad de ejemplo', title: 'Identidad de ejemplo', 'data-key': 'identity' },
        Object.entries(IDENTITIES).map(([id, item]) => el('option', { value: id, selected: id === state.identity }, item.name)));
      select.addEventListener('change', () => {
        ctx.scroll = root.scrollTop;
        ctx.focus = 'identity';
        // Una sola identidad para toda la presentación: «Apariencia» y «Color de burbujas».
        window.dispatchEvent(new window.CustomEvent('krnl-identity', { detail: select.value }));
      });

      const chosen = ctx.draft.bubble.id;
      const high = ctx.draft.contrast === 'high';
      const list = identity.bubbles[high ? `${mode}-high` : mode];
      const restore = btn('Restablecer', 'ap-restore', 'Restablecer', () => change({ bubble: { id: 'default' } }));
      restore.disabled = chosen === 'default';

      const theme = card('Tema', 'Claro u oscuro. Se guarda en tu cuenta.',
        choices('mode', 'Tema', [['light', 'Claro'], ['dark', 'Oscuro'], ['system', 'Sistema']], (v) => (v === 'system'
          ? el('span', { class: 'split' }, thumb(plain('light'), { accent: identity.seed }), thumb(plain('dark'), { accent: dark }))
          : thumb(plain(v), { accent: v === 'dark' ? dark : identity.seed })), 3),
        effect('mode', { light: 'Fondo claro, cómodo en espacios iluminados.', dark: 'Fondo oscuro que reduce el brillo.', system: 'Sigue la configuración de tu equipo.' }));

      const colors = el('section', { class: 'ap-card', 'aria-label': 'Personalización de colores' },
        el('div', { class: 'ap-row ap-head' }, el('h2', {}, 'Personalización de colores'), select),
        el('small', { class: 'ap-caption' }, 'Identidad corporativa'),
        el('div', { class: 'ap-logo' }, window.KRNL.logo(mode === 'dark', state.identity)),
        el('hr'),
        el('h3', {}, 'Paleta de la interfaz'),
        choices('palette', 'Paleta de la interfaz', [['original', 'Predeterminada'], ['soft', 'Suave'], ['pastel', 'Pastel']].map(([id, name]) => {
          const p = paletteOf(id);
          return [id, name, null, [p.accent, p.c.bg, p.menu]];
        }), (id) => thumb(paletteOf(id).c, { accent: paletteOf(id).accent }), 3),
        el('hr'),
        // Agrupada: la pestaña «Color de burbujas» abre la pantalla en esta sección.
        el('div', { class: 'ap-sec' },
        el('div', { class: 'ap-row' }, el('h3', {}, 'Color de tus burbujas'), restore),
        el('div', { class: 'ap-bubbles', role: 'radiogroup', 'aria-label': 'Color de tus burbujas' },
          list.map(([id, background, color]) => btn(BUBBLES[id], chosen === id ? 'on' : '', el('i', { style: `background:${background};color:${color}` }, chosen === id && svg(CHECK, 'check')), () => change({ bubble: { id } }),
            { role: 'radio', 'aria-checked': String(chosen === id), 'data-key': `bubble-${id}` }))),
        el('small', { class: 'ap-caption ap-bubble-name' }, BUBBLES[chosen]),
        el('small', { class: 'ap-caption ap-hint' }, 'Ambas se guardan solo en este navegador.')));

      const nav = card('Navegación del chat', 'Solo en conversaciones abiertas, en pantallas grandes. El inicio del Chat no cambia. Se guarda en este navegador.',
        choices('nav', 'Navegación del chat', [['classic', 'Clásica', 'Con barra superior'], ['integrated', 'Integrada', 'Sin barra superior']], (v) => navThumb(v === 'integrated'), 2),
        ctx.draft.nav === 'integrated' && el('hr'),
        ctx.draft.nav === 'integrated' && el('h3', {}, 'Cómo se abre el menú'),
        ctx.draft.nav === 'integrated' && choices('opening', 'Cómo se abre el menú', [['manual', 'Manual', 'Con su ícono'], ['hover', 'Automático', 'Al pasar el cursor']], openingThumb, 2));

      const menu = card('Estilo del menú', 'Se guarda en tu cuenta.',
        choices('tone', 'Estilo del menú', [['blend', 'Integrado'], ['contrast', 'Contrastado']], menuThumb),
        effect('tone', { blend: 'El menú se funde con la página para una vista más serena.', contrast: 'Un menú oscuro que separa la navegación de tu trabajo.' }));

      const contrast = mode === 'light' && card('Contraste', 'Solo en tema claro. Se guarda en tu cuenta.',
        choices('contrast', 'Contraste', [['normal', 'Normal'], ['high', 'Alto']], contrastThumb),
        effect('contrast', { normal: 'El fondo de página habitual.', high: 'Un fondo de página más oscuro, para que destaquen las tarjetas.' }));

      cards.replaceChildren(...[
        el('div', { class: 'ap-group' }, theme, colors),
        el('div', { class: 'ap-group' }, nav, menu),
        contrast,
      ].filter(Boolean));
      // Los controles de la página usan el color corporativo guardado.
      root.style.setProperty('--sel', state.identity === 'krnl' ? identity.seed : `var(--brand, ${identity.seed})`);
      if (state.identity === 'krnl') {
        root.style.setProperty('--brand', identity.seed);
        root.style.setProperty('--on-brand', '#FFFFFF');
      }
    };

    const update = () => {
      const key = document.activeElement?.getAttribute?.('data-key');
      const scroll = root.scrollTop;
      draw();
      preview.set(ctx.draft);
      save.disabled = cancel.disabled = !dirty();
      root.scrollTop = scroll;
      const target = key && cards.querySelector(`[data-key="${key}"]`);
      target?.focus({ preventScroll: true });
      status.textContent = dirty() ? 'Tienes cambios sin guardar' : 'Nada cambia en KRNL hasta que pulses Guardar cambios.';
    };

    const enlarge = () => {
      const big = window.KRNL.create(chat(), { preview: true, size: PREVIEW });
      const layer = el('div', { class: 'ap-layer', role: 'dialog', 'aria-label': 'Vista previa en vivo' },
        el('div', {}, btn('Cerrar', 'ap-close', 'Cerrar', () => layer.remove()), big.node));
      root.parentElement.append(layer);
      requestAnimationFrame(big.fit);
    };

    const status = el('span', { role: 'status' });
    const root = el('div', { class: 'ap', tabindex: 0 },
      el('nav', { class: 'ap-nav' }, el('b', {}, 'Mi cuenta'),
        ['Perfil', 'Preferencias', 'Apariencia', 'Seguridad', 'Conectores', 'Notificaciones', 'Uso', 'Desarrolladores'].map((t) =>
          el('span', { class: t === 'Apariencia' ? 'on' : '' }, svg(ICONS[t], 'ap-ic'), t))),
      el('div', { class: 'ap-main' },
        el('div', { class: 'ap-page' },
          el('h1', {}, 'Apariencia'), el('p', { class: 'ap-lead' }, 'Personaliza cómo se ve KRNL.'),
          el('div', { class: 'ap-cols' }, cards,
            el('div', { class: 'ap-preview' },
              el('div', { class: 'ap-row ap-preview-head' },
                el('div', {}, el('b', {}, 'Vista previa en vivo'), el('small', {}, 'Incluye los cambios sin guardar.')),
                btn('Ampliar vista previa', 'ap-enlarge', [svg(ICONS.Ampliar, 'ap-ic'), 'Ampliar'], enlarge)),
              preview.node)),
          ),
        // Acciones y copyright, fijos al pie: solo se desplazan las opciones.
        el('div', { class: 'ap-dock' },
          el('div', { class: 'ap-foot' }, status, cancel, save),
          el('div', { class: 'ap-legal' }, '© 2026 Todos los derechos reservados Orión'))));

    draw();
    status.textContent = dirty() ? 'Tienes cambios sin guardar' : 'Nada cambia en KRNL hasta que pulses Guardar cambios.';
    save.disabled = cancel.disabled = !dirty();
    // Al cambiar de identidad o guardar se vuelve a dibujar: se conserva la posición.
    const { scroll, focus } = ctx;
    ctx.scroll = ctx.focus = undefined;
    requestAnimationFrame(() => {
      if (scroll) root.scrollTop = scroll;
      if (focus) cards.querySelector(`[data-key="${focus}"]`)?.focus({ preventScroll: true });
      preview.fit();
    });
    return root;
  };
})();
