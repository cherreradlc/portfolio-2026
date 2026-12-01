import { FRESCO_CODE, FRESCO_LINEAS } from "./code/fresco";
import { INVITACION_CODE, INVITACION_LINEAS } from "./code/invitacion";
import { ALBUM_CODE, ALBUM_LINEAS } from "./code/album";

/**
 * Every project in the portfolio, in display order. Case-study pages are built
 * from `blocks`, so adding a project is a data change, not a layout change.
 *
 * Figures quoted in the copy come from Consuelo's own deliverables; nothing
 * here is estimated or invented.
 */

export type Accent = "tangerine" | "violet" | "sage" | "wine" | "ink";

/**
 * `maxWidth` caps how wide an image is ever drawn, in CSS pixels, for files
 * whose real detail is lower than their pixel size (e.g. mockups embedded at
 * low resolution inside a larger artboard).
 */
export type Img = { src: string; alt: string; maxWidth?: number };

/**
 * Images are never cropped or enlarged past their real size (see
 * IMAGE_SIZES): a gallery keeps each picture's own proportions, and an
 * optional `feature` image leads it at full width.
 */
export type Block =
  | { type: "text"; eyebrow: string; title: string; body: string[] }
  | { type: "list"; eyebrow: string; title: string; items: { title: string; body: string }[] }
  /** The process, in order: a numbered timeline. `when` is a short label (a month, a phase). */
  | { type: "steps"; eyebrow: string; title: string; body?: string; items: { when: string; title: string; body: string }[] }
  /** Problems found and how they were solved, side by side. */
  | { type: "fixes"; eyebrow: string; title: string; body?: string; items: { before: string; after: string }[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "gallery"; eyebrow?: string; title?: string; feature?: Img; images: Img[]; columns?: 2 | 3 | 4 }
  | { type: "phones"; eyebrow: string; title: string; body?: string; images: (Img & { caption: string })[] }
  | { type: "quote"; text: string; author?: string }
  | {
      type: "code";
      eyebrow: string;
      title: string;
      body: string[];
      stack: string[];
      files: { label: string; name: string; code: string; caption: string; lang?: "sql" }[];
    }
  | { type: "video"; eyebrow: string; title: string; body: string[]; src: string; poster: string; alt: string }
  | { type: "manual"; eyebrow: string; title: string; folder: string; pages: number; lowRes?: number[] }
  | { type: "notes"; eyebrow: string; title: string; body?: string; screens: NotedScreen[] };

/** A real screen with design notes; x, y, w, h are % of the screenshot. */
export type NotedScreen = {
  src: string;
  alt: string;
  label: string;
  notes: { x: number; y: number; w: number; h: number; title: string; body: string }[];
};

export type Project = {
  slug: string;
  /** Para el filtro del inicio: diseño (marca, gráfica) o front-end (diseñado y programado). */
  kind: "diseno" | "frontend";
  title: string;
  short: string;
  category: string;
  tags: string[];
  year: string;
  role: string;
  tools: string[];
  accent: Accent;
  cover: string;
  coverAlt: string;
  /**
   * Mobile work is shown on phones rather than as a flat picture: `screens`
   * lists the screenshots that go inside the device frames, cover first.
   */
  screens?: string[];
  live?: { href: string; label: string };
  intro: string;
  blocks: Block[];
};

export const PROJECTS: Project[] = [
  {
    slug: "fresco",
    kind: "frontend",
    title: "Fresco — app de ventas y reparto para un negocio real",
    short: "Un distribuidor de paltas, huevos y queso dejó el cuaderno: un panel para administrar y una app simple para el repartidor, con la ruta en el mapa.",
    category: "UX/UI · Producto digital",
    tags: ["UX/UI", "Producto", "Web app"],
    year: "2026",
    live: { href: "https://fresco-muestra.vercel.app", label: "Probar la demo" },
    role: "UX/UI, arquitectura de información, auditoría UX y desarrollo con IA",
    tools: ["Diseño UI", "Auditoría UX", "Next.js", "Firebase", "App instalable (PWA)"],
    accent: "violet",
    cover: "/projects/fresco/cel-ruta.jpg",
    coverAlt: "La ruta del repartidor con el mapa y las paradas en orden",
    screens: ["/projects/fresco/cel-ruta.jpg", "/projects/fresco/cel-ingreso.jpg", "/projects/fresco/cel-entregar.jpg"],
    intro:
      "Para un negocio real que distribuye paltas, huevos y queso de cabra, y que lo anotaba todo en un cuaderno. Empezó como un prototipo que el cliente aceptó y terminó como la app que el negocio recibió en diciembre de 2026: un panel para sus dos administradores y una vista simple para el repartidor. La diseñé yo y la construí con IA.",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "2", label: "vistas: un panel para administrar y una app para repartir" },
          { value: "20", label: "mejoras tras recorrerla como cada usuario, antes de lanzar" },
          { value: "5", label: "fallas encontradas probando la versión real, antes de entregarla" },
        ],
      },
      {
        type: "text",
        eyebrow: "El desafío",
        title: "Un negocio que vive en la calle, no en una oficina",
        body: [
          "Dos personas administran: compran la mercadería, fijan precios y llevan las cuentas. Un repartidor sale cada día con la camioneta a entregar y cobrar.",
          "Con el cuaderno se perdían pedidos, los fiados se olvidaban, nadie sabía cuánto quedaba en bodega y la ganancia del mes era una estimación.",
        ],
      },
      {
        type: "steps",
        eyebrow: "Paso a paso",
        title: "Del prototipo a la herramienta de trabajo",
        body: "Cómo avanzó el proyecto, desde la primera idea hasta que el negocio la recibió.",
        items: [
          { when: "Octubre", title: "Un prototipo para mostrar la idea", body: "Una app funcional para el celular: pedidos, cobros y stock. El cliente la probó y aceptó el proyecto." },
          { when: "Noviembre", title: "Escuchar al negocio", body: "En la conversación apareció lo que el prototipo no tenía: dos administradores, un repartidor, compras a precios que cambian cada semana, corregir lo vendido y no perder nunca los datos. Y algo que sobraba: la conexión con el SII." },
          { when: "Arquitectura", title: "Dos vistas, un solo sistema", body: "Un panel completo para administrar, con la lógica de un software de gestión, y una app simple para el repartidor. Cada uno ve solo lo que necesita, y los permisos se revisan en el servidor." },
          { when: "Reparto", title: "La ruta dentro de la app", body: "Las paradas en el mejor orden, la ruta por las calles y una flecha que avanza y gira con él, en los colores de Fresco. Sin saltar a otra app." },
          { when: "Auditoría UX", title: "Usarla como cada uno de ellos", body: "La recorrí entera como repartidor y como administradora, buscando puntos débiles con principios de usabilidad. Salieron 20: los arreglé partiendo por los críticos y después hice una segunda pasada." },
          { when: "Diciembre", title: "Lanzamiento", body: "Instalable desde el navegador, una cuenta para cada persona, reglas de seguridad en el servidor, respaldo diario por correo y correos de bienvenida con el diseño de la app." },
          { when: "Antes de entregar", title: "Probar la versión real", body: "Con cuentas de prueba usé la app real en un computador y un celular a la vez. Encontré 5 fallas que solo aparecían en producción y las corregí antes de que el negocio la usara." },
          { when: "Con el uso", title: "Ajustes que pidió el día a día", body: "Avisos en el teléfono cuando llega un pedido, sesión recordada para el repartidor, contraseñas que guarda el celular y un solo correo de empresa para los dos administradores." },
        ],
      },
      {
        type: "video",
        eyebrow: "Recorrido",
        title: "Un día del repartidor",
        body: [
          "Entra con un toque, ve la guía de la primera vez, ordena la ruta desde donde está, sigue la flecha hasta la primera entrega, cobra en efectivo y revisa su caja del día.",
          "Los clientes, las direcciones y las cifras son de ejemplo.",
        ],
        src: "/projects/fresco/reparto.mp4",
        poster: "/projects/fresco/reparto-poster.jpg",
        alt: "Video del recorrido del repartidor en un celular",
      },
      {
        type: "phones",
        eyebrow: "El repartidor",
        title: "Su día, en una mano",
        body: "Lo que necesita en la calle y nada más: qué cargar, por dónde ir, qué cobrar y cuánto entrega al final.",
        images: [
          { src: "/projects/fresco/cel-ingreso.jpg", alt: "Pantalla de ingreso con las opciones Administrador y Repartidor", caption: "Al entrar, cada uno elige su vista. El repartidor queda recordado en su teléfono." },
          { src: "/projects/fresco/cel-guia.jpg", alt: "Guía paso a paso sobre la pantalla de la ruta", caption: "La primera vez, una guía corta. El botón ? la vuelve a mostrar." },
          { src: "/projects/fresco/cel-ruta.jpg", alt: "Ruta con mapa, paradas numeradas y carga del día", caption: "La carga del día y las paradas en orden, en el mapa." },
          { src: "/projects/fresco/cel-navegar.jpg", alt: "Modo navegación con la flecha y la siguiente entrega", caption: "En modo Seguirme, el mapa gira con él y muestra la siguiente entrega." },
          { src: "/projects/fresco/cel-entregar.jpg", alt: "Tarjeta de una parada con las opciones de pago", caption: "Entregar y cobrar en un solo paso." },
          { src: "/projects/fresco/cel-pedido.jpg", alt: "Nuevo pedido con los productos y su stock", caption: "Un pedido nuevo en plena ruta, con el stock a la vista." },
          { src: "/projects/fresco/cel-cobrar.jpg", alt: "Lista de clientes con deudas y botón para recordar por WhatsApp", caption: "Quién debe y desde cuándo, con el recordatorio por WhatsApp listo." },
          { src: "/projects/fresco/cel-mi-dia.jpg", alt: "Resumen del día del repartidor con el efectivo a entregar", caption: "Al final del día: cuánto efectivo entrega, y avisa que lo entregó." },
        ],
      },
      {
        type: "gallery",
        eyebrow: "El panel",
        title: "Todo el negocio, desde el computador",
        feature: { src: "/projects/fresco/panel-inicio.jpg", alt: "Inicio del panel con ventas, deudas, inventario, entregas de hoy y lo que necesita atención" },
        images: [
          { src: "/projects/fresco/panel-compras.jpg", alt: "Compras por lote con costo, lo vendido y la ganancia de cada lote" },
          { src: "/projects/fresco/panel-dia.jpg", alt: "Resumen del día con lo entregado, lo cobrado y la caja de cada repartidor" },
          { src: "/projects/fresco/panel-nuevo-pedido.jpg", alt: "Formulario para anotar un pedido nuevo en el panel" },
          { src: "/projects/fresco/panel-usuarios.jpg", alt: "Usuarios y permisos con lo que puede hacer cada rol" },
        ],
      },
      {
        type: "notes",
        eyebrow: "Decisiones de diseño",
        title: "Pensada para la camioneta, no para la oficina",
        body: "Cada decisión, marcada sobre la pantalla real. Toca una nota para ver dónde está.",
        screens: [
          {
            src: "/projects/fresco/cel-ruta-notas.jpg",
            alt: "Pantalla de la ruta del repartidor",
            label: "La ruta",
            notes: [
              { x: 4.6, y: 11.4, w: 90.8, h: 11.8, title: "Lo que sube a la camioneta", body: "La suma de todos los pedidos del día: carga una vez y no tiene que volver a la bodega." },
              { x: 4.9, y: 28.9, w: 90.3, h: 27.5, title: "El mapa, dentro de la app", body: "Las paradas numeradas en el mejor orden y la ruta por las calles, sin saltar a otra app ni perder lo que estaba haciendo." },
              { x: 4.1, y: 63.8, w: 91.8, h: 7.8, title: "Él decide desde dónde sale", body: "La bodega la fija un administrador; el repartidor elige si parte desde ahí o desde donde está." },
              { x: 24, y: 91.3, w: 27.1, h: 8.7, title: "Anotar, siempre a mano", body: "El botón amarillo queda al centro, al alcance del pulgar: un cliente puede pedir en plena ruta." },
            ],
          },
          {
            src: "/projects/fresco/cel-entregar-notas.jpg",
            alt: "Tarjeta de una entrega con las opciones de pago abiertas",
            label: "Entregar",
            notes: [
              { x: 60.8, y: 26.3, w: 30.7, h: 3.6, title: "Cuánto cobrar, antes de llegar", body: "Cada parada dice si ya pagó o cuánto falta, para no cobrar dos veces ni olvidar un saldo." },
              { x: 9, y: 31.2, w: 27.7, h: 6.2, title: "Llamar o escribir", body: "Un toque para llamar o abrir WhatsApp si no encuentra la dirección." },
              { x: 8.5, y: 38.1, w: 83.1, h: 18.3, title: "Entregar y cobrar, en un paso", body: "Al marcar la entrega pregunta cómo pagó. Si se equivoca, Deshacer lo revierte: no hay ventanas de confirmación que frenen." },
              { x: 50.3, y: 49.9, w: 41, h: 6.4, title: "El fiado no se pierde", body: "Si no pagó, queda anotado como deuda y aparece en Cobrar, con la fecha." },
            ],
          },
        ],
      },
      {
        type: "list",
        eyebrow: "Las reglas detrás",
        title: "Lo que no se ve, pero sostiene todo",
        items: [
          { title: "Ganancia real, por lote", body: "Cada compra es un lote con su precio. Lo vendido sale del lote más antiguo, así la ganancia usa el costo real aunque el precio cambie cada semana." },
          { title: "Cada uno ve lo suyo", body: "El repartidor no ve costos ni ganancias, y en un pedido solo puede marcar la entrega y el pago. Lo revisa el servidor, no solo la pantalla." },
          { title: "Funciona sin señal", body: "Se puede anotar y entregar sin internet; todo se sube solo cuando vuelve la conexión." },
          { title: "Nada se pierde", body: "Cada cambio queda en un historial con quién lo hizo, y cada mañana llega un respaldo completo al correo de la empresa." },
          { title: "Entrar sin escribir correos", body: "Los administradores tocan su nombre y el celular rellena la contraseña; el repartidor entra una vez y queda dentro." },
          { title: "Avisos de pedidos nuevos", body: "Si un administrador le anota un pedido, al repartidor le llega una notificación al teléfono, y al revés." },
        ],
      },
      {
        type: "fixes",
        eyebrow: "Correcciones",
        title: "Lo que encontré probando, antes de entregarla",
        body: "Parte de la auditoría y de la prueba en la versión real: lo que fallaba y cómo quedó.",
        items: [
          { before: "Crear al repartidor daba error, pero solo en el servidor real: una librería no cargaba ahí.", after: "Fijé una versión compatible y lo verifiqué en producción: crear una cuenta toma unos 4 segundos." },
          { before: "Se podía crear el mismo cliente dos veces, y el repartidor veía dos iguales en su lista.", after: "Si el nombre o el WhatsApp ya existen, la app avisa antes de guardar; al anotar un pedido, elige el que ya estaba." },
          { before: "El inventario a costo mostraba “$NaN” cuando un producto todavía no tenía compras.", after: "Un producto sin compras cuenta como $0, y el inicio siempre muestra un monto real." },
          { before: "En el celular, las tablas del panel se salían de la pantalla.", after: "En pantallas chicas cada fila se convierte en una tarjeta, con lo secundario escondido." },
          { before: "En el celular, la guía paso a paso señalaba partes del menú que estaban cerradas.", after: "Durante la guía el menú se abre solo, para que cada paso apunte a algo visible." },
          { before: "Para entrar, cada administrador escribía su correo, y dos personas no podían compartir el de la empresa.", after: "Cada uno toca su nombre y tiene su propia contraseña; los correos de acceso y el respaldo llegan a un solo correo de empresa." },
        ],
      },
      {
        type: "code",
        eyebrow: "Diseño + IA",
        title: "Diseñada por mí, construida con IA",
        body: [
          "Fresco no es un prototipo en Figma: es una app que funciona, se instala en el celular y guarda los datos en la nube. Yo la diseñé y definí cómo debía comportarse; el código lo construí con IA (Claude Code), revisando y probando cada pantalla en Chrome, Firefox y Safari, en celular y computador.",
          "Las reglas del negocio viven en el código. Estos son fragmentos reales.",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Firebase", "Vercel", "MapLibre", "App instalable (PWA)", `${FRESCO_LINEAS.toLocaleString("es-CL")} líneas de código`],
        files: [
          { label: "calcularInventario()", name: "src/lib/inventario.ts", code: FRESCO_CODE.lotes, caption: "El inventario por lotes: cada venta toma del lote más antiguo y se lleva su costo real. De ahí salen el stock, el costo promedio y la ganancia de cada pedido." },
          { label: "ordenLocal()", name: "src/lib/geo.ts", code: FRESCO_CODE.ruta, caption: "Si no hay internet para pedir la ruta, el teléfono la ordena solo: va a la parada más cercana y después deshace los cruces del recorrido." },
          { label: "reglas de seguridad", name: "firestore.rules", code: FRESCO_CODE.reglas, caption: "En el servidor: el repartidor puede anotar pedidos, pero al corregir uno solo puede tocar la entrega y el pago." },
          { label: "clienteRepetido()", name: "src/lib/clientes.ts", code: FRESCO_CODE.repetido, caption: "Avisa si un cliente nuevo ya existe por su WhatsApp o su nombre, sin contar mayúsculas ni tildes." },
        ],
      },
      {
        type: "quote",
        text: "Del prototipo a la herramienta de trabajo: ahora el cuaderno puede quedarse en el cajón.",
      },
    ],
  },
  {
    slug: "invitacion-verano",
    kind: "frontend",
    title: "Invitación de matrimonio de verano",
    short: "Una invitación en acuarela que florece al tocarla, con música, confirmación guiada y un panel para los novios.",
    category: "UX/UI · Producto digital",
    tags: ["UX/UI", "Dirección de arte", "Web"],
    year: "2026",
    role: "Diseño de experiencia, interfaz, ilustración y dirección de arte",
    tools: ["Diseño UI", "Acuarela digital", "Next.js", "Supabase", "Vercel"],
    accent: "wine",
    cover: "/projects/invitacion-verano/portada.jpg",
    coverAlt: "Portada de la invitación rodeada de flores de acuarela",
    screens: ["/projects/invitacion-verano/portada.jpg", "/projects/invitacion-verano/flor.jpg", "/projects/invitacion-verano/resumen.jpg"],
    intro:
      "Una invitación para un matrimonio de verano: llena de flores, con colores vivos, y tan fácil de responder como de abrir.",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "123", label: "invitados con su propia confirmación" },
          { value: "2 días", label: "del primer diseño a publicada" },
          { value: "≈12", label: "respuestas mal escritas en mi invitación anterior: aquí se eligen de una lista" },
        ],
      },
      {
        type: "text",
        eyebrow: "El desafío",
        title: "Una invitación alegre que se responde bien",
        body: [
          "Los novios querían algo colorido y veraniego, con las flores de su tarjeta de referencia. También querían respuestas ordenadas: en una invitación anterior que diseñé, cerca de 12 respuestas llegaron con canciones o alergias mal escritas.",
          "Por eso las alergias se marcan con un toque y las canciones se eligen de una lista, con su nombre y su artista.",
          "A noviembre de 2026, 36 de los 123 invitados ya confirmaron, y los novios ven cada respuesta ordenada en su panel.",
        ],
      },
      {
        type: "video",
        eyebrow: "Recorrido",
        title: "Así la usa un invitado",
        body: [
          "Toca la flor y la invitación se abre. Agrega la fecha a su calendario, ve el mapa y la lista de regalos, y confirma con sus alergias y una canción.",
          "Los nombres son de ejemplo y el lugar está difuminado.",
        ],
        src: "/projects/invitacion-verano/recorrido.mp4",
        poster: "/projects/invitacion-verano/recorrido-poster.jpg",
        alt: "Video del recorrido por la invitación de verano en un celular",
      },
      {
        type: "phones",
        eyebrow: "La invitación",
        title: "De la flor cerrada a la confirmación",
        images: [
          { src: "/projects/invitacion-verano/flor.jpg", alt: "Capullo de peonía en acuarela", caption: "Una peonía que florece al tocarla." },
          { src: "/projects/invitacion-verano/portada.jpg", alt: "Portada con los nombres y flores", caption: "Flores de acuarela por todos lados." },
          { src: "/projects/invitacion-verano/fecha.jpg", alt: "Fecha, calendario y cuenta regresiva", caption: "La fecha se agrega al calendario con un toque." },
          { src: "/projects/invitacion-verano/lugar.jpg", alt: "Ceremonia y recepción", caption: "Ilustraciones propias para cada sección." },
          { src: "/projects/invitacion-verano/dresscode.jpg", alt: "Dresscode con colores a evitar", caption: "Dresscode y colores a evitar." },
          { src: "/projects/invitacion-verano/itinerario.jpg", alt: "Itinerario con una rama de hojas", caption: "El itinerario sigue una rama con hojas." },
          { src: "/projects/invitacion-verano/regalos.jpg", alt: "Regalos y noche para adultos", caption: "Textos cercanos, sin sonar a reglas." },
          { src: "/projects/invitacion-verano/alergias.jpg", alt: "Alergias para marcar", caption: "Las alergias se marcan con un toque." },
          { src: "/projects/invitacion-verano/cancion.jpg", alt: "Sugerencias de canciones", caption: "Las canciones se eligen de una lista." },
          { src: "/projects/invitacion-verano/resumen.jpg", alt: "Resumen de la confirmación", caption: "Al final, un resumen de lo respondido." },
        ],
      },
      {
        type: "video",
        eyebrow: "Panel de los novios",
        title: "Las respuestas, filtradas en un toque",
        body: [
          "Los novios ven cuántos confirmaron, quiénes faltan y quiénes no van. Cada cuadro filtra la lista.",
          "Desde ahí agregan o corrigen invitados, y ven lo que respondió cada uno.",
        ],
        src: "/projects/invitacion-verano/panel.mp4",
        poster: "/projects/invitacion-verano/panel-poster.jpg",
        alt: "Video del panel de los novios",
      },
      {
        type: "phones",
        eyebrow: "La lista de invitados",
        title: "La lista de invitados, ordenada",
        body: "Aquí los novios saben quién viene y qué pidió cada uno, sin buscar en toda la lista.",
        images: [
          { src: "/projects/invitacion-verano/admin-resumen.jpg", alt: "Resumen de respuestas del panel", caption: "El resumen: cada cuadro es un filtro." },
          { src: "/projects/invitacion-verano/admin-confirmados.jpg", alt: "Lista de confirmados con alergias y canción", caption: "Los confirmados, con sus alergias y su canción." },
          { src: "/projects/invitacion-verano/admin-pendientes.jpg", alt: "Lista de pendientes", caption: "Los que faltan por responder." },
        ],
      },
      {
        type: "code",
        eyebrow: "Diseño + IA",
        title: "Diseñada por mí, construida con IA",
        body: [
          "La invitación es un sitio real: los invitados confirman desde el celular y los novios ven las respuestas en su panel. Yo diseñé la experiencia y las ilustraciones; el código lo construí con IA (Claude Code) sobre Next.js y Supabase, revisando cada detalle antes de publicarlo.",
          "Detrás de las acuarelas hay código que cuida a los invitados: su lista no se puede descargar, la música suena bien en iPhone y las canciones se eligen de un catálogo real. Estos son fragmentos reales.",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Supabase (PostgreSQL)", "Tailwind CSS 4", "Ilustraciones en SVG", `${INVITACION_LINEAS.toLocaleString("es-CL")} líneas de código`],
        files: [
          { label: "find_guest_by_name()", name: "supabase/migrations/0006_name_and_first_surname.sql", lang: "sql", code: INVITACION_CODE.buscar, caption: "Busca al invitado por su nombre y primer apellido, sin importar tildes ni mayúsculas. Pide el comienzo exacto del nombre, así nadie puede sacar la lista escribiendo una letra." },
          { label: "GET /api/canciones", name: "src/app/api/canciones/route.ts", code: INVITACION_CODE.canciones, caption: "Mientras el invitado escribe, sugiere canciones del catálogo de Apple Music, sin versiones repetidas ni “(feat. …)”, para que la lista del DJ quede limpia." },
          { label: "play()", name: "src/components/Musica.tsx", code: INVITACION_CODE.musica, caption: "La música entra suave, en un segundo, y su volumen se baja con un compresor: así funciona también en iPhone, donde el volumen normal no se puede cambiar." },
          { label: "RamaItinerario", name: "src/components/Acuarelas.tsx", code: INVITACION_CODE.rama, caption: "Dibuja la rama del itinerario con curvas: cruza el centro en cada corazón y le salen hojas alternadas, más grandes en la mitad de cada curva." },
        ],
      },
      {
        type: "list",
        eyebrow: "Decisiones de diseño",
        title: "Cada detalle tiene un porqué",
        items: [
          { title: "Flores reales", body: "Se usaron las acuarelas elegidas por la novia, en alta calidad para que se vean nítidas." },
          { title: "Respuestas ordenadas", body: "Alergias para marcar y canciones de una lista: casi nada se puede escribir mal." },
          { title: "Fácil de encontrarse", body: "Basta el nombre y un apellido para confirmar." },
          { title: "Música al abrir", body: "Suena al tocar la flor y se puede pausar en cualquier momento." },
        ],
      },
      {
        type: "quote",
        text: "La meta: una invitación que se sienta como el verano y que se responda en un minuto.",
      },
      {
        type: "quote",
        text: "Entendiste perfectamente lo que quería. La plataforma es súper fácil de usar. 100% recomendada.",
        author: "Novia",
      },
    ],
  },
  {
    slug: "album-matrimonio",
    kind: "frontend",
    title: "Álbum compartido de matrimonio",
    short: "Un álbum web donde los invitados suben fotos y videos, reaccionan y comentan, y los novios aprueban lo que se publica.",
    category: "UX/UI · Producto digital",
    tags: ["UX/UI", "Producto digital", "Web"],
    year: "2026",
    role: "Diseño de experiencia e interfaz, y construcción con IA",
    tools: ["Diseño UI", "Claude Code", "Supabase", "Cloudflare R2", "Vercel"],
    accent: "sage",
    cover: "/projects/album-boda/portada.jpg",
    coverAlt: "Portada del álbum con flores de acuarela y el botón para subir fotos",
    screens: ["/projects/album-boda/portada.jpg", "/projects/album-boda/galeria.jpg", "/projects/album-boda/visor.jpg"],
    intro:
      "Después del matrimonio, las fotos quedaron repartidas en los celulares de los invitados. Los novios necesitaban juntarlas en un solo lugar: bonito, fácil para cualquiera y sin perder el control de lo que se publica.",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "1 link", label: "para ver, subir, reaccionar y comentar, sin crear cuentas" },
          { value: "38 → 4 s", label: "desde que se presiona Subir, con 18 fotos de 12 MP (prueba en un celular simulado)" },
          { value: "4×", label: "más liviano: un minuto de video en 1080p pasó de 96 a 22 MB, comprimido en el mismo celular (prueba)" },
        ],
      },
      {
        type: "text",
        eyebrow: "La necesidad",
        title: "Las fotos estaban en todas partes, menos con los novios",
        body: [
          "Tras el matrimonio, cada invitado tenía sus propias fotos y videos. Mandarlos por WhatsApp los comprime y los pierde entre mensajes, y nadie iba a crear una cuenta en otra aplicación solo para compartirlos.",
          "La novia quería un álbum con la misma identidad de su papelería, donde cualquiera pudiera subir lo suyo, reaccionar, comentar y descargar. Más adelante sumó una condición: nada se publica sin que ella lo vea primero.",
        ],
      },
      {
        type: "phones",
        eyebrow: "El invitado",
        title: "Abrir, mirar y dejar un recuerdo",
        body: "Las fotos y los nombres de esta demostración están cambiados: los novios aparecen como Isidora y Martín.",
        images: [
          { src: "/projects/album-boda/portada.jpg", alt: "Portada del álbum con flores de acuarela", caption: "La portada invita a compartir desde el primer segundo." },
          { src: "/projects/album-boda/mensajes.jpg", alt: "Libro de visitas con un mensaje destacado", caption: "Un libro de visitas: “¿Cómo lo pasaste?”." },
          { src: "/projects/album-boda/galeria.jpg", alt: "Grilla de fotos con filtros y botones para ordenar", caption: "Fotos o videos, y lo más reciente o lo más antiguo primero." },
          { src: "/projects/album-boda/visor.jpg", alt: "Foto abierta de borde a borde con reacciones debajo", caption: "La foto de borde a borde; las reacciones, justo debajo." },
          { src: "/projects/album-boda/comentarios.jpg", alt: "Comentarios con el nombre de cada invitado", caption: "Para comentar, primero se escribe el nombre." },
        ],
      },
      {
        type: "phones",
        eyebrow: "Subir",
        title: "Muchas fotos, en pocos segundos",
        body: "Cada foto se prepara una sola vez, apenas se elige, mientras el invitado escribe su nombre; al presionar Subir solo queda enviarlas, de a cuatro. Los videos se comprimen a 720p en el mismo celular y viajan directo a Cloudflare R2.",
        images: [
          { src: "/projects/album-boda/subir.jpg", alt: "Ventana para subir varias fotos con el nombre del invitado", caption: "El nombre una vez, y todas las fotos que quiera." },
          { src: "/projects/album-boda/gracias.jpg", alt: "Mensaje de gracias tras subir", caption: "Se avisa que se revisa, sin decir quién lo hace." },
        ],
      },
      {
        type: "phones",
        eyebrow: "Los novios",
        title: "Nada se publica sin su visto bueno",
        body: "Cuando alguien sube algo, a la novia le llega un correo con las miniaturas. Entra con el mismo usuario de su invitación y decide qué aparece.",
        images: [
          { src: "/projects/album-boda/correo.jpg", alt: "Correo de aviso con miniaturas de lo subido", caption: "Un correo con lo nuevo y un botón para revisar." },
          { src: "/projects/album-boda/admin-revisar.jpg", alt: "Panel con fotos por revisar y botones aprobar o rechazar", caption: "Aprobar, rechazar o aprobar todo de una vez." },
          { src: "/projects/album-boda/admin-publicadas.jpg", alt: "Fotos publicadas con botón borrar que pide confirmación", caption: "Borrar pide un segundo toque, para no equivocarse." },
        ],
      },
      {
        type: "text",
        eyebrow: "Cómo evolucionó",
        title: "Publicado primero, mejorado con la novia",
        body: [
          "La primera versión salió con galería, reacciones, comentarios y subida de fotos y videos. Probándola desde el celular aparecieron dos problemas: comentar fallaba fuera de https y las tandas grandes eran lentas. Los corregí y las subidas pasaron a ir de a cuatro.",
          "Después vinieron los pedidos de la novia: un libro de visitas, videos más largos (de 50 a 500 MB, con Cloudflare R2) y, sobre todo, control. Para eso diseñé la revisión, el aviso por correo y su panel.",
          "Con invitados ya usándolo, ajusté lo que más se notaba: las fotos se preparan una sola vez apenas se eligen, los videos se comprimen en el celular antes de subirse y, a pedido de la novia, el álbum abre con lo último que ella aprobó, con botones para ver lo más reciente o lo más antiguo.",
        ],
      },
      {
        type: "code",
        eyebrow: "Diseño + IA",
        title: "Diseñado por mí, construido con IA",
        body: [
          "El álbum es un sitio real: los invitados suben desde su celular y los novios revisan desde su panel. Yo diseñé la experiencia y las pantallas; el código lo construí con IA (Claude Code) sobre Supabase, Cloudflare R2 y Vercel, probando cada cambio en celular y computador.",
          "Las reglas que cuidan el álbum viven en la base de datos, no en la pantalla: aunque alguien intente saltarse la revisión, no puede. Estos son fragmentos reales.",
        ],
        stack: ["HTML, CSS y JavaScript", "Supabase (PostgreSQL)", "Cloudflare R2", "WebCodecs", "Vercel Functions", "Gmail (avisos)", `${ALBUM_LINEAS.toLocaleString("es-CL")} líneas de código`],
        files: [
          { label: "Revisión obligatoria", name: "supabase/galeria-moderacion.sql", lang: "sql", code: ALBUM_CODE.revision, caption: "Todo lo que sube un invitado entra como “por revisar”, y solo los novios con sesión pueden aprobarlo o borrarlo. La regla está en la base de datos, así que no hay forma de saltársela." },
          { label: "preparar() + trabajador()", name: "public/app.js", code: ALBUM_CODE.subir, caption: "Cada foto se abre una sola vez apenas se elige, de a tres: de ahí salen la versión para subir y su miniatura. Al presionar Subir, cuatro “trabajadores” vacían la fila." },
          { label: "comprimirVideo()", name: "public/app.js", code: ALBUM_CODE.comprimir, caption: "Convierte el video a 720p con el chip de video del celular antes de subirlo. Si se perdería la imagen o el sonido, o casi no ahorra peso, se sube el original." },
          { label: "galeria_aviso()", name: "supabase/galeria-moderacion.sql", lang: "sql", code: ALBUM_CODE.aviso, caption: "Junta lo nuevo en un solo correo, como máximo cada 3 minutos: si alguien sube 20 fotos, a la novia le llega un aviso, no veinte." },
        ],
      },
      {
        type: "list",
        eyebrow: "Decisiones de diseño",
        title: "Pensado para todos los invitados",
        items: [
          { title: "Sin cuentas", body: "Basta con escribir el nombre: así puede subir fotos cualquier invitado, de cualquier edad." },
          { title: "Crédito con una cámara", body: "Bajo cada foto, una cámara pequeña con el nombre de quien la subió." },
          { title: "El nombre antes del comentario", body: "La casilla se activa al escribir el nombre: siempre se sabe quién comentó." },
          { title: "Revisión discreta", body: "El invitado sabe que lo subido se revisa, pero no quién lo revisa." },
          { title: "La misma identidad", body: "Relieve champán, acuarelas y oliva de la papelería del matrimonio." },
          { title: "Descargar en buena calidad", body: "Cada foto se baja con un toque y se ve bien también impresa." },
          { title: "Lo nuevo, arriba", body: "Al entrar se ve lo último que aprobaron los novios; un botón invierte el orden." },
          { title: "Ningún video se pierde", body: "Si el celular no puede comprimir, el video se sube tal cual." },
        ],
      },
      {
        type: "quote",
        text: "La meta: que juntar los recuerdos del matrimonio fuera tan fácil como mandar una foto por WhatsApp.",
      },
    ],
  },
  {
    slug: "papeleria-matrimonio",
    kind: "diseno",
    title: "Papelería de matrimonio",
    short: "Siete piezas impresas para un matrimonio de 59 invitados: desde la tarjeta de cada capitán de mesa hasta un letrero A1 armado con 4 hojas A3.",
    category: "Diseño gráfico · Papelería",
    tags: [
      "Diseño gráfico",
      "Impresión",
      "Papelería"
    ],
    year: "2026",
    role: "Dirección de arte, diseño de las piezas y preparación para imprimir",
    tools: [
      "Claude Code",
      "HTML y CSS para impresión",
      "Real-ESRGAN (IA)"
    ],
    accent: "sage",
    cover: "/projects/papeleria-boda/portada.jpg",
    coverAlt: "Las piezas de la papelería del matrimonio sobre una mesa: letrero, cartel, tarjetas y kit",
    intro: "Una pareja de amigos necesitaba toda la papelería de su matrimonio en menos de una semana, impresa en casa y en el papel que ya tenían. La diseñé como un solo sistema: dos tonos, dos tipografías y medidas pensadas para cada impresora y cada corte.",
    blocks: [
      {
        type: "stats",
        items: [
          {
            value: "7",
            label: "piezas distintas, un solo sistema"
          },
          {
            value: "59",
            label: "invitados, cada uno con su tarjeta"
          },
          {
            value: "4",
            label: "hojas A3 forman el letrero A1"
          }
        ]
      },
      {
        type: "text",
        eyebrow: "El encargo",
        title: "Todo impreso en casa, con lo que había",
        body: [
          "La novia ya tenía el papel: hojas A3, hojas carta y 12 opalinas rugosas. Cada pieza tenía que caber en esos formatos y salir de una impresora casera, así que diseñé las medidas antes que el adorno.",
          "Las piezas se dividen en dos familias. Las de la fiesta animan a la gente: tarjetas para los capitanes de mesa, el kit para el día después, un juego y preguntas a los novios. Las de la mesa ordenan: tarjetas de nombre, carteles con el número de mesa y un letrero para que cada invitado sepa dónde sentarse al llegar."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/sistema.jpg",
        alt: "Paleta de colores y tipografías de la papelería"
      },
      {
        type: "text",
        eyebrow: "Sistema visual",
        title: "Dos tonos para dos momentos",
        body: [
          "Las piezas de la fiesta van en azul noche y oro: se leen con poca luz y se sienten de celebración. Las de la mesa van en verde olivo y champán, tomados de la paleta que me mandó la novia para la decoración, para que la papelería se confunda con las flores y las velas.",
          "Lo que une a las dos familias es la tipografía: una caligráfica para nombres y títulos, y una serif clásica para todo lo que hay que leer rápido."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/capitan.jpg",
        alt: "Tarjeta del capitán de mesa: frente y reverso",
        caption: "Las caras están difuminadas y los nombres cambiados, para cuidar la privacidad de los invitados."
      },
      {
        type: "list",
        eyebrow: "Capitanes de mesa",
        title: "Una tarjeta por capitán, con su propia cara",
        items: [
          {
            title: "Cada capitán es único",
            body: "Puse la cara de cada uno sobre la ilustración del capitán, recortada a mano y con un borde negro parejo para que parezca un sticker. Así, cada capitán reconoce su tarjeta al tiro."
          },
          {
            title: "Un hoyo que calza en la botella",
            body: "La tarjeta cuelga del cuello de una botella de 750 ml: el hoyo mide 3,4 cm, apenas más que la boca de la botella, para que entre sin soltarse."
          },
          {
            title: "Frente y reverso alineados",
            body: "El reverso es igual para todos y va en espejo en la hoja A3, para que al imprimir por los dos lados cada reverso caiga justo detrás de su tarjeta."
          },
          {
            title: "Elegido o elegida",
            body: "El texto cambia según cada capitán, así nadie recibe una tarjeta con el género equivocado."
          }
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/kit.jpg",
        alt: "Tarjeta del kit de emergencia y tiras del juego"
      },
      {
        type: "text",
        eyebrow: "Kit y juego",
        title: "Medidas que se cortan con un solo corte",
        body: [
          "Las 60 tarjetas del kit para la caña van de 8 × 10 cm, pegadas unas a otras en la hoja A3: un solo corte separa dos tarjetas, y 5 hojas bastan para todas. Todo el texto entra en letra de 12 puntos, como pidió la novia.",
          "Las 21 frases del juego van en tiras del ancho de una hoja carta. Las frases largas achican su letra hasta caber en dos líneas, para que ninguna se vea apretada."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/mesa.jpg",
        alt: "Tarjeta de nombre, cartel de mesa armado y desplegado"
      },
      {
        type: "list",
        eyebrow: "Las mesas",
        title: "Pensadas para doblarse y sostenerse solas",
        items: [
          {
            title: "El nombre por los dos lados",
            body: "La tarjeta de nombre se dobla por la mitad. La cara de atrás va de cabeza, así al doblarla se lee derecha desde cualquier lado de la mesa."
          },
          {
            title: "Un cartel que se para solo",
            body: "El cartel de mesa es una carpa con base, como en la referencia que trajo la novia. Marqué los dobleces y una franja rayada donde va el pegamento, para armarlo sin instrucciones."
          },
          {
            title: "Una sola lista de invitados",
            body: "Las tarjetas de nombre y el letrero leen la misma lista. Cuando llegó la distribución de las mesas, la anoté una vez y se actualizaron las dos piezas, sin riesgo de que no coincidieran."
          },
          {
            title: "Contadas para las opalinas",
            body: "9 tarjetas de nombre por hoja y 2 carteles por hoja: todo entra en 10 de las 12 opalinas, y quedan 2 para una prueba de impresión."
          }
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/hd.jpg",
        alt: "Antes y después de las flores y del fondo con relieve"
      },
      {
        type: "text",
        eyebrow: "Calidad de imagen",
        title: "Flores que aguantan un tamaño A1",
        body: [
          "La novia eligió unas flores en acuarela y un fondo de papel con relieve, pero las dos imágenes eran chicas: impresas en A1 se habrían visto borrosas. Las agrandé 4 veces con un modelo de IA que reconstruye el detalle, y quedaron a más de 300 puntos por pulgada.",
          "El relieve venía en blanco. Lo teñí al tono champán y dejé las líneas apenas más oscuras, para que se sienta como papel grabado sin competir con los nombres."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/letrero.jpg",
        alt: "Letrero de bienvenida con las 6 mesas y sus invitados"
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/partes.jpg",
        alt: "El letrero dividido en 4 hojas A3"
      },
      {
        type: "text",
        eyebrow: "El letrero",
        title: "Un A1 que sale de una impresora casera",
        body: [
          "El letrero mide 59,4 × 84,1 cm, pero la novia solo tenía hojas A3 y una impresora que imprime sin bordes. Cuatro A3 forman exactamente un A1, así que lo dividí en cuatro.",
          "Para que la unión no se note, bajé la segunda fila de mesas hasta que el corte horizontal cayera en el espacio vacío entre filas. Ningún título de mesa queda partido."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/hoja.jpg",
        alt: "Hoja carta con 9 tarjetas de nombre listas para cortar"
      },
      {
        type: "text",
        eyebrow: "Antes de imprimir",
        title: "Revisar los datos también es diseño",
        body: [
          "Antes de armar las tarjetas comparé la lista que le entregaron a la novia con las respuestas reales de la invitación digital. Encontré tres diferencias: un invitado que figuraba confirmado y no iba, un apellido escrito de dos formas y una alergia que faltaba avisar al banquetero.",
          "Le mostré una lámina con las tres piezas de la mesa antes de imprimir. La aprobó tal cual, y la última versión solo cambió los datos."
        ]
      }
    ]
  },
  {
    slug: "hila",
    kind: "diseno",
    title: "Hila — Sistema de marca",
    short: "Identidad visual y manual de marca para una marca de fruta deshidratada: logo, tipografías, color y aplicaciones.",
    category: "Branding · Identidad visual",
    tags: ["Branding", "Manual de marca", "Packaging"],
    year: "2026",
    role: "Diseño de logo, sistema visual y manual de marca",
    tools: ["Illustrator", "Photoshop", "Mockups"],
    accent: "tangerine",
    cover: "/projects/hila/portada.jpg",
    coverAlt: "Portada del manual de marca de Hila con frutas deshidratadas",
    intro:
      "Hila necesitaba una identidad que transmitiera lo natural y artesanal del producto sin perder frescura. El logo nace de un gajo de naranja deshidratada que se convierte en letra.",
    blocks: [
      { type: "image", src: "/projects/hila/logo.jpg", alt: "Presentación del logo de Hila" },
      {
        type: "text",
        eyebrow: "Concepto",
        title: "Una fruta que se lee como palabra",
        body: [
          "La rodaja de naranja reemplaza la H y la línea que atraviesa el nombre funciona como un hilo, un guiño al nombre de la marca. El resultado es un isotipo reconocible incluso en tamaños mínimos.",
        ],
      },
      {
        type: "manual",
        eyebrow: "Manual de marca",
        title: "El manual completo, página por página",
        folder: "/projects/hila/manual",
        pages: 37,
        // mockups que vienen a baja resolución dentro del archivo original
        lowRes: [31, 32, 33, 34, 35],
      },
      {
        type: "list",
        eyebrow: "Sistema",
        title: "Un manual para que la marca se use bien en cualquier lugar",
        items: [
          { title: "Construcción y márgenes", body: "Retícula de construcción, áreas de seguridad y tamaños mínimos para impresión y pantalla." },
          { title: "Tipografía", body: "Nunito Sans como fuente principal y Rubik para medios digitales." },
          { title: "Color", body: "Paletas para impresión y pantalla, variaciones a un color, negativos y escala de grises." },
          { title: "Usos correctos e incorrectos", body: "Ejemplos claros de qué hacer y qué evitar al aplicar el logo sobre fotografía." },
        ],
      },
    ],
  },
];

export function getProject(slug: string, list: Project[] = PROJECTS) {
  return list.find((p) => p.slug === slug);
}

export function nextProject(slug: string, list: Project[] = PROJECTS) {
  const i = list.findIndex((p) => p.slug === slug);
  return list[(i + 1) % list.length];
}
