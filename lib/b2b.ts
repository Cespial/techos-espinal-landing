/* ------------------------------------------------------------------ */
/*  LÍNEA EMPRESARIAL: copropiedades y empresas (fuente única)         */
/* ------------------------------------------------------------------ */
/*
 * Reglas de este contenido: sin precios de lista, sin cifras de clientes ni
 * de experiencia, sin certificaciones (esas salen de lib/company.ts cuando el
 * negocio las confirma). Se describe lo que se hace y lo que se entrega.
 */

export const CUBIERTA_SERVICES = [
  { title: "Impermeabilización", text: "Losas, terrazas y cubiertas planas: preparación de la superficie, sellado de juntas y aplicación del sistema acordado." },
  { title: "Canoas y bajantes", text: "Limpieza, ajuste de pendientes, sellado y cambio de tramos para que el agua salga por donde debe." },
  { title: "Tejas y cubiertas metálicas", text: "Cambio de tejas rotas, fijaciones, traslapos, caballetes y remates en teja de barro, fibrocemento y lámina." },
  { title: "Goteras y filtraciones", text: "Ubicamos por dónde entra el agua y reparamos el punto, sin intervenir más cubierta de la necesaria." },
  { title: "Pintura y fachadas", text: "Pintura de fachadas, zonas comunes y cubiertas, con resanes y tratamiento de humedad." },
  { title: "Plomería", text: "Fugas, destapes y redes hidráulicas de zonas comunes, como servicio complementario del mismo contrato." },
] as const;

export const PROCESS_B2B = [
  { title: "Inspección", text: "Recorremos la cubierta, las canoas y los bajantes, y revisamos accesos y puntos críticos.", out: "Visita técnica" },
  { title: "Informe", text: "Recibes un informe con fotos de cada hallazgo, ordenado por urgencia.", out: "Informe fotográfico" },
  { title: "Propuesta", text: "Cotizamos por escrito lo correctivo y el plan preventivo, con alcance y tiempos.", out: "Cotización para el consejo" },
  { title: "Ejecución", text: "Programamos el trabajo, lo ejecutamos y lo cerramos con registro de antes y después.", out: "Acta y garantía escrita" },
] as const;

export const INSPECTION_INCLUDES = [
  { strong: "Cubierta completa.", text: "Tejas, losas, juntas, traslapos y remates." },
  { strong: "Evacuación del agua.", text: "Canoas, bajantes, sifones y rebosaderos." },
  { strong: "Puntos de riesgo.", text: "Filtraciones activas, elementos sueltos y accesos." },
  { strong: "Prioridades.", text: "Qué atender ya, qué programar y qué solo vigilar." },
] as const;

export const PLAN_ANUAL = [
  { label: "Preventivo", title: "Visitas programadas", text: "Limpieza de canoas y bajantes y revisión de la cubierta antes de cada temporada de lluvias." },
  { label: "Correctivo", title: "Reparaciones cotizadas", text: "Lo que aparezca en las visitas se cotiza por escrito antes de ejecutarlo." },
  { label: "Registro", title: "Informe de cada visita", text: "Fotos y hallazgos para el consejo de administración y el archivo de la copropiedad." },
] as const;

export const BEFORE_CLIMBING = [
  { strong: "Accesos y anclajes.", text: "Por dónde se sube y de dónde se asegura el personal." },
  { strong: "Estado de la cubierta.", text: "Qué zonas se pueden pisar y cuáles no." },
  { strong: "Áreas a proteger.", text: "Parqueaderos, zonas comunes y circulación de residentes." },
  { strong: "Horario y avisos.", text: "Cuándo se trabaja y qué se informa a la portería." },
] as const;

export const FAQ_COPROPIEDADES = [
  { question: "¿Qué incluye la inspección de cubierta?", answer: "Un recorrido por la cubierta, las canoas y los bajantes, y un informe con fotos de cada hallazgo ordenado por urgencia. Antes de la visita confirmamos contigo el alcance y el valor." },
  { question: "¿Cada cuánto conviene hacer mantenimiento?", answer: "En el Valle de Aburrá conviene revisar y limpiar antes de cada temporada de lluvias. La frecuencia exacta depende del tipo de cubierta y de los árboles cercanos; la proponemos después de la inspección." },
  { question: "¿Pueden cotizar para presentar en la asamblea?", answer: "Sí. Entregamos la cotización por escrito, con el alcance separado en correctivo y preventivo, para que el consejo y la asamblea la revisen." },
  { question: "¿Atienden urgencias por goteras?", answer: "Escríbenos por WhatsApp con fotos y la ubicación. Confirmamos la disponibilidad y acordamos la visita." },
  { question: "¿También hacen pintura y plomería?", answer: "Sí. Pintura de fachadas y zonas comunes, y plomería de redes comunes, como servicios complementarios." },
] as const;

export const EMPRESA_SEGMENTS = [
  { label: "Industria", title: "Bodegas y plantas", text: "Cubiertas metálicas y de fibrocemento, canales y bajantes de gran longitud." },
  { label: "Comercio", title: "Locales y restaurantes", text: "Goteras, ductos y cubiertas sobre áreas de atención, en horarios que no frenan la operación." },
  { label: "Instituciones", title: "Colegios, clínicas y parroquias", text: "Cubiertas de teja y losas con mantenimiento programado en temporada baja." },
  { label: "Construcción", title: "Posventa de constructoras", text: "Atención de filtraciones y remates de cubierta en proyectos entregados." },
] as const;

export const CONTRATO_MARCO = [
  { strong: "Alcance definido.", text: "Qué cubiertas, qué servicios y con qué frecuencia." },
  { strong: "Tarifas acordadas.", text: "Valores por servicio pactados desde el inicio." },
  { strong: "Un solo contacto.", text: "Solicitudes y urgencias por un mismo canal." },
  { strong: "Registro de cada visita.", text: "Informe con fotos para tu área de mantenimiento." },
] as const;

export const FAQ_EMPRESAS = [
  { question: "¿Trabajan con contrato marco?", answer: "Sí. Acordamos alcance, tarifas por servicio y tiempos de atención, y cada trabajo se ejecuta contra una solicitud aprobada." },
  { question: "¿Pueden trabajar fuera del horario de operación?", answer: "Lo acordamos contigo según la sede y el tipo de trabajo, para no frenar la atención ni la producción." },
  { question: "¿En qué municipios atienden?", answer: "En los diez municipios del Valle de Aburrá y en Rionegro, La Ceja y Marinilla, según disponibilidad." },
  { question: "¿Qué tipos de cubierta atienden?", answer: "Teja de barro, fibrocemento, lámina metálica y losas o terrazas impermeabilizadas." },
] as const;
