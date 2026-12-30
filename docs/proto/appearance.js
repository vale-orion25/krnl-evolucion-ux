/* Pantalla «Apariencia» del prototipo: las opciones cambian la vista previa; solo «Guardar
   cambios» las aplica al resto de la pantalla y «Cancelar» las descarta. */
(() => {
  const { el, btn, BASE, HIGH_BG, readableOn } = window.KRNL;
  const IDENTITIES = window.KRNL_IDENTITIES;
  const KEYS = ['mode', 'nav', 'opening', 'palette', 'tone', 'contrast', 'bubble'];
  const pick = (state) => Object.fromEntries(KEYS.map((k) => [k, state[k]]));
  const BUBBLES = { 'tone-1': 'Muy tenue', 'tone-2': 'Tenue', 'tone-3': 'Medio', default: 'Corporativo', 'tone-5': 'Oscuro', gris: 'Gris neutro' };
  const MENU = '#0D1524';

  const thumb = (c, { side = c.sidebar, sideInk = c.sec, accent, lifted } = {}) =>
    el('span', { class: `thumb ${lifted ? 'lifted' : ''}`, style: `--t-bg:${c.bg};--t-side:${side};--t-ink:${sideInk};--t-text:${c.text};--t-sec:${c.sec};--t-paper:${c.paper};--t-box:${c.divider};--t-accent:${accent}` },
      el('i', { class: 'a' }, el('b'), el('b'), el('b')), el('i', { class: 't' }), el('i', { class: 'c' }, el('b'), el('b'), el('b')));

  const navThumb = (integrated) =>
    el('span', { class: `nthumb ${integrated ? 'int' : ''}` }, el('i', { class: 'top' }), el('i', { class: 'left' }), el('i', { class: 'lines' }), el('i', { class: 'input' }));

  const dots = (list) => el('span', { class: 'dots', 'aria-hidden': 'true' }, list.map((color) => el('i', { style: `background:${color}` })));

  window.KRNL_APPEARANCE = (state, ctx, options, api) => {
    ctx.draft = ctx.draft || pick(state);
    ctx.saved = pick(state);
    const identity = IDENTITIES[state.identity];
    const preview = window.KRNL.create({ ...state, ...ctx.draft, screen: 'chat', view: 'conversation' }, { preview: true });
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

    const choices = (key, list, { label, render, cls = '' }) =>
      el('div', { class: `ap-options ${cls}`, role: 'radiogroup', 'aria-label': label },
        list.map(([value, name, extra, swatches]) => {
          const on = ctx.draft[key] === value;
          // En las filas de tres la marca va sobre la miniatura y el nombre queda igual en todas.
          const grid = cls === 'pal';
          return el('button', { type: 'button', role: 'radio', 'aria-checked': String(on), class: on ? 'on' : '', 'data-key': `${key}-${value}`, onclick: () => change({ [key]: value }) },
            grid ? el('span', { class: 'shot' }, render(value), on && el('i', { class: 'check', 'aria-hidden': 'true' }, '✓')) : render(value),
            swatches && dots(swatches), el('span', { class: 'name' }, on && !grid ? [el('span', { 'aria-hidden': 'true' }, '✓ '), name] : name), extra && el('small', {}, extra));
        }));

    const effect = (key, texts) => el('p', { class: 'ap-effect', role: 'status' }, texts[ctx.draft[key]]);
    const card = (title, text, ...content) =>
      el('section', { class: 'ap-card' }, el('h3', {}, title), text && el('p', {}, text), content);

    const draw = () => {
      const mode = ctx.draft.mode === 'system' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : ctx.draft.mode;
      const own = mode === 'dark' ? identity.accentDark : identity.seed;
      const plain = (scheme, high) => ({ ...BASE[scheme], sidebar: BASE[scheme].paper, ...(high && { bg: HIGH_BG }) });
      /** Colores de una paleta en el tema que se ve. */
      const paletteOf = (id) => {
        if (id === 'original') return { c: plain(mode), accent: own, menu: MENU };
        const p = identity.palettes[id].normal;
        const c = p[mode];
        return { c: { ...c, sec: c.textSecondary }, accent: p.accent[mode], menu: p.menu };
      };
      const current = paletteOf(ctx.draft.palette);
      const paletteThumb = ({ c, accent }) => thumb(c, { accent });
      const menuThumb = (value) =>
        thumb(current.c, value === 'contrast'
          ? { side: current.menu, sideInk: '#FFFFFF', accent: current.accent }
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
      const restore = btn('Restablecer', 'ap-more', 'Restablecer', () => change({ bubble: { id: 'default' } }));
      restore.disabled = chosen === 'default';

      cards.replaceChildren(
        card('Tema', 'Claro u oscuro. Se guarda en tu cuenta.',
          choices('mode', [['light', 'Claro'], ['dark', 'Oscuro'], ['system', 'Sistema']], {
            label: 'Tema',
            cls: 'pal',
            render: (v) => (v === 'system'
              ? el('span', { class: 'thumb-split' }, thumb(plain('light'), { accent: identity.seed }), thumb(plain('dark'), { accent: identity.accentDark }))
              : thumb(plain(v), { accent: v === 'dark' ? identity.accentDark : identity.seed })),
          }),
          effect('mode', { light: 'Fondo claro, cómodo en espacios iluminados.', dark: 'Fondo oscuro que reduce el brillo.', system: 'Sigue la configuración de tu equipo.' })),
        el('section', { class: 'ap-card ap-colors' },
          el('div', { class: 'ap-row' }, el('h3', {}, 'Personalización de colores'), select),
          el('div', { class: 'ap-sec' },
            el('small', { class: 'ap-label' }, 'Identidad corporativa'),
            el('div', {}, window.KRNL.logo(mode === 'dark', state.identity))),
          el('div', { class: 'ap-sec' },
            el('h3', { class: 'ap-sub' }, 'Paleta de la interfaz'),
            choices('palette', [['original', 'Predeterminada'], ['soft', 'Suave'], ['pastel', 'Pastel']].map(([id, name]) => {
              const p = paletteOf(id);
              return [id, name, null, [p.accent, p.c.bg, p.menu]];
            }), { label: 'Paleta de la interfaz', cls: 'pal', render: (id) => paletteThumb(paletteOf(id)) })),
          el('div', { class: 'ap-sec' },
            el('div', { class: 'ap-row' }, el('h3', { class: 'ap-sub' }, 'Color de tus burbujas'), restore),
            el('div', { class: 'swatches ap-bubbles', role: 'radiogroup', 'aria-label': 'Color de tus burbujas' },
              list.map(([id, background, color]) => btn(BUBBLES[id], `swatch ${chosen === id ? 'on' : ''}`, chosen === id ? '✓' : '', () => change({ bubble: { id } }),
                { role: 'radio', 'aria-checked': String(chosen === id), style: `background:${background};color:${color}`, 'data-key': `bubble-${id}` }))),
            el('small', { class: 'ap-label' }, BUBBLES[chosen])),
          el('p', { class: 'ap-hint' }, 'Ambas se guardan solo en este navegador.')),
        card('Navegación del chat', 'Solo cambia el Chat, en pantallas grandes. Se guarda en este navegador con Guardar cambios.',
          choices('nav', [
            ['classic', 'Clásica', 'Barra superior y menú lateral, como hoy.'],
            ['integrated', 'Integrada', 'En el Chat, sin barra superior: sus accesos pasan al menú lateral.'],
          ], { label: 'Navegación del chat', render: (v) => navThumb(v === 'integrated'), cls: 'nav' }),
          ctx.draft.nav === 'integrated' && el('h3', { class: 'ap-sub' }, 'Cómo se abre el menú'),
          ctx.draft.nav === 'integrated' && choices('opening', [
            ['manual', 'Manual', 'Con su ícono.'],
            ['hover', 'Automático', 'Al pasar el cursor. En pantallas táctiles se usa el ícono.'],
          ], { label: 'Cómo se abre el menú', render: () => null, cls: 'opening' })),
        card('Estilo del menú', 'Se guarda en tu cuenta.',
          choices('tone', [['blend', 'Integrado'], ['contrast', 'Contrastado']], { label: 'Estilo del menú', render: menuThumb }),
          effect('tone', { blend: 'El menú se funde con la página para una vista más serena.', contrast: 'Un menú oscuro que separa la navegación de tu trabajo.' })),
        mode === 'light' && card('Contraste', 'Solo en tema claro. Se guarda en tu cuenta.',
          choices('contrast', [['normal', 'Normal'], ['high', 'Alto']], { label: 'Contraste', render: contrastThumb }),
          effect('contrast', { normal: 'El fondo de página habitual.', high: 'Un fondo de página más oscuro, para que destaquen las tarjetas.' })));
      // Los controles de la página usan el color corporativo guardado.
      root.style.setProperty('--sel', `var(--brand, ${identity.seed})`);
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

    const status = el('span', { role: 'status' });
    const root = el('div', { class: 'ap', tabindex: 0 },
      el('nav', { class: 'ap-nav' }, el('b', {}, 'Mi cuenta'),
        ['Perfil', 'Preferencias', 'Apariencia', 'Seguridad', 'Conectores', 'Notificaciones', 'Uso', 'Desarrolladores'].map((t) => el('span', { class: t === 'Apariencia' ? 'on' : '' }, t))),
      el('div', { class: 'ap-page' },
        el('h1', {}, 'Apariencia'), el('p', { class: 'ap-lead' }, 'Personaliza cómo se ve KRNL.'),
        el('div', { class: 'ap-cols' }, cards,
          el('div', { class: 'ap-preview' }, el('div', {}, el('b', {}, 'Vista previa en vivo'), el('small', {}, 'Incluye los cambios sin guardar.'), btn('Ampliar vista previa', 'ap-enlarge', 'Ampliar', () => enlarge())), preview.node)),
        el('div', { class: 'ap-foot' }, status, cancel, save)));

    const enlarge = () => {
      const big = window.KRNL.create({ ...state, ...ctx.draft, screen: 'chat', view: 'conversation' }, { preview: true });
      const layer = el('div', { class: 'ap-layer', role: 'dialog', 'aria-label': 'Vista previa en vivo' },
        el('div', {}, btn('Cerrar', 'ap-close', 'Cerrar', () => layer.remove()), big.node));
      root.parentElement.append(layer);
      requestAnimationFrame(big.fit);
    };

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
