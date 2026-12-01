import { FRESCO_CODE, FRESCO_LINEAS } from "./code/fresco";
import { INVITACION_CODE, INVITACION_LINEAS } from "./code/invitacion";
import { ALBUM_CODE, ALBUM_LINEAS } from "./code/album";
import type { Project } from "./projects";

/**
 * English edition of PROJECTS. Same slugs, order, images and figures; only
 * the copy differs. Keep both files in step when a project changes.
 */
export const PROJECTS_EN: Project[] = [
  {
    slug: "fresco",
    kind: "frontend",
    title: "Fresco — sales and delivery app for a real business",
    short: "A distributor of avocados, eggs and cheese left the notebook behind: a panel to run the business and a simple app for the driver, with the route on a map.",
    category: "UX/UI · Digital product",
    tags: ["UX/UI", "Product", "Web app"],
    year: "2026",
    live: { href: "https://fresco-muestra.vercel.app", label: "Try the demo" },
    role: "UX/UI, information architecture, UX audit and AI-assisted development",
    tools: ["UI design", "UX audit", "Next.js", "Firebase", "Installable app (PWA)"],
    accent: "violet",
    cover: "/projects/fresco/cel-ruta.jpg",
    coverAlt: "The driver's route with the map and the stops in order",
    screens: ["/projects/fresco/cel-ruta.jpg", "/projects/fresco/cel-ingreso.jpg", "/projects/fresco/cel-entregar.jpg"],
    intro:
      "For a real business that distributes avocados, eggs and goat cheese, and kept everything in a notebook. It started as a prototype the client accepted and became the app the business received in December 2026: a panel for its two administrators and a simple view for the delivery driver. I designed it and built it with AI.",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "2", label: "views: a panel to run the business and an app to deliver" },
          { value: "20", label: "improvements after walking through it as each user, before launch" },
          { value: "5", label: "bugs found testing the live version, before handing it over" },
        ],
      },
      {
        type: "text",
        eyebrow: "The challenge",
        title: "A business that lives on the street, not in an office",
        body: [
          "Two people run it: they buy the stock, set prices and keep the books. A driver goes out every day in the van to deliver and collect payments.",
          "With the notebook, orders got lost, unpaid tabs were forgotten, nobody knew what was left in the warehouse and the month's profit was a guess.",
        ],
      },
      {
        type: "steps",
        eyebrow: "Step by step",
        title: "From prototype to everyday tool",
        body: "How the project moved, from the first idea to the day the business received it.",
        items: [
          { when: "October", title: "A prototype to show the idea", body: "A working phone app: orders, payments and stock. The client tried it and accepted the project." },
          { when: "November", title: "Listening to the business", body: "The conversation brought up what the prototype lacked: two administrators, a driver, purchases at prices that change every week, correcting what was sold and never losing data. And something it didn't need: the tax office connection." },
          { when: "Architecture", title: "Two views, one system", body: "A full panel to run the business, with the logic of management software, and a simple app for the driver. Each sees only what they need, and permissions are checked on the server." },
          { when: "Delivery", title: "The route inside the app", body: "Stops in the best order, the route along the streets and an arrow that moves and turns with him, in Fresco's colors. No jumping to another app." },
          { when: "UX audit", title: "Using it as each of them", body: "I went through the whole app as the driver and as an administrator, looking for weak spots with usability principles. I found 20: I fixed them from critical to minor, then did a second pass." },
          { when: "December", title: "Launch", body: "Installable from the browser, an account for each person, security rules on the server, a daily backup by email and welcome emails in the app's design." },
          { when: "Before handover", title: "Testing the live version", body: "With test accounts I used the real app on a computer and a phone at the same time. I found 5 bugs that only showed up in production and fixed them before the business used it." },
          { when: "In use", title: "Tweaks the daily work asked for", body: "Phone notifications when an order comes in, a remembered session for the driver, passwords saved by the phone and one company email for both administrators." },
        ],
      },
      {
        type: "video",
        eyebrow: "Walkthrough",
        title: "A day in the driver's life",
        body: [
          "He signs in with one tap, sees the first-time guide, sorts the route from where he is, follows the arrow to the first delivery, gets paid in cash and checks his day's cash.",
          "Clients, addresses and figures are examples.",
        ],
        src: "/projects/fresco/reparto.mp4",
        poster: "/projects/fresco/reparto-poster.jpg",
        alt: "Video of the driver's walkthrough on a phone",
      },
      {
        type: "phones",
        eyebrow: "The driver",
        title: "His day, in one hand",
        body: "What he needs on the street and nothing else: what to load, where to go, what to collect and how much he hands over at the end.",
        images: [
          { src: "/projects/fresco/cel-ingreso.jpg", alt: "Sign-in screen with the Administrator and Driver options", caption: "Each person picks their view. The driver stays signed in on his phone." },
          { src: "/projects/fresco/cel-guia.jpg", alt: "Step-by-step guide over the route screen", caption: "A short guide the first time. The ? button shows it again." },
          { src: "/projects/fresco/cel-ruta.jpg", alt: "Route with map, numbered stops and the day's load", caption: "The day's load and the stops in order, on the map." },
          { src: "/projects/fresco/cel-navegar.jpg", alt: "Navigation mode with the arrow and the next delivery", caption: "In Follow me mode, the map turns with him and shows the next delivery." },
          { src: "/projects/fresco/cel-entregar.jpg", alt: "A stop's card with the payment options", caption: "Deliver and get paid in one step." },
          { src: "/projects/fresco/cel-pedido.jpg", alt: "New order with products and their stock", caption: "A new order mid-route, with the stock in view." },
          { src: "/projects/fresco/cel-cobrar.jpg", alt: "Clients who owe, with a WhatsApp reminder button", caption: "Who owes and since when, with the WhatsApp reminder ready." },
          { src: "/projects/fresco/cel-mi-dia.jpg", alt: "The driver's day summary with the cash to hand over", caption: "At the end of the day: how much cash he hands over, and a tap to say he did." },
        ],
      },
      {
        type: "gallery",
        eyebrow: "The panel",
        title: "The whole business, from the computer",
        feature: { src: "/projects/fresco/panel-inicio.jpg", alt: "Panel home with sales, debts, inventory, today's deliveries and what needs attention" },
        images: [
          { src: "/projects/fresco/panel-compras.jpg", alt: "Purchases by batch with cost, what was sold and each batch's profit" },
          { src: "/projects/fresco/panel-dia.jpg", alt: "Day summary with deliveries, payments and each driver's cash" },
          { src: "/projects/fresco/panel-nuevo-pedido.jpg", alt: "Form to add a new order in the panel" },
          { src: "/projects/fresco/panel-usuarios.jpg", alt: "Users and permissions with what each role can do" },
        ],
      },
      {
        type: "notes",
        eyebrow: "Design decisions",
        title: "Made for the van, not the office",
        body: "Each decision, marked on the real screen. Tap a note to see where it is.",
        screens: [
          {
            src: "/projects/fresco/cel-ruta-notas.jpg",
            alt: "The driver's route screen",
            label: "The route",
            notes: [
              { x: 4.6, y: 11.4, w: 90.8, h: 11.8, title: "What goes in the van", body: "The sum of every order of the day: he loads once and doesn't have to go back to the warehouse." },
              { x: 4.9, y: 28.9, w: 90.3, h: 27.5, title: "The map, inside the app", body: "Stops numbered in the best order and the route along the streets, without jumping to another app or losing what he was doing." },
              { x: 4.1, y: 63.8, w: 91.8, h: 7.8, title: "He decides where he starts", body: "An administrator sets the warehouse; the driver chooses whether to start there or from where he is." },
              { x: 24, y: 91.3, w: 27.1, h: 8.7, title: "Taking orders, always at hand", body: "The yellow button sits in the middle, within thumb reach: a client can order mid-route." },
            ],
          },
          {
            src: "/projects/fresco/cel-entregar-notas.jpg",
            alt: "A delivery card with the payment options open",
            label: "Deliver",
            notes: [
              { x: 60.8, y: 26.3, w: 30.7, h: 3.6, title: "What to collect, before arriving", body: "Each stop says whether it's paid or how much is left, so nothing is collected twice or forgotten." },
              { x: 9, y: 31.2, w: 27.7, h: 6.2, title: "Call or message", body: "One tap to call or open WhatsApp if he can't find the address." },
              { x: 8.5, y: 38.1, w: 83.1, h: 18.3, title: "Deliver and collect, in one step", body: "Marking the delivery asks how they paid. If he slips, Undo reverts it: no confirmation pop-ups slowing him down." },
              { x: 50.3, y: 49.9, w: 41, h: 6.4, title: "Unpaid tabs don't get lost", body: "If they didn't pay, it's saved as a debt and shows up in Collect, with the date." },
            ],
          },
        ],
      },
      {
        type: "list",
        eyebrow: "The rules behind it",
        title: "What you don't see, but holds everything up",
        items: [
          { title: "Real profit, by batch", body: "Each purchase is a batch with its own price. Sales take from the oldest batch, so profit uses the real cost even when prices change every week." },
          { title: "Each sees their own", body: "The driver doesn't see costs or profit, and on an order he can only mark delivery and payment. The server checks it, not just the screen." },
          { title: "Works offline", body: "Orders and deliveries can be logged without internet; everything uploads itself when the connection is back." },
          { title: "Nothing gets lost", body: "Every change is logged with who made it, and each morning a full backup arrives in the company's inbox." },
          { title: "Signing in without typing emails", body: "Administrators tap their name and the phone fills in the password; the driver signs in once and stays in." },
          { title: "New order notifications", body: "If an administrator adds an order for him, the driver gets a phone notification, and the other way round." },
        ],
      },
      {
        type: "fixes",
        eyebrow: "Fixes",
        title: "What I found testing, before handing it over",
        body: "Part of the audit and of testing the live version: what broke and how it ended up.",
        items: [
          { before: "Adding the driver failed, but only on the live server: a library wouldn't load there.", after: "I pinned a compatible version and checked it in production: creating an account takes about 4 seconds." },
          { before: "The same client could be added twice, and the driver saw two identical entries.", after: "If the name or WhatsApp already exists, the app warns before saving; when adding an order, it picks the existing one." },
          { before: "Inventory at cost showed “$NaN” when a product had no purchases yet.", after: "A product with no purchases counts as $0, and the home screen always shows a real amount." },
          { before: "On phones, the panel's tables ran off the screen.", after: "On small screens each row becomes a card, with secondary details hidden." },
          { before: "On phones, the step-by-step guide pointed at parts of a menu that was closed.", after: "The menu opens by itself during the guide, so every step points at something visible." },
          { before: "Each administrator typed their email to sign in, and two people couldn't share the company's.", after: "Each taps their name and has their own password; access emails and the backup go to a single company inbox." },
        ],
      },
      {
        type: "code",
        eyebrow: "Design + AI",
        title: "Designed by me, built with AI",
        body: [
          "Fresco isn't a Figma prototype: it's a working app that installs on a phone and keeps its data in the cloud. I designed it and defined how it should behave; I built the code with AI (Claude Code), reviewing and testing every screen in Chrome, Firefox and Safari, on phone and desktop.",
          "The business rules live in the code. These are real excerpts.",
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Firebase", "Vercel", "MapLibre", "Installable app (PWA)", `${FRESCO_LINEAS.toLocaleString("en-US")} lines of code`],
        files: [
          { label: "calcularInventario()", name: "src/lib/inventario.ts", code: FRESCO_CODE.lotes, caption: "Inventory by batch: each sale takes from the oldest batch and carries its real cost. Stock, average cost and each order's profit come from here." },
          { label: "ordenLocal()", name: "src/lib/geo.ts", code: FRESCO_CODE.ruta, caption: "With no internet to fetch the route, the phone sorts it itself: it goes to the nearest stop, then undoes the crossings in the path." },
          { label: "security rules", name: "firestore.rules", code: FRESCO_CODE.reglas, caption: "On the server: the driver can add orders, but when editing one he can only change delivery and payment." },
          { label: "clienteRepetido()", name: "src/lib/clientes.ts", code: FRESCO_CODE.repetido, caption: "Warns if a new client already exists by WhatsApp or name, ignoring case and accents." },
        ],
      },
      {
        type: "quote",
        text: "From prototype to everyday tool: now the notebook can stay in the drawer.",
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
    slug: "album-matrimonio",
    kind: "frontend",
    title: "Shared wedding album",
    short: "A web album where guests upload photos and videos, react and comment, and the couple approves what gets published.",
    category: "UX/UI · Digital product",
    tags: ["UX/UI", "Digital product", "Web"],
    year: "2026",
    role: "Experience and interface design, built with AI",
    tools: ["UI design", "Claude Code", "Supabase", "Cloudflare R2", "Vercel"],
    accent: "sage",
    cover: "/projects/album-boda/portada.jpg",
    coverAlt: "Album cover with watercolour flowers and the button to upload photos",
    screens: ["/projects/album-boda/portada.jpg", "/projects/album-boda/galeria.jpg", "/projects/album-boda/visor.jpg"],
    intro:
      "After the wedding, the photos were scattered across the guests’ phones. The couple needed them in one place: beautiful, easy for anyone, and without losing control of what gets published.",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "1 link", label: "to view, upload, react and comment, with no accounts to create" },
          { value: "38 → 4 s", label: "after tapping Upload, with 18 photos of 12 MP (test on a simulated phone)" },
          { value: "4×", label: "lighter: one minute of 1080p video went from 96 to 22 MB, compressed on the phone (test)" },
        ],
      },
      {
        type: "text",
        eyebrow: "The need",
        title: "The photos were everywhere except with the couple",
        body: [
          "After the wedding, every guest had their own photos and videos. Sending them on WhatsApp compresses them and buries them in chats, and nobody was going to sign up for yet another app just to share them.",
          "The bride wanted an album with the same look as her wedding stationery, where anyone could upload their own, react, comment and download. Later she added one condition: nothing goes live until she has seen it.",
        ],
      },
      {
        type: "phones",
        eyebrow: "The guest",
        title: "Open, browse and leave a memory",
        body: "The photos and names in this demo are changed: the couple appear as Isidora and Martín.",
        images: [
          { src: "/projects/album-boda/portada.jpg", alt: "Album cover with watercolour flowers", caption: "The cover invites guests to share from the first second." },
          { src: "/projects/album-boda/mensajes.jpg", alt: "Guestbook with a featured message", caption: "A guestbook: “How was it for you?”." },
          { src: "/projects/album-boda/galeria.jpg", alt: "Photo grid with filters and sort buttons", caption: "Photos or videos, newest or oldest first." },
          { src: "/projects/album-boda/visor.jpg", alt: "Photo opened edge to edge with reactions below", caption: "The photo edge to edge; reactions right below." },
          { src: "/projects/album-boda/comentarios.jpg", alt: "Comments with each guest’s name", caption: "To comment, you write your name first." },
        ],
      },
      {
        type: "phones",
        eyebrow: "Uploading",
        title: "Lots of photos, in seconds",
        body: "Each photo is prepared once, as soon as it’s picked, while the guest types their name; tapping Upload only has to send them, four at a time. Videos are compressed to 720p on the phone itself and travel straight to Cloudflare R2.",
        images: [
          { src: "/projects/album-boda/subir.jpg", alt: "Upload window with several photos and the guest’s name", caption: "Your name once, and as many photos as you like." },
          { src: "/projects/album-boda/gracias.jpg", alt: "Thank-you message after uploading", caption: "It says uploads are reviewed, without saying who reviews them." },
        ],
      },
      {
        type: "phones",
        eyebrow: "The couple",
        title: "Nothing goes live without their OK",
        body: "When someone uploads, the bride gets an email with thumbnails. She signs in with the same account as her invitation and decides what appears.",
        images: [
          { src: "/projects/album-boda/correo.jpg", alt: "Notification email with thumbnails of the uploads", caption: "An email with what’s new and a button to review." },
          { src: "/projects/album-boda/admin-revisar.jpg", alt: "Dashboard with photos to review and approve or reject buttons", caption: "Approve, reject, or approve everything at once." },
          { src: "/projects/album-boda/admin-publicadas.jpg", alt: "Published photos with a delete button asking for confirmation", caption: "Deleting needs a second tap, to avoid mistakes." },
        ],
      },
      {
        type: "text",
        eyebrow: "How it evolved",
        title: "Shipped first, improved with the bride",
        body: [
          "The first version launched with the gallery, reactions, comments and photo and video uploads. Testing it on a phone revealed two problems: commenting failed outside https, and big batches were slow. I fixed both, and uploads now go four at a time.",
          "Then came the bride’s requests: a guestbook, longer videos (from 50 to 500 MB, with Cloudflare R2) and, above all, control. For that I designed the review step, the email notification and her dashboard.",
          "With guests already using it, I tuned what they noticed most: photos are prepared once as soon as they’re picked, videos are compressed on the phone before uploading and, at the bride’s request, the album opens on whatever she approved last, with buttons to see newest or oldest first.",
        ],
      },
      {
        type: "code",
        eyebrow: "Design + AI",
        title: "Designed by me, built with AI",
        body: [
          "The album is a real website: guests upload from their phone and the couple reviews from their dashboard. I designed the experience and the screens; I built the code with AI (Claude Code) on Supabase, Cloudflare R2 and Vercel, testing every change on phone and desktop.",
          "The rules that protect the album live in the database, not on the screen: even if someone tries to skip the review, they can’t. These are real excerpts.",
        ],
        stack: ["HTML, CSS and JavaScript", "Supabase (PostgreSQL)", "Cloudflare R2", "WebCodecs", "Vercel Functions", "Gmail (notifications)", `${ALBUM_LINEAS.toLocaleString("en-US")} lines of code`],
        files: [
          { label: "Mandatory review", name: "supabase/galeria-moderacion.sql", lang: "sql", code: ALBUM_CODE.revision, caption: "Everything a guest uploads enters as “to review”, and only the signed-in couple can approve or delete it. The rule lives in the database, so there is no way around it." },
          { label: "preparar() + trabajador()", name: "public/app.js", code: ALBUM_CODE.subir, caption: "Each photo is opened only once, as soon as it’s picked, three at a time: that single pass gives the upload version and its thumbnail. On Upload, four “workers” empty the queue." },
          { label: "comprimirVideo()", name: "public/app.js", code: ALBUM_CODE.comprimir, caption: "Converts the video to 720p with the phone’s video chip before uploading. If picture or sound would be lost, or it barely saves space, the original is uploaded instead." },
          { label: "galeria_aviso()", name: "supabase/galeria-moderacion.sql", lang: "sql", code: ALBUM_CODE.aviso, caption: "Groups what’s new into one email, at most every 3 minutes: if someone uploads 20 photos, the bride gets one notice, not twenty." },
        ],
      },
      {
        type: "list",
        eyebrow: "Design decisions",
        title: "Made for every guest",
        items: [
          { title: "No accounts", body: "Typing your name is enough, so any guest of any age can upload photos." },
          { title: "Credit with a camera", body: "Under each photo, a small camera with the name of who uploaded it." },
          { title: "Name before comment", body: "The comment box unlocks once you type your name, so you always know who wrote it." },
          { title: "Discreet review", body: "Guests know uploads are reviewed, but not who reviews them." },
          { title: "Same identity", body: "The champagne emboss, watercolours and olive of the wedding stationery." },
          { title: "Good-quality downloads", body: "Each photo downloads in one tap and still looks good printed." },
          { title: "Newest on top", body: "You land on whatever the couple approved last; one button flips the order." },
          { title: "No video gets lost", body: "If the phone can’t compress, the video is uploaded as is." },
        ],
      },
      {
        type: "quote",
        text: "The goal: gathering the wedding memories should be as easy as sending a photo on WhatsApp.",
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
