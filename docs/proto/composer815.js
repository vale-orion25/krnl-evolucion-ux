/* Composer propuesto (#815) para la sección «Composer». Escrito para esta presentación: no usa
   código del producto ni se conecta a ningún servicio. Los datos son ficticios. */
(() => {
  const svg = (body, w = 24, h = 24) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
  const ICONS = Object.fromEntries(Object.entries(window.KRNL_815_ICONS).map(([key, v]) => [key, svg(v.body, v.w, v.h)]));
  ICONS.openai = svg('<path fill="currentColor" d="M22.28 9.77a5.84 5.84 0 0 0-.5-4.8 6.05 6.05 0 0 0-6.51-2.9A5.84 5.84 0 0 0 10.87 0a6.05 6.05 0 0 0-5.77 4.19 5.84 5.84 0 0 0-3.9 2.84 6.05 6.05 0 0 0 .75 7.1 5.84 5.84 0 0 0 .5 4.8 6.05 6.05 0 0 0 6.51 2.9A5.84 5.84 0 0 0 13.13 24a6.05 6.05 0 0 0 5.77-4.19 5.84 5.84 0 0 0 3.9-2.84 6.05 6.05 0 0 0-.52-7.2zM13.13 22.5a4.52 4.52 0 0 1-2.9-1.05l.14-.08 4.82-2.78a.8.8 0 0 0 .4-.69v-6.8l2.04 1.17a.07.07 0 0 1 .04.06v5.62a4.55 4.55 0 0 1-4.54 4.55zM3.6 18.37a4.52 4.52 0 0 1-.54-3.05l.14.09 4.82 2.78a.8.8 0 0 0 .8 0l5.88-3.4v2.35a.07.07 0 0 1-.03.06L9.8 19.97a4.55 4.55 0 0 1-6.2-1.6zm-1.18-9.9a4.52 4.52 0 0 1 2.36-2l-.01.16v5.56a.8.8 0 0 0 .4.69l5.88 3.39-2.04 1.18a.07.07 0 0 1-.07 0L4.1 14.3a4.55 4.55 0 0 1-1.67-5.83zm16.77 3.9-5.88-3.4 2.04-1.17a.07.07 0 0 1 .07 0l4.84 2.79a4.55 4.55 0 0 1-.7 8.2v-5.72a.8.8 0 0 0-.37-.7zm2.03-3.07-.14-.09-4.82-2.78a.8.8 0 0 0-.8 0L9.58 9.83V7.48a.07.07 0 0 1 .03-.06l4.84-2.79a4.55 4.55 0 0 1 6.77 4.67zM8.57 12.84 6.53 11.67a.07.07 0 0 1-.04-.06V5.99a4.55 4.55 0 0 1 7.47-3.5l-.14.08-4.82 2.78a.8.8 0 0 0-.4.69l-.03 6.8zm1.1-2.4 2.62-1.51 2.62 1.5v3.02l-2.62 1.51-2.62-1.5V10.44z"/>');
  ICONS.anthropic = svg('<path fill="#C96842" d="M14.16 4h-4.32L3 20h4.22l1.32-3.56h6.92L16.78 20H21L14.16 4zm-4.5 9.44 2.34-6.3 2.34 6.3H9.66z"/>');
  ICONS.agent = svg('<defs><linearGradient id="x815-agent" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse"><stop style="stop-color:var(--brand,#d4009a)"/><stop offset="1" style="stop-color:#7635dc"/></linearGradient></defs><g fill="none" stroke="url(#x815-agent)" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="8" width="18" height="12" rx="4"/><path d="M12 8V5"/></g><g fill="url(#x815-agent)"><circle cx="9" cy="14" r="1.5"/><circle cx="15" cy="14" r="1.5"/><circle cx="12" cy="4" r="1.5"/></g>');

  // Datos ficticios: los mismos del entorno de demostración donde se aprobó el composer.
  const TINTS = [['#fce4e7', '#b23a57'], ['#eae3fa', '#6c42c6'], ['#dff3e6', '#1b8a5a'], ['#e1edfc', '#2563a8'], ['#fce9d2', '#b85c0f']];
  const BADGES = { draft: 'Borrador', qa: 'QA', pending: 'Pendiente' };
  const AGENTS = [
    { id: 101, name: 'Asistente de Soporte (demo)', desc: 'Responde preguntas frecuentes de soporte usando la base de conocimiento.', ic: 'headset', mine: true, state: '' },
    { id: 102, name: 'Analista de Ventas (demo)', desc: 'Agente en construcción para análisis de reportes comerciales.', ic: 'chart', mine: true, state: 'draft' },
    { id: 103, name: 'Onboarding RRHH (demo)', desc: 'Guía a nuevos colaboradores durante su primera semana.', ic: 'users', mine: true, state: 'pending' },
    { id: 104, name: 'Copiloto de Compras (demo)', desc: 'Compara cotizaciones de proveedores y resume condiciones comerciales.', ic: 'chart', mine: false, state: '' },
    { id: 105, name: 'Atención a Tiendas (demo)', desc: 'Orienta a locatarios sobre contratos, gastos comunes y horarios.', ic: 'headset', mine: false, state: '' },
    { id: 106, name: 'Redactor Legal (demo)', desc: 'Borradores de contratos y revisión de cláusulas con apoyo de plantillas.', ic: 'shield', mine: true, state: '' },
    { id: 107, name: 'Reportes Financieros (demo)', desc: 'Consolida cierres mensuales y explica variaciones.', ic: 'coin', mine: false, state: 'pending' },
    { id: 108, name: 'Clasificador de Tickets (demo)', desc: 'Prioriza y enruta tickets entrantes según urgencia.', ic: 'headset', mine: true, state: 'rejected' },
    { id: 109, name: 'Asistente de Capacitación (demo)', desc: 'Arma rutas de aprendizaje a partir del perfil del colaborador.', ic: 'robot', mine: false, state: 'draft' },
    { id: 120, name: 'Asesor de Garantías (demo)', desc: 'En evaluación con un grupo reducido antes de publicarse.', ic: 'robot', mine: true, state: 'qa' },
    { id: 110, name: 'Asistente de Licitaciones (demo)', desc: 'Analiza bases de licitación y prepara borradores de respuesta. Archivado tras el piloto.', ic: 'robot', mine: true, state: 'archived' },
    { id: 111, name: 'Monitor de Calidad de Datos (demo)', desc: 'Revisa cargas diarias y avisa cuando un indicador sale del rango esperado.', ic: 'data', mine: true, state: '' },
    { id: 112, name: 'Asistente de Arriendos (demo)', desc: 'Responde dudas de locatarios sobre contratos de arriendo y renovaciones.', ic: 'shield', mine: false, state: 'pending' },
    { id: 113, name: 'Mesa de Ayuda TI (demo)', desc: 'Primer nivel de soporte TI: accesos, VPN, impresoras y licencias.', ic: 'headset', mine: false, state: '' },
    { id: 114, name: 'Resumidor de Reuniones (demo)', desc: 'Convierte transcripciones en acuerdos, responsables y próximos pasos.', ic: 'brain', mine: false, state: 'draft' },
  ];
  const MODELS = [
    { id: 'gpt4o', name: 'GPT-4o (demo)', group: 'OpenAI Principal', mark: 'openai' },
    { id: 'gpt5', name: 'GPT-5 Pro (demo)', group: 'OpenAI Principal', mark: 'openai', reasoning: true },
    { id: 'gptmini', name: 'GPT-4o mini (demo)', group: 'OpenAI Principal', mark: 'openai' },
    { id: 'claude', name: 'Claude Sonnet (demo)', group: 'Anthropic Equipo', mark: 'anthropic', reasoning: true },
    { id: 'haiku', name: 'Claude Haiku (demo)', group: 'Anthropic Equipo', mark: 'anthropic' },
  ];
  const WORKFLOWS = [
    { id: 'wf1', name: 'Triage de tickets', desc: 'Clasifica y deriva tickets de soporte.', mine: true },
    { id: 'wf2', name: 'Resumen semanal de ventas', desc: 'Genera el resumen comercial de la semana.', from: 'Ana Prado' },
    { id: 'wf3', name: 'Alta de proveedores', desc: 'Valida y registra proveedores nuevos.', mine: true },
    { id: 'wf4', name: 'Alerta de métricas', desc: 'Avisa cuando una métrica cae bajo el umbral.', mine: true },
    { id: 'wf5', name: 'Encuesta de satisfacción', desc: 'Envía y consolida encuestas post-soporte.', mine: true },
    { id: 'wf6', name: 'Conciliación mensual', desc: 'Cruza facturas y pagos.', mine: true },
  ];
  const TOOLS = [
    { id: 'web', group: 'Buscar', name: 'Web Search', desc: 'Busca información actual en internet.', ic: 'search' },
    { id: 'past', group: 'Buscar', name: 'Buscar en chats pasados', desc: 'Busca en tus conversaciones anteriores.', ic: 'search' },
  ];
  const CONNECTIONS = [
    { id: 1, name: 'Zendesk (demo)', status: 'ok', on: true },
    { id: 2, name: 'Google Drive (demo)', status: 'fail', on: false },
    { id: 3, name: 'CRM interno (demo)', status: 'unknown', on: false, disabled: true },
  ];
  const STATUS = {
    ok: ['ok', 'OK'], fail: ['fail', 'Fallo'], unknown: ['none', 'Sin probar'],
    oauth: ['none', 'Sin conectar'], linked: ['ok', 'Conectado'],
  };
  const CHIPS = [['calendar', 'Resumen semanal de correos y eventos'], ['mail', 'Buscar en mis correos'], ['gcal', 'Resumen de mi calendario'], ['drive', 'Analizar un documento de Drive']];
  const IMPROVED = (text) => `Ayúdame con lo siguiente, en pasos claros y con un ejemplo: ${text}`;

  const fresh = () => ({
    pick: { kind: 'model', id: 'gpt4o' }, draft: '', files: [], tools: { web: true, past: false },
    conns: CONNECTIONS.map((c) => ({ ...c })), favorites: new Set(), seq: 0, drive: 'unlinked', fromDrive: new Set(),
  });

  window.KRNL_COMPOSER815 = (state, ctx, { el, icon, btn }) => {
    const s = (ctx.c815 = ctx.c815 || fresh());
    const ic = (name, size = 18) =>
      ICONS[name] ? el('span', { class: `ic ic-${name}`, style: `width:${size}px;height:${size}px`, html: ICONS[name] }) : icon(name, size);
    const current = () =>
      s.pick.kind === 'agent' ? AGENTS.find((a) => a.id === s.pick.id)
        : s.pick.kind === 'orchestrator' ? { name: 'Orquestador' } : MODELS.find((m) => m.id === s.pick.id);
    const isAgent = () => s.pick.kind !== 'model';
    const agentAvatar = (a, size) => {
      const [bg, fg] = TINTS[a.id % TINTS.length];
      return el('span', { class: 'x-av', style: `width:${size}px;height:${size}px;border-radius:${Math.round(size * 0.28)}px;background:${bg};color:${fg}` }, ic(a.ic, Math.round(size * 0.5)));
    };
    const logo = (mark, size) => ic(mark, size);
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
        el('span', { class: 'x-file' }, ic(s.fromDrive.has(name) ? 'drive' : 'clip', 14), name, btn(`Quitar ${name}`, 'x-x', ic('close', 12), () => {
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
    // El agente de la demo no tiene herramientas propias.
    const toolCount = () => (isAgent() ? 0 : Object.values(s.tools).filter(Boolean).length);
    const connCount = () => {
      const on = (status) => s.conns.filter((c) => c.on && status.includes(c.status)).length;
      return { active: on(['ok', 'linked', 'unknown']), pending: on(['oauth']), failed: s.conns.filter((c) => !c.disabled && c.status === 'fail').length };
    };
    const many = (n) => (n === 1 ? 'activa' : 'activas');
    const toolsSummary = () => (toolCount() ? `${toolCount()} ${many(toolCount())}` : isAgent() ? 'Ninguna disponible' : 'Ninguna activa');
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
      const tools = readOnly ? [] : TOOLS;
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
        const blocked = !c.disabled && c.status === 'fail';
        const reason = blocked ? 'Esta conexión falló su última prueba. Reintenta la conexión para usarla en el chat.'
          : c.disabled ? 'Esta conexión está deshabilitada. Habilítala para usarla en el chat.'
          : c.status === 'oauth' ? 'Conecta tu cuenta para usar sus herramientas en el chat.' : '';
        return el('div', { class: 'x-row' },
          el('span', { class: 'x-plate' }, ic(blocked ? 'warn' : 'plug', 15)),
          el('span', { class: 'x-text' },
            el('b', { class: 'one' }, c.name),
            blocked
              ? el('span', { class: 'x-tipwrap' },
                el('button', { type: 'button', class: `x-status x-why ${tone}`, 'aria-label': `Fallo de conectividad · ${c.name}`, 'aria-describedby': `x-why-${c.id}`,
                  onclick: (e) => e.currentTarget.focus() }, el('i'), text, ic('info', 13)),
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
            }, blocked || c.disabled, blocked || c.disabled ? reason : '')));
      };
      const item = (mark, label, onclick) =>
        el('button', { type: 'button', class: 'x-item', role: 'menuitem', onclick, disabled: full }, mark, label);

      const section = (key, mark, title, summary, body) => [
        el('button', { type: 'button', class: 'x-item x-sect', role: 'menuitem', 'data-sect': key, 'aria-expanded': String(!!open[key]), onclick: () => {
          open[key] = !open[key];
          drawMenu();
          place();
          menu.querySelector(`[data-sect='${key}']`).focus({ preventScroll: true });
        } }, ic(mark), el('span', { class: 'x-text' }, el('b', {}, title), el('small', {}, summary)), el('span', { class: 'x-chev' }, ic(open[key] ? 'down' : 'right', 16))),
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
          ...section('tools', 'wrench', 'Herramientas', toolsSummary(), [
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
      if (s.drive === 'linked') {
        const pick = (name) => el('button', { type: 'button', class: 'x-plain', onclick: () => {
          closeLayer();
          s.fromDrive.add(name);
          attach(name);
        } }, ic('drive', 16), name);
        openLayer('x-dim', dialog('Selector de Google Drive', 'Representación: en el producto se abre aquí el selector de Google con tus archivos.', [
          pick('Plan de trabajo (demo).gdoc'),
          pick('Presupuesto (demo).xlsx'),
          el('button', { type: 'button', class: 'x-plain', onclick: () => closeLayer() }, 'Cancelar'),
        ]), plus);
        layer.querySelector('.x-dialog').classList.add('x-picker');
      } else {
        openLayer('x-dim', dialog('Conecta Google Drive', 'Para añadir archivos desde Drive, primero conecta tu cuenta de Google Drive en Conectores.', [
          el('button', { type: 'button', class: 'x-plain', onclick: () => closeLayer() }, 'Cancelar'),
          el('button', { type: 'button', class: 'x-primary', onclick: () =>
            notice('Conectores', 'En el producto se abre Conectores, en la tarjeta de Google Drive, para vincular la cuenta.', plus) }, 'Conectar Drive'),
        ]), plus);
      }
      layer.querySelector('.x-dialog button').focus({ preventScroll: true });
    };

    /* ---------- Selector y modal ---------- */
    const selector = el('button', { type: 'button', class: 'x-selector', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', onclick: () => openPicker() });
    const drawSelector = () => {
      const c = current();
      plus.hidden = s.pick.kind === 'orchestrator';
      const kind = isAgent() ? 'Agente' : 'Modelo';
      const mark = s.pick.kind === 'agent' ? agentAvatar(c, 16) : s.pick.kind === 'orchestrator' ? ic('agent', 16) : logo(c.mark, 16);
      selector.replaceChildren(mark, el('b', {}, c.name), el('small', {}, `· ${kind}`), ic('chevron', 12));
      selector.title = `${c.name} · ${kind}`;
      selector.setAttribute('aria-label', 'Cambiar agente o modelo');
    };

    const retitle = () => setTimeout(() => {
      const small = box.closest('.main')?.querySelector('.conv-head small');
      const c = current();
      if (small) small.textContent = isAgent() ? `Agente · ${c.name}` : `Modelo · ${c.name}`;
      const head = box.closest('.main')?.querySelector('.conv-icon');
      if (head) head.replaceChildren(s.pick.kind === 'agent' ? agentAvatar(c, 22) : s.pick.kind === 'orchestrator' ? ic('agent', 18) : logo(c.mark, 16));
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
        return btn(on ? `Quitar ${name} de favoritos` : `Añadir ${name} a favoritos`, `x-star ${on ? 'on' : ''}`, ic(on ? 'star' : 'starLine', 16), () => {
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
              el('b', {}, title, tag && el('em', { class: `s-${tag.toLowerCase()}` }, tag), isCurrent && el('em', { class: 'now' }, 'Actual')),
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
            ? shown.map((a) => row(agentAvatar(a, 40), a.name, a.desc, () => choose('agent', a.id), { isCurrent: isPick('agent', a.id), tag: BADGES[a.state], fav: star(a.id, a.name) }))
            : [empty(ui.q.trim() ? 'Sin resultados para tu búsqueda.' : 'Ningún agente coincide con los filtros seleccionados.')]));
        } else if (ui.tab === 'models') {
          const shown = MODELS.filter((m) => match(m.name, m.group) && (!ui.fav || s.favorites.has(m.id)) && (!ui.provider || m.group === ui.provider));
          const groups = [...new Set(shown.map((m) => m.group))];
          const activeGroup = s.pick.kind === 'model' ? current().group : MODELS[0].group;
          list.replaceChildren(...(shown.length ? groups.map((g) => {
            const items = shown.filter((m) => m.group === g);
            const open = ui.q.trim() || ui.fav ? true : (ui.open[g] ?? (Boolean(ui.provider) || g === activeGroup));
            return el('div', { class: 'x-prov' },
              el('button', { type: 'button', class: 'x-gh', 'aria-expanded': String(open), onclick: () => {
                ui.open[g] = !open;
                drawList();
              } }, el('span', {}, g, el('i', {}, String(items.length))), ic('chevron', 16)),
              open && items.map((m) => row(el('span', { class: 'x-logo' }, logo(m.mark, 20)), m.name, m.group, () => choose('model', m.id), { isCurrent: isPick('model', m.id), tag: m.reasoning && 'Razonamiento', fav: star(m.id, m.name) })));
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
            ? shown.map((w) => row(el('span', { class: 'x-logo' }, ic('orchestrator', 20)), w.name, [w.from && `De ${w.from}`, w.desc].filter(Boolean).join(' · '),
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
    const scenario = el('div', { class: 'x-scen', role: 'group', 'aria-label': 'Escenario de demostración: cuenta de Google Drive' });
    const drawScenario = () => scenario.replaceChildren(
      el('span', {}, 'Escenario demo · Google Drive'),
      ...[['unlinked', 'Sin vincular'], ['linked', 'Vinculado']].map(([id, label]) =>
        el('button', { type: 'button', 'data-drive': id, 'aria-pressed': String(s.drive === id), onclick: () => {
          s.drive = id;
          drawScenario();
          scenario.querySelector(`[data-drive='${id}']`).focus({ preventScroll: true });
        } }, label)));
    drawScenario();
    box.append(scenario);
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
