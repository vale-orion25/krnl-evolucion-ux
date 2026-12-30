/* Contenido de la presentación. Las imágenes son capturas de la demo, con datos ficticios. */
const shot = (name, alt) => ({ src: `assets/${name}.jpg`, alt });
/* «Antes» es una captura; «Después» es un prototipo que se puede usar. */
const live = (capture, caption, proto) => ({ type: 'live', before: capture && shot(capture, `Antes: ${caption}`), beforeCaption: caption, ...proto });
const pick = (label, key, options) => ({ label, key, options: options.map(([value, text]) => ({ value, label: text })) });
window.SHOWCASE_CONTENT = [
  {
    id: 'chat',
    tab: 'Chat y respuestas',
    title: 'Legibilidad de las respuestas',
    problem: 'Las respuestas largas costaban de leer: títulos desproporcionados, listas sin viñetas y mucho espacio ocupado por elementos secundarios.',
    blocks: [live('chat-antes-light', 'Jerarquía irregular y listas sin viñetas', {
      initial: {}, hint: 'Desplázate por la respuesta, usa el menú «+» o escribe un mensaje.',
    })],
    changes: ['Títulos, listas y tablas con una jerarquía clara', 'La respuesta, la cabecera y la caja de escritura alineadas', 'Las acciones quedan fuera de la respuesta'],
    value: 'La respuesta es el producto. Si se entiende rápido, la persona decide antes y confía más en lo que lee.',
  },
  {
    id: 'navegacion',
    tab: 'Navegación del chat',
    title: 'Navegación en el Chat',
    problem: 'Al conversar había dos menús a la vez y la barra superior ocupaba alto de lectura. El cambio es exclusivo del Chat, en pantallas grandes.',
    blocks: [
      live('nav-antes-conversacion', 'Menú superior y menú lateral', {
        initial: { nav: 'integrated', atEnd: true },
        controls: [
          pick('Pantalla', 'view', [['home', 'Inicio'], ['conversation', 'Conversación']]),
          pick('Navegación', 'nav', [['integrated', 'Integrada'], ['classic', 'Clásica']]),
          { ...pick('Apertura del menú', 'opening', [['manual', 'Manual'], ['hover', 'Al pasar el cursor']]), when: { nav: 'integrated' } },
        ],
        hint: 'Abre y cierra el menú con su ícono. Si eliges «Al pasar el cursor», también se despliega al acercarte.',
      }),
    ],
    changes: ['Solo en el Chat, los accesos superiores pasan al menú lateral', 'Dashboard, Workspace, Administración, Mi cuenta, Buscar, Kerns, Canvas, Tareas y flujos se navegan como siempre', 'Quien prefiera la navegación clásica la conserva también en el Chat'],
    value: 'Se gana espacio donde más se lee y escribe, sin obligar a nadie a cambiar de hábito ni a reaprender el resto de KRNL.',
  },
  {
    id: 'composer',
    tab: 'Composer',
    title: 'Simplificación del composer',
    problem: 'La caja de escritura reunía demasiados controles que competían con el mensaje.',
    blocks: [live('inicio-antes', 'Varios controles compiten con el mensaje', {
      initial: { view: 'home', v815: true }, controls: [pick('Pantalla', 'view', [['home', 'Inicio'], ['conversation', 'Conversación']])],
      hint: 'Escribe varias líneas (Mayús + Enter), abre «+» y el selector de agente o modelo, adjunta y envía. Elige un agente para ver el menú en modo agente.',
    })],
    changes: ['Un botón «+» reúne adjuntos, herramientas y conexiones', 'El agente o modelo se muestra en una sola línea', 'La caja crece a medida que se escribe'],
    value: 'Menos opciones a la vista significa menos dudas. Todo sigue disponible, pero aparece cuando se necesita.',
  },
  {
    id: 'inicio',
    tab: 'Inicio sin chips',
    title: 'Pantalla de inicio sin sugerencias',
    problem: 'Las sugerencias bajo la caja de escritura distraían de lo principal: hacer la propia pregunta.',
    blocks: [live('inicio-antes', 'Sugerencias bajo la caja de escritura', {
      initial: { view: 'home', current: true },
      hint: 'Único cambio: se quitan las sugerencias. La caja de escritura y el menú lateral siguen como hoy.',
    })],
    changes: ['Sin sugerencias bajo la caja de escritura', 'Saludo, título y caja quedan centrados', 'La caja de escritura y el menú lateral no cambian'],
    value: 'El primer segundo en el producto queda claro: aquí se pregunta.',
  },
  {
    id: 'apariencia',
    tab: 'Apariencia, cromática y accesibilidad',
    title: 'Apariencia, cromática y accesibilidad',
    problem: 'Las opciones visuales eran listas desplegables dentro de Preferencias, sin forma de anticipar el efecto.',
    blocks: [live(null, '', {
      initial: { screen: 'appearance', identity: 'krnl' }, scrollTo: 'Personalización de colores',
      hint: 'Cambia entre KRNL y SalfaCorp, prueba las paletas y las burbujas: se reflejan en la vista previa. «Guardar cambios» las aplica; «Cancelar» las descarta.',
    })],
    changes: ['Una sección propia para la apariencia', 'La vista previa muestra el chat tal como quedará', 'Los cambios se aplican solo al guardar'],
    value: 'Probar deja de ser un riesgo. La persona decide con lo que ve, no con lo que imagina.',
  },
  {
    id: 'burbujas',
    tab: 'Color de burbujas',
    title: 'Color de los mensajes propios',
    problem: 'El color de los mensajes propios era fijo e intenso, y competía con la respuesta.',
    blocks: [live(null, '', {
      initial: { screen: 'appearance', identity: 'krnl' }, scrollTo: 'Color de tus burbujas',
      hint: 'Elige uno de los seis colores y cambia de identidad en la misma tarjeta. «Guardar cambios» lo aplica, «Cancelar» lo descarta y «Restablecer» vuelve al corporativo.',
    })],
    changes: ['Seis opciones que siguen la identidad', 'Independiente de la paleta de la interfaz', 'Texto neutro y legible'],
    value: 'Una personalización pequeña hace que la herramienta se sienta propia, sin dejar que se vuelva ilegible.',
  },
];

/* Explicación breve de cada iniciativa (columna izquierda). */
const EXPLAIN = {
  chat: {"problem": "Las respuestas largas cuestan de leer: títulos desproporcionados, listas sin viñetas y acciones que compiten con el texto.", "changes": ["Jerarquía clara en títulos, listas y tablas", "Cabecera, respuesta y caja de escritura alineadas", "Acciones fuera de la respuesta"], "gain": "Encuentra lo importante más rápido.", "note": null},
  composer: {"problem": "La caja de escritura muestra muchos controles a la vez, que compiten con el mensaje.", "changes": ["Un botón «+» con adjuntos y Drive a la vista, y Herramientas y Conexiones en secciones plegables que dicen cuántas están activas", "Agente o modelo en una sola línea", "Agentes, modelos y workflows con el mismo diseño, en una ventana de tamaño fijo", "La caja crece mientras se escribe"], "gain": "Escribe con menos distracciones, sin perder opciones.", "note": null},
  inicio: {"problem": "Las sugerencias bajo la caja distraen de lo principal: hacer la propia pregunta.", "changes": ["Sin sugerencias bajo la caja", "Caja de escritura y menú lateral como hoy"], "gain": "Sabe de inmediato qué hacer.", "note": "Propuesta futura de navegación, fuera del PR #817: abrir y cerrar el menú lateral automáticamente, como preferencia opcional y desactivada por defecto."},
  navegacion: {"problem": "Los elementos de navegación reducen el espacio disponible para leer las conversaciones.", "solution": "Mantener la navegación clásica como predeterminada y ofrecer en el Chat una navegación integrada opcional, con apertura manual o, si la persona lo elige, automática.", "gain": "Cada persona puede elegir cómo navegar y aprovechar mejor el espacio de lectura.", "note": "La navegación integrada aplica a todo el Chat, incluido su inicio. Los demás módulos conservan su navegación actual. La elección se guarda en este navegador. Solo en computador."},
  apariencia: {"problem": "Las opciones visuales no muestran su efecto antes de aplicarlas, y las paletas genéricas no respetan la identidad de cada empresa.", "improvements": [["Identidad corporativa", "Logo y colores de la organización, solo en lectura, y tres paletas derivadas de ellos: Predeterminada, Suave y Pastel."], ["Una sola tarjeta", "«Personalización de colores» reúne la paleta de la interfaz y el color de las burbujas, que se eligen por separado."], ["Opciones conocidas", "Tema (Claro, Oscuro y Sistema), Estilo del menú (Integrado y Contrastado) y Contraste (Normal y Alto, en tema claro) se conservan."], ["Tras el feedback del equipo", "Se retiran las paletas genéricas y las opciones «Diferenciado» y «Reforzado»."], ["Navegación del chat", "Clásica (predeterminada) o Integrada, en el Chat. Con Integrada se elige cómo abrir el menú: Manual o Automático. Es un alcance aparte (#844) y todavía no tiene PR."], ["Vista previa ampliada", "«Ampliar» abre un modal. En tableta y móvil usa el tamaño de la pantalla."]], "gain": "Personaliza KRNL sin perder la identidad de su empresa y ve el resultado antes de decidir.", "note": "La paleta y el color de burbuja se guardan solo en este navegador. El PR enlazado está en borrador y corresponde a Apariencia (#838); no incluye la navegación del chat (#844).", "extras": [["Carga sin destello", "El tema elegido se aplica desde el primer instante."], ["Página sin rebote", "Con ratón o trackpad se detiene al llegar al final. En el teléfono no cambia. Candidato a revisión técnica.", 832], ["Tematización de marca", "En Administración: Cancelar, aviso de cambios sin guardar y explicación sobre logos y favicon. Sin demostración aquí; en borrador.", 843]]},
  burbujas: {"problem": "El color de los mensajes propios es fijo e intenso y no sigue la identidad de cada empresa.", "changes": ["Cinco tonos derivados del color corporativo y un gris neutro", "«Corporativo» de inicio y «Restablecer»", "El texto se mantiene legible y se refuerza con «Alto»"], "gain": "Distingue sus mensajes con un color propio de su empresa.", "note": "El color se guarda solo en el navegador. Las seis opciones reemplazan al selector libre de colores."},
};
/* Fundamento de la decisión de alcance (issue #844). */
EXPLAIN.navegacion.rationale = {
  title: 'Consistencia no significa uniformidad absoluta',
  text: [
    'La navegación integrada se propone solo para el Chat. Allí la tarea es leer y conversar, y sin la barra superior queda más alto para hacerlo. Dashboard, Workspace, Agentes, Kerns, Administración y Mi cuenta conservan su estructura habitual.',
    'Ser consistente es que las mismas palabras y acciones signifiquen lo mismo en todo KRNL. No obliga a que todas las pantallas se compongan igual.',
  ],
  lead: 'Así aplicamos a KRNL tres heurísticas de Nielsen. Es nuestra interpretación, no una cita textual.',
  heuristics: [
    ['3. Control y libertad del usuario', 'La navegación clásica viene por defecto. La integrada se elige en Apariencia, se puede revertir cuando se quiera y deja decidir cómo abrir el menú.'],
    ['4. Consistencia y estándares', 'Los accesos conservan sus nombres, destinos y permisos. Fuera del Chat, nada cambia de lugar.'],
    ['7. Flexibilidad y eficiencia de uso', 'Quien pasa tiempo conversando puede ganar espacio. La apertura automática al pasar el cursor es un atajo opcional; en pantallas táctiles se usa el ícono.'],
  ],
  cost: ['El costo que reconocemos', 'Con la navegación integrada, el menú está al costado en el Chat y arriba en los demás módulos. Al cambiar de módulo, una persona puede necesitar un momento para ubicarse. Queremos comprobarlo con usuarios.'],
  sources: [
    ['10 heurísticas de usabilidad', 'https://www.nngroup.com/articles/ten-usability-heuristics/'],
    ['Consistencia y estándares', 'https://www.nngroup.com/articles/consistency-and-standards/'],
    ['Flexibilidad y eficiencia de uso', 'https://www.nngroup.com/articles/flexibility-efficiency-heuristic/'],
  ],
};
const PRS = { chat: [813], composer: [815], inicio: [817], apariencia: [839], burbujas: [839] };
window.SHOWCASE_CONTENT.forEach((item) => (item.prs = PRS[item.id] || []));

/* Nombre de cada PR, sin el prefijo de GitHub (feat(ux), fix(ux)). */
window.SHOWCASE_TITLES = {
  813: 'Mejoras visuales del chat y sus respuestas',
  815: 'Rediseño del composer',
  817: 'Simplificación de la pantalla de inicio del chat',
  832: 'Corrección del rebote vertical',
  839: 'Apariencia y personalización de colores',
  843: 'Mejoras en la tematización de marca',
};

/* Clasificación de cada PR. Todos siguen en borrador. */
window.SHOWCASE_STATUS = [
  { id: 'revision', label: 'Candidato a revisión técnica', detail: 'después de sus validaciones', prs: [813, 815, 817, 832] },
  { id: 'evolucion', label: 'En borrador', detail: 'se continúa trabajando', prs: [839, 843] },
  { id: 'sin-pr', label: 'Sin PR', detail: 'pendiente de evolución', prs: [], items: ['Navegación del chat'] },
];
window.SHOWCASE_CONTENT.forEach((item) => Object.assign(item, EXPLAIN[item.id]));
