/* Pantalla «Apariencia» del prototipo: las opciones cambian la vista previa; solo «Guardar
   cambios» las aplica al resto de la pantalla y «Cancelar» las descarta. */
(() => {
  const { el, icon, btn, PALETTES, PRESETS, BASE, LEVELS } = window.KRNL;
  const KEYS = ['mode', 'nav', 'palette', 'tone', 'contrast', 'bubble'];
  const pick = (state) => Object.fromEntries(KEYS.map((k) => [k, state[k]]));

  const thumb = (c, { side = c.sidebar, sideInk = c.sec, box = c.divider, weight = 1 } = {}) =>
    el('span', { class: 'thumb', style: `--t-bg:${c.bg};--t-side:${side};--t-ink:${sideInk};--t-text:${c.text};--t-sec:${c.sec};--t-paper:${c.paper};--t-box:${box};--t-weight:${weight}px` },
      el('i', { class: 'a' }, el('b'), el('b'), el('b')), el('i', { class: 't' }), el('i', { class: 'c' }, el('b'), el('b'), el('b')));

  const navThumb = (integrated) =>
    el('span', { class: `nthumb ${integrated ? 'int' : ''}` }, el('i', { class: 'top' }), el('i', { class: 'left' }), el('i', { class: 'lines' }), el('i', { class: 'input' }));

  window.KRNL_APPEARANCE = (state, ctx, options, api) => {
    ctx.draft = ctx.draft || pick(state);
    ctx.saved = pick(state);
    const preview = window.KRNL.create({ ...state, ...ctx.draft, screen: 'chat', view: 'conversation' }, { preview: true });
    const cards = el('div', { class: 'ap-cards' });
    const dirty = () => KEYS.some((k) => JSON.stringify(ctx.draft[k]) !== JSON.stringify(ctx.saved[k]));
    const save = btn('Guardar cambios', 'ap-save', 'Guardar cambios', () => {
      const next = { ...ctx.draft };
      api.set(next);
      options.onSave?.(next);
    });
    const cancel = btn('Cancelar', 'ap-cancel', 'Cancelar', () => {
      ctx.draft = { ...ctx.saved };
      ctx.hex = undefined;
      update();
    });
    const change = (patch) => {
      Object.assign(ctx.draft, patch);
      update();
    };

    const choices = (key, list, { render, cls = '' }) =>
      el('div', { class: `ap-options ${cls}`, role: 'radiogroup' },
        list.map(([value, label, extra]) => {
          const on = ctx.draft[key] === value;
          return el('button', { type: 'button', role: 'radio', 'aria-checked': String(on), class: on ? 'on' : '', 'data-key': `${key}-${value}`, onclick: () => change({ [key]: value }) },
            render(value), el('span', {}, on ? `✓ ${label}` : label), extra && el('small', {}, extra));
        }));

    const card = (title, text, ...content) => el('section', { class: 'ap-card' }, el('h3', {}, title), el('p', {}, text), content);

    const draw = () => {
      const mode = ctx.draft.mode === 'system' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : ctx.draft.mode;
      const original = BASE.light;
      const paletteList = ctx.more ? Object.keys(PALETTES) : ['original', 'pearl', 'sand', 'slate', 'sage'];
      if (!paletteList.includes(ctx.draft.palette)) paletteList.push(ctx.draft.palette);
      const bubble = ctx.draft.bubble;
      const chosen = bubble.id === 'custom' ? bubble.hex : '#D4009A';
      const parseHex = (value) => {
        const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
        if (!match) return null;
        const hex = match[1].length === 3 ? match[1].replace(/./g, '$&$&') : match[1];
        return `#${hex.toUpperCase()}`;
      };
      const text = ctx.hex ?? chosen;
      const visual = el('input', { type: 'color', class: 'ap-visual', 'aria-label': 'Selector visual de color', value: (parseHex(text) || '#000000').toLowerCase(), 'data-key': 'visual' });
      visual.addEventListener('change', () => {
        ctx.hex = visual.value.toUpperCase();
        change({ bubble: { id: 'custom', hex: ctx.hex } });
      });
      const code = el('input', { type: 'text', value: text, spellcheck: 'false', 'data-key': 'hex' });
      const error = el('small', { class: 'ap-error' }, parseHex(text) ? '' : 'Usa un código como #7A3FA0.');
      code.addEventListener('input', () => {
        ctx.hex = code.value;
        const hex = parseHex(code.value);
        error.textContent = hex ? '' : 'Usa un código como #7A3FA0.';
        if (hex) change({ bubble: { id: 'custom', hex } });
      });
      const restore = btn('Restablecer', 'ap-more', 'Restablecer', () => {
        ctx.hex = undefined;
        change({ bubble: { id: 'default' } });
      });
      restore.disabled = bubble.id === 'default';
      cards.replaceChildren(
        card('Tema', 'Claro u oscuro. Se guarda en tu cuenta.',
          choices('mode', [['light', 'Claro'], ['dark', 'Oscuro'], ['system', 'Sistema']], {
            render: (v) => (v === 'system'
              ? el('span', { class: 'thumb-split' }, thumb(BASE.light, { side: BASE.light.paper }), thumb(BASE.dark, { side: BASE.dark.paper }))
              : thumb(BASE[v], { side: BASE[v].paper })),
          }),
          el('p', { class: 'ap-hint' }, ctx.draft.mode === 'system' ? 'Sigue la configuración de tu dispositivo.' : mode === 'light' ? 'Fondo claro, cómodo en espacios iluminados.' : 'Fondo oscuro que reduce el brillo.')),
        card('Paleta cromática', 'Tiñe fondos, menús y líneas. Temporal: solo se conserva en esta pestaña.',
          choices('palette', paletteList.map((id) => [id, PALETTES[id].name]), {
            render: (id) => (id === 'original' ? thumb(original, { side: original.paper }) : thumb(PALETTES[id].light, { box: PALETTES[id].light.outline })),
          }),
          btn(ctx.more ? 'Ver menos paletas' : 'Ver más paletas', 'ap-more', ctx.more ? 'Ver menos paletas' : 'Ver más paletas', () => {
            ctx.more = !ctx.more;
            draw();
          })),
        card('Navegación del chat', 'Solo cambia las conversaciones activas, en pantallas grandes. Se guarda en este navegador con Guardar cambios.',
          choices('nav', [
            ['classic', 'Clásica', 'Barra superior y menú lateral, como en el inicio del chat.'],
            ['integrated', 'Integrada', 'En la conversación, sin barra superior: el menú lateral se abre con el cursor, su botón o el teclado.'],
          ], { render: (v) => navThumb(v === 'integrated'), cls: 'nav' })),
        card('Estilo del menú lateral', 'Uniforme y Contrastado se guardan en tu cuenta; Diferenciado dura solo en esta pestaña.',
          choices('tone', [['blend', 'Uniforme'], ['distinct', 'Diferenciado'], ['contrast', 'Contrastado']], {
            render: (v) => thumb(original, v === 'blend' ? { side: '#FFFFFF' } : v === 'distinct' ? { side: '#ECEEF3' } : { side: '#0D1524', sideInk: '#FFFFFF' }),
          })),
        card('Contraste', 'Normal y Alto se guardan en tu cuenta; Reforzado dura solo en esta pestaña.',
          choices('contrast', [['normal', 'Normal'], ['reinforced', 'Reforzado'], ['high', 'Alto']], {
            render: (v) => {
              const c = v === 'normal' ? original : { ...original, ...LEVELS[v].light };
              return thumb(c, { side: '#FFFFFF', box: c.outline, weight: v === 'high' ? 2 : 1 });
            },
          })),
        el('section', { class: 'ap-card' },
          el('div', { class: 'ap-row' }, el('h3', {}, 'Color de tus burbujas'), restore),
          el('p', {}, 'Elige el color de tus mensajes en el chat.'),
          el('div', { class: 'swatches', role: 'radiogroup' },
            PRESETS.map(([id, name, light, dark]) => btn(name, `swatch ${bubble.id === id ? 'on' : ''}`, bubble.id === id ? '✓' : '', () => {
              ctx.hex = undefined;
              change({ bubble: { id } });
            }, { role: 'radio', 'aria-checked': String(bubble.id === id), style: `background:${mode === 'dark' ? dark : light};color:${readable(mode === 'dark' ? dark : light)}`, 'data-key': `bubble-${id}` })),
            btn('Color personalizado', `swatch pencil ${bubble.id === 'custom' ? 'on' : ''}`, bubble.id === 'custom' ? '✓' : icon('edit', 16), () => {
              ctx.picker = !ctx.picker;
              update();
            }, { 'aria-expanded': String(Boolean(ctx.picker)), style: bubble.id === 'custom' ? `background:${bubble.hex};color:${readable(bubble.hex)}` : '', 'data-key': 'custom' })),
          ctx.picker && el('div', { class: 'ap-picker' }, visual, el('label', {}, el('span', {}, 'Código HEX'), code), error),
          el('p', { class: 'ap-hint' }, bubble.id === 'custom' ? `Color personalizado ${bubble.hex}` : PRESETS.find((p) => p[0] === bubble.id)[1], el('br'), 'Este color se conserva solo en este navegador.')));
    };
    const readable = (hex) => {
      const n = parseInt(hex.slice(1), 16);
      return ((n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) > 150 ? '#1C252E' : '#FFFFFF';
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
      if (key === 'hex' && target) target.setSelectionRange(target.value.length, target.value.length);
      status.textContent = dirty() ? 'Cambios sin guardar' : 'Nada cambia en KRNL hasta que pulses Guardar cambios.';
    };

    const status = el('span', { role: 'status' }, 'Nada cambia en KRNL hasta que pulses Guardar cambios.');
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
    save.disabled = cancel.disabled = !dirty();
    requestAnimationFrame?.(preview.fit);
    return root;
  };
})();
