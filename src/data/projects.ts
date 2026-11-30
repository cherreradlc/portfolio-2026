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
    title: "Fresco — app de ventas para un pequeño negocio",
    short: "Para un negocio real, que ya aceptó el proyecto: una app para el celular que reemplaza el cuaderno de un vendedor de paltas y huevos.",
    category: "UX/UI · Producto digital",
    tags: ["UX/UI", "Producto", "Web app"],
    year: "2026",
    live: { href: "https://fresco-demo-five.vercel.app", label: "Probar la app" },
    role: "Arquitectura de información, diseño de interfaz y desarrollo con IA",
    tools: ["Diseño UI", "Arquitectura de información", "Next.js", "Web app instalable"],
    accent: "violet",
    cover: "/projects/fresco/inicio.jpg",
    coverAlt: "Pantalla de inicio de la app con lo que le deben y lo vendido hoy",
    screens: ["/projects/fresco/inicio.jpg", "/projects/fresco/ingresar.jpg", "/projects/fresco/nuevo-pedido.jpg"],
    intro:
      "Para un negocio real: un vendedor de paltas, huevos y queso de cabra, por mayor y al detalle, que anota todo en un cuaderno. Diseñé un prototipo funcional, construido con IA, para que venda, cobre y sepa cuánto gana desde el celular. El cliente lo aceptó y ahora lo estamos llevando a su negocio.",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "12", label: "pantallas funcionando" },
          { value: "1 toque", label: "para cobrar por WhatsApp" },
          { value: "< 10 s", label: "meta para anotar un pedido" },
        ],
      },
      {
        type: "text",
        eyebrow: "El desafío",
        title: "Un negocio que vive en la calle, no en una oficina",
        body: [
          "Vende mientras reparte. Con el cuaderno se pierden pedidos, los fiados se olvidan y no sabe cuánto gana en el mes.",
        ],
      },
      {
        type: "video",
        eyebrow: "Recorrido",
        title: "Un día de trabajo en la app",
        body: [
          "Entra a la app, anota un pedido mayorista con pago parcial, registra un cobro y revisa cómo va el mes en finanzas.",
          "Los clientes y las cifras son de ejemplo.",
        ],
        src: "/projects/fresco/recorrido.mp4",
        poster: "/projects/fresco/recorrido-poster.jpg",
        alt: "Video del recorrido por la app en un celular",
      },
      {
        type: "phones",
        eyebrow: "Vender y cobrar",
        title: "Lo del día, a un toque",
        body: "Pedidos, cobros y stock: lo que antes estaba repartido en el cuaderno, ahora en una sola app.",
        images: [
          { src: "/projects/fresco/ingresar.jpg", alt: "Pantalla de bienvenida con el logo de Fresco y el inicio de sesión", caption: "La bienvenida: el logo, un huevo partido mitad palta, y el ingreso." },
          { src: "/projects/fresco/inicio.jpg", alt: "Inicio con deudas, ventas y entregas del día", caption: "Al abrirla: cuánto le deben, lo vendido hoy y qué entregar." },
          { src: "/projects/fresco/nuevo-pedido.jpg", alt: "Nuevo pedido con aviso de precio mayorista", caption: "El precio por mayor se aplica solo, y avisa cuánto falta." },
          { src: "/projects/fresco/pedidos.jpg", alt: "Lista de pedidos con estado de entrega y pago", caption: "Cada pedido dice cómo va la entrega y el pago." },
          { src: "/projects/fresco/cobrar.jpg", alt: "Lista de deudas con botón de WhatsApp", caption: "Quién debe, desde cuándo, y cobro por WhatsApp." },
          { src: "/projects/fresco/cliente.jpg", alt: "Ficha de un cliente con su historial", caption: "La ficha de cada cliente, con su historial." },
          { src: "/projects/fresco/stock.jpg", alt: "Stock de paltas, huevos y queso", caption: "El stock baja solo con cada venta." },
          { src: "/projects/fresco/catalogo.jpg", alt: "Catálogo público con pedido por WhatsApp", caption: "Una página para que sus clientes pidan." },
        ],
      },
      {
        type: "phones",
        eyebrow: "Finanzas",
        title: "Saber cuánto gana, sin ser contador",
        body: "Facturas, resultados y proyecciones en palabras simples. La conexión con el SII está simulada en este prototipo.",
        images: [
          { src: "/projects/fresco/finanzas.jpg", alt: "Resumen de finanzas con sincronización SII", caption: "Facturas por cobrar y por pagar, y la utilidad del mes." },
          { src: "/projects/fresco/facturas.jpg", alt: "Facturas con vencimientos", caption: "Cada factura con su vencimiento." },
          { src: "/projects/fresco/resultados.jpg", alt: "Estado de resultados y productos más vendidos", caption: "Estado de resultados y lo más vendido." },
          { src: "/projects/fresco/proyeccion.jpg", alt: "Gráfico de proyección de ventas", caption: "Cuánto va a vender, para saber cuánto comprar." },
          { src: "/projects/fresco/libros.jpg", alt: "Descarga de libros contables", caption: "Los libros para el contador, en Excel." },
        ],
      },
      {
        type: "code",
        eyebrow: "Diseño + IA",
        title: "Diseñada por mí, construida con IA",
        body: [
          "Fresco no es un prototipo en Figma: es una app que funciona y se instala en el celular. Yo la diseñé y definí cómo debía comportarse; el código lo construí con IA (Claude Code), revisando y probando cada pantalla hasta que funcionara como la diseñé.",
          "Las reglas del negocio viven en el código: el precio por mayor, quién debe y desde cuándo, la proyección de ventas y los libros para el contador. Estos son fragmentos reales.",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "App instalable (PWA)", `${FRESCO_LINEAS.toLocaleString("es-CL")} líneas de código`],
        files: [
          { label: "precioPara()", name: "src/lib/tipos.ts", code: FRESCO_CODE.precios, caption: "El precio por mayor se aplica solo si el cliente es mayorista y llega a la cantidad mínima. También escribe bien las unidades: “1 bandeja”, “3 bandejas”." },
          { label: "deudores()", name: "src/lib/calculos.ts", code: FRESCO_CODE.deudas, caption: "Suma lo que debe cada cliente en sus pedidos entregados y los ordena por antigüedad, para cobrar primero la deuda más vieja." },
          { label: "proyeccion()", name: "src/lib/finanzas.ts", code: FRESCO_CODE.proyeccion, caption: "Estima cómo cierra el mes según el ritmo de ventas y proyecta los próximos 3 meses con una línea de tendencia." },
          { label: "libroDiario()", name: "src/lib/finanzas.ts", code: FRESCO_CODE.libro, caption: "Arma el libro diario para el contador: cada factura se convierte en un asiento con debe y haber, con el IVA separado." },
        ],
      },
      {
        type: "notes",
        eyebrow: "Decisiones de diseño",
        title: "Pensada para una mano y poco tiempo",
        body: "Cada decisión, marcada sobre la pantalla real. Toca una nota para ver dónde está.",
        screens: [
          {
            src: "/projects/fresco/inicio.jpg",
            alt: "Pantalla de inicio de Fresco",
            label: "Inicio",
            notes: [
              { x: 5.1, y: 12.7, w: 89.8, h: 17.2, title: "Lo urgente, arriba", body: "Lo primero que ve es cuánto le deben, con un botón para cobrar. Es lo que más se le olvidaba con el cuaderno." },
              { x: 9.6, y: 61, w: 36.4, h: 2.6, title: "Entrega y pago, por separado", body: "Un pedido puede estar entregado y no pagado. La etiqueta lo dice sin abrir el pedido." },
              { x: 46.7, y: 56.3, w: 43.7, h: 5.6, title: "Un toque, con el pulgar", body: "“Marcar entregado” es grande y queda a la derecha: se usa con una mano mientras reparte." },
            ],
          },
          {
            src: "/projects/fresco/nuevo-pedido.jpg",
            alt: "Pantalla para anotar un pedido nuevo",
            label: "Nuevo pedido",
            notes: [
              { x: 5.1, y: 8.1, w: 89.8, h: 8, title: "Primero, el cliente", body: "Así la app sabe si es mayorista y qué precio le toca, sin preguntar." },
              { x: 56.7, y: 27.2, w: 33.8, h: 5.3, title: "Cantidades sin teclado", body: "Con + y − se anota un pedido sin abrir el teclado del celular." },
              { x: 9.6, y: 34.6, w: 68.2, h: 2.1, title: "Ayuda a vender más", body: "Avisa cuánto falta para el precio por mayor. Es una regla del negocio que antes calculaba de memoria." },
              { x: 5.1, y: 81.5, w: 89.6, h: 5.8, title: "Dos opciones, no un calendario", body: "Casi todo se entrega hoy o mañana, así que basta con dos botones grandes." },
            ],
          },
          {
            src: "/projects/fresco/cobrar.jpg",
            alt: "Pantalla con quién le debe y botones para cobrar",
            label: "Cobrar",
            notes: [
              { x: 56, y: 24.4, w: 34.4, h: 2.5, title: "La deuda más vieja, primero", body: "Ordenados por antigüedad, con un aviso cuando pasa una semana." },
              { x: 9.6, y: 28.4, w: 39.3, h: 5.7, title: "Cobrar sin escribir", body: "Abre WhatsApp con el mensaje ya escrito: el monto y el pedido pendiente." },
              { x: 51.1, y: 28.4, w: 39.3, h: 5.7, title: "Pagos a medias", body: "Registra lo que le pagaron, aunque no sea todo. La deuda se actualiza sola." },
            ],
          },
        ],
      },
      {
        type: "quote",
        text: "La meta: que el cuaderno pase a ser un recuerdo.",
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
