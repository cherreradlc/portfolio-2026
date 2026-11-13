import { FRESCO_CODE, FRESCO_LINEAS } from "./code/fresco";
import { INVITACION_CODE, INVITACION_LINEAS } from "./code/invitacion";
import type { Project } from "./projects";

/**
 * English edition of PROJECTS. Same slugs, order, images and figures; only
 * the copy differs. Keep both files in step when a project changes.
 */
export const PROJECTS_EN: Project[] = [
  {
    slug: "fresco",
    kind: "frontend",
    title: "Fresco — sales app for a small business",
    short: "For a real business that has accepted the project: a phone app that replaces an avocado and egg seller's notebook.",
    category: "UX/UI · Digital product",
    tags: ["UX/UI", "Product", "Web app"],
    year: "2026",
    live: { href: "https://fresco-demo-five.vercel.app", label: "Try the app" },
    role: "Information architecture, interface design and development with AI",
    tools: ["UI design", "Information architecture", "Next.js", "Installable web app"],
    accent: "violet",
    cover: "/projects/fresco/inicio.jpg",
    coverAlt: "App home screen with money owed and today's sales",
    screens: ["/projects/fresco/inicio.jpg", "/projects/fresco/ingresar.jpg", "/projects/fresco/nuevo-pedido.jpg"],
    intro:
      "For a real business: a seller of avocados, eggs and goat cheese, wholesale and retail, who keeps everything in a notebook. I designed a working prototype, built with AI, so he can sell, collect and know what he earns from his phone. The client accepted it, and we are now bringing it into his business.",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "12", label: "working screens" },
          { value: "1 tap", label: "to collect on WhatsApp" },
          { value: "< 10 s", label: "target to log an order" },
        ],
      },
      {
        type: "text",
        eyebrow: "The challenge",
        title: "A business that lives on the street, not in an office",
        body: [
          "He sells while delivering. With the notebook, orders get lost, credit is forgotten and he doesn't know what he earns each month.",
        ],
      },
      {
        type: "video",
        eyebrow: "Walkthrough",
        title: "A working day in the app",
        body: [
          "He signs in, logs a wholesale order with partial payment, records a payment and checks how the month is going in finances.",
          "Clients and figures are examples.",
        ],
        src: "/projects/fresco/recorrido.mp4",
        poster: "/projects/fresco/recorrido-poster.jpg",
        alt: "Video walkthrough of the app on a phone",
      },
      {
        type: "phones",
        eyebrow: "Selling and collecting",
        title: "The day's work, one tap away",
        body: "Orders, payments and stock: what was scattered in the notebook, now in one app.",
        images: [
          { src: "/projects/fresco/ingresar.jpg", alt: "Welcome screen with the Fresco logo and sign-in", caption: "The welcome: the logo, an egg cracked half into avocado, and sign-in." },
          { src: "/projects/fresco/inicio.jpg", alt: "Home with debts, sales and today's deliveries", caption: "On opening: what he's owed, today's sales and what to deliver." },
          { src: "/projects/fresco/nuevo-pedido.jpg", alt: "New order with wholesale price hint", caption: "Wholesale pricing applies itself, and shows what's missing." },
          { src: "/projects/fresco/pedidos.jpg", alt: "Orders with delivery and payment status", caption: "Each order shows delivery and payment." },
          { src: "/projects/fresco/cobrar.jpg", alt: "Debts list with WhatsApp button", caption: "Who owes, since when, and WhatsApp reminders." },
          { src: "/projects/fresco/cliente.jpg", alt: "Client profile with history", caption: "Each client's profile and history." },
          { src: "/projects/fresco/stock.jpg", alt: "Stock of avocados, eggs and cheese", caption: "Stock goes down with every sale." },
          { src: "/projects/fresco/catalogo.jpg", alt: "Public catalog with WhatsApp ordering", caption: "A page for his clients to order." },
        ],
      },
      {
        type: "phones",
        eyebrow: "Finances",
        title: "Knowing what he earns, without being an accountant",
        body: "Invoices, results and projections in plain words. The SII (tax office) sync is simulated in this prototype.",
        images: [
          { src: "/projects/fresco/finanzas.jpg", alt: "Finance summary with tax office sync", caption: "Invoices to collect and to pay, and the month's profit." },
          { src: "/projects/fresco/facturas.jpg", alt: "Invoices with due dates", caption: "Every invoice with its due date." },
          { src: "/projects/fresco/resultados.jpg", alt: "Income statement and best sellers", caption: "Income statement and best sellers." },
          { src: "/projects/fresco/proyeccion.jpg", alt: "Sales projection chart", caption: "Expected sales, to know how much to buy." },
          { src: "/projects/fresco/libros.jpg", alt: "Accounting books download", caption: "Books for the accountant, in Excel." },
        ],
      },
      {
        type: "code",
        eyebrow: "Design + AI",
        title: "Designed by me, built with AI",
        body: [
          "Fresco isn’t a Figma prototype: it’s a working app that installs on the phone. I designed it and defined how it should behave; I built the code with AI (Claude Code), reviewing and testing every screen until it worked the way I designed it.",
          "The business rules live in the code: wholesale pricing, who owes and since when, the sales projection and the accountant’s books. These are real excerpts.",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Installable app (PWA)", `${FRESCO_LINEAS.toLocaleString("en-US")} lines of code`],
        files: [
          { label: "precioPara()", name: "src/lib/tipos.ts", code: FRESCO_CODE.precios, caption: "Wholesale pricing applies only when the client is a wholesaler and reaches the minimum quantity. It also writes units properly: “1 tray”, “3 trays”." },
          { label: "deudores()", name: "src/lib/calculos.ts", code: FRESCO_CODE.deudas, caption: "Adds up what each client owes across delivered orders and sorts them by age, so the oldest debt gets collected first." },
          { label: "proyeccion()", name: "src/lib/finanzas.ts", code: FRESCO_CODE.proyeccion, caption: "Estimates how the month will close at the current pace and projects the next 3 months with a trend line." },
          { label: "libroDiario()", name: "src/lib/finanzas.ts", code: FRESCO_CODE.libro, caption: "Builds the journal for the accountant: every invoice becomes an entry with debit and credit, VAT kept apart." },
        ],
      },
      {
        type: "notes",
        eyebrow: "Design decisions",
        title: "Made for one hand and little time",
        body: "Each decision, marked on the real screen. Tap a note to see where it is.",
        screens: [
          {
            src: "/projects/fresco/inicio.jpg",
            alt: "Fresco home screen",
            label: "Home",
            notes: [
              { x: 5.1, y: 12.7, w: 89.8, h: 17.2, title: "What’s urgent, on top", body: "The first thing he sees is what he’s owed, with a button to collect. It’s what he forgot most with the notebook." },
              { x: 9.6, y: 61, w: 36.4, h: 2.6, title: "Delivery and payment, apart", body: "An order can be delivered and still unpaid. The label says so without opening the order." },
              { x: 46.7, y: 56.3, w: 43.7, h: 5.6, title: "One tap, with the thumb", body: "“Mark delivered” is big and on the right: he uses it one-handed while delivering." },
            ],
          },
          {
            src: "/projects/fresco/nuevo-pedido.jpg",
            alt: "Screen to log a new order",
            label: "New order",
            notes: [
              { x: 5.1, y: 8.1, w: 89.8, h: 8, title: "The client first", body: "So the app knows if they’re a wholesaler and which price applies, without asking." },
              { x: 56.7, y: 27.2, w: 33.8, h: 5.3, title: "Quantities without a keyboard", body: "With + and − an order is logged without opening the phone’s keyboard." },
              { x: 9.6, y: 34.6, w: 68.2, h: 2.1, title: "Helps him sell more", body: "It shows how much is missing for the wholesale price: a business rule he used to work out in his head." },
              { x: 5.1, y: 81.5, w: 89.6, h: 5.8, title: "Two options, not a calendar", body: "Almost everything is delivered today or tomorrow, so two big buttons are enough." },
            ],
          },
          {
            src: "/projects/fresco/cobrar.jpg",
            alt: "Screen showing who owes and buttons to collect",
            label: "Collect",
            notes: [
              { x: 56, y: 24.4, w: 34.4, h: 2.5, title: "Oldest debt first", body: "Sorted by age, with a warning once a week has passed." },
              { x: 9.6, y: 28.4, w: 39.3, h: 5.7, title: "Collect without typing", body: "Opens WhatsApp with the message already written: the amount and the pending order." },
              { x: 51.1, y: 28.4, w: 39.3, h: 5.7, title: "Partial payments", body: "Logs what he was paid, even if it isn’t everything. The debt updates itself." },
            ],
          },
        ],
      },
      {
        type: "quote",
        text: "The goal: the notebook becomes a memory.",
      },
    ],
  },
  {
    slug: "invitacion-verano",
    kind: "frontend",
    title: "Summer wedding invitation",
    short: "A watercolour invitation that blooms when tapped, with music, guided RSVPs and a dashboard for the couple.",
    category: "UX/UI · Digital product",
    tags: ["UX/UI", "Art direction", "Web"],
    year: "2026",
    role: "Experience design, interface, illustration and art direction",
    tools: ["UI design", "Digital watercolour", "Next.js", "Supabase", "Vercel"],
    accent: "wine",
    cover: "/projects/invitacion-verano/portada.jpg",
    coverAlt: "Invitation cover surrounded by watercolour flowers",
    screens: ["/projects/invitacion-verano/portada.jpg", "/projects/invitacion-verano/flor.jpg", "/projects/invitacion-verano/resumen.jpg"],
    intro:
      "An invitation for a summer wedding: full of flowers, bright colours, and as easy to answer as it is to open.",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "123", label: "guests, each with their own RSVP" },
          { value: "2 days", label: "from first design to live" },
          { value: "≈12", label: "misspelled answers on my previous invitation: here they’re picked from a list" },
        ],
      },
      {
        type: "text",
        eyebrow: "The challenge",
        title: "A cheerful invitation that gets good answers",
        body: [
          "The couple wanted something colourful and summery, with the flowers from their reference card. They also wanted tidy answers: on a previous invitation I designed, about 12 answers came in with misspelled songs or allergies.",
          "So allergies are ticked with a tap, and songs are picked from a list, with title and artist.",
          "As of November 2026, 36 of the 123 guests have already confirmed, and the couple sees every answer neatly in their dashboard.",
        ],
      },
      {
        type: "video",
        eyebrow: "Walkthrough",
        title: "How a guest uses it",
        body: [
          "They tap the flower and the invitation opens. They add the date to their calendar, check the map and gift list, and RSVP with their allergies and a song.",
          "Names are examples and the venue is blurred.",
        ],
        src: "/projects/invitacion-verano/recorrido.mp4",
        poster: "/projects/invitacion-verano/recorrido-poster.jpg",
        alt: "Video walkthrough of the summer invitation on a phone",
      },
      {
        type: "phones",
        eyebrow: "The invitation",
        title: "From closed bud to RSVP",
        images: [
          { src: "/projects/invitacion-verano/flor.jpg", alt: "Watercolour peony bud", caption: "A peony that blooms when tapped." },
          { src: "/projects/invitacion-verano/portada.jpg", alt: "Cover with names and flowers", caption: "Watercolour flowers everywhere." },
          { src: "/projects/invitacion-verano/fecha.jpg", alt: "Date, calendar and countdown", caption: "One tap adds the date to the calendar." },
          { src: "/projects/invitacion-verano/lugar.jpg", alt: "Ceremony and reception", caption: "Original illustrations for each section." },
          { src: "/projects/invitacion-verano/dresscode.jpg", alt: "Dress code with colours to avoid", caption: "Dress code and colours to avoid." },
          { src: "/projects/invitacion-verano/itinerario.jpg", alt: "Schedule along a leafy branch", caption: "The schedule follows a leafy branch." },
          { src: "/projects/invitacion-verano/regalos.jpg", alt: "Gifts and an adults-only night", caption: "Warm wording, not rules." },
          { src: "/projects/invitacion-verano/alergias.jpg", alt: "Allergies to tick", caption: "Allergies are ticked with a tap." },
          { src: "/projects/invitacion-verano/cancion.jpg", alt: "Song suggestions", caption: "Songs are picked from a list." },
          { src: "/projects/invitacion-verano/resumen.jpg", alt: "RSVP summary", caption: "A summary of the answers at the end." },
        ],
      },
      {
        type: "video",
        eyebrow: "The couple's dashboard",
        title: "Answers, filtered in one tap",
        body: [
          "The couple see who confirmed, who is pending and who can't come. Each box filters the list.",
          "From there they add or fix guests and see what each one answered.",
        ],
        src: "/projects/invitacion-verano/panel.mp4",
        poster: "/projects/invitacion-verano/panel-poster.jpg",
        alt: "Video of the couple's dashboard",
      },
      {
        type: "phones",
        eyebrow: "The guest list",
        title: "The guest list, in order",
        body: "Here the couple know who is coming and what each guest asked for, without scanning the whole list.",
        images: [
          { src: "/projects/invitacion-verano/admin-resumen.jpg", alt: "Dashboard answer summary", caption: "The summary: each box is a filter." },
          { src: "/projects/invitacion-verano/admin-confirmados.jpg", alt: "Confirmed guests with allergies and song", caption: "Confirmed guests, with allergies and song." },
          { src: "/projects/invitacion-verano/admin-pendientes.jpg", alt: "Pending guests", caption: "Those still to answer." },
        ],
      },
      {
        type: "code",
        eyebrow: "Design + AI",
        title: "Designed by me, built with AI",
        body: [
          "The invitation is a real website: guests RSVP from their phone and the couple sees the answers in their dashboard. I designed the experience and the illustrations; I built the code with AI (Claude Code) on Next.js and Supabase, reviewing every detail before publishing it.",
          "Behind the watercolours there’s code that looks after the guests: their list can’t be downloaded, the music plays well on iPhone and songs come from a real catalogue. These are real excerpts.",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Supabase (PostgreSQL)", "Tailwind CSS 4", "SVG illustrations", `${INVITACION_LINEAS.toLocaleString("en-US")} lines of code`],
        files: [
          { label: "find_guest_by_name()", name: "supabase/migrations/0006_name_and_first_surname.sql", lang: "sql", code: INVITACION_CODE.buscar, caption: "Finds a guest by first name and first surname, ignoring accents and capitals. It requires the exact start of the name, so nobody can pull the list by typing one letter." },
          { label: "GET /api/canciones", name: "src/app/api/canciones/route.ts", code: INVITACION_CODE.canciones, caption: "As the guest types, it suggests songs from the Apple Music catalogue, without duplicate versions or “(feat. …)”, so the DJ’s list stays clean." },
          { label: "play()", name: "src/components/Musica.tsx", code: INVITACION_CODE.musica, caption: "The music fades in over a second and its volume goes through a compressor, so it also works on iPhone, where the regular volume can’t be changed." },
          { label: "RamaItinerario", name: "src/components/Acuarelas.tsx", code: INVITACION_CODE.rama, caption: "Draws the itinerary branch with curves: it crosses the centre at every heart and grows alternating leaves, larger in the middle of each bend." },
        ],
      },
      {
        type: "list",
        eyebrow: "Design decisions",
        title: "Every detail has a reason",
        items: [
          { title: "Real flowers", body: "The bride's chosen watercolours, in high resolution so they stay sharp." },
          { title: "Tidy answers", body: "Tick-box allergies and songs from a list, so most answers can’t be misspelled." },
          { title: "Easy to find yourself", body: "A first name and one surname are enough to RSVP." },
          { title: "Music on opening", body: "It plays when the flower is tapped and can be paused any time." },
        ],
      },
      {
        type: "quote",
        text: "The goal: an invitation that feels like summer and is answered in a minute.",
      },
      {
        type: "quote",
        text: "You understood exactly what I wanted. The platform is super easy to use. 100% recommended.",
        author: "The bride",
      },
    ],
  },
  {
    slug: "papeleria-matrimonio",
    kind: "diseno",
    title: "Wedding stationery",
    short: "Seven printed pieces for a 59-guest wedding: from each table captain's card to an A1 sign made from 4 A3 sheets.",
    category: "Graphic design · Stationery",
    tags: [
      "Graphic design",
      "Print",
      "Stationery"
    ],
    year: "2026",
    role: "Art direction, piece design and print preparation",
    tools: [
      "Claude Code",
      "HTML and CSS for print",
      "Real-ESRGAN (AI)"
    ],
    accent: "sage",
    cover: "/projects/papeleria-boda/portada.jpg",
    coverAlt: "The wedding stationery on a table: sign, table card, place cards and kit",
    intro: "Two friends needed all their wedding stationery in under a week, printed at home on the paper they already had. I designed it as one system: two palettes, two typefaces, and sizes planned around each printer and each cut.",
    blocks: [
      {
        type: "stats",
        items: [
          {
            value: "7",
            label: "different pieces, one system"
          },
          {
            value: "59",
            label: "guests, each with their own card"
          },
          {
            value: "4",
            label: "A3 sheets make the A1 sign"
          }
        ]
      },
      {
        type: "text",
        eyebrow: "The brief",
        title: "Everything printed at home, with what there was",
        body: [
          "The bride already had the paper: A3 sheets, letter sheets and 12 textured opaline cards. Every piece had to fit those formats and come out of a home printer, so I designed the sizes before the decoration.",
          "The pieces fall into two families. The party ones get people going: cards for the table captains, a kit for the morning after, a game and questions for the couple. The table ones bring order: place cards, table number signs and a sign so every guest knows where to sit on arrival."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/sistema.jpg",
        alt: "Stationery color palette and typefaces"
      },
      {
        type: "text",
        eyebrow: "Visual system",
        title: "Two palettes for two moments",
        body: [
          "The party pieces are navy and gold: readable in low light, and they feel like a celebration. The table pieces are olive and champagne, taken from the decor palette the bride sent me, so the stationery blends with the flowers and candles.",
          "What ties both families together is the type: a script for names and titles, and a classic serif for everything that has to be read quickly."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/capitan.jpg",
        alt: "Table captain card: front and back",
        caption: "Faces are blurred and names changed to protect the guests' privacy."
      },
      {
        type: "list",
        eyebrow: "Table captains",
        title: "One card per captain, with their own face",
        items: [
          {
            title: "Every captain is unique",
            body: "I put each person's face on the captain illustration, cut out by hand with an even black outline so it reads as a sticker. Each captain recognizes their card at a glance."
          },
          {
            title: "A hole that fits the bottle",
            body: "The card hangs from the neck of a 750 ml bottle: the hole is 3.4 cm, just wider than the bottle's mouth, so it slides on and stays put."
          },
          {
            title: "Front and back aligned",
            body: "The back is the same for everyone and is mirrored on the A3 sheet, so when printed double-sided each back lands right behind its card."
          },
          {
            title: "Chosen, in the right gender",
            body: "The Spanish text changes for each captain, so nobody gets a card in the wrong gender."
          }
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/kit.jpg",
        alt: "Emergency kit card and game strips"
      },
      {
        type: "text",
        eyebrow: "Kit and game",
        title: "Sizes that separate with a single cut",
        body: [
          "The 60 hangover-kit cards are 8 × 10 cm, butted against each other on the A3 sheet: one cut separates two cards, and 5 sheets cover them all. All the text fits at 12 pt, as the bride asked.",
          "The 21 game prompts are strips as wide as a letter sheet. Long prompts shrink until they fit on two lines, so none of them looks cramped."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/mesa.jpg",
        alt: "Place card, table sign assembled and unfolded"
      },
      {
        type: "list",
        eyebrow: "The tables",
        title: "Made to fold and stand on their own",
        items: [
          {
            title: "The name on both sides",
            body: "The place card folds in half. The back is printed upside down, so once folded it reads the right way from either side of the table."
          },
          {
            title: "A sign that stands by itself",
            body: "The table sign is a tent with a base, like the reference the bride brought. I marked the folds and a striped strip for the glue, so it can be assembled without instructions."
          },
          {
            title: "One guest list",
            body: "The place cards and the sign read the same list. When the seating arrived I entered it once and both pieces updated, with no risk of them disagreeing."
          },
          {
            title: "Counted for the opaline sheets",
            body: "9 place cards and 2 table signs per sheet: everything fits in 10 of the 12 opaline sheets, leaving 2 for a test print."
          }
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/hd.jpg",
        alt: "Before and after: the flowers and the embossed background"
      },
      {
        type: "text",
        eyebrow: "Image quality",
        title: "Flowers that hold up at A1",
        body: [
          "The bride picked watercolor flowers and an embossed-paper background, but both images were small: printed at A1 they would have looked blurry. I enlarged them 4× with an AI model that rebuilds detail, and they ended up above 300 dpi.",
          "The embossing came in white. I tinted it champagne and kept the lines only slightly darker, so it feels like engraved paper without competing with the names."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/letrero.jpg",
        alt: "Welcome sign with the 6 tables and their guests"
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/partes.jpg",
        alt: "The sign split into 4 A3 sheets"
      },
      {
        type: "text",
        eyebrow: "The sign",
        title: "An A1 sign from a home printer",
        body: [
          "The sign is 59.4 × 84.1 cm, but the bride only had A3 paper and a printer that prints borderless. Four A3 sheets make exactly one A1, so I split it in four.",
          "To hide the seam, I moved the second row of tables down until the horizontal cut fell in the empty space between rows. No table title is cut in half."
        ]
      },
      {
        type: "image",
        src: "/projects/papeleria-boda/hoja.jpg",
        alt: "Letter sheet with 9 place cards ready to cut"
      },
      {
        type: "text",
        eyebrow: "Before printing",
        title: "Checking the data is design too",
        body: [
          "Before building the cards I compared the list the bride was given with the real replies from the digital invitation. I found three differences: a guest marked as attending who wasn't coming, a surname spelled two ways, and an allergy the caterer hadn't been told about.",
          "I showed her a single sheet with the three table pieces before printing. She approved it as it was; the final version only changed the data."
        ]
      }
    ]
  },
  {
    slug: "hila",
    kind: "diseno",
    title: "Hila — Brand system",
    short: "Visual identity and brand guidelines for a dried-fruit brand: logo, typefaces, color and applications.",
    category: "Branding · Visual identity",
    tags: ["Branding", "Brand guidelines", "Packaging"],
    year: "2026",
    role: "Logo design, visual system and brand guidelines",
    tools: ["Illustrator", "Photoshop", "Mockups"],
    accent: "tangerine",
    cover: "/projects/hila/portada.jpg",
    coverAlt: "Cover of the Hila brand manual with dried fruit",
    intro:
      "Hila needed an identity that conveyed how natural and handmade the product is without losing freshness. The logo grows out of a slice of dried orange that turns into a letter.",
    blocks: [
      { type: "image", src: "/projects/hila/logo.jpg", alt: "Hila logo presentation" },
      {
        type: "text",
        eyebrow: "Concept",
        title: "A fruit that reads as a word",
        body: [
          "The orange slice replaces the H, and the line running through the name works as a thread — a nod to the brand's name (\"hilo\" means thread in Spanish). The result is a symbol that stays recognizable even at the smallest sizes.",
        ],
      },
      {
        type: "manual",
        eyebrow: "Brand manual",
        title: "The full manual, page by page",
        folder: "/projects/hila/manual",
        pages: 37,
        lowRes: [31, 32, 33, 34, 35],
      },
      {
        type: "list",
        eyebrow: "System",
        title: "A manual so the brand is used well anywhere",
        items: [
          { title: "Construction and clear space", body: "Construction grid, safety areas and minimum sizes for print and screen." },
          { title: "Typography", body: "Nunito Sans as the primary typeface and Rubik for digital media." },
          { title: "Color", body: "Palettes for print and screen, one-color versions, negatives and grayscale." },
          { title: "Correct and incorrect use", body: "Clear examples of what to do and what to avoid when placing the logo over photography." },
        ],
      },
    ],
  },
];
