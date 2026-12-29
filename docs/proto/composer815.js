/* Composer propuesto (#815) para la sección «Composer». Escrito para esta presentación: no usa
   código del producto ni se conecta a ningún servicio. Los datos son ficticios. */
(() => {
  const line = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    plus: line('<path d="M12 5v14M5 12h14"/>'),
    up: line('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    stop: line('<rect x="6" y="6" width="12" height="12" rx="2"/>'),
    close: line('<path d="M6 6l12 12M18 6L6 18"/>'),
    search: line('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    star: line('<path d="M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.500L12 16.300 7 19l1.100-5.500L4 9.700 9.600 9z"/>'),
    check: line('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),
    route: line('<circle cx="6" cy="19" r="2.500"/><circle cx="18" cy="5" r="2.500"/><path d="M8.500 19H16a3.500 3.500 0 0 0 0-7H8a3.500 3.500 0 0 1 0-7h7.500"/>'),
    orchestrator: line('<circle cx="12" cy="12" r="2.500"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="12" cy="20" r="2"/><path d="M6.500 6.500l3.700 3.700M17.500 6.500l-3.700 3.700M12 14.500V18"/>'),
    bot: line('<rect x="4" y="8" width="16" height="11" rx="4"/><path d="M12 8V5"/><circle cx="12" cy="4" r="1"/><path d="M9 13.500h.01M15 13.500h.01"/>'),
    drive: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0066da" d="M4 19l2.500-4.300h15L19 19z"/><path fill="#00ac47" d="M2.500 16.400L9 5h5L6.500 18.300z"/><path fill="#ffba00" d="M9 5h5l7.500 11.400h-5z"/></svg>',
  };

  const AGENTS = [
    { id: 'soporte', name: 'Asistente de Soporte (demo)', desc: 'Responde dudas sobre tickets y procedimientos.', color: '#0f7b6c', mine: false },
    { id: 'ventas', name: 'Analista de Ventas (demo)', desc: 'Resume indicadores y compara períodos.', color: '#5e24d5', mine: true },
    { id: 'personas', name: 'Guía de Incorporación (demo)', desc: 'Acompaña a quienes se suman al equipo.', color: '#b45309', mine: false },
    { id: 'legal', name: 'Revisor de Contratos (demo)', desc: 'Marca cláusulas que conviene revisar.', color: '#1d4ed8', mine: true, tag: 'Borrador' },
    { id: 'marketing', name: 'Redactor de Campañas (demo)', desc: 'Propone textos según el público.', color: '#be185d', mine: false },
    { id: 'compras', name: 'Asistente de Compras (demo)', desc: 'Ordena cotizaciones y proveedores.', color: '#334155', mine: false },
    { id: 'ti', name: 'Mesa de Ayuda TI (demo)', desc: 'Guía para accesos, VPN y equipos.', color: '#0369a1', mine: false },
  ];
  const MODELS = [
    { id: 'gpt4o', name: 'GPT-4o (demo)', group: 'OpenAI' },
    { id: 'gptmini', name: 'GPT-4o mini (demo)', group: 'OpenAI' },
    { id: 'claude', name: 'Claude Sonnet (demo)', group: 'Anthropic', reasoning: true },
    { id: 'haiku', name: 'Claude Haiku (demo)', group: 'Anthropic' },
    { id: 'gemini', name: 'Gemini Pro (demo)', group: 'Google', reasoning: true },
  ];
  const WORKFLOWS = [
    { id: 'informe', name: 'Informe semanal de soporte (demo)', desc: 'Junta tickets y arma el resumen.', mine: true },
    { id: 'alta', name: 'Alta de una persona nueva (demo)', desc: 'Accesos, equipo y bienvenida.', from: 'Camila (demo)' },
  ];
  const TOOLS = [
    { id: 'web', group: 'Buscar', name: 'Búsqueda web', desc: 'Busca información actual en internet.', ic: 'globe' },
    { id: 'code', group: 'Cómputo', name: 'Intérprete de código', desc: 'Ejecuta cálculos y análisis de datos.', ic: 'skills' },
  ];
  const CONNECTIONS = [
    { id: 1, name: 'Zendesk (demo)', status: 'ok', on: true },
    { id: 2, name: 'Google Drive (demo)', status: 'fail', on: false },
    { id: 3, name: 'CRM interno (demo)', status: 'oauth', on: false },
    { id: 4, name: 'Facturación (demo)', status: 'unknown', on: false },
  ];
  const STATUS = {
    ok: ['ok', 'OK'], fail: ['fail', 'Fallo'], unknown: ['none', 'Sin probar'],
    oauth: ['none', 'Sin conectar'], linked: ['ok', 'Conectado'],
  };
  const CHIPS = [['calendar', 'Resumen semanal de correos y eventos'], ['mail', 'Buscar en mis correos'], ['gcal', 'Resumen de mi calendario'], ['drive', 'Analizar un documento de Drive']];
  const IMPROVED = (text) => `Ayúdame con lo siguiente, en pasos claros y con un ejemplo: ${text}`;

  const fresh = () => ({
    pick: { kind: 'model', id: 'gpt4o' }, draft: '', files: [], tools: { web: true, code: false },
    conns: CONNECTIONS.map((c) => ({ ...c })), favorites: new Set(['ventas', 'claude']), seq: 0,
  });

  window.KRNL_COMPOSER815 = (state, ctx, { el, icon, btn }) => {
    const s = (ctx.c815 = ctx.c815 || fresh());
    const ic = (name, size = 18) =>
      ICONS[name] ? el('span', { class: 'ic', style: `width:${size}px;height:${size}px`, html: ICONS[name] }) : icon(name, size);
    const current = () =>
      s.pick.kind === 'agent' ? AGENTS.find((a) => a.id === s.pick.id)
        : s.pick.kind === 'orchestrator' ? { name: 'Orquestador' } : MODELS.find((m) => m.id === s.pick.id);
    const isAgent = () => s.pick.kind !== 'model';
    const initials = (name) => name.split(' ').filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join('');
    const agentAvatar = (a, size) =>
      el('span', { class: 'x-av', style: `width:${size}px;height:${size}px;border-radius:${Math.round(size * 0.28)}px;background:${a.color};font-size:${Math.round(size * 0.34)}px` }, initials(a.name));
    const logo = (group, size) =>
      group === 'OpenAI' ? icon('openai', size)
        : el('span', { class: `x-mark ${group.toLowerCase()}`, style: `font-size:${size}px;width:${size}px` }, group[0]);
    const canvas = () => box.closest('.k');

    /* ---------- Barra ---------- */
    const area = el('textarea', { rows: 1, placeholder: state.view === 'home' ? 'Escribe tu consulta o pregunta...' : 'Escribe tu mensaje…', 'aria-label': 'Mensaje' });
    area.value = s.draft;
    let original = null;
    let improving = false;
    let streaming = null;
    let recording = false;
    const enhance = btn('Mejorar prompt', 'round', ic('enhance'), () => {
      if (original != null) {
        area.value = original;
        original = null;
        sync();
        return;
      }
      improving = true;
      sync();
      setTimeout(() => {
        original = area.value;
        area.value = IMPROVED(original);
        improving = false;
        sync();
      }, 700);
    });
    const mic = btn('Iniciar grabación de voz', 'round', ic('mic'), () => {
      recording = !recording;
      mic.className = `round ${recording ? 'rec' : ''}`;
      mic.setAttribute('aria-label', recording ? 'Detener grabación' : 'Iniciar grabación de voz');
      mic.title = mic.getAttribute('aria-label');
      mic.replaceChildren(ic(recording ? 'stop' : 'mic'));
      area.placeholder = recording ? 'Escuchando…' : 'Escribe tu mensaje…';
    });
    const send = btn('Enviar', 'round send', ic('up'), () => (streaming ? stop() : submit()), { disabled: true });
    const stop = () => {
      clearTimeout(streaming);
      streaming = null;
      send.className = 'round send';
      send.setAttribute('aria-label', 'Enviar');
      send.title = 'Enviar';
      send.replaceChildren(ic('up'));
      sync();
    };
    const sync = () => {
      s.draft = area.value;
      area.style.height = '24px';
      area.style.height = `${Math.min(area.scrollHeight, 168)}px`;
      if (area.value === '') original = null;
      enhance.hidden = area.value === '';
      enhance.disabled = improving;
      enhance.classList.toggle('busy', improving);
      const label = original != null ? 'Deshacer' : improving ? 'Mejorando prompt…' : 'Mejorar prompt';
      enhance.title = label;
      enhance.setAttribute('aria-label', label);
      send.disabled = !streaming && (improving || (area.value.trim() === '' && !s.files.length));
    };
    const submit = () => {
      const text = area.value.trim();
      if (improving || (!text && !s.files.length)) return;
      const message = [text, ...s.files.map((f) => `📎 ${f}`)].filter(Boolean).join('\n');
      area.value = s.draft = '';
      s.files = [];
      if (state.view === 'home') {
        ctx.send(message);
        return;
      }
      ctx.send(message);
      drawFiles();
      send.className = 'round stop';
      send.disabled = false;
      send.setAttribute('aria-label', 'Detener generación');
      send.title = 'Detener generación';
      send.replaceChildren(ic('stop'));
      streaming = setTimeout(stop, 1800);
      enhance.hidden = true;
    };
    area.addEventListener('input', () => {
      original = null;
      sync();
    });
    area.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || e.shiftKey) return;
      e.preventDefault();
      if (!streaming) submit();
    });

    /* ---------- Adjuntos ---------- */
    const files = el('div', { class: 'x-files', hidden: true });
    const drawFiles = () => {
      files.hidden = !s.files.length;
      files.replaceChildren(...s.files.map((name, i) =>
        el('span', { class: 'x-file' }, ic('clip', 14), name, btn(`Quitar ${name}`, 'x-x', ic('close', 12), () => {
          s.files.splice(i, 1);
          drawFiles();
        }))));
      sync();
    };
    const attach = (name) => {
      if (s.files.length >= 10) return;
      s.seq += 1;
      s.files.push(name.replace('#', s.seq));
      drawFiles();
    };

    /* ---------- Capas sobre el lienzo ---------- */
    let layer = null;
    let opener = null;
    const closeLayer = (focus = true) => {
      layer?.remove();
      layer = null;
      opener?.setAttribute('aria-expanded', 'false');
      if (focus) opener?.focus({ preventScroll: true });
    };
    const openLayer = (cls, content, from) => {
      closeLayer(false);
      opener = from;
      from.setAttribute('aria-expanded', 'true');
      layer = el('div', { class: `x815 x-layer ${cls}` }, content);
      layer.addEventListener('pointerdown', (e) => e.target === layer && closeLayer());
      layer.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        e.stopPropagation();
        closeLayer();
      });
      canvas().append(layer);
    };

    /* ---------- Menú «+» ---------- */
    const toolCount = () => Object.values(s.tools).filter(Boolean).length;
    const connCount = () => {
      const on = (status) => s.conns.filter((c) => c.on && status.includes(c.status)).length;
      return { active: on(['ok', 'linked', 'unknown']), pending: on(['oauth']), failed: s.conns.filter((c) => c.status === 'fail').length };
    };
    const many = (n) => (n === 1 ? 'activa' : 'activas');
    const toolsSummary = () => (toolCount() ? `${toolCount()} ${many(toolCount())}` : 'Ninguna activa');
    const connSummary = () => {
      const { active, pending, failed } = connCount();
      return [
        el('span', {}, active ? `${active} ${many(active)}` : 'Ninguna activa'),
        pending > 0 && el('span', {}, `${pending} sin conectar`),
        failed > 0 && el('span', { class: 'x-status fail' }, el('i'), `${failed} con fallo`),
      ].filter(Boolean);
    };
    const activeCount = () => toolCount() + (isAgent() ? 0 : connCount().active);
    const plusLabel = () => (activeCount() ? `Añadir archivos y herramientas (${activeCount()} activas)` : 'Añadir archivos y herramientas');
    const plus = btn('Añadir archivos y herramientas', 'round plus', ic('plus'), () => openMenu(), { 'aria-haspopup': 'menu', 'aria-expanded': 'false' });
    const toggle = (label, checked, onclick, disabled, title) =>
      btn(label, 'x-switch', el('i'), onclick, { role: 'switch', 'aria-checked': String(checked), disabled, title: title || label });

    const menu = el('div', { class: 'x-menu', role: 'menu', 'aria-label': 'Añadir archivos y herramientas' });
    const open = { tools: false, conns: false };
    const drawMenu = () => {
      const top = menu.querySelector('.x-scroll')?.scrollTop || 0;
      const readOnly = isAgent();
      const full = s.files.length >= 10;
      const tools = TOOLS.filter((t) => !readOnly || s.tools[t.id]);
      const groups = [...new Set(tools.map((t) => t.group))];
      const toolRow = (t) =>
        el('div', { class: 'x-row' },
          el('span', { class: 'x-plate' }, ic(t.ic, 15)),
          el('span', { class: 'x-text' }, el('b', {}, t.name), el('small', { class: 'one' }, t.desc)),
          el('span', { class: 'x-acts' }, readOnly ? el('span', { class: 'x-check' }, ic('check', 16))
            : toggle(`Activar ${t.name}`, s.tools[t.id], () => {
              s.tools[t.id] = !s.tools[t.id];
              drawMenu();
            })));
      const connRow = (c) => {
        const [tone, text] = STATUS[c.status];
        const blocked = c.status === 'fail';
        const reason = blocked ? 'Esta conexión falló su última prueba. Reintenta la conexión para usarla en el chat.'
          : c.status === 'oauth' ? 'Conecta tu cuenta para usar sus herramientas en el chat.' : '';
        return el('div', { class: 'x-row' },
          el('span', { class: 'x-plate' }, ic(blocked ? 'warn' : 'plug', 15)),
          el('span', { class: 'x-text' },
            el('b', { class: 'one' }, c.name),
            blocked
              ? el('span', { class: 'x-tipwrap' },
                el('button', { type: 'button', class: `x-status x-why ${tone}`, 'aria-label': `Fallo de conectividad · ${c.name}`, 'aria-describedby': `x-why-${c.id}`,
                  onclick: (e) => e.currentTarget.focus() }, el('i'), text, el('em', { 'aria-hidden': 'true' }, 'i')),
                el('span', { class: 'x-tip', role: 'tooltip', id: `x-why-${c.id}` }, reason))
              : el('span', { class: `x-status ${tone}` }, el('i'), text),
            !blocked && reason && el('small', {}, reason),
            c.status === 'oauth' && el('button', { type: 'button', class: 'x-connect', onclick: () => {
              c.status = 'linked';
              drawMenu();
            } }, ic('plug', 14), 'Conectar')),
          el('span', { class: 'x-acts' },
            el('span', { class: 'x-slot' }, blocked && btn(`Reintentar la conexión con ${c.name}`, `x-ib ${c.busy ? 'busy' : ''}`, ic('retry', 14), () => {
              c.busy = true;
              drawMenu();
              setTimeout(() => {
                c.busy = false;
                c.status = 'ok';
                if (layer) drawMenu();
              }, 900);
            }, { disabled: c.busy })),
            el('span', { class: 'x-slot' }, btn(`Editar ${c.name}`, 'x-ib', ic('edit', 14), () => notice('Editar conexión', 'En el producto se abre el panel de edición de la conexión.', plus))),
            toggle(`Activar ${c.name}`, c.on, () => {
              c.on = !c.on;
              drawMenu();
            }, blocked, blocked ? reason : '')));
      };
      const item = (mark, label, onclick) =>
        el('button', { type: 'button', class: 'x-item', role: 'menuitem', onclick, disabled: full }, mark, label);

      const section = (key, mark, title, summary, body) => [
        el('button', { type: 'button', class: 'x-item x-sect', role: 'menuitem', 'data-sect': key, 'aria-expanded': String(!!open[key]), onclick: () => {
          open[key] = !open[key];
          drawMenu();
          place();
          menu.querySelector(`[data-sect='${key}']`).focus({ preventScroll: true });
        } }, ic(mark), el('span', { class: 'x-text' }, el('b', {}, title), el('small', {}, summary)), el('span', { class: 'x-chev' }, icon('chevron', 14))),
        open[key] && el('div', { class: 'x-body' }, body),
      ];

      menu.replaceChildren(
        el('div', { class: 'x-attach' },
          item(ic('clip'), 'Adjuntar archivos', () => {
            closeLayer();
            attach('Informe-demo-#.pdf');
          }),
          !isAgent() && item(ic('drive'), 'Añadir desde Google Drive', () => driveDialog())),
        el('div', { class: 'x-scroll' },
          ...section('tools', 'skills', 'Herramientas', toolsSummary(), [
            !tools.length && el('p', { class: 'x-empty' }, 'Este agente no tiene herramientas activas.'),
            ...groups.flatMap((g) => [el('p', { class: 'x-group' }, g), ...tools.filter((t) => t.group === g).map(toolRow)]),
          ].filter(Boolean)),
          ...(readOnly ? [] : section('conns', 'plug', 'Conexiones', connSummary(), [
            ...s.conns.map(connRow),
            el('button', { type: 'button', class: 'x-row x-new', onclick: () => notice('Nueva conexión', 'En el producto se abre el catálogo de conexiones.', plus) },
              el('span', { class: 'x-plate' }, ic('add', 15)), 'Nueva conexión'),
          ]))),
        el('p', { class: 'x-foot' }, readOnly ? 'El agente define estas herramientas; se usan automáticamente cuando hacen falta.'
          : 'El asistente usa automáticamente las herramientas activas cuando las necesita.'));
      menu.querySelector('.x-scroll').scrollTop = top;
      plus.title = plusLabel();
      plus.setAttribute('aria-label', plusLabel());
    };
    const place = () => {
      // Se abre desde el botón y sube lo necesario para no salirse de la pantalla.
      const c = canvas().getBoundingClientRect();
      const p = plus.getBoundingClientRect();
      const k = c.width / canvas().offsetWidth;
      menu.style.left = `${(p.left - c.left) / k}px`;
      menu.style.top = `${Math.max(16, Math.min((p.top - c.top) / k, canvas().offsetHeight - menu.offsetHeight - 16))}px`;
    };
    const openMenu = () => {
      open.tools = false;
      open.conns = false;
      openLayer('x-clear', menu, plus);
      drawMenu();
      place();
      menu.querySelector('button')?.focus({ preventScroll: true });
    };

    const dialog = (title, text, actions) =>
      el('div', { class: 'x-dialog', role: 'dialog', 'aria-label': title }, el('h2', {}, title), el('p', {}, text), el('div', {}, actions));
    const notice = (title, text, from) => {
      openLayer('x-dim', dialog(title, text, el('button', { type: 'button', class: 'x-primary', onclick: () => closeLayer() }, 'Entendido')), from);
      layer.querySelector('button').focus({ preventScroll: true });
    };
    const driveDialog = () => {
      openLayer('x-dim', dialog('Conecta Google Drive', 'Para añadir archivos desde Drive, primero conecta tu cuenta de Google Drive en Conectores.', [
        el('button', { type: 'button', class: 'x-plain', onclick: () => closeLayer() }, 'Cancelar'),
        el('button', { type: 'button', class: 'x-primary', onclick: () => {
          closeLayer();
          attach('Documento de Drive (demo #)');
        } }, 'Conectar Drive'),
      ]), plus);
      layer.querySelector('.x-primary').focus({ preventScroll: true });
    };

    /* ---------- Selector y modal ---------- */
    const selector = el('button', { type: 'button', class: 'x-selector', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', onclick: () => openPicker() });
    const drawSelector = () => {
      const c = current();
      const kind = isAgent() ? 'Agente' : 'Modelo';
      const mark = s.pick.kind === 'agent' ? agentAvatar(c, 16) : s.pick.kind === 'orchestrator' ? ic('orchestrator', 16) : logo(c.group, 16);
      selector.replaceChildren(mark, el('b', {}, c.name), el('small', {}, `· ${kind}`), icon('chevron', 12));
      selector.title = `${c.name} · ${kind}`;
      selector.setAttribute('aria-label', 'Cambiar agente o modelo');
    };

    const retitle = () => setTimeout(() => {
      const small = box.closest('.main')?.querySelector('.conv-head small');
      const c = current();
      if (small) small.textContent = isAgent() ? `Agente · ${c.name}` : `Modelo · ${c.name}`;
      const head = box.closest('.main')?.querySelector('.conv-icon');
      if (head) head.replaceChildren(s.pick.kind === 'agent' ? agentAvatar(c, 22) : s.pick.kind === 'orchestrator' ? ic('orchestrator', 18) : logo(c.group, 16));
    });
    const choose = (kind, id) => {
      const changed = s.pick.kind !== kind || s.pick.id !== id;
      s.pick = { kind, id };
      closeLayer();
      if (!changed) return;
      // Como en el producto: cambiar el contexto de una conversación con mensajes abre un chat nuevo.
      if (state.view === 'conversation' && box.closest('.main').querySelector('.thread > *')) {
        ctx.fresh = true;
        ctx.sent = [];
        ctx.rerender();
        return;
      }
      drawSelector();
      retitle();
    };

    const openPicker = () => {
      const ui = { tab: isAgent() ? 'agents' : 'models', q: '', fav: false, mine: false, provider: '', open: {} };
      const list = el('div', { class: 'x-list' });
      const filters = el('div', { class: 'x-filters' });
      const tabs = el('div', { class: 'x-tabs', role: 'tablist' });
      const foot = el('div', { class: 'x-mfoot', hidden: true });
      const match = (...texts) => texts.join(' ').toLowerCase().includes(ui.q.trim().toLowerCase());
      const star = (id, name) => {
        const on = s.favorites.has(id);
        return btn(on ? `Quitar ${name} de favoritos` : `Añadir ${name} a favoritos`, `x-star ${on ? 'on' : ''}`, ic('star', 14), () => {
          if (on) s.favorites.delete(id);
          else s.favorites.add(id);
          drawList();
        });
      };
      const row = (mark, title, meta, onclick, { isCurrent, tag, fav } = {}) =>
        el('div', { class: `x-opt ${isCurrent ? 'current' : ''}` },
          el('button', { type: 'button', onclick },
            mark,
            el('span', { class: 'x-text' },
              el('b', {}, title, tag && el('em', {}, tag), isCurrent && el('em', { class: 'now' }, 'Actual')),
              el('small', { class: 'one' }, meta))),
          fav || el('span'));
      const empty = (text, clear) =>
        el('div', { class: 'x-none' }, el('p', {}, text), clear && el('button', { type: 'button', onclick: clear }, 'Limpiar filtros'));
      const isPick = (kind, id) => s.pick.kind === kind && s.pick.id === id;

      const drawList = () => {
        const top = list.scrollTop;
        foot.hidden = true;
        if (ui.tab === 'agents') {
          const shown = AGENTS.filter((a) => match(a.name, a.desc) && (!ui.fav || s.favorites.has(a.id)) && (!ui.mine || a.mine))
            .sort((a, b) => isPick('agent', b.id) - isPick('agent', a.id) || s.favorites.has(b.id) - s.favorites.has(a.id) || a.name.localeCompare(b.name));
          filters.querySelector('.x-total').textContent = `${shown.length} agentes disponibles`;
          list.replaceChildren(...(shown.length
            ? shown.map((a) => row(agentAvatar(a, 40), a.name, a.desc, () => choose('agent', a.id), { isCurrent: isPick('agent', a.id), tag: a.tag, fav: star(a.id, a.name) }))
            : [empty(ui.q.trim() ? 'Sin resultados para tu búsqueda.' : 'Ningún agente coincide con los filtros seleccionados.')]));
        } else if (ui.tab === 'models') {
          const shown = MODELS.filter((m) => match(m.name, m.group) && (!ui.fav || s.favorites.has(m.id)) && (!ui.provider || m.group === ui.provider));
          const groups = [...new Set(shown.map((m) => m.group))];
          const activeGroup = s.pick.kind === 'model' ? current().group : 'OpenAI';
          list.replaceChildren(...(shown.length ? groups.map((g) => {
            const items = shown.filter((m) => m.group === g);
            const open = ui.q.trim() || ui.fav ? true : (ui.open[g] ?? (Boolean(ui.provider) || g === activeGroup));
            return el('div', { class: 'x-prov' },
              el('button', { type: 'button', class: 'x-gh', 'aria-expanded': String(open), onclick: () => {
                ui.open[g] = !open;
                drawList();
              } }, el('span', {}, g, el('i', {}, String(items.length))), icon('chevron', 16)),
              open && items.map((m) => row(el('span', { class: 'x-logo' }, logo(m.group, 20)), m.name, m.group, () => choose('model', m.id), { isCurrent: isPick('model', m.id), tag: m.reasoning && 'Razonamiento', fav: star(m.id, m.name) })));
          }) : [empty(ui.q.trim() ? 'Sin resultados.' : 'Ningún modelo coincide con los filtros seleccionados.', () => {
            ui.q = '';
            ui.fav = false;
            ui.provider = '';
            drawFilters();
            drawList();
          })]));
          foot.hidden = !shown.length;
          foot.replaceChildren(el('p', {}, `${shown.length} modelos disponibles`), el('p', {}, 'La disponibilidad depende de los permisos asignados a tu cuenta.'));
        } else {
          const shown = WORKFLOWS.filter((w) => match(w.name, w.desc) && (!ui.mine || w.mine));
          list.replaceChildren(...(shown.length
            ? shown.map((w) => row(el('span', { class: 'x-logo' }, ic('route', 20)), w.name, [w.from && `De ${w.from}`, w.desc].filter(Boolean).join(' · '),
              () => notice('Chat de workflow', 'En el producto se abre una conversación con este workflow.', selector)))
            : [empty('Sin resultados para tu búsqueda.')]));
        }
        list.scrollTop = top;
      };
      const chip = (label, key) =>
        el('button', { type: 'button', class: `x-chip ${ui[key] ? 'on' : ''}`, 'aria-pressed': String(ui[key]), onclick: () => {
          ui[key] = !ui[key];
          if (ui[key] && ui.tab === 'agents') ui[key === 'fav' ? 'mine' : 'fav'] = false;
          drawFilters();
          drawList();
        } }, label, ui[key] && ic('close', 14));
      const drawFilters = () => {
        const placeholder = ui.tab === 'models' ? 'Buscar modelo' : 'Buscar por nombre o descripción';
        const input = el('input', { type: 'search', placeholder, 'aria-label': placeholder });
        input.value = ui.q;
        input.addEventListener('input', () => {
          ui.q = input.value;
          drawList();
        });
        const provider = el('select', { 'aria-label': 'Proveedor' }, el('option', { value: '' }, 'Todos los proveedores'), [...new Set(MODELS.map((m) => m.group))].map((g) => el('option', { value: g }, g)));
        provider.value = ui.provider;
        provider.addEventListener('change', () => {
          ui.provider = provider.value;
          ui.open = {};
          drawList();
        });
        const bar = el('div', { class: 'x-bar' }, el('label', { class: 'x-search' }, ic('search', 18), input),
          ui.tab === 'agents' && [chip('Favoritos', 'fav'), chip('Mis agentes', 'mine'), el('span', { class: 'x-total' })],
          ui.tab === 'models' && [chip('Favoritos', 'fav'), provider],
          ui.tab === 'workflows' && chip('Mis workflows', 'mine'));
        filters.replaceChildren(...[ui.tab === 'agents' && [
          el('button', { type: 'button', class: `x-orch ${s.pick.kind === 'orchestrator' ? 'current' : ''}`, onclick: () => choose('orchestrator') },
            el('span', { class: 'x-orch-ic' }, ic('orchestrator', 22)),
            el('span', { class: 'x-text' },
              el('b', {}, 'Orquestador', s.pick.kind === 'orchestrator' && el('em', { class: 'now' }, 'Actual')),
              el('small', {}, 'Haz tu pregunta sin elegir agente. Pregunta a los agentes que saben del tema y te da una sola respuesta.'),
              el('small', {}, 'Solo usa agentes publicados, con descripción y que puedes usar.')),
            el('span', { class: 'x-stack' }, AGENTS.slice(0, 4).map((a) => agentAvatar(a, 26)))),
          el('p', { class: 'x-or' }, 'O habla con un agente'),
        ], bar].flat(2).filter(Boolean));
      };
      const drawTabs = () => {
        tabs.replaceChildren(...[['agents', 'Agentes', AGENTS.length], ['models', 'Modelos generales', MODELS.length], ['workflows', 'Workflows', WORKFLOWS.length]].map(([id, label, n]) =>
          el('button', { type: 'button', role: 'tab', 'aria-selected': String(ui.tab === id), onclick: () => {
            Object.assign(ui, { tab: id, q: '', fav: false, mine: false, provider: '' });
            list.scrollTop = 0;
            drawTabs();
            drawFilters();
            drawList();
          } }, label, el('i', {}, String(n)))));
      };

      openLayer('x-dim', el('div', { class: 'x-modal', role: 'dialog', 'aria-label': 'Cambiar agente o modelo' },
        el('div', { class: 'x-title' },
          el('div', {}, el('h2', {}, 'Cambiar agente o modelo'), el('p', {}, 'Elige el contexto que necesitas para comenzar una conversación.')),
          btn('Cerrar', 'x-closeb', ic('close', 18), () => closeLayer())),
        tabs, filters, list, foot), selector);
      drawTabs();
      drawFilters();
      drawList();
      layer.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
    };

    const box = el('div', { class: 'x815 x-composer' },
      files, area,
      el('div', { class: 'x-actions' }, plus, selector, el('span', { class: 'spacer' }), enhance, mic, send));
    drawSelector();
    drawFiles();
    plus.title = plusLabel();
    plus.setAttribute('aria-label', plusLabel());
    requestAnimationFrame(sync);
    if (state.view !== 'home') {
      retitle();
      return box;
    }
    // Inicio: las sugerencias siguen como hoy; quitarlas es otra propuesta.
    return el('div', { class: 'x815 x-home' }, box,
      el('div', { class: 'x-chips' }, CHIPS.map(([kind, label]) =>
        el('button', { type: 'button', onclick: () => {
          area.value = label;
          sync();
          area.focus({ preventScroll: true });
        } }, el('span', { class: `x-chip-ic ${kind}` }, kind === 'drive' ? ic('drive', 16) : null), label))));
  };
})();
