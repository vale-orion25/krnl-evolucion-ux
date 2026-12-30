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
    title: 'Navegación en conversaciones',
    problem: 'Al conversar había dos menús a la vez y la barra superior ocupaba alto de lectura. El cambio es exclusivo de las conversaciones abiertas, en pantallas grandes.',
    blocks: [
      live('nav-antes-conversacion', 'Menú superior y menú lateral', {
        initial: { nav: 'integrated', atEnd: true },
        controls: [
          pick('Pantalla', 'view', [['home', 'Inicio'], ['conversation', 'Conversación']]),
          pick('Navegación', 'nav', [['integrated', 'Integrada'], ['classic', 'Clásica']]),
          { ...pick('Apertura del menú', 'opening', [['manual', 'Manual'], ['hover', 'Al pasar el cursor']]), when: { nav: 'integrated', view: 'conversation' } },
        ],
        hint: 'El inicio conserva la navegación clásica. En una conversación, con Integrada, el menú se abre con su ícono o, si lo eliges, al pasar el cursor.',
      }),
    ],
    changes: ['Solo con una conversación abierta, los accesos superiores pasan al menú lateral', 'El inicio del Chat, Dashboard, Workspace, Administración, Mi cuenta, Buscar, Kerns, Canvas, Tareas y flujos se navegan como siempre', 'Quien prefiera la navegación clásica la conserva también en sus conversaciones'],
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
      initial: { screen: 'appearance', identity: 'krnl' },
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
  navegacion: {"problem": "La navegación actual responde a la exploración y gestión de KRNL. Dentro de una conversación la tarea cambia: leer, analizar respuestas e interactuar con la IA, aprovechando mejor el espacio.", "solution": "Una navegación integrada, solo dentro de las conversaciones abiertas. La clásica sigue predeterminada en toda la plataforma y la experiencia se activa o desactiva desde Apariencia, sin perder funcionalidades.", "gain": "Más espacio de lectura y concentración, respetando los hábitos, preferencias y autonomía de cada persona.", "note": "La elección se guarda en este navegador. Solo en computador."},
  apariencia: {"problem": "Las opciones visuales no muestran su efecto antes de aplicarlas, y las paletas genéricas no respetan la identidad de cada empresa.", "improvements": [["Identidad corporativa", "Logo y colores de la organización, solo en lectura, y tres paletas derivadas de ellos: Predeterminada, Suave y Pastel."], ["Una sola tarjeta", "«Personalización de colores» reúne la paleta de la interfaz y el color de las burbujas, que se eligen por separado."], ["Opciones conocidas", "Tema (Claro, Oscuro y Sistema), Estilo del menú (Integrado y Contrastado) y Contraste (Normal y Alto, en tema claro) se conservan."], ["Tras el feedback del equipo", "Se retiran las paletas genéricas y las opciones «Diferenciado» y «Reforzado»."], ["Navegación del chat", "Clásica (predeterminada) o Integrada, solo en conversaciones abiertas. Con Integrada se elige cómo abrir el menú: Manual o Automático. Es un alcance aparte (#844) y todavía no tiene PR."], ["Vista previa ampliada", "«Ampliar» abre un modal. En tableta y móvil usa el tamaño de la pantalla."]], "gain": "Personaliza KRNL sin perder la identidad de su empresa y ve el resultado antes de decidir.", "note": "La paleta y el color de burbuja se guardan solo en este navegador. El PR enlazado está en borrador y corresponde a Apariencia (#838); no incluye la navegación del chat (#844).", "extras": [["Carga sin destello", "El tema elegido se aplica desde el primer instante."], ["Página sin rebote", "Con ratón o trackpad se detiene al llegar al final. En el teléfono no cambia. Candidato a revisión técnica.", 832]]},
  burbujas: {"problem": "El color de los mensajes propios es fijo e intenso y no sigue la identidad de cada empresa.", "changes": ["Cinco tonos derivados del color corporativo y un gris neutro", "«Corporativo» de inicio y «Restablecer»", "El texto se mantiene legible y se refuerza con «Alto»"], "gain": "Distingue sus mensajes con un color propio de su empresa.", "note": "El color se guarda solo en el navegador. Las seis opciones reemplazan al selector libre de colores."},
};
/* Nota «Fundamento de usabilidad» de cada iniciativa. */
EXPLAIN.navegacion.insight = {"title": "¿Por qué solamente en las conversaciones?", "paragraphs": ["La consistencia no implica que todas las pantallas tengan una distribución idéntica.", "En el inicio del Chat, Dashboard, Workspace, Agentes y Administración se explora, navega y gestiona. En una conversación, la prioridad es leer, analizar e interactuar con la IA.", "Cambiar toda la plataforma solo por uniformidad visual intervendría módulos donde no se ha identificado esa necesidad, con más esfuerzo de adaptación y riesgo de regresiones. Es una optimización contextual de alcance controlado, no un rediseño global."], "principles": [["Diseño centrado en la tarea", "la interfaz se adapta a la actividad principal de cada contexto."], ["Heurística 3, control y libertad", "se puede activar, desactivar y revertir cuando se quiera."], ["Heurística 4, consistencia y estándares", "se mantienen accesos, significados y funciones; cambia su distribución según el contexto."], ["Heurística 7, flexibilidad y eficiencia", "hay alternativas según las preferencias y necesidades de cada persona."]], "conclusion": "Una experiencia opcional, contextual y reversible. El usuario decide, no la plataforma.", "disclaimer": "Es nuestra aplicación de estos principios a KRNL: no son citas textuales ni resultados de pruebas con usuarios.", "sources": [["10 heurísticas de usabilidad", "https://www.nngroup.com/articles/ten-usability-heuristics/"]]};
EXPLAIN.apariencia.insight = {"text": "Ver el resultado antes de guardar permite elegir sin miedo a dejar la interfaz peor que antes.", "heuristics": [["1", "Visibilidad del estado del sistema", "La vista previa muestra cada cambio al momento, antes de guardarlo."], ["3", "Control y libertad del usuario", "«Cancelar» descarta, «Restablecer» vuelve al color corporativo y nada se aplica sin guardar."], ["7", "Flexibilidad y eficiencia de uso", "Cada persona ajusta tema, colores y navegación a su forma de trabajar."], ["8", "Diseño estético y minimalista", "Los colores se reúnen en una sola tarjeta y se retiran opciones redundantes."]], "pending": "Que las personas encuentren antes lo que buscan, elijan con menos intentos y lean cómodas con su paleta.", "sources": [["Las 10 heurísticas", "https://www.nngroup.com/articles/ten-usability-heuristics/"]]};
const PRS = { chat: [813], composer: [815], inicio: [817], apariencia: [839], burbujas: [839], navegacion: [845] };
window.SHOWCASE_CONTENT.forEach((item) => (item.prs = PRS[item.id] || []));

/* Nombre de cada PR, sin el prefijo de GitHub (feat(ux), fix(ux)). */
window.SHOWCASE_TITLES = {
  813: 'Mejoras visuales del chat y sus respuestas',
  815: 'Rediseño del composer',
  817: 'Simplificación de la pantalla de inicio del chat',
  832: 'Corrección del rebote vertical',
  839: 'Apariencia y personalización de colores',
  845: 'Navegación integrada opcional en conversaciones',
};

/* Clasificación de cada PR. Todos siguen en borrador. */
window.SHOWCASE_STATUS = [
  { id: 'revision', label: 'Candidato a revisión técnica', detail: 'después de sus validaciones', prs: [813, 815, 817, 832] },
  { id: 'evolucion', label: 'En borrador', detail: 'se continúa trabajando', prs: [839, 845] },
];
window.SHOWCASE_CONTENT.forEach((item) => Object.assign(item, EXPLAIN[item.id]));

/* Orden del menú de la presentación (no cambia el orden de integración de los PR). */
window.SHOWCASE_CONTENT.sort((a, b) => {
  const order = ['navegacion', 'apariencia', 'burbujas', 'chat', 'composer', 'inicio'];
  return order.indexOf(a.id) - order.indexOf(b.id);
});

/* Apariencia: texto aprobado. */
Object.assign(window.SHOWCASE_CONTENT.find((d) => d.id === 'apariencia'), {
  story: {
    title: 'Un espacio de trabajo que se adapta a ti.',
    lead: 'KRNL nos acompaña durante la jornada laboral. Queremos que las personas no solo puedan trabajar en él, sino que también se sientan cómodas haciéndolo.',
    problem: 'Cada persona tiene distintas preferencias visuales, necesidades y formas de trabajar.',
    solution: 'Evolucionar la experiencia de Apariencia, entregando mayor libertad de personalización sin perder la identidad corporativa.',
    benefits: ['Mayor comodidad visual.', 'Sentido de pertenencia.', 'Una experiencia más inclusiva.', 'Personalización sin perder identidad.'],
    closing: 'No queremos que las personas se adapten a KRNL. Queremos que KRNL también se adapte a ellas.',
  },
  insight: {
    paragraphs: ['Personalizar da confianza cuando se ve antes y se puede deshacer.'],
    principles: [
      ['Visibilidad del estado (Nielsen 1)', 'la vista previa muestra el cambio antes de guardar.'],
      ['Control y libertad (Nielsen 3)', '«Cancelar» y «Restablecer» permiten volver atrás.'],
      ['Flexibilidad de uso (Nielsen 7)', 'cada persona ajusta KRNL a su forma de trabajar.'],
      ['Contraste del texto (WCAG 2.2, 1.4.3)', 'guía el diseño de los colores.'],
    ],
    sources: [
      ['Las 10 heurísticas (Nielsen Norman Group)', 'https://www.nngroup.com/articles/ten-usability-heuristics/'],
      ['WCAG 2.2 (W3C)', 'https://www.w3.org/TR/WCAG22/'],
    ],
    sourcesLabel: 'Fuentes en inglés:',
  },
  evidence: [
    ['1.4.3 Contraste mínimo (AA)', 'texto calculado en 960 combinaciones; el caso más justo, 4,61:1.'],
    ['1.4.1 Uso del color (A)', 'la opción elegida lleva marca, no solo color.'],
    ['2.1.1 Teclado y 2.4.3 Orden del foco (A)', 'comprobados en pruebas simuladas.'],
    ['1.4.11 Contraste no textual (AA)', 'pendiente de evaluar.'],
    ['Por validar', 'lector de pantalla, dispositivos reales y pruebas con usuarios. No es una certificación de accesibilidad.'],
  ],
});

/* Navegación del chat: texto aprobado, con la misma presentación que Apariencia. */
Object.assign(window.SHOWCASE_CONTENT.find((d) => d.id === 'navegacion'), {
  story: {
    title: 'Más espacio para lo que realmente importa.',
    lead: 'Cuando conversamos con KRNL, nuestro foco está en las respuestas, el análisis de información y la creación de contenido. La interfaz debe acompañar esa experiencia, sin competir por nuestra atención.',
    problem: 'Durante una conversación, la navegación ocupa espacio que podría destinarse a la lectura y al trabajo con las respuestas de la IA.',
    solution: 'Incorporar una navegación integrada y opcional, exclusivamente dentro de las conversaciones, que permita aprovechar mejor el espacio sin perder el acceso a las funcionalidades existentes.',
    why: {
      title: '¿Por qué solo dentro de las conversaciones?',
      text: [
        'En Dashboard, Workspace y Administración, la navegación permite explorar y gestionar distintos módulos.',
        'Dentro de una conversación, la prioridad es leer, analizar y trabajar con la IA. Por eso tiene sentido recuperar espacio en ese contexto, sin modificar innecesariamente el resto de KRNL.',
      ],
      strong: 'La navegación clásica se mantiene por defecto.',
      after: 'Cada usuario decide si quiere activar o desactivar la experiencia integrada desde Apariencia.',
    },
    benefits: ['Mayor espacio para las respuestas.', 'Menos distracciones y mayor foco.', 'Una experiencia de lectura más cómoda.', 'Libertad para elegir cómo navegar.'],
    closing: 'La navegación debe estar disponible cuando la necesitamos, no ocupar el espacio de lo que estamos haciendo.',
  },
  insight: {
    paragraphs: ['Nuestra interpretación de las heurísticas de Nielsen:'],
    principles: [
      ['Control y libertad (Nielsen 3)', 'se activa o se revierte cuando se quiera.'],
      ['Consistencia y estándares (Nielsen 4)', 'mismos accesos y funciones, con otra distribución.'],
      ['Flexibilidad y eficiencia (Nielsen 7)', 'cada persona elige cómo navegar.'],
    ],
    sources: [['Las 10 heurísticas (Nielsen Norman Group)', 'https://www.nngroup.com/articles/ten-usability-heuristics/']],
    sourcesLabel: 'Fuente original en inglés:',
  },
  evidence: [
    ['Pruebas automatizadas', '16.776 pasan; 1 falla de forma intermitente en el visor de PDF, que esta propuesta no toca.'],
    ['Carga inicial', '659,9 KB comprimidos.'],
    ['Revisión visual local', 'escritorio, tableta simulada, móvil y modo oscuro.'],
    ['Por validar', 'dispositivo táctil real, contraste y pruebas con usuarios.'],
  ],
  scopeTitle: 'Orientación y alcance',
  scope: [
    'Las heurísticas de la nota son nuestra aplicación a KRNL: no son citas textuales ni resultados de pruebas con usuarios.',
    'Posible costo de orientación: al pasar de una conversación a otro módulo cambia la distribución del menú.',
    'La navegación clásica es la predeterminada. La integrada se activa y se desactiva desde Apariencia.',
    'Con la integrada, el menú se abre con su ícono; abrirlo al pasar el cursor es opcional. En pantallas táctiles se usa el ícono.',
    'El inicio del Chat y los demás módulos no cambian. Solo en pantallas grandes; la elección se guarda en este navegador.',
    'El PR #845 está en borrador y se apoya en el de Apariencia (#839).',
  ],
});
