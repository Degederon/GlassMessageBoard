/*
 * Glass Message Board card for Home Assistant
 * A frosted-glass household message board: notes, handwriting, dictation,
 * reactions, pinning/expiry and an ambient wall-tablet mode.
 * No build step, no dependencies. Served automatically by the glass_messages integration.
 */
(() => {
  const VERSION = "1.3.1";
  const TAG = "glass-message-board";
  if (customElements.get(TAG)) return;

  const TINTS = {
    clear: "255,255,255",
    rose: "255,128,170",
    amber: "255,196,92",
    mint: "96,232,176",
    sky: "110,182,255",
    violet: "176,138,255",
  };
  const REACTIONS = ["❤️", "😂", "👍", "🎉", "😮", "🙏"];
  const INSERT_EMOJI = ["😀", "😘", "❤️", "🎉", "🍕", "🛒", "🐶", "☕", "🌙", "⭐", "🔑", "🧺"];
  const INK = ["#ffffff", "#ffe066", "#ff8fab", "#7ee8fa", "#b4f8c8", "#ffb26b"];
  const WIDTHS = [0.006, 0.012, 0.022];
  const EXPIRY = [
    { k: "1h", label: "1 hour" },
    { k: "tonight", label: "Tonight" },
    { k: "1d", label: "1 day" },
    { k: "1w", label: "1 week" },
    { k: "never", label: "Keep" },
  ];
  // Words: English, German, Spanish and French. The board follows the language
  // in the viewer's Home Assistant profile; anything missing falls back to English.
  const STRINGS = {
    en: {
      exp_1h: "1 hour", exp_tonight: "Tonight", exp_1d: "1 day", exp_1w: "1 week", exp_keep: "Keep",
      st_heart: "Heart", st_sun: "Sun", st_star: "Star", st_moon: "Moon", st_flower: "Flower", st_smile: "Smile", st_house: "Home",
      st_cake: "Cake", st_gift: "Gift", st_coffee: "Coffee", st_rain: "Rain", st_music: "Music", st_balloon: "Balloon",
      st_pumpkin: "Pumpkin", st_paw: "Paw", st_pizza: "Pizza", st_check: "Done",
      bg_aurora: "Aurora", bg_black: "Black", bg_sunset: "Sunset", bg_ocean: "Ocean", bg_forest: "Forest", bg_lavender: "Lavender",
      bg_ember: "Ember", bg_graphite: "Graphite", bg_midnight: "Midnight", bg_halloween: "Halloween", bg_festive: "Festive",
      tint_clear: "clear", tint_rose: "rose", tint_amber: "amber", tint_mint: "mint", tint_sky: "sky", tint_violet: "violet",
      cf_title: "Title", cf_height: "Height (CSS, e.g. 100vh or 720px)", cf_ambient: "Ambient mode after (0 = off)",
      cf_column: "Note width", cf_bgimg: "Background image URL (optional)", cf_clock: "Show clock",
      default_title: "Messages", stub_title: "Family notes", phone_app: "{name} (phone app)", home: "Home",
      bg_colours: "Background colours", people: "People", leave_note: "Leave a note", wake: "Tap anywhere to wake",
      all: "All", for_me: "For me", just_now: "just now", handwritten: "Handwritten note",
      everyone: "Everyone", everyone_tile: "Everyone", someone: "Someone", pinned: "Pinned", for_you: "For you",
      almost: "Almost there",
      setup_html: "Add the <b>Glass Message Board</b> integration in <b>Settings → Devices &amp; services → Add integration</b>, then reload this page.",
      cant_load: "Couldn't load notes", nothing_here: "Nothing here", welcome: "Welcome to your message board", board_clear: "The board is clear",
      no_match: "No notes match this filter.", start_people: "Start by adding the people in your home. Then anyone can leave them a note.",
      first_note: "Leave the first note: a reminder, a doodle, or just a little love.", add_people: "Add people",
      tap_delete: "Tap again to delete", react: "React {e}", reply: "Reply", unpin: "Unpin", pin: "Pin", delete: "Delete", close: "Close",
      whos_writing: "Who's writing?", whos_for: "Who's it for?", your_message: "Your message", write: "✍️ Write", draw: "🖍️ Draw",
      placeholder: "Write something nice…", speak: "Speak your message", insert: "Insert {e}",
      draw_hint: "Draw with your finger, or tap a sticker below ✨", ink: "Ink {c}", pen_size: "Pen size", undo: "Undo",
      clear_drawing: "Clear drawing", stickers: "Stickers", add_sticker: "Add {name} sticker",
      more_options: "More options: colour, how long it stays, pin", colour: "Colour", stays: "Stays", pin_chip: "📌 Pin", send: "Send",
      type_name: "Type a name", add: "Add", cancel: "Cancel", add_name: "Add name", add_your_name: "Add your name",
      send_to: "Send to {name}", everyone_lc: "everyone", them: "them",
      default: "Default", background: "Background", look_lead: "Pick a colour theme for the board. It changes on every screen showing this board.",
      own_colours: "Your own colours", colour_n: "Colour {n}",
      look_hint_html: "Changing a colour previews it right away. Select <b>Use my colours</b> to keep it.", in_use: "In use", use_mine: "Use my colours",
      people_lead: "Add everyone who uses the board. Their names appear when someone leaves a note.", edit_person: "Edit person",
      add_a_person: "Add a person", name_ph: "Name, for example Maya", picture: "Picture", picture_e: "Picture {e}",
      notify_label: "Send a phone notification when they get a note", optional: "(optional)", dont_notify: "Don't notify",
      install_app: "Install the Home Assistant app on a phone to enable notifications.", save_changes: "Save changes", add_person: "Add person",
      on_board: "On the board", notifies: "Notifies {x}", no_notifications: "No notifications", edit: "Edit", tap_remove: "Tap again to remove",
      remove: "Remove", no_one: "No one yet. Add the first person above.", ha_users: "Home Assistant users", show_ha: "Show Home Assistant users",
      ha_on: "These people from Home Assistant are also on the board.", ha_off: "Hidden. Turn on to also show people from Home Assistant.",
      from_ha: "From Home Assistant", type_name_err: "Please type a name.",
      mic_blocked: "Microphone blocked. Dictation needs HTTPS and mic permission.", dictation: "Dictation: {e}",
    },
    de: {
      exp_1h: "1 Stunde", exp_tonight: "Heute Abend", exp_1d: "1 Tag", exp_1w: "1 Woche", exp_keep: "Behalten",
      st_heart: "Herz", st_sun: "Sonne", st_star: "Stern", st_moon: "Mond", st_flower: "Blume", st_smile: "Lächeln", st_house: "Zuhause",
      st_cake: "Kuchen", st_gift: "Geschenk", st_coffee: "Kaffee", st_rain: "Regen", st_music: "Musik", st_balloon: "Ballon",
      st_pumpkin: "Kürbis", st_paw: "Pfote", st_pizza: "Pizza", st_check: "Erledigt",
      bg_aurora: "Polarlicht", bg_black: "Schwarz", bg_sunset: "Sonnenuntergang", bg_ocean: "Ozean", bg_forest: "Wald", bg_lavender: "Lavendel",
      bg_ember: "Glut", bg_graphite: "Graphit", bg_midnight: "Mitternacht", bg_halloween: "Halloween", bg_festive: "Festlich",
      tint_clear: "klar", tint_rose: "rosa", tint_amber: "bernstein", tint_mint: "mint", tint_sky: "himmelblau", tint_violet: "violett",
      cf_title: "Titel", cf_height: "Höhe (CSS, z. B. 100vh oder 720px)", cf_ambient: "Ruhemodus nach (0 = aus)",
      cf_column: "Notizbreite", cf_bgimg: "Adresse des Hintergrundbilds (optional)", cf_clock: "Uhr anzeigen",
      default_title: "Nachrichten", stub_title: "Familiennotizen", phone_app: "{name} (Handy-App)", home: "Zuhause",
      bg_colours: "Hintergrundfarben", people: "Personen", leave_note: "Notiz schreiben", wake: "Zum Aufwecken irgendwo tippen",
      all: "Alle", for_me: "Für mich", just_now: "gerade eben", handwritten: "Handschriftliche Notiz",
      everyone: "Alle", everyone_tile: "Alle", someone: "Jemand", pinned: "Angeheftet", for_you: "Für dich",
      almost: "Fast geschafft",
      setup_html: "Füge die Integration <b>Glass Message Board</b> unter <b>Einstellungen → Geräte &amp; Dienste → Integration hinzufügen</b> hinzu und lade dann diese Seite neu.",
      cant_load: "Notizen konnten nicht geladen werden", nothing_here: "Hier ist nichts", welcome: "Willkommen bei deiner Pinnwand", board_clear: "Die Pinnwand ist leer",
      no_match: "Keine Notizen passen zu diesem Filter.", start_people: "Füge zuerst die Personen in deinem Zuhause hinzu. Dann kann jeder ihnen eine Notiz hinterlassen.",
      first_note: "Schreib die erste Notiz: eine Erinnerung, eine Kritzelei oder einfach ein bisschen Liebe.", add_people: "Personen hinzufügen",
      tap_delete: "Zum Löschen erneut tippen", react: "Mit {e} reagieren", reply: "Antworten", unpin: "Lösen", pin: "Anheften", delete: "Löschen", close: "Schließen",
      whos_writing: "Wer schreibt?", whos_for: "Für wen ist sie?", your_message: "Deine Nachricht", write: "✍️ Schreiben", draw: "🖍️ Zeichnen",
      placeholder: "Schreib etwas Nettes…", speak: "Nachricht sprechen", insert: "{e} einfügen",
      draw_hint: "Zeichne mit dem Finger oder tippe unten auf einen Sticker ✨", ink: "Farbe {c}", pen_size: "Stiftgröße", undo: "Rückgängig",
      clear_drawing: "Zeichnung löschen", stickers: "Sticker", add_sticker: "Sticker {name} hinzufügen",
      more_options: "Weitere Optionen: Farbe, wie lange sie bleibt, anheften", colour: "Farbe", stays: "Bleibt", pin_chip: "📌 Anheften", send: "Senden",
      type_name: "Name eingeben", add: "Hinzufügen", cancel: "Abbrechen", add_name: "Neu", add_your_name: "Dein Name",
      send_to: "An {name} senden", everyone_lc: "alle", them: "diese Person",
      default: "Standard", background: "Hintergrund", look_lead: "Wähle ein Farbthema für die Pinnwand. Es ändert sich auf jedem Bildschirm, der diese Pinnwand zeigt.",
      own_colours: "Eigene Farben", colour_n: "Farbe {n}",
      look_hint_html: "Wenn du eine Farbe änderst, siehst du sie sofort. Wähle <b>Meine Farben verwenden</b>, um sie zu behalten.", in_use: "Aktiv", use_mine: "Meine Farben verwenden",
      people_lead: "Füge alle hinzu, die die Pinnwand nutzen. Ihre Namen erscheinen, wenn jemand eine Notiz schreibt.", edit_person: "Person bearbeiten",
      add_a_person: "Person hinzufügen", name_ph: "Name, zum Beispiel Maya", picture: "Bild", picture_e: "Bild {e}",
      notify_label: "Handy-Benachrichtigung senden, wenn sie eine Notiz bekommen", optional: "(optional)", dont_notify: "Nicht benachrichtigen",
      install_app: "Installiere die Home Assistant App auf einem Handy, um Benachrichtigungen zu aktivieren.", save_changes: "Änderungen speichern", add_person: "Person hinzufügen",
      on_board: "Auf der Pinnwand", notifies: "Benachrichtigt {x}", no_notifications: "Keine Benachrichtigungen", edit: "Bearbeiten", tap_remove: "Zum Entfernen erneut tippen",
      remove: "Entfernen", no_one: "Noch niemand. Füge oben die erste Person hinzu.", ha_users: "Home Assistant Benutzer", show_ha: "Home Assistant Benutzer anzeigen",
      ha_on: "Diese Personen aus Home Assistant sind auch auf der Pinnwand.", ha_off: "Ausgeblendet. Einschalten, um auch Personen aus Home Assistant zu zeigen.",
      from_ha: "Aus Home Assistant", type_name_err: "Bitte gib einen Namen ein.",
      mic_blocked: "Mikrofon blockiert. Diktieren braucht HTTPS und Mikrofonzugriff.", dictation: "Diktieren: {e}",
    },
    es: {
      exp_1h: "1 hora", exp_tonight: "Esta noche", exp_1d: "1 día", exp_1w: "1 semana", exp_keep: "Mantener",
      st_heart: "Corazón", st_sun: "Sol", st_star: "Estrella", st_moon: "Luna", st_flower: "Flor", st_smile: "Sonrisa", st_house: "Casa",
      st_cake: "Pastel", st_gift: "Regalo", st_coffee: "Café", st_rain: "Lluvia", st_music: "Música", st_balloon: "Globo",
      st_pumpkin: "Calabaza", st_paw: "Huella", st_pizza: "Pizza", st_check: "Hecho",
      bg_aurora: "Aurora", bg_black: "Negro", bg_sunset: "Atardecer", bg_ocean: "Océano", bg_forest: "Bosque", bg_lavender: "Lavanda",
      bg_ember: "Brasa", bg_graphite: "Grafito", bg_midnight: "Medianoche", bg_halloween: "Halloween", bg_festive: "Festivo",
      tint_clear: "transparente", tint_rose: "rosa", tint_amber: "ámbar", tint_mint: "menta", tint_sky: "cielo", tint_violet: "violeta",
      cf_title: "Título", cf_height: "Altura (CSS, p. ej. 100vh o 720px)", cf_ambient: "Modo reposo tras (0 = nunca)",
      cf_column: "Ancho de las notas", cf_bgimg: "Dirección de la imagen de fondo (opcional)", cf_clock: "Mostrar reloj",
      default_title: "Mensajes", stub_title: "Notas de la familia", phone_app: "{name} (app del móvil)", home: "Casa",
      bg_colours: "Colores de fondo", people: "Personas", leave_note: "Dejar una nota", wake: "Toca en cualquier lugar para activar",
      all: "Todas", for_me: "Para mí", just_now: "ahora mismo", handwritten: "Nota a mano",
      everyone: "Todos", everyone_tile: "Todos", someone: "Alguien", pinned: "Fijada", for_you: "Para ti",
      almost: "Ya casi está",
      setup_html: "Añade la integración <b>Glass Message Board</b> en <b>Ajustes → Dispositivos y servicios → Añadir integración</b> y vuelve a cargar esta página.",
      cant_load: "No se pudieron cargar las notas", nothing_here: "No hay nada aquí", welcome: "Te damos la bienvenida a tu tablón de mensajes", board_clear: "El tablón está vacío",
      no_match: "Ninguna nota coincide con este filtro.", start_people: "Empieza añadiendo a las personas de tu casa. Así cualquiera podrá dejarles una nota.",
      first_note: "Deja la primera nota: un recordatorio, un garabato o simplemente un poco de cariño.", add_people: "Añadir personas",
      tap_delete: "Toca de nuevo para borrar", react: "Reaccionar con {e}", reply: "Responder", unpin: "Soltar", pin: "Fijar", delete: "Borrar", close: "Cerrar",
      whos_writing: "¿Quién escribe?", whos_for: "¿Para quién es?", your_message: "Tu mensaje", write: "✍️ Escribir", draw: "🖍️ Dibujar",
      placeholder: "Escribe algo bonito…", speak: "Dicta tu mensaje", insert: "Insertar {e}",
      draw_hint: "Dibuja con el dedo o toca una pegatina de abajo ✨", ink: "Tinta {c}", pen_size: "Grosor del lápiz", undo: "Deshacer",
      clear_drawing: "Borrar el dibujo", stickers: "Pegatinas", add_sticker: "Añadir la pegatina {name}",
      more_options: "Más opciones: color, cuánto dura, fijar", colour: "Color", stays: "Dura", pin_chip: "📌 Fijar", send: "Enviar",
      type_name: "Escribe un nombre", add: "Añadir", cancel: "Cancelar", add_name: "Nuevo", add_your_name: "Tu nombre",
      send_to: "Enviar a {name}", everyone_lc: "todos", them: "esa persona",
      default: "Predeterminado", background: "Fondo", look_lead: "Elige un tema de color para el tablón. Cambia en todas las pantallas que muestran este tablón.",
      own_colours: "Tus propios colores", colour_n: "Color {n}",
      look_hint_html: "Al cambiar un color lo ves al momento. Selecciona <b>Usar mis colores</b> para mantenerlo.", in_use: "En uso", use_mine: "Usar mis colores",
      people_lead: "Añade a todas las personas que usan el tablón. Sus nombres aparecen cuando alguien deja una nota.", edit_person: "Editar persona",
      add_a_person: "Añadir una persona", name_ph: "Nombre, por ejemplo Maya", picture: "Imagen", picture_e: "Imagen {e}",
      notify_label: "Enviar una notificación al móvil cuando reciban una nota", optional: "(opcional)", dont_notify: "No avisar",
      install_app: "Instala la app de Home Assistant en un móvil para activar las notificaciones.", save_changes: "Guardar cambios", add_person: "Añadir persona",
      on_board: "En el tablón", notifies: "Avisa a {x}", no_notifications: "Sin notificaciones", edit: "Editar", tap_remove: "Toca de nuevo para quitar",
      remove: "Quitar", no_one: "Aún no hay nadie. Añade arriba a la primera persona.", ha_users: "Usuarios de Home Assistant", show_ha: "Mostrar usuarios de Home Assistant",
      ha_on: "Estas personas de Home Assistant también están en el tablón.", ha_off: "Ocultas. Actívalo para mostrar también a las personas de Home Assistant.",
      from_ha: "De Home Assistant", type_name_err: "Escribe un nombre.",
      mic_blocked: "Micrófono bloqueado. El dictado necesita HTTPS y permiso para el micrófono.", dictation: "Dictado: {e}",
    },
    fr: {
      exp_1h: "1 heure", exp_tonight: "Ce soir", exp_1d: "1 jour", exp_1w: "1 semaine", exp_keep: "Garder",
      st_heart: "Cœur", st_sun: "Soleil", st_star: "Étoile", st_moon: "Lune", st_flower: "Fleur", st_smile: "Sourire", st_house: "Maison",
      st_cake: "Gâteau", st_gift: "Cadeau", st_coffee: "Café", st_rain: "Pluie", st_music: "Musique", st_balloon: "Ballon",
      st_pumpkin: "Citrouille", st_paw: "Patte", st_pizza: "Pizza", st_check: "Fait",
      bg_aurora: "Aurore", bg_black: "Noir", bg_sunset: "Coucher de soleil", bg_ocean: "Océan", bg_forest: "Forêt", bg_lavender: "Lavande",
      bg_ember: "Braise", bg_graphite: "Graphite", bg_midnight: "Minuit", bg_halloween: "Halloween", bg_festive: "Festif",
      tint_clear: "transparent", tint_rose: "rose", tint_amber: "ambre", tint_mint: "menthe", tint_sky: "ciel", tint_violet: "violet",
      cf_title: "Titre", cf_height: "Hauteur (CSS, par ex. 100vh ou 720px)", cf_ambient: "Mode veille après (0 = jamais)",
      cf_column: "Largeur des notes", cf_bgimg: "Adresse de l'image de fond (facultatif)", cf_clock: "Afficher l'horloge",
      default_title: "Messages", stub_title: "Notes de la famille", phone_app: "{name} (appli mobile)", home: "Maison",
      bg_colours: "Couleurs de fond", people: "Personnes", leave_note: "Laisser une note", wake: "Touchez n'importe où pour réveiller",
      all: "Toutes", for_me: "Pour moi", just_now: "à l'instant", handwritten: "Note manuscrite",
      everyone: "Tout le monde", everyone_tile: "Tous", someone: "Quelqu'un", pinned: "Épinglée", for_you: "Pour vous",
      almost: "Presque terminé",
      setup_html: "Ajoutez l'intégration <b>Glass Message Board</b> dans <b>Paramètres → Appareils et services → Ajouter une intégration</b>, puis rechargez cette page.",
      cant_load: "Impossible de charger les notes", nothing_here: "Rien ici", welcome: "Bienvenue sur votre tableau de messages", board_clear: "Le tableau est vide",
      no_match: "Aucune note ne correspond à ce filtre.", start_people: "Commencez par ajouter les personnes de votre foyer. Ensuite, tout le monde pourra leur laisser une note.",
      first_note: "Laissez la première note : un rappel, un gribouillis ou simplement un peu d'amour.", add_people: "Ajouter des personnes",
      tap_delete: "Touchez à nouveau pour supprimer", react: "Réagir avec {e}", reply: "Répondre", unpin: "Désépingler", pin: "Épingler", delete: "Supprimer", close: "Fermer",
      whos_writing: "Qui écrit ?", whos_for: "Pour qui ?", your_message: "Votre message", write: "✍️ Écrire", draw: "🖍️ Dessiner",
      placeholder: "Écrivez quelque chose de gentil…", speak: "Dicter votre message", insert: "Insérer {e}",
      draw_hint: "Dessinez avec le doigt ou touchez un autocollant ci-dessous ✨", ink: "Encre {c}", pen_size: "Taille du crayon", undo: "Annuler le dernier trait",
      clear_drawing: "Effacer le dessin", stickers: "Autocollants", add_sticker: "Ajouter l'autocollant {name}",
      more_options: "Plus d'options : couleur, durée, épingler", colour: "Couleur", stays: "Durée", pin_chip: "📌 Épingler", send: "Envoyer",
      type_name: "Saisissez un nom", add: "Ajouter", cancel: "Annuler", add_name: "Nouveau", add_your_name: "Votre nom",
      send_to: "Envoyer à {name}", everyone_lc: "tout le monde", them: "cette personne",
      default: "Par défaut", background: "Fond", look_lead: "Choisissez un thème de couleur pour le tableau. Il change sur chaque écran qui affiche ce tableau.",
      own_colours: "Vos propres couleurs", colour_n: "Couleur {n}",
      look_hint_html: "Changer une couleur l'affiche aussitôt. Sélectionnez <b>Utiliser mes couleurs</b> pour la garder.", in_use: "Utilisé", use_mine: "Utiliser mes couleurs",
      people_lead: "Ajoutez toutes les personnes qui utilisent le tableau. Leurs noms apparaissent quand quelqu'un laisse une note.", edit_person: "Modifier la personne",
      add_a_person: "Ajouter une personne", name_ph: "Nom, par exemple Maya", picture: "Image", picture_e: "Image {e}",
      notify_label: "Envoyer une notification sur le téléphone quand elle reçoit une note", optional: "(facultatif)", dont_notify: "Ne pas notifier",
      install_app: "Installez l'application Home Assistant sur un téléphone pour activer les notifications.", save_changes: "Enregistrer", add_person: "Ajouter la personne",
      on_board: "Sur le tableau", notifies: "Notifie {x}", no_notifications: "Aucune notification", edit: "Modifier", tap_remove: "Touchez à nouveau pour retirer",
      remove: "Retirer", no_one: "Personne pour l'instant. Ajoutez la première personne ci-dessus.", ha_users: "Utilisateurs de Home Assistant", show_ha: "Afficher les utilisateurs de Home Assistant",
      ha_on: "Ces personnes de Home Assistant sont aussi sur le tableau.", ha_off: "Masquées. Activez pour afficher aussi les personnes de Home Assistant.",
      from_ha: "Depuis Home Assistant", type_name_err: "Veuillez saisir un nom.",
      mic_blocked: "Micro bloqué. La dictée nécessite HTTPS et l'autorisation du micro.", dictation: "Dictée : {e}",
    },
  };
  const langOf = (hass) =>
    String((hass && ((hass.locale && hass.locale.language) || hass.language)) || navigator.language || "en").slice(0, 2).toLowerCase();
  const pageLang = () => langOf(document.querySelector("home-assistant") && document.querySelector("home-assistant").hass);
  const tr = (lang, key, vars) => {
    const table = STRINGS[lang] || STRINGS.en;
    let s = table[key] ?? STRINGS.en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(v);
    return s;
  };
  const EXPIRY_KEY = { "1h": "exp_1h", tonight: "exp_tonight", "1d": "exp_1d", "1w": "exp_1w", never: "exp_keep" };
  const AVATAR_HUES = [200, 280, 330, 20, 150, 50, 240, 100];
  const MEMBER_EMOJI = ["🙂", "😎", "🥰", "🤓", "🦊", "🐱", "🐶", "🐼", "🦄", "🐸", "🌻", "🌙", "⭐", "🚀", "🎸", "⚽", "🍩", "👵", "👴", "👶"];
  const HUES = [210, 260, 300, 340, 15, 40, 140, 175];
  // Ready-made doodles. Points are in a 0..1 square; each sticker is a list of [colour, points].
  const STICKERS = (() => {
    const TAU = Math.PI * 2;
    const r4 = (v) => Math.round(v * 10000) / 10000;
    const P = (pts) => pts.map(([x, y]) => [r4(x), r4(y)]);
    const arc = (cx, cy, rx, ry, a0, a1, n = 28) =>
      P(Array.from({ length: n + 1 }, (_, i) => {
        const t = a0 + ((a1 - a0) * i) / n;
        return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
      }));
    const ring = (cx, cy, rx, ry = rx, n = 32) => arc(cx, cy, rx, ry, 0, TAU, n);
    // Repeat each corner so the pen smoothing keeps it sharp.
    const line = (...pts) => P(pts.flatMap((pt, i) => (i === 0 || i === pts.length - 1 ? [pt] : [pt, pt, pt])));
    const deg = (d) => (d * Math.PI) / 180;
    const quad = (a, c, b, n = 16) =>
      P(Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n;
        return [0, 1].map((k) => (1 - t) * (1 - t) * a[k] + 2 * (1 - t) * t * c[k] + t * t * b[k]);
      }));
    const wave = (x, y0, y1, amp, n = 20) =>
      P(Array.from({ length: n + 1 }, (_, i) => [x + amp * Math.sin((i / n) * TAU), y0 + ((y1 - y0) * i) / n]));
    const heart = P(
      Array.from({ length: 49 }, (_, i) => {
        const t = (i / 48) * TAU;
        const x = 16 * Math.sin(t) ** 3;
        const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        return [0.5 + (x / 16) * 0.4, 0.52 - (y / 16) * 0.4];
      })
    );
    const star = P(
      Array.from({ length: 11 }, (_, i) => {
        const a = deg(-90 + i * 36);
        const rad = i % 2 ? 0.18 : 0.42;
        return [0.5 + rad * Math.cos(a), 0.54 + rad * Math.sin(a)];
      })
    );
    const moonStart = [0.5 + 0.38 * Math.cos(deg(300)), 0.5 + 0.38 * Math.sin(deg(300))];
    const moonEnd = [0.5 + 0.38 * Math.cos(deg(60)), 0.5 + 0.38 * Math.sin(deg(60))];
    const Y = "#ffe066", PINK = "#ff8fab", CYAN = "#7ee8fa", GREEN = "#81c784", ORANGE = "#ffb26b", WHITE = "#ffffff", LILAC = "#e1bee7", MINT = "#b4f8c8";
    return {
      heart: { name: "Heart", parts: [[PINK, heart]] },
      sun: {
        name: "Sun",
        parts: [
          [Y, ring(0.5, 0.5, 0.2)],
          ...Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * TAU;
            return [Y, line([0.5 + 0.29 * Math.cos(a), 0.5 + 0.29 * Math.sin(a)], [0.5 + 0.42 * Math.cos(a), 0.5 + 0.42 * Math.sin(a)])];
          }),
        ],
      },
      star: { name: "Star", parts: [[Y, star]] },
      moon: { name: "Moon", parts: [[Y, [...arc(0.5, 0.5, 0.38, 0.38, deg(60), deg(300)), ...quad(moonStart, [0.3, 0.5], moonEnd).slice(1)]]] },
      flower: {
        name: "Flower",
        parts: [
          ...Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * TAU;
            return [PINK, ring(0.5 + 0.17 * Math.cos(a), 0.36 + 0.17 * Math.sin(a), 0.09, 0.09, 20)];
          }),
          [Y, ring(0.5, 0.36, 0.07, 0.07, 18)],
          [GREEN, line([0.5, 0.55], [0.5, 0.96])],
          [GREEN, quad([0.5, 0.82], [0.66, 0.66], [0.72, 0.8])],
        ],
      },
      smile: {
        name: "Smile",
        parts: [
          [Y, ring(0.5, 0.5, 0.4)],
          [Y, line([0.37, 0.38], [0.37, 0.46])],
          [Y, line([0.63, 0.38], [0.63, 0.46])],
          [Y, arc(0.5, 0.52, 0.2, 0.18, deg(20), deg(160), 18)],
        ],
      },
      house: {
        name: "Home",
        parts: [
          [CYAN, line([0.12, 0.52], [0.5, 0.14], [0.88, 0.52])],
          [CYAN, line([0.22, 0.44], [0.22, 0.9], [0.78, 0.9], [0.78, 0.44])],
          [ORANGE, line([0.43, 0.9], [0.43, 0.66], [0.57, 0.66], [0.57, 0.9])],
          [Y, line([0.62, 0.56], [0.72, 0.56], [0.72, 0.66], [0.62, 0.66], [0.62, 0.56])],
        ],
      },
      cake: {
        name: "Cake",
        parts: [
          [PINK, line([0.18, 0.56], [0.18, 0.9], [0.82, 0.9], [0.82, 0.56], [0.18, 0.56])],
          [WHITE, P(Array.from({ length: 25 }, (_, i) => [0.18 + (0.64 * i) / 24, 0.68 + 0.03 * Math.sin((i / 24) * TAU * 3)]))],
          [CYAN, line([0.5, 0.56], [0.5, 0.36])],
          [ORANGE, [...arc(0.5, 0.29, 0.04, 0.06, deg(0), deg(180), 10), [0.5, 0.18], [0.54, 0.29]]],
        ],
      },
      gift: {
        name: "Gift",
        parts: [
          [MINT, line([0.2, 0.44], [0.2, 0.9], [0.8, 0.9], [0.8, 0.44])],
          [MINT, line([0.14, 0.32], [0.86, 0.32], [0.86, 0.44], [0.14, 0.44], [0.14, 0.32])],
          [PINK, line([0.5, 0.32], [0.5, 0.9])],
          [PINK, ring(0.41, 0.23, 0.09, 0.07, 18)],
          [PINK, ring(0.59, 0.23, 0.09, 0.07, 18)],
        ],
      },
      coffee: {
        name: "Coffee",
        parts: [
          [ORANGE, line([0.22, 0.42], [0.28, 0.88], [0.64, 0.88], [0.7, 0.42], [0.22, 0.42])],
          [ORANGE, arc(0.71, 0.6, 0.11, 0.11, deg(-80), deg(80), 14)],
          [WHITE, wave(0.38, 0.34, 0.1, 0.03, 14)],
          [WHITE, wave(0.54, 0.34, 0.1, 0.03, 14)],
        ],
      },
      rain: {
        name: "Rain",
        parts: [
          [WHITE, [...arc(0.3, 0.46, 0.1, 0.1, deg(90), deg(270), 12), ...arc(0.46, 0.36, 0.15, 0.15, deg(190), deg(340), 14), ...arc(0.67, 0.42, 0.12, 0.12, deg(220), deg(360), 12), ...arc(0.76, 0.47, 0.09, 0.09, deg(-90), deg(90), 10), [0.3, 0.56]]],
          [CYAN, line([0.36, 0.66], [0.32, 0.78])],
          [CYAN, line([0.52, 0.66], [0.48, 0.82])],
          [CYAN, line([0.68, 0.66], [0.64, 0.78])],
        ],
      },
      music: {
        name: "Music",
        parts: [
          [LILAC, ring(0.35, 0.76, 0.1, 0.07, 18)],
          [LILAC, ring(0.69, 0.69, 0.1, 0.07, 18)],
          [LILAC, line([0.45, 0.75], [0.45, 0.2], [0.79, 0.14], [0.79, 0.68])],
          [LILAC, line([0.45, 0.32], [0.79, 0.26])],
        ],
      },
      balloon: {
        name: "Balloon",
        parts: [
          [PINK, ring(0.5, 0.36, 0.22, 0.28)],
          [PINK, line([0.46, 0.7], [0.5, 0.64], [0.54, 0.7], [0.46, 0.7])],
          [WHITE, wave(0.5, 0.7, 0.98, 0.04, 16)],
        ],
      },
      pumpkin: {
        name: "Pumpkin",
        parts: [
          [ORANGE, ring(0.5, 0.6, 0.36, 0.27)],
          [ORANGE, ring(0.5, 0.6, 0.14, 0.27, 24)],
          [GREEN, quad([0.5, 0.34], [0.49, 0.22], [0.58, 0.16], 8)],
        ],
      },
      paw: {
        name: "Paw",
        parts: [
          [ORANGE, ring(0.5, 0.66, 0.18, 0.15)],
          [ORANGE, ring(0.28, 0.42, 0.07, 0.08, 16)],
          [ORANGE, ring(0.42, 0.28, 0.07, 0.08, 16)],
          [ORANGE, ring(0.58, 0.28, 0.07, 0.08, 16)],
          [ORANGE, ring(0.72, 0.42, 0.07, 0.08, 16)],
        ],
      },
      pizza: {
        name: "Pizza",
        parts: [
          [Y, line([0.18, 0.2], [0.82, 0.2], [0.5, 0.9], [0.18, 0.2])],
          [ORANGE, line([0.16, 0.14], [0.84, 0.14])],
          [PINK, ring(0.41, 0.33, 0.05, 0.05, 12)],
          [PINK, ring(0.59, 0.35, 0.05, 0.05, 12)],
          [PINK, ring(0.5, 0.55, 0.05, 0.05, 12)],
        ],
      },
      check: { name: "Done", parts: [[MINT, line([0.18, 0.55], [0.4, 0.78], [0.84, 0.24])]] },
    };
  })();

  // Background themes: base colour plus three glow colours. Aurora is the default.
  const BACKGROUNDS = {
    aurora: { name: "Aurora", base: "#070b1c", colors: ["#5b6cff", "#ff5fa2", "#22d3c5"] },
    black: { name: "Black", base: "#000000", colors: ["#2c2c30", "#1f1f24", "#3a3a40"] },
    sunset: { name: "Sunset", base: "#1a0a10", colors: ["#ff7a45", "#ff3d77", "#ffc15e"] },
    ocean: { name: "Ocean", base: "#021321", colors: ["#1e88e5", "#00bcd4", "#5c6bc0"] },
    forest: { name: "Forest", base: "#06130c", colors: ["#43a047", "#9ccc65", "#00897b"] },
    lavender: { name: "Lavender", base: "#110c1d", colors: ["#9575cd", "#f48fb1", "#7986cb"] },
    ember: { name: "Ember", base: "#150806", colors: ["#ff5722", "#ffa000", "#d81b60"] },
    graphite: { name: "Graphite", base: "#0b0d10", colors: ["#78909c", "#b0bec5", "#455a64"] },
    midnight: { name: "Midnight", base: "#04050b", colors: ["#283593", "#1565c0", "#4a148c"] },
    halloween: { name: "Halloween", base: "#0c0610", colors: ["#ff6d00", "#8e24aa", "#43a047"] },
    festive: { name: "Festive", base: "#0a1210", colors: ["#e53935", "#43a047", "#fdd835"] },
  };
  const DEFAULT_BACKGROUND = "aurora";
  const darkBase = (hex) => {
    const n = parseInt(String(hex).slice(1), 16);
    if (Number.isNaN(n)) return BACKGROUNDS.aurora.base;
    const mix = (c) => Math.round(c * 0.1 + 6);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(mix);
    return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
  };
  const LAST_SENDER_KEY = "glass-message-board:last-sender";
  const storage = {
    get(k) {
      try {
        return window.localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    set(k, v) {
      try {
        window.localStorage.setItem(k, v);
      } catch (e) {
        /* storage unavailable */
      }
    },
  };

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const hash = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const initials = (name) =>
    String(name || "?")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("") || "?";

  const ICON = {
    pin: '<svg viewBox="0 0 24 24"><path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/></svg>',
    undo: '<svg viewBox="0 0 24 24"><path d="M12.5 8c-2.6 0-5 1-6.9 2.6L2 7v9h9l-3.6-3.6A8 8 0 0 1 20.1 16l2.4-.8A10.5 10.5 0 0 0 12.5 8z"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
    reply: '<svg viewBox="0 0 24 24"><path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>',
    people: '<svg viewBox="0 0 24 24"><path d="M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13zm8 0c-.3 0-.6 0-1 .1a4.2 4.2 0 0 1 2 3.4V19h6v-2.5c0-2.3-4.7-3.5-7-3.5z"/></svg>',
    palette: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0 0 18 1.5 1.5 0 0 0 1.1-2.5 1.5 1.5 0 0 1 1.1-2.5H16a5 5 0 0 0 5-5c0-4.4-4-8-9-8zm-5.5 9A1.5 1.5 0 1 1 8 10.5 1.5 1.5 0 0 1 6.5 12zm3-4A1.5 1.5 0 1 1 11 6.5 1.5 1.5 0 0 1 9.5 8zm5 0A1.5 1.5 0 1 1 16 6.5 1.5 1.5 0 0 1 14.5 8zm3 4a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M3 17.3V21h3.8l11-11.1-3.7-3.7zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24"><path d="M8.6 16.6 13.2 12 8.6 7.4 10 6l6 6-6 6z"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>',
  };

  const STYLE = `
  :host([grid]) { height:100%; }
  :host { display:block; --gm-radius: 26px; --gm-text: #f4f7ff; --gm-dim: rgba(244,247,255,.66);
    font-family: var(--paper-font-body1_-_font-family, "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif); }
  * { box-sizing:border-box; }
  button { font:inherit; color:inherit; cursor:pointer; border:0; background:none; -webkit-tap-highlight-color:transparent; }
  svg { width:1em; height:1em; fill:currentColor; flex:none; }
  .root { position:relative; overflow:hidden; border-radius: var(--ha-card-border-radius, 18px);
    color: var(--gm-text); background: var(--gm-base, #070b1c); transition: background-color 1s ease; min-height: var(--gm-height); height: var(--gm-height); isolation:isolate; }

  /* aurora */
  .aurora { position:absolute; inset:-20%; z-index:-1; filter: blur(70px) saturate(140%); }
  .aurora i { position:absolute; border-radius:50%; opacity:.75; mix-blend-mode:screen; animation: drift 28s ease-in-out infinite alternate; }
  .aurora .b1 { width:60%; height:60%; left:5%; top:5%; background: radial-gradient(circle, var(--gm-c1, #5b6cff) 0%, transparent 65%); }
  .aurora .b2 { width:55%; height:65%; right:0; top:20%; background: radial-gradient(circle, var(--gm-c2, #ff5fa2) 0%, transparent 65%); animation-duration: 34s; animation-delay:-8s; }
  .aurora .b3 { width:70%; height:55%; left:20%; bottom:-5%; background: radial-gradient(circle, var(--gm-c3, #22d3c5) 0%, transparent 65%); animation-duration: 40s; animation-delay:-16s; }
  .bgimg { position:absolute; inset:0; z-index:-1; background-size:cover; background-position:center; opacity:.85; }
  .grain { position:absolute; inset:0; z-index:-1; opacity:.06; pointer-events:none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
  @keyframes drift { 0% { transform: translate(0,0) scale(1); } 50% { transform: translate(8%, -6%) scale(1.12); } 100% { transform: translate(-6%, 7%) scale(.95); } }

  /* glass */
  .glass { position:relative; border-radius: var(--gm-radius);
    background: linear-gradient(140deg, rgba(var(--tint, 255,255,255), .20), rgba(var(--tint,255,255,255), .06) 60%, rgba(var(--tint,255,255,255), .10));
    -webkit-backdrop-filter: blur(24px) saturate(170%); backdrop-filter: blur(24px) saturate(170%);
    border: 1px solid rgba(255,255,255,.22);
    box-shadow: 0 18px 50px -18px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.38), inset 0 -1px 0 rgba(255,255,255,.06); }
  .glass::before { content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none;
    background: linear-gradient(115deg, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 32%); mix-blend-mode: overlay; }

  .ui { position:absolute; inset:0; display:flex; flex-direction:column; padding: clamp(14px, 2.2vw, 28px); gap: clamp(14px, 2vw, 22px);
    transition: opacity .8s ease, filter .8s ease, transform .8s ease; }
  .ambient-on .ui { opacity:0; filter: blur(12px); transform: scale(.98); pointer-events:none; }

  header { display:flex; align-items:center; gap:18px; padding: 14px 18px 14px 24px; flex-wrap:wrap; }
  .clock { display:flex; flex-direction:column; line-height:1; min-width: 7ch; }
  .time { font-size: clamp(30px, 4.2vw, 50px); font-weight:250; letter-spacing:-.02em; font-variant-numeric: tabular-nums; }
  .date { font-size: 13px; color: var(--gm-dim); margin-top:6px; letter-spacing:.04em; text-transform: uppercase; }
  .title { font-size: 15px; color: var(--gm-dim); font-weight:500; padding-left:18px; border-left: 1px solid rgba(255,255,255,.18); align-self:stretch; display:flex; align-items:center; }
  .filters { display:flex; gap:8px; flex:1; justify-content:flex-end; flex-wrap:wrap; align-items:center; }
  .chip { display:inline-flex; align-items:center; gap:8px; padding: 7px 14px 7px 8px; border-radius: 999px; font-size: 14px; min-height:40px;
    background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); transition: background .2s, border-color .2s, transform .15s; }
  .chip.text { padding: 7px 16px; }
  .filters .chip.text { flex-shrink: 0; }
  .chip:active { transform: scale(.96); }
  .chip.on { background: rgba(255,255,255,.26); border-color: rgba(255,255,255,.55); box-shadow: inset 0 1px 0 rgba(255,255,255,.4); }
  .chip .n { font-size: 11px; background: rgba(255,255,255,.22); border-radius: 999px; padding: 1px 7px; }
  .new { display:inline-flex; align-items:center; gap:8px; padding: 12px 22px; border-radius:999px; font-weight:600; font-size:15px;
    background: linear-gradient(135deg, rgba(255,255,255,.95), rgba(225,232,255,.85)); color:#121735; box-shadow: 0 10px 30px -8px rgba(120,140,255,.7); }
  .new svg { font-size:20px; }

  .avatar { width:32px; height:32px; border-radius:50%; flex:none; display:grid; place-items:center; font-size:13px; font-weight:600; overflow:hidden;
    background: linear-gradient(135deg, hsl(var(--h) 80% 65%), hsl(calc(var(--h) + 40) 80% 50%)); color:#fff; border: 1.5px solid rgba(255,255,255,.55); }
  .avatar img { width:100%; height:100%; object-fit:cover; }
  .avatar.lg { width:44px; height:44px; font-size:16px; }
  .avatar.home { --h: 210; }

  main { flex:1; overflow-y:auto; overflow-x:hidden; margin: 0 -8px; padding: 8px 8px 40px; scrollbar-width: none;
    -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 14px, #000 calc(100% - 40px), transparent); mask-image: linear-gradient(to bottom, transparent 0, #000 14px, #000 calc(100% - 40px), transparent); }
  main::-webkit-scrollbar { display:none; }
  .board { columns: var(--gm-col, 300px); column-gap: 20px; }
  .note { break-inside: avoid; margin: 0 0 20px; padding: 18px 20px 16px; display:block; width:100%; text-align:left; cursor:pointer;
    animation: rise .6s cubic-bezier(.2,.8,.2,1) both; transition: transform .25s ease, box-shadow .25s ease; }
  .note:hover { transform: translateY(-3px); }
  .note.pinned { border-color: rgba(255,255,255,.45); }
  .note.forme { box-shadow: 0 0 0 1.5px rgba(var(--tint), .7), 0 0 40px -6px rgba(var(--tint), .75), 0 18px 50px -18px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.38); }
  @keyframes rise { from { opacity:0; transform: translateY(18px) scale(.97); } to { opacity:1; transform:none; } }
  .meta { display:flex; align-items:center; gap:10px; font-size:13px; }
  .who { flex:1; min-width:0; color: var(--gm-dim); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .who b { color: var(--gm-text); font-weight:600; }
  .when { color: var(--gm-dim); font-size:12px; white-space:nowrap; }
  .pin { font-size:16px; color: rgba(255,255,255,.9); transform: rotate(30deg); }
  .badge { font-size:11px; font-weight:600; letter-spacing:.05em; text-transform:uppercase; padding:3px 9px; border-radius:999px; background: rgba(var(--tint),.35); }
  .text { margin: 14px 2px 4px; white-space: pre-wrap; word-break: break-word; line-height:1.38; font-size: 17px; }
  .text.lg { font-size: 22px; line-height:1.3; }
  .text.xl { font-size: clamp(26px, 2.6vw, 34px); line-height:1.15; font-weight:500; letter-spacing:-.01em; }
  .drawing { display:block; width:100%; height:auto; margin-top:12px; filter: drop-shadow(0 2px 6px rgba(0,0,0,.25)); }
  .sticker-shelf { margin-top: 12px; }
  .sticker-shelf .label { margin: 0 0 8px; }
  .sticker-row { display:flex; flex-wrap:wrap; gap:8px; }
  .sticker { width:58px; height:58px; padding:7px; border-radius:16px; background: rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.12); transition: transform .15s, background .2s; }
  .sticker:hover { background: rgba(255,255,255,.16); }
  .sticker:active { transform: scale(.9); }
  .sticker .drawing { margin:0; }
  .drawing path { fill:none; stroke-linecap:round; stroke-linejoin:round; }
  footer { display:flex; align-items:center; gap:6px; margin-top:12px; flex-wrap:wrap; min-height: 6px; }
  .rx { display:inline-flex; align-items:center; gap:4px; padding: 3px 9px; border-radius:999px; background: rgba(255,255,255,.12); font-size:14px; }
  .rx.mine { background: rgba(255,255,255,.3); }
  .rx small { font-size:11px; color: var(--gm-dim); }
  .life { margin-left:auto; font-size:12px; color: var(--gm-dim); display:inline-flex; gap:6px; align-items:center; }

  .empty, .problem { max-width: 520px; margin: 8vh auto 0; padding: 36px; text-align:center; }
  .empty h2, .problem h2 { margin: 0 0 8px; font-weight:500; font-size: 24px; }
  .empty p, .problem p { margin:0; color: var(--gm-dim); line-height:1.5; }
  .empty .big { font-size: 46px; margin-bottom: 10px; }

  /* overlays */
  .scrim { position:absolute; inset:0; z-index:5; display:grid; place-items:center; padding: 16px; background: rgba(5,8,24,.35);
    -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); animation: fade .25s ease both; }
  .scrim[hidden] { display:none; }
  @keyframes fade { from { opacity:0; } }
  .sheet { width: min(760px, 100%); max-height: 100%; overflow:auto; padding: 22px 26px 24px; animation: pop .35s cubic-bezier(.2,.9,.25,1.1) both; scrollbar-width:none; }
  @keyframes pop { from { opacity:0; transform: translateY(24px) scale(.97); } }
  .settled { animation: none !important; }
  .sheet-head { display:flex; align-items:center; justify-content:space-between; margin-bottom: 14px; }
  .sheet-head h2 { margin:0; font-weight:500; font-size: 24px; }
  .icon-btn { width:44px; height:44px; border-radius:50%; display:grid; place-items:center; font-size:22px; background: rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.16); }
  .icon-btn.on { background: #ff4f7b; border-color: transparent; animation: pulse 1.4s ease infinite; }
  @keyframes pulse { 50% { box-shadow: 0 0 0 10px rgba(255,79,123,0); } 0% { box-shadow: 0 0 0 0 rgba(255,79,123,.6); } }
  .row { display:flex; align-items:center; gap:12px; margin: 12px 0; flex-wrap:wrap; }
  .row > label { width: 54px; font-size:12px; letter-spacing:.08em; text-transform:uppercase; color: var(--gm-dim); }
  .row .chips { display:flex; gap:8px; flex-wrap:wrap; flex:1; }
  .tabs { display:inline-flex; padding:4px; border-radius:999px; background: rgba(0,0,0,.2); margin: 8px 0 12px; }
  .tabs button { padding: 9px 20px; border-radius:999px; font-size:14px; color: var(--gm-dim); }
  .tabs button.on { background: rgba(255,255,255,.22); color: var(--gm-text); }
  textarea { width:100%; min-height: 120px; resize:vertical; border-radius: 20px; padding: 16px 18px; font: inherit; font-size: 20px; line-height:1.4;
    color: var(--gm-text); background: rgba(0,0,0,.18); border: 1px solid rgba(255,255,255,.16); outline:none; }
  textarea:focus { border-color: rgba(255,255,255,.45); }
  textarea::placeholder { color: rgba(255,255,255,.4); }
  .tools { display:flex; align-items:center; gap:8px; margin-top:10px; flex-wrap:wrap; }
  .emoji { font-size: 22px; width:40px; height:40px; border-radius:12px; display:grid; place-items:center; }
  .emoji:hover, .emoji:active { background: rgba(255,255,255,.14); }
  .count { margin-left:auto; font-size:12px; color: var(--gm-dim); }
  .pad { position:relative; border-radius: 20px; overflow:hidden; background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.16); aspect-ratio: 16/9; touch-action:none; }
  .pad canvas { position:absolute; inset:0; width:100%; height:100%; cursor: crosshair; }
  .pad .hint { position:absolute; inset:0; display:grid; place-items:center; color: rgba(255,255,255,.35); pointer-events:none; font-size:18px; }
  .swatch { width:32px; height:32px; border-radius:50%; border: 2px solid rgba(255,255,255,.3); }
  .swatch.on { border-color:#fff; box-shadow: 0 0 0 3px rgba(255,255,255,.25); }
  .width { width:40px; height:40px; border-radius:12px; display:grid; place-items:center; }
  .width i { display:block; border-radius:50%; background:#fff; }
  .width.on { background: rgba(255,255,255,.2); }
  .tint-dot { width:34px; height:34px; border-radius:50%; border:2px solid rgba(255,255,255,.3);
    background: linear-gradient(135deg, rgba(var(--tint),.9), rgba(var(--tint),.35)); }
  .tint-dot.on { border-color:#fff; box-shadow: 0 0 0 3px rgba(255,255,255,.25); }
  .sheet-foot { display:flex; align-items:center; gap:12px; margin-top: 18px; }
  .compose-scrim .sheet-foot { position: sticky; bottom: -24px; margin: 12px -26px -24px; padding: 14px 26px 20px;
    background: linear-gradient(to top, rgba(14,18,44,.92) 55%, rgba(14,18,44,0));
    background: linear-gradient(to top, color-mix(in srgb, var(--gm-base, #070b1c) 88%, transparent) 55%, transparent); border-radius: 0 0 var(--gm-radius) var(--gm-radius); }
  .err { color: #ffb3c4; font-size:14px; flex:1; }
  .primary { display:inline-flex; align-items:center; gap:10px; padding: 14px 28px; border-radius:999px; font-weight:600; font-size:16px;
    background: linear-gradient(135deg, #fff, #dfe5ff); color:#121735; box-shadow: 0 10px 30px -8px rgba(120,140,255,.8); }
  .primary[disabled] { opacity:.45; box-shadow:none; }

  .detail { width: min(640px, 100%); padding: 26px 28px; animation: pop .35s cubic-bezier(.2,.9,.25,1.1) both; max-height:100%; overflow:auto; }
  .detail .text { font-size: 26px; }
  .detail .text.xl { font-size: 40px; }
  .reactbar { display:flex; gap:6px; margin-top:18px; padding: 6px; border-radius: 999px; background: rgba(0,0,0,.18); width:max-content; max-width:100%; flex-wrap:wrap; }
  .reactbar button { font-size: 26px; width:50px; height:50px; border-radius:50%; transition: transform .15s; }
  .reactbar button:active { transform: scale(1.35); }
  .reactbar button.mine { background: rgba(255,255,255,.22); }
  .actions { display:flex; gap:10px; margin-top: 18px; flex-wrap:wrap; }
  .actions button { display:inline-flex; align-items:center; gap:8px; padding: 11px 18px; border-radius:999px; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.18); font-size:15px; }
  .actions button.danger { color:#ffc2d1; }
  .actions svg { font-size:18px; }

  /* ambient */
  .ambient { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; padding: 6vh 6vw; text-align:center;
    opacity:0; pointer-events:none; transition: opacity 1.2s ease; }
  .ambient-on .ambient { opacity:1; pointer-events:auto; cursor:pointer; }
  .a-time { font-size: clamp(80px, 15vw, 190px); font-weight: 200; letter-spacing:-.04em; line-height:.9; font-variant-numeric: tabular-nums; text-shadow: 0 10px 60px rgba(0,0,0,.25); }
  .a-date { font-size: clamp(16px, 2vw, 24px); color: var(--gm-dim); margin-top: 10px; letter-spacing:.08em; text-transform: uppercase; }
  .a-spot { margin-top: 6vh; width: min(680px, 90%); padding: 24px 30px; text-align:left; transition: opacity .8s ease, transform .8s ease; }
  .a-spot.out { opacity:0; transform: translateY(12px); }
  .a-spot .text { font-size: clamp(22px, 2.6vw, 32px); }
  .a-hint { position:absolute; bottom: 24px; font-size:13px; color: rgba(255,255,255,.4); letter-spacing:.1em; text-transform: uppercase; }

  .ghost-btn { display:inline-flex; align-items:center; gap:8px; padding: 12px 18px; border-radius:999px; font-size:15px; font-weight:500;
    background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.2); }
  .ghost-btn svg { font-size:20px; }
  .empty .cta { display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top: 20px; }

  /* steps + tiles */
  .step { margin: 18px 0 6px; }
  .step-h { display:flex; align-items:center; gap:10px; margin: 0 0 10px; font-size: 15px; font-weight:600; }
  .step-h i { font-style:normal; width:26px; height:26px; border-radius:50%; display:grid; place-items:center; font-size:13px;
    background: rgba(255,255,255,.9); color:#121735; }
  .step-h small { font-weight:400; color: var(--gm-dim); font-size: 13px; }
  .tiles { display:grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap:10px; }
  .tile { display:flex; flex-direction:column; align-items:center; gap:8px; padding: 12px 6px 10px; border-radius: 20px; min-width:0;
    background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); font-size:14px; transition: background .2s, border-color .2s, transform .15s; }
  .tile span:last-child { max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .tile:active { transform: scale(.96); }
  .tile.on { background: rgba(255,255,255,.26); border-color: rgba(255,255,255,.65); box-shadow: inset 0 1px 0 rgba(255,255,255,.4); }
  .tile .avatar { width:54px; height:54px; font-size: 26px; }
  .tile.add { color: var(--gm-dim); }
  .tile.add .ring { width:54px; height:54px; border-radius:50%; display:grid; place-items:center; font-size:24px; border: 1.5px dashed rgba(255,255,255,.5); }
  .everyone-av { width:54px; height:54px; border-radius:50%; display:grid; place-items:center; font-size:26px;
    background: linear-gradient(135deg, rgba(255,255,255,.35), rgba(255,255,255,.1)); border: 1.5px solid rgba(255,255,255,.55); }
  .quick-add { grid-column: 1 / -1; display:flex; gap:8px; align-items:center; padding: 8px; border-radius: 20px; background: rgba(0,0,0,.2); border:1px solid rgba(255,255,255,.2); }
  .field { flex:1; min-width:0; height: 52px; border-radius: 16px; padding: 0 16px; font: inherit; font-size: 18px; color: var(--gm-text);
    background: rgba(0,0,0,.2); border: 1px solid rgba(255,255,255,.18); outline:none; }
  .field:focus { border-color: rgba(255,255,255,.55); }
  .field::placeholder { color: rgba(255,255,255,.4); }
  select.field { appearance:none; -webkit-appearance:none; font-size:16px; cursor:pointer;
    background-image: linear-gradient(45deg, transparent 50%, rgba(255,255,255,.7) 50%), linear-gradient(135deg, rgba(255,255,255,.7) 50%, transparent 50%);
    background-position: calc(100% - 22px) 23px, calc(100% - 16px) 23px; background-size: 6px 6px; background-repeat:no-repeat; padding-right: 40px; }
  select.field option { color:#121735; }
  .small-btn { padding: 0 18px; height: 44px; border-radius: 999px; font-weight:600; background:#fff; color:#121735; }
  .more { display:inline-flex; align-items:center; gap:6px; margin-top: 16px; font-size:14px; color: var(--gm-dim); padding: 6px 0; }
  .more svg { transition: transform .2s; font-size:18px; }
  .more.open svg { transform: rotate(90deg); }

  /* people panel */
  .lead { margin: -4px 0 16px; color: var(--gm-dim); line-height:1.5; }
  .card-inset { padding: 18px; border-radius: 22px; background: rgba(0,0,0,.18); border: 1px solid rgba(255,255,255,.12); }
  .card-inset h3, .people-sec h3 { margin: 0 0 12px; font-size: 13px; letter-spacing:.08em; text-transform:uppercase; color: var(--gm-dim); font-weight:600; }
  .pform-top { display:flex; gap:14px; align-items:center; }
  .avatar.xl { width:64px; height:64px; font-size:32px; }
  .label { margin: 16px 0 8px; font-size:13px; color: var(--gm-dim); }
  .label .opt { opacity:.7; font-style: italic; }
  .emoji-grid { display:flex; flex-wrap:wrap; gap:4px; }
  .emoji.on { background: rgba(255,255,255,.26); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.7); }
  .hues { display:flex; gap:10px; flex-wrap:wrap; }
  .hue { width:36px; height:36px; border-radius:50%; border:2px solid rgba(255,255,255,.3);
    background: linear-gradient(135deg, hsl(var(--h) 80% 65%), hsl(calc(var(--h) + 40) 80% 50%)); }
  .hue.on { border-color:#fff; box-shadow: 0 0 0 3px rgba(255,255,255,.25); }
  .pform-foot { display:flex; align-items:center; gap:10px; margin-top: 18px; flex-wrap:wrap; }
  .people-sec { margin-top: 22px; }
  .person-row { display:flex; align-items:center; gap:12px; padding: 10px 6px; border-top: 1px solid rgba(255,255,255,.1); }
  .person-row .pinfo { flex:1; min-width:0; }
  .person-row b { display:block; font-weight:500; font-size:16px; }
  .person-row small { color: var(--gm-dim); font-size: 13px; }
  .person-row .ghost-btn { padding: 8px 14px; font-size:14px; }
  .person-row .ghost-btn.danger, .ghost-btn.danger { color:#ffc2d1; }
  .muted { color: var(--gm-dim); margin: 4px 0 0; }
  .switch { position:relative; width:52px; height:30px; border-radius:999px; background: rgba(255,255,255,.18); border:1px solid rgba(255,255,255,.25); flex:none; }
  .switch::after { content:""; position:absolute; top:3px; left:3px; width:22px; height:22px; border-radius:50%; background:#fff; transition: transform .2s; }
  .switch.on { background: #6e7cff; }
  .switch.on::after { transform: translateX(22px); }
  .sec-head { display:flex; align-items:center; justify-content:space-between; gap:12px; }
  .sec-head h3 { margin:0; }

  /* background picker */
  .icon-only { width:44px; height:44px; padding:0; justify-content:center; }
  .bg-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap:12px; }
  .bg-opt { display:flex; flex-direction:column; gap:8px; padding:8px 8px 10px; border-radius:20px; text-align:left; font-size:14px;
    background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); transition: border-color .2s, background .2s; }
  .bg-opt.on { background: rgba(255,255,255,.18); border-color: rgba(255,255,255,.7); }
  .bg-opt .bg-name { display:flex; align-items:center; justify-content:space-between; gap:6px; padding: 0 4px; }
  .bg-opt .bg-name small { color: var(--gm-dim); font-size: 11px; }
  .bg-opt svg { font-size:18px; }
  .bg-prev { position:relative; height:72px; border-radius:14px; overflow:hidden; border:1px solid rgba(255,255,255,.12);
    background: radial-gradient(circle at 22% 30%, var(--p1) 0, transparent 58%), radial-gradient(circle at 82% 40%, var(--p2) 0, transparent 58%),
      radial-gradient(circle at 50% 100%, var(--p3) 0, transparent 62%), var(--pb); }
  .bg-prev i { position:absolute; left:12px; right:30px; top:18px; height:12px; border-radius:6px; background: rgba(255,255,255,.28); }
  .bg-prev i + i { top:38px; right:52px; background: rgba(255,255,255,.18); }
  .custom-row { display:flex; gap:12px; flex-wrap:wrap; align-items:flex-end; }
  .color-field { display:flex; flex-direction:column; gap:6px; font-size:13px; color: var(--gm-dim); }
  .color-field input { width:64px; height:48px; padding:3px; border-radius:14px; border:1px solid rgba(255,255,255,.25); background: rgba(0,0,0,.2); cursor:pointer; }
  .color-field input::-webkit-color-swatch-wrapper { padding:0; }
  .color-field input::-webkit-color-swatch { border:none; border-radius:10px; }
  .color-field input::-moz-color-swatch { border:none; border-radius:10px; }

  @media (max-width: 600px) { .title { display:none; } header { padding: 12px 14px; } .row > label { width:100%; } .new span, .people-btn span { display:none; }
    .sheet { padding: 18px 18px 20px; } .compose-scrim .sheet-foot { margin: 12px -18px -20px; padding: 12px 18px 16px; bottom: -20px; }
    .avatar.xl { width:48px; height:48px; font-size:24px; } .pform-top { gap:10px; } .card-inset { padding: 14px; } }
  @media (prefers-reduced-motion: reduce) { .aurora i, .note, .sheet, .detail { animation: none !important; } }
  `;

  class GlassMessageBoard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._messages = new Map();
      this._serverConfig = {};
      this._filter = "all";
      this._built = false;
      this._ambient = false;
      this._spotIndex = 0;
      this._compose = null;
      this._members = [];
      this._settings = { include_ha_people: true, background: { preset: DEFAULT_BACKGROUND, colors: [] } };
      this._peopleUi = null;
      this._lookUi = null;
    }

    static getStubConfig(hass) {
      return { title: tr(langOf(hass || (document.querySelector("home-assistant") || {}).hass), "stub_title") };
    }

    static getConfigForm() {
      return {
        schema: [
          { name: "title", selector: { text: {} } },
          { name: "height", selector: { text: {} } },
          { name: "ambient_after", selector: { number: { min: 0, max: 900, step: 5, unit_of_measurement: "s", mode: "box" } } },
          { name: "column_width", selector: { number: { min: 200, max: 600, step: 10, unit_of_measurement: "px", mode: "box" } } },
          { name: "background_image", selector: { text: {} } },
          { name: "show_clock", selector: { boolean: {} } },
        ],
        computeLabel: (s) => {
          const key = { title: "cf_title", height: "cf_height", ambient_after: "cf_ambient", column_width: "cf_column", background_image: "cf_bgimg", show_clock: "cf_clock" }[s.name];
          return key ? tr(pageLang(), key) : undefined;
        },
      };
    }

    // Sections dashboards give each card a fixed grid slot. Fill that slot
    // instead of sizing to the screen, so the board never overlaps the cards
    // below it or leaves a gap. A height set in the card's settings still wins.
    set layout(value) {
      this._layout = value;
      this.toggleAttribute("grid", value === "grid");
      if (this._built) this._applyConfig();
    }

    get layout() {
      return this._layout;
    }

    setConfig(config) {
      this._titleDefault = !config || config.title === undefined;
      this._heightSet = !!(config && config.height);
      this._config = {
        height: "calc(100vh - var(--header-height, 56px) - 16px)",
        ambient_after: 90,
        column_width: 300,
        show_clock: true,
        background_image: "",
        ...config,
      };
      if (this._built) this._applyConfig();
    }

    _t(key, vars) {
      return tr(langOf(this._hass), key, vars);
    }

    set hass(hass) {
      const first = !this._hass;
      this._hass = hass;
      if (!this._built) this._build();
      const lang = langOf(hass);
      if (this._lang !== lang) {
        const changed = this._lang !== undefined;
        this._lang = lang;
        if (changed) this._relabel();
      }
      const sig = this._people()
        .map((p) => p.id + p.name + p.pic)
        .join("|");
      if (sig !== this._peopleSig) {
        this._peopleSig = sig;
        this._renderFilters();
        this._renderBoard();
      }
      if (first && this.isConnected) this._subscribe();
    }

    connectedCallback() {
      if (this._hass && !this._unsub) this._subscribe();
      this._tick();
      this._clockTimer = setInterval(() => this._tick(), 15000);
      this._relTimer = setInterval(() => this._renderBoard(), 60000);
      this._resetIdle();
    }

    disconnectedCallback() {
      clearTimeout(this._retryTimer);
      clearInterval(this._clockTimer);
      clearInterval(this._relTimer);
      clearInterval(this._spotTimer);
      clearTimeout(this._idleTimer);
      if (this._unsub) {
        Promise.resolve(this._unsub).then((u) => typeof u === "function" && u()).catch(() => {});
        this._unsub = null;
      }
      this._stopMic();
    }

    getCardSize() {
      return 12;
    }

    getGridOptions() {
      return { columns: "full", rows: 10, min_rows: 6 };
    }

    // ---------------------------------------------------------------- data
    async _subscribe() {
      if (this._unsub || this._subscribing || !this._hass) return;
      this._subscribing = true;
      try {
        this._unsub = await this._hass.connection.subscribeMessage((ev) => this._onEvent(ev), {
          type: "glass_messages/subscribe",
        });
        this._problem = null;
      } catch (err) {
        this._problem = err && (err.code === "unknown_command" || err.code === "not_loaded") ? "setup" : (err && err.message) || String(err);
        this._renderBoard();
        // The integration may still be starting (for example right after a
        // Home Assistant restart). Keep trying so a wall tablet recovers on
        // its own without anyone reloading the page.
        clearTimeout(this._retryTimer);
        if (this.isConnected) this._retryTimer = setTimeout(() => this._subscribe(), 10000);
      }
      this._subscribing = false;
    }

    _onEvent(ev) {
      if (ev.action === "snapshot") {
        this._problem = null;
        this._messages = new Map(ev.messages.map((m) => [m.id, m]));
        this._serverConfig = ev.config || {};
        this._members = ev.members || [];
        this._settings = ev.settings || { include_ha_people: true };
        this._loaded = true;
      } else if (ev.action === "people") {
        this._members = ev.message.members || [];
        this._settings = ev.message.settings || this._settings;
      } else if (ev.action === "removed") {
        this._messages.delete(ev.message.id);
        if (this._openId === ev.message.id) this._closeDetail();
      } else if (ev.message) {
        const isNew = !this._messages.has(ev.message.id);
        this._messages.set(ev.message.id, ev.message);
        if (isNew && this._ambient) this._spotIndex = 0;
        if (this._openId === ev.message.id) this._renderDetail();
      }
      this._renderFilters();
      this._renderBoard();
      if (this._ambient) this._renderSpot(true);
      if (ev.action === "snapshot" || ev.action === "people") {
        this._applyBackground();
        if (this._lookUi) this._renderLook();
        if (this._compose) this._syncCompose();
        if (this._peopleUi) this._renderPeople();
      }
    }

    _sorted() {
      return [...this._messages.values()].sort(
        (a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (a.created < b.created ? 1 : -1)
      );
    }

    _haPeople() {
      const states = (this._hass && this._hass.states) || {};
      return Object.keys(states)
        .filter((id) => id.startsWith("person."))
        .map((id) => ({
          id,
          name: states[id].attributes.friendly_name || id.slice(7),
          pic: states[id].attributes.entity_picture || "",
          user: states[id].attributes.user_id,
          ha: true,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
    }

    _people() {
      const members = (this._members || []).map((m) => ({ id: m.id, name: m.name, emoji: m.emoji, hue: m.hue, notify: m.notify || [], member: true }));
      const ha = this._settings && this._settings.include_ha_people === false ? [] : this._haPeople();
      return [...members, ...ha].sort((a, b) => a.name.localeCompare(b.name));
    }

    _notifyServices() {
      const svcs = Object.keys((this._hass && this._hass.services && this._hass.services.notify) || {}).filter(
        (s) => !["send_message", "persistent_notification"].includes(s)
      );
      const pretty = (s) => {
        const mobile = s.startsWith("mobile_app_");
        const base = (mobile ? s.slice(11) : s).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        return mobile ? this._t("phone_app", { name: base }) : base;
      };
      return svcs
        .sort((a, b) => (b.startsWith("mobile_app_") - a.startsWith("mobile_app_")) || a.localeCompare(b))
        .map((s) => ({ value: `notify.${s}`, label: pretty(s) }));
    }

    _me() {
      const uid = this._hass && this._hass.user && this._hass.user.id;
      return this._people().find((p) => p.user && p.user === uid) || null;
    }

    _myReactKey() {
      const me = this._me();
      return me ? me.id : `user:${this._hass && this._hass.user ? this._hass.user.id : ""}`;
    }

    _person(id, fallbackName) {
      const p = id && [...this._people(), ...this._haPeople()].find((x) => x.id === id);
      if (p) return p;
      return { id: id || "home", name: fallbackName || this._t("home"), pic: "", home: !id };
    }

    _visible() {
      const f = this._filter;
      const all = this._sorted();
      if (f === "all") return all;
      if (f === "mine") {
        const me = this._me();
        return me ? all.filter((m) => m.recipient === me.id || (m.recipient === "everyone" && m.sender !== me.id)) : all;
      }
      return all.filter((m) => m.sender === f || m.recipient === f);
    }

    // ------------------------------------------------------------- render
    _build() {
      this._built = true;
      this.shadowRoot.innerHTML = `
        <style>${STYLE}</style>
        <div class="root">
          <div class="aurora"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>
          <div class="bgimg"></div>
          <div class="grain"></div>
          <div class="ui">
            <header class="glass">
              <div class="clock"><div class="time"></div><div class="date"></div></div>
              <div class="title"></div>
              <nav class="filters"></nav>
              <button class="ghost-btn icon-only" data-action="look" aria-label="${this._t("bg_colours")}" title="${this._t("bg_colours")}">${ICON.palette}</button>
              <button class="ghost-btn people-btn" data-action="people" aria-label="${this._t("people")}">${ICON.people}<span>${this._t("people")}</span></button>
              <button class="new" data-action="compose">${ICON.plus}<span>${this._t("leave_note")}</span></button>
            </header>
            <main><div class="board"></div></main>
          </div>
          <div class="ambient" data-action="wake">
            <div class="a-time"></div><div class="a-date"></div>
            <div class="a-spot glass"></div>
            <div class="a-hint">${this._t("wake")}</div>
          </div>
          <div class="scrim compose-scrim" hidden></div>
          <div class="scrim detail-scrim" hidden></div>
          <div class="scrim people-scrim" hidden></div>
          <div class="scrim look-scrim" hidden></div>
        </div>`;
      const root = this.shadowRoot.querySelector(".root");
      root.addEventListener("click", (e) => this._onClick(e));
      root.addEventListener("pointerdown", () => this._resetIdle(), { passive: true });
      root.addEventListener("keydown", () => this._resetIdle(), { passive: true });
      this._applyConfig();
    }

    // The language changed while the board was open: update the fixed labels.
    _relabel() {
      const q = (sel) => this.shadowRoot.querySelector(sel);
      const look = q('header [data-action="look"]');
      look.setAttribute("aria-label", this._t("bg_colours"));
      look.setAttribute("title", this._t("bg_colours"));
      q('header [data-action="people"]').setAttribute("aria-label", this._t("people"));
      q('header [data-action="people"] span').textContent = this._t("people");
      q('header [data-action="compose"] span').textContent = this._t("leave_note");
      q(".a-hint").textContent = this._t("wake");
      this._applyConfig();
      this._renderFilters();
      this._renderBoard();
    }

    _applyConfig() {
      const c = this._config || {};
      const root = this.shadowRoot.querySelector(".root");
      root.style.setProperty("--gm-height", this._layout === "grid" && !this._heightSet ? "100%" : c.height);
      root.style.setProperty("--gm-col", `${Number(c.column_width) || 300}px`);
      const title = this._titleDefault ? this._t("default_title") : c.title;
      this.shadowRoot.querySelector(".title").textContent = title || "";
      this.shadowRoot.querySelector(".title").style.display = title ? "" : "none";
      this.shadowRoot.querySelector(".clock").style.display = c.show_clock === false ? "none" : "";
      const bg = this.shadowRoot.querySelector(".bgimg");
      bg.style.backgroundImage = c.background_image ? `url("${String(c.background_image).replace(/["\\]/g, "")}")` : "";
      this._tick();
      this._resetIdle();
    }

    _avatar(p, cls = "") {
      const hue = p.hue ?? AVATAR_HUES[hash(p.id) % AVATAR_HUES.length];
      const inner = p.home ? "🏠" : p.emoji ? esc(p.emoji) : p.pic ? `<img src="${esc(p.pic)}" alt="">` : esc(initials(p.name));
      return `<span class="avatar ${cls} ${p.home ? "home" : ""}" style="--h:${hue}">${inner}</span>`;
    }

    _renderFilters() {
      if (!this._built) return;
      const nav = this.shadowRoot.querySelector(".filters");
      const me = this._me();
      const all = this._sorted();
      const count = (fn) => all.filter(fn).length;
      let html = `<button class="chip text ${this._filter === "all" ? "on" : ""}" data-action="filter" data-f="all">${this._t("all")} <span class="n">${all.length}</span></button>`;
      if (me) {
        const n = count((m) => m.recipient === me.id || (m.recipient === "everyone" && m.sender !== me.id));
        html += `<button class="chip text ${this._filter === "mine" ? "on" : ""}" data-action="filter" data-f="mine">${this._t("for_me")} <span class="n">${n}</span></button>`;
      }
      for (const p of this._people()) {
        html += `<button class="chip ${this._filter === p.id ? "on" : ""}" data-action="filter" data-f="${esc(p.id)}" title="${esc(p.name)}">${this._avatar(p)}<span>${esc(p.name.split(" ")[0])}</span></button>`;
      }
      nav.innerHTML = html;
    }

    _relTime(iso, future = false) {
      const t = new Date(iso).getTime();
      if (!t) return "";
      const lang = (this._hass && this._hass.locale && this._hass.locale.language) || navigator.language;
      const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto", style: "short" });
      let diff = (t - Date.now()) / 1000;
      const abs = Math.abs(diff);
      if (!future && abs < 45) return this._t("just_now");
      const units = [
        [60, "second"],
        [3600, "minute", 60],
        [86400, "hour", 3600],
        [604800, "day", 86400],
        [Infinity, "week", 604800],
      ];
      for (let i = 1; i < units.length; i++) {
        if (abs < units[i][0]) return rtf.format(Math.round(diff / units[i][2]), units[i][1]);
      }
      return "";
    }

    _drawingSVG(d) {
      if (!d || !d.strokes) return "";
      const W = 1000;
      const H = Math.round(W / (d.ar || 1.6));
      const paths = d.strokes
        .map((s) => {
          const pts = s.p.map(([x, y]) => [x * W, y * H]);
          if (!pts.length) return "";
          let path = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
          if (pts.length === 1) path += " l0.1 0";
          for (let i = 1; i < pts.length - 1; i++) {
            const mx = (pts[i][0] + pts[i + 1][0]) / 2;
            const my = (pts[i][1] + pts[i + 1][1]) / 2;
            path += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
          }
          if (pts.length > 1) {
            const l = pts[pts.length - 1];
            path += ` L${l[0].toFixed(1)} ${l[1].toFixed(1)}`;
          }
          return `<path d="${path}" stroke="${esc(s.c)}" stroke-width="${(s.w * W).toFixed(1)}"/>`;
        })
        .join("");
      return `<svg class="drawing" viewBox="0 0 ${W} ${H}" role="img" aria-label="${this._t("handwritten")}">${paths}</svg>`;
    }

    _noteHTML(m, opts = {}) {
      const me = this._me();
      const s = this._person(m.sender, m.sender_name);
      const to = m.recipient === "everyone" ? this._t("everyone") : this._person(m.recipient, m.recipient_name || this._t("someone")).name;
      const forMe = me && m.recipient === me.id;
      const tint = TINTS[m.tint] || TINTS.clear;
      const len = (m.text || "").length;
      const size = len && len < 40 ? "xl" : len < 120 ? "lg" : "";
      const mine = this._myReactKey();
      const reactions = Object.entries(m.reactions || {})
        .filter(([, who]) => who.length)
        .map(([e, who]) => `<span class="rx ${who.includes(mine) ? "mine" : ""}">${esc(e)}${who.length > 1 ? `<small>${who.length}</small>` : ""}</span>`)
        .join("");
      const life = m.pinned ? `${ICON.pin} ${this._t("pinned")}` : m.expires_at ? `⏳ ${esc(this._relTime(m.expires_at, true))}` : "";
      const inner = `
          <div class="meta">
            ${this._avatar(s)}
            <div class="who"><b>${esc(s.name)}</b> → ${esc(to)}</div>
            ${forMe ? `<span class="badge">${this._t("for_you")}</span>` : ""}
            <span class="when">${esc(this._relTime(m.created))}</span>
            ${m.pinned ? `<span class="pin">${ICON.pin}</span>` : ""}
          </div>
          ${m.text ? `<div class="text ${size}">${esc(m.text)}</div>` : ""}
          ${this._drawingSVG(m.drawing)}
          ${reactions || life ? `<footer>${reactions}<span class="life">${life}</span></footer>` : ""}`;
      if (opts.bare) return inner;
      return `<button class="note glass ${m.pinned ? "pinned" : ""} ${forMe ? "forme" : ""}" style="--tint:${tint}; ${opts.delay ? `animation-delay:${opts.delay}ms` : ""}" data-action="open" data-id="${esc(m.id)}">${inner}</button>`;
    }

    _renderBoard() {
      if (!this._built) return;
      const board = this.shadowRoot.querySelector(".board");
      if (this._problem === "setup") {
        board.innerHTML = `<div class="problem glass" style="column-span:all"><div class="big">🧩</div><h2>${this._t("almost")}</h2>
          <p>${this._t("setup_html")}</p></div>`;
        return;
      }
      if (this._problem) {
        board.innerHTML = `<div class="problem glass" style="column-span:all"><h2>${this._t("cant_load")}</h2><p>${esc(this._problem)}</p></div>`;
        return;
      }
      if (!this._loaded) {
        board.innerHTML = "";
        return;
      }
      const list = this._visible();
      if (!list.length) {
        const noPeople = !this._people().length;
        const fresh = !this._messages.size;
        board.innerHTML = `<div class="empty glass" style="column-span:all"><div class="big">${fresh && noPeople ? "👋" : "✨"}</div>
          <h2>${this._t(!fresh ? "nothing_here" : noPeople ? "welcome" : "board_clear")}</h2>
          <p>${this._t(!fresh ? "no_match" : noPeople ? "start_people" : "first_note")}</p>
          ${fresh ? `<div class="cta">${noPeople ? `<button class="new" data-action="people">${ICON.people}<span>${this._t("add_people")}</span></button>` : ""}
            <button class="${noPeople ? "ghost-btn" : "new"}" data-action="compose">${ICON.plus}<span>${this._t("leave_note")}</span></button></div>` : ""}</div>`;
        return;
      }
      const animate = !this._renderedOnce;
      board.innerHTML = list.map((m, i) => this._noteHTML(m, { delay: animate ? i * 60 : 0 })).join("");
      if (!animate) board.querySelectorAll(".note").forEach((n) => (n.style.animation = "none"));
      this._renderedOnce = true;
    }

    _tick() {
      if (!this._built) return;
      const now = new Date();
      const lang = (this._hass && this._hass.locale && this._hass.locale.language) || navigator.language;
      const time = now.toLocaleTimeString(lang, { hour: "numeric", minute: "2-digit" });
      const date = now.toLocaleDateString(lang, { weekday: "long", month: "long", day: "numeric" });
      this.shadowRoot.querySelector(".time").textContent = time;
      this.shadowRoot.querySelector(".date").textContent = date;
      this.shadowRoot.querySelector(".a-time").textContent = time;
      this.shadowRoot.querySelector(".a-date").textContent = date;
    }

    // ------------------------------------------------------------- events
    _onClick(e) {
      const el = e.target.closest("[data-action]");
      if (!el) return;
      const a = el.dataset.action;
      const id = el.dataset.id;
      switch (a) {
        case "wake":
          this._setAmbient(false);
          break;
        case "filter":
          this._filter = el.dataset.f;
          this._renderedOnce = false;
          this._renderFilters();
          this._renderBoard();
          break;
        case "compose":
          this._openCompose();
          break;
        case "people":
          this._openPeople();
          break;
        case "look":
          this._openLook();
          break;
        case "open":
          this._openDetail(id);
          break;
        case "close-detail":
          this._closeDetail();
          break;
        case "react":
          this._call({ type: "glass_messages/react", message_id: this._openId, emoji: el.dataset.emoji });
          break;
        case "pin": {
          const m = this._messages.get(this._openId);
          if (m) this._call({ type: "glass_messages/pin", message_id: m.id, pinned: !m.pinned });
          break;
        }
        case "delete":
          if (el.dataset.confirm) {
            this._call({ type: "glass_messages/delete", message_id: this._openId }).then((ok) => ok && this._closeDetail());
          } else {
            el.dataset.confirm = "1";
            el.querySelector("span").textContent = this._t("tap_delete");
          }
          break;
        case "reply": {
          const m = this._messages.get(this._openId);
          this._closeDetail();
          this._openCompose(m && m.sender ? { to: m.sender } : {});
          break;
        }
        default:
          if (a.startsWith("p-")) this._onPeopleClick(el, a);
          else if (a.startsWith("l-")) this._onLookClick(el, a);
          else if (this._compose) this._onComposeClick(el, a);
      }
    }

    async _call(msg) {
      try {
        await this._hass.callWS(msg);
        return true;
      } catch (err) {
        this._toastError((err && err.message) || String(err));
        return false;
      }
    }

    _toastError(text) {
      const target =
        this.shadowRoot.querySelector(".detail .err") ||
        this.shadowRoot.querySelector(".people-scrim:not([hidden]) .err") ||
        this.shadowRoot.querySelector(".compose-scrim:not([hidden]) .sheet-foot .err");
      if (target) target.textContent = text;
      else console.warn("[glass-message-board]", text);
    }

    // --------------------------------------------------------------- detail
    _openDetail(id) {
      this._openId = id;
      this._renderDetail();
      this.shadowRoot.querySelector(".detail-scrim").hidden = false;
    }

    _closeDetail() {
      this._openId = null;
      const s = this.shadowRoot.querySelector(".detail-scrim");
      s.hidden = true;
      s.innerHTML = "";
    }

    _canModify(m) {
      const u = this._hass && this._hass.user;
      if (!u) return false;
      if (u.is_admin || m.sender_user_id === u.id) return true;
      const me = this._me();
      return !!me && (m.sender === me.id || m.recipient === me.id);
    }

    _renderDetail() {
      const m = this._messages.get(this._openId);
      const scrim = this.shadowRoot.querySelector(".detail-scrim");
      if (!m) return this._closeDetail();
      const mine = this._myReactKey();
      const reacted = (e) => ((m.reactions || {})[e] || []).includes(mine);
      const canEdit = this._canModify(m);
      const settled = scrim.querySelector(".detail") ? " settled" : "";
      scrim.innerHTML = `
        <div class="detail glass${settled}" style="--tint:${TINTS[m.tint] || TINTS.clear}">
          ${this._noteHTML(m, { bare: true })}
          <div class="reactbar">${REACTIONS.map((e) => `<button class="${reacted(e) ? "mine" : ""}" data-action="react" data-emoji="${e}" aria-label="${this._t("react", { e })}">${e}</button>`).join("")}</div>
          <div class="actions">
            ${m.sender ? `<button data-action="reply">${ICON.reply}<span>${this._t("reply")}</span></button>` : ""}
            <button data-action="pin">${ICON.pin}<span>${this._t(m.pinned ? "unpin" : "pin")}</span></button>
            ${canEdit ? `<button class="danger" data-action="delete">${ICON.trash}<span>${this._t("delete")}</span></button>` : ""}
            <span style="flex:1"></span>
            <button data-action="close-detail">${ICON.close}<span>${this._t("close")}</span></button>
          </div>
          <div class="err" style="margin-top:10px"></div>
        </div>`;
      scrim.onclick = (e) => {
        if (e.target === scrim) this._closeDetail();
      };
    }

    // -------------------------------------------------------------- compose
    _defaultExpiry() {
      const h = this._serverConfig.default_expiry_hours;
      if (h === 0) return "never";
      if (h === undefined || h === null) return "1d";
      if (h <= 1) return "1h";
      if (h <= 24) return "1d";
      return "1w";
    }

    _defaultSender() {
      const me = this._me();
      if (me) return me.id;
      const last = storage.get(LAST_SENDER_KEY);
      return last && this._people().some((p) => p.id === last) ? last : null;
    }

    _openCompose(preset = {}) {
      this._compose = {
        from: this._defaultSender(),
        to: preset.to || "everyone",
        mode: "write",
        tint: "clear",
        expiry: this._defaultExpiry(),
        pinned: false,
        more: false,
        adding: null,
        newName: "",
        ink: INK[0],
        width: WIDTHS[1],
        strokes: [],
        groups: [],
        stickersPlaced: 0,
        sending: false,
      };
      const scrim = this.shadowRoot.querySelector(".compose-scrim");
      scrim.innerHTML = `
        <div class="sheet glass">
          <div class="sheet-head"><h2>${this._t("leave_note")}</h2><button class="icon-btn" data-action="c-close" aria-label="${this._t("close")}">${ICON.close}</button></div>
          <section class="step">
            <h3 class="step-h"><i>1</i>${this._t("whos_writing")}</h3>
            <div class="tiles c-from"></div>
          </section>
          <section class="step">
            <h3 class="step-h"><i>2</i>${this._t("whos_for")}</h3>
            <div class="tiles c-to"></div>
          </section>
          <section class="step">
            <h3 class="step-h"><i>3</i>${this._t("your_message")}</h3>
            <div class="tabs"><button data-action="c-mode" data-mode="write">${this._t("write")}</button><button data-action="c-mode" data-mode="draw">${this._t("draw")}</button></div>
            <div class="pane-write">
              <textarea id="gm-c-text" maxlength="2000" placeholder="${this._t("placeholder")}"></textarea>
              <div class="tools">
                <button class="icon-btn c-mic" data-action="c-mic" aria-label="${this._t("speak")}" title="${this._t("speak")}">${ICON.mic}</button>
                ${INSERT_EMOJI.map((e) => `<button class="emoji" data-action="c-emoji" data-emoji="${e}" aria-label="${this._t("insert", { e })}">${e}</button>`).join("")}
                <span class="count">0 / 2000</span>
              </div>
            </div>
            <div class="pane-draw" hidden>
              <div class="pad"><canvas></canvas><div class="hint">${this._t("draw_hint")}</div></div>
              <div class="tools">
                ${INK.map((c) => `<button class="swatch" data-action="c-ink" data-ink="${c}" style="background:${c}" aria-label="${this._t("ink", { c })}"></button>`).join("")}
                <span style="width:10px"></span>
                ${WIDTHS.map((w) => `<button class="width" data-action="c-width" data-w="${w}" aria-label="${this._t("pen_size")}"><i style="width:${Math.round(w * 600)}px;height:${Math.round(w * 600)}px"></i></button>`).join("")}
                <span style="flex:1"></span>
                <button class="icon-btn" data-action="c-undo" aria-label="${this._t("undo")}">${ICON.undo}</button>
                <button class="icon-btn" data-action="c-clear" aria-label="${this._t("clear_drawing")}">${ICON.trash}</button>
              </div>
              <div class="sticker-shelf">
                <div class="label">${this._t("stickers")}</div>
                <div class="sticker-row">${Object.entries(STICKERS)
                  .map(([k, st]) => `<button class="sticker" data-action="c-sticker" data-sticker="${k}" aria-label="${esc(this._t("add_sticker", { name: this._t("st_" + k) }))}" title="${esc(this._t("st_" + k))}">${this._drawingSVG({ ar: 1, strokes: st.parts.map(([c, pts]) => ({ c, w: 0.05, p: pts })) })}</button>`)
                  .join("")}</div>
              </div>
            </div>
          </section>
          <button class="more" data-action="c-more">${ICON.chevron}<span>${this._t("more_options")}</span></button>
          <div class="c-options" hidden>
            <div class="row"><label>${this._t("colour")}</label><div class="chips">${Object.keys(TINTS)
              .map((t) => `<button class="tint-dot" data-action="c-tint" data-tint="${t}" style="--tint:${TINTS[t]}" aria-label="${this._t("tint_" + t)}" title="${this._t("tint_" + t)}"></button>`)
              .join("")}</div></div>
            <div class="row"><label>${this._t("stays")}</label><div class="chips">${EXPIRY.map(
              (x) => `<button class="chip text" data-action="c-exp" data-exp="${x.k}">${this._t(EXPIRY_KEY[x.k])}</button>`
            ).join("")}<button class="chip text c-pin" data-action="c-pin">${this._t("pin_chip")}</button></div></div>
          </div>
          <div class="sheet-foot"><span class="err"></span><button class="primary" data-action="c-send">${ICON.send}<span class="send-label">${this._t("send")}</span></button></div>
        </div>`;
      scrim.hidden = false;
      scrim.onclick = (e) => {
        if (e.target === scrim) this._closeCompose();
      };
      const ta = scrim.querySelector("textarea");
      ta.addEventListener("input", () => this._syncCompose(false));
      scrim.addEventListener("input", (e) => {
        if (e.target.classList.contains("q-name") && this._compose) this._compose.newName = e.target.value;
      });
      scrim.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && e.target.classList.contains("q-name")) {
          e.preventDefault();
          this._quickAdd();
        }
      });
      if (!(window.SpeechRecognition || window.webkitSpeechRecognition)) scrim.querySelector(".c-mic").style.display = "none";
      this._setupPad(scrim.querySelector(".pad"));
      this._syncCompose();
      if (this._compose.from || !this._people().length) setTimeout(() => ta.focus(), 60);
    }

    _closeCompose() {
      this._stopMic();
      if (this._padObserver) this._padObserver.disconnect();
      this._compose = null;
      const s = this.shadowRoot.querySelector(".compose-scrim");
      s.hidden = true;
      s.innerHTML = "";
      this._resetIdle();
    }

    _tile(p, action, on) {
      return `<button class="tile ${on ? "on" : ""}" data-action="${action}" data-id="${esc(p.id)}" aria-pressed="${on}">${this._avatar(p)}<span>${esc(p.name)}</span></button>`;
    }

    _addTile(which, label) {
      const c = this._compose;
      if (c.adding === which) {
        return `<div class="quick-add"><input class="field q-name" id="gm-q-${which}" maxlength="40" placeholder="${this._t("type_name")}" value="${esc(c.newName)}" autocomplete="off">
          <button class="small-btn" data-action="c-add-save">${this._t("add")}</button><button class="icon-btn" data-action="c-add-cancel" aria-label="${this._t("cancel")}">${ICON.close}</button></div>`;
      }
      return `<button class="tile add" data-action="c-add" data-which="${which}"><span class="ring">+</span><span>${label}</span></button>`;
    }

    _syncCompose(full = true) {
      const c = this._compose;
      if (!c) return;
      const root = this.shadowRoot.querySelector(".compose-scrim .sheet");
      if (!root) return;
      const people = this._people();
      if (full) {
        root.querySelector(".c-from").innerHTML =
          people.map((p) => this._tile(p, "c-from", c.from === p.id)).join("") + this._addTile("from", this._t(people.length ? "add_name" : "add_your_name"));
        root.querySelector(".c-to").innerHTML =
          `<button class="tile ${c.to === "everyone" ? "on" : ""}" data-action="c-to" data-id="everyone" aria-pressed="${c.to === "everyone"}"><span class="everyone-av">🏡</span><span>${this._t("everyone_tile")}</span></button>` +
          people
            .filter((p) => p.id !== c.from)
            .map((p) => this._tile(p, "c-to", c.to === p.id))
            .join("") +
          this._addTile("to", this._t("add_name"));
        if (c.adding) {
          const input = root.querySelector(`#gm-q-${c.adding}`);
          if (input && this.shadowRoot.activeElement !== input) {
            input.focus();
            input.setSelectionRange(input.value.length, input.value.length);
          }
        }
        root.querySelectorAll("[data-action=c-mode]").forEach((b) => b.classList.toggle("on", b.dataset.mode === c.mode));
        root.querySelector(".pane-write").hidden = c.mode !== "write";
        root.querySelector(".pane-draw").hidden = c.mode !== "draw";
        root.querySelector(".c-options").hidden = !c.more;
        root.querySelector(".more").classList.toggle("open", c.more);
        root.querySelectorAll("[data-action=c-tint]").forEach((b) => b.classList.toggle("on", b.dataset.tint === c.tint));
        root.querySelectorAll("[data-action=c-exp]").forEach((b) => b.classList.toggle("on", !c.pinned && b.dataset.exp === c.expiry));
        root.querySelector(".c-pin").classList.toggle("on", c.pinned);
        root.querySelectorAll("[data-action=c-ink]").forEach((b) => b.classList.toggle("on", b.dataset.ink === c.ink));
        root.querySelectorAll("[data-action=c-width]").forEach((b) => b.classList.toggle("on", Number(b.dataset.w) === c.width));
        root.style.setProperty("--tint", TINTS[c.tint]);
      }
      root.querySelector(".pad .hint").style.display = c.strokes.length ? "none" : "";
      const ta = root.querySelector("textarea");
      root.querySelector(".count").textContent = `${ta.value.length} / 2000`;
      const toName = c.to === "everyone" ? this._t("everyone_lc") : this._person(c.to, this._t("them")).name;
      root.querySelector(".send-label").textContent = this._t("send_to", { name: toName });
      const ready = ta.value.trim().length > 0 || c.strokes.length > 0;
      root.querySelector("[data-action=c-send]").disabled = !ready || c.sending;
    }

    _usedLook() {
      const used = new Set((this._members || []).map((m) => m.emoji));
      const emoji = MEMBER_EMOJI.find((e) => !used.has(e)) || MEMBER_EMOJI[hash(String(Date.now())) % MEMBER_EMOJI.length];
      const hue = HUES[(this._members || []).length % HUES.length];
      return { emoji, hue };
    }

    async _quickAdd() {
      const c = this._compose;
      if (!c || !c.adding) return;
      const name = (c.newName || "").trim();
      if (!name) return;
      const which = c.adding;
      try {
        const member = await this._hass.callWS({ type: "glass_messages/member/save", name, ...this._usedLook() });
        if (!this._compose) return;
        this._members = [...this._members.filter((m) => m.id !== member.id), member];
        c.adding = null;
        c.newName = "";
        if (which === "from") {
          c.from = member.id;
          if (c.to === c.from) c.to = "everyone";
        } else {
          c.to = member.id;
        }
        this._syncCompose();
      } catch (err) {
        this._toastError((err && err.message) || String(err));
      }
    }

    _onComposeClick(el, a) {
      const c = this._compose;
      const ta = this.shadowRoot.querySelector(".compose-scrim textarea");
      switch (a) {
        case "c-close":
          return this._closeCompose();
        case "c-from":
          c.from = el.dataset.id;
          if (c.to === c.from) c.to = "everyone";
          break;
        case "c-to":
          c.to = el.dataset.id;
          break;
        case "c-add":
          c.adding = el.dataset.which;
          c.newName = "";
          break;
        case "c-add-cancel":
          c.adding = null;
          break;
        case "c-add-save":
          return this._quickAdd();
        case "c-more":
          c.more = !c.more;
          break;
        case "c-mode":
          c.mode = el.dataset.mode;
          if (c.mode === "draw") {
            this._stopMic();
            requestAnimationFrame(() => this._resizePad());
          }
          break;
        case "c-tint":
          c.tint = el.dataset.tint;
          break;
        case "c-exp":
          c.expiry = el.dataset.exp;
          c.pinned = false;
          break;
        case "c-pin":
          c.pinned = !c.pinned;
          break;
        case "c-ink":
          c.ink = el.dataset.ink;
          break;
        case "c-width":
          c.width = Number(el.dataset.w);
          break;
        case "c-undo": {
          const n = c.groups.pop() || 1;
          c.strokes.splice(-n, n);
          if (!c.strokes.length) c.stickersPlaced = 0;
          this._redrawPad();
          break;
        }
        case "c-clear":
          c.strokes = [];
          c.groups = [];
          c.stickersPlaced = 0;
          this._redrawPad();
          break;
        case "c-sticker":
          this._placeSticker(el.dataset.sticker);
          break;
        case "c-emoji": {
          const pos = ta.selectionStart ?? ta.value.length;
          ta.value = (ta.value.slice(0, pos) + el.dataset.emoji + ta.value.slice(ta.selectionEnd ?? pos)).slice(0, 2000);
          ta.focus();
          ta.selectionStart = ta.selectionEnd = pos + el.dataset.emoji.length;
          break;
        }
        case "c-mic":
          this._toggleMic();
          break;
        case "c-send":
          return this._send();
      }
      this._syncCompose();
    }

    // ----------------------------------------------------------- background
    _resolveBackground(choice) {
      const bg = choice || (this._settings && this._settings.background) || {};
      if (bg.preset === "custom" && Array.isArray(bg.colors) && bg.colors.length === 3) {
        return { base: darkBase(bg.colors[0]), colors: bg.colors };
      }
      return BACKGROUNDS[bg.preset] || BACKGROUNDS[DEFAULT_BACKGROUND];
    }

    _applyBackground(choice) {
      if (!this._built) return;
      const t = this._resolveBackground(choice);
      const root = this.shadowRoot.querySelector(".root");
      root.style.setProperty("--gm-base", t.base);
      t.colors.forEach((c, i) => root.style.setProperty(`--gm-c${i + 1}`, c));
    }

    _openLook() {
      const bg = (this._settings && this._settings.background) || { preset: DEFAULT_BACKGROUND, colors: [] };
      const start = bg.preset === "custom" && bg.colors && bg.colors.length === 3 ? bg.colors : this._resolveBackground().colors;
      this._lookUi = { custom: [...start], error: "" };
      const scrim = this.shadowRoot.querySelector(".look-scrim");
      scrim.hidden = false;
      scrim.onclick = (e) => {
        if (e.target === scrim) this._closeLook();
      };
      scrim.oninput = (e) => {
        const i = e.target.dataset && e.target.dataset.ci;
        if (i === undefined || !this._lookUi) return;
        this._lookUi.custom[Number(i)] = e.target.value;
        this._applyBackground({ preset: "custom", colors: this._lookUi.custom });
        const prev = scrim.querySelector(".custom-prev");
        if (prev) prev.setAttribute("style", this._prevStyle(this._resolveBackground({ preset: "custom", colors: this._lookUi.custom })));
      };
      this._renderLook();
    }

    _closeLook() {
      this._lookUi = null;
      const s = this.shadowRoot.querySelector(".look-scrim");
      s.hidden = true;
      s.innerHTML = "";
      this._applyBackground();
      this._resetIdle();
    }

    _prevStyle(t) {
      return `--pb:${t.base};--p1:${t.colors[0]};--p2:${t.colors[1]};--p3:${t.colors[2]}`;
    }

    _renderLook() {
      const ui = this._lookUi;
      const scrim = this.shadowRoot.querySelector(".look-scrim");
      if (!ui || !scrim) return;
      const current = ((this._settings && this._settings.background) || {}).preset || DEFAULT_BACKGROUND;
      const scrollTop = scrim.querySelector(".sheet") ? scrim.querySelector(".sheet").scrollTop : 0;
      const settled = scrim.querySelector(".sheet") ? " settled" : "";
      const option = (key, t) => `
        <button class="bg-opt ${current === key ? "on" : ""}" data-action="l-preset" data-preset="${key}" aria-pressed="${current === key}">
          <span class="bg-prev" style="${this._prevStyle(t)}"><i></i><i></i></span>
          <span class="bg-name"><span>${esc(this._t("bg_" + key))}${key === DEFAULT_BACKGROUND ? ` <small>${this._t("default")}</small>` : ""}</span>${current === key ? ICON.check : ""}</span>
        </button>`;
      scrim.innerHTML = `
        <div class="sheet glass${settled}">
          <div class="sheet-head"><h2>${this._t("background")}</h2><button class="icon-btn" data-action="l-close" aria-label="${this._t("close")}">${ICON.close}</button></div>
          <p class="lead">${this._t("look_lead")}</p>
          <div class="bg-grid">${Object.entries(BACKGROUNDS).map(([k, t]) => option(k, t)).join("")}</div>
          <section class="people-sec card-inset">
            <h3>${this._t("own_colours")}</h3>
            <div class="custom-row">
              ${ui.custom
                .map((c, i) => `<label class="color-field">${this._t("colour_n", { n: i + 1 })}<input id="gm-l-c${i}" type="color" value="${esc(c)}" data-ci="${i}"></label>`)
                .join("")}
              <span class="bg-prev custom-prev" style="${this._prevStyle(this._resolveBackground({ preset: "custom", colors: ui.custom }))};flex:1;min-width:120px;height:48px"><i></i></span>
            </div>
            <p class="muted">${this._t("look_hint_html")}</p>
            <div class="pform-foot">
              <span class="err">${esc(ui.error)}</span>
              ${current === "custom" ? `<span class="muted">${ICON.check} ${this._t("in_use")}</span>` : ""}
              <button class="primary" data-action="l-custom">${this._t("use_mine")}</button>
            </div>
          </section>
        </div>`;
      const sheet = scrim.querySelector(".sheet");
      if (sheet) sheet.scrollTop = scrollTop;
    }

    async _saveBackground(background) {
      const prev = this._settings.background;
      this._settings = { ...this._settings, background };
      this._applyBackground();
      try {
        await this._hass.callWS({ type: "glass_messages/settings", background });
      } catch (err) {
        this._settings = { ...this._settings, background: prev };
        this._applyBackground();
        if (this._lookUi) this._lookUi.error = (err && err.message) || String(err);
      }
      this._renderLook();
    }

    _onLookClick(el, a) {
      if (!this._lookUi) return;
      switch (a) {
        case "l-close":
          return this._closeLook();
        case "l-preset":
          this._lookUi.error = "";
          return this._saveBackground({ preset: el.dataset.preset, colors: [] });
        case "l-custom":
          this._lookUi.error = "";
          return this._saveBackground({ preset: "custom", colors: [...this._lookUi.custom] });
      }
    }

    // --------------------------------------------------------------- people
    _openPeople() {
      this._peopleUi = this._blankPerson();
      const scrim = this.shadowRoot.querySelector(".people-scrim");
      scrim.hidden = false;
      scrim.onclick = (e) => {
        if (e.target === scrim) this._closePeople();
      };
      scrim.oninput = (e) => {
        if (e.target.id === "gm-p-name" && this._peopleUi) this._peopleUi.name = e.target.value;
      };
      scrim.onchange = (e) => {
        if (e.target.id === "gm-p-notify" && this._peopleUi) this._peopleUi.notify = e.target.value;
      };
      scrim.onkeydown = (e) => {
        if (e.key === "Enter" && e.target.id === "gm-p-name") {
          e.preventDefault();
          this._savePerson();
        }
      };
      this._renderPeople();
      setTimeout(() => {
        const input = scrim.querySelector("#gm-p-name");
        if (input && !this._people().length) input.focus();
      }, 60);
    }

    _blankPerson() {
      return { editId: null, name: "", notify: "", confirm: null, error: "", ...this._usedLook() };
    }

    _closePeople() {
      this._peopleUi = null;
      const s = this.shadowRoot.querySelector(".people-scrim");
      s.hidden = true;
      s.innerHTML = "";
      this._resetIdle();
    }

    _renderPeople() {
      const ui = this._peopleUi;
      const scrim = this.shadowRoot.querySelector(".people-scrim");
      if (!ui || !scrim) return;
      const services = this._notifyServices();
      const label = (v) => (services.find((s) => s.value === v) || { label: String(v).replace(/^notify\./, "") }).label;
      const members = this._members || [];
      const ha = this._haPeople();
      const haOn = !(this._settings && this._settings.include_ha_people === false);
      const scrollTop = scrim.querySelector(".sheet") ? scrim.querySelector(".sheet").scrollTop : 0;
      const settled = scrim.querySelector(".sheet") ? " settled" : "";
      scrim.innerHTML = `
        <div class="sheet glass${settled}">
          <div class="sheet-head"><h2>${this._t("people")}</h2><button class="icon-btn" data-action="p-close" aria-label="${this._t("close")}">${ICON.close}</button></div>
          <p class="lead">${this._t("people_lead")}</p>
          <section class="card-inset">
            <h3>${this._t(ui.editId ? "edit_person" : "add_a_person")}</h3>
            <div class="pform-top">
              ${this._avatar({ id: "preview", name: ui.name || "?", emoji: ui.emoji, hue: ui.hue }, "xl")}
              <input id="gm-p-name" class="field" maxlength="40" placeholder="${this._t("name_ph")}" value="${esc(ui.name)}" autocomplete="off">
            </div>
            <div class="label">${this._t("picture")}</div>
            <div class="emoji-grid">${MEMBER_EMOJI.map((e) => `<button class="emoji ${e === ui.emoji ? "on" : ""}" data-action="p-emoji" data-emoji="${e}" aria-label="${this._t("picture_e", { e })}">${e}</button>`).join("")}</div>
            <div class="label">${this._t("colour")}</div>
            <div class="hues">${HUES.map((h) => `<button class="hue ${h === ui.hue ? "on" : ""}" data-action="p-hue" data-hue="${h}" style="--h:${h}" aria-label="${this._t("colour")}"></button>`).join("")}</div>
            <div class="label">${this._t("notify_label")} <span class="opt">${this._t("optional")}</span></div>
            <select id="gm-p-notify" class="field">
              <option value="">${this._t("dont_notify")}</option>
              ${services.map((s) => `<option value="${esc(s.value)}" ${s.value === ui.notify ? "selected" : ""}>${esc(s.label)}</option>`).join("")}
            </select>
            ${services.length ? "" : `<p class="muted">${this._t("install_app")}</p>`}
            <div class="pform-foot">
              <span class="err">${esc(ui.error)}</span>
              ${ui.editId ? `<button class="ghost-btn" data-action="p-cancel">${this._t("cancel")}</button>` : ""}
              <button class="primary" data-action="p-save">${ui.editId ? this._t("save_changes") : `${ICON.plus}<span>${this._t("add_person")}</span>`}</button>
            </div>
          </section>
          <section class="people-sec">
            <h3>${this._t("on_board")}</h3>
            ${
              members.length
                ? members
                    .map(
                      (m) => `<div class="person-row">${this._avatar({ id: m.id, name: m.name, emoji: m.emoji, hue: m.hue })}
                  <div class="pinfo"><b>${esc(m.name)}</b><small>${m.notify && m.notify.length ? this._t("notifies", { x: esc(label(m.notify[0])) }) : this._t("no_notifications")}</small></div>
                  <button class="ghost-btn" data-action="p-edit" data-id="${esc(m.id)}">${ICON.edit}<span>${this._t("edit")}</span></button>
                  <button class="ghost-btn danger" data-action="p-remove" data-id="${esc(m.id)}">${this._t(ui.confirm === m.id ? "tap_remove" : "remove")}</button></div>`
                    )
                    .join("")
                : `<p class="muted">${this._t("no_one")}</p>`
            }
          </section>
          ${
            ha.length
              ? `<section class="people-sec">
            <div class="sec-head"><h3>${this._t("ha_users")}</h3><button class="switch ${haOn ? "on" : ""}" data-action="p-ha" role="switch" aria-checked="${haOn}" aria-label="${this._t("show_ha")}"></button></div>
            <p class="muted">${this._t(haOn ? "ha_on" : "ha_off")}</p>
            ${haOn ? ha.map((p) => `<div class="person-row">${this._avatar(p)}<div class="pinfo"><b>${esc(p.name)}</b><small>${this._t("from_ha")}</small></div></div>`).join("") : ""}
          </section>`
              : ""
          }
        </div>`;
      const sheet = scrim.querySelector(".sheet");
      if (sheet) sheet.scrollTop = scrollTop;
    }

    async _savePerson() {
      const ui = this._peopleUi;
      if (!ui) return;
      const name = (ui.name || "").trim();
      if (!name) {
        ui.error = this._t("type_name_err");
        return this._renderPeople();
      }
      const payload = { type: "glass_messages/member/save", name, emoji: ui.emoji, hue: ui.hue, notify: ui.notify ? [ui.notify] : [] };
      if (ui.editId) payload.member_id = ui.editId;
      try {
        const member = await this._hass.callWS(payload);
        this._members = [...this._members.filter((m) => m.id !== member.id), member].sort((a, b) => a.name.localeCompare(b.name));
        if (!this._peopleUi) return;
        this._peopleUi = this._blankPerson();
        this._renderPeople();
        this._renderFilters();
        this._renderBoard();
        const input = this.shadowRoot.querySelector("#gm-p-name");
        if (input) input.focus();
      } catch (err) {
        ui.error = (err && err.message) || String(err);
        this._renderPeople();
      }
    }

    _onPeopleClick(el, a) {
      const ui = this._peopleUi;
      if (!ui) return;
      switch (a) {
        case "p-close":
          return this._closePeople();
        case "p-emoji":
          ui.emoji = el.dataset.emoji;
          break;
        case "p-hue":
          ui.hue = Number(el.dataset.hue);
          break;
        case "p-save":
          return this._savePerson();
        case "p-cancel":
          this._peopleUi = this._blankPerson();
          break;
        case "p-edit": {
          const m = this._members.find((x) => x.id === el.dataset.id);
          if (m) this._peopleUi = { editId: m.id, name: m.name, emoji: m.emoji, hue: m.hue, notify: (m.notify || [])[0] || "", confirm: null, error: "" };
          const sheet = this.shadowRoot.querySelector(".people-scrim .sheet");
          if (sheet) sheet.scrollTo({ top: 0, behavior: "smooth" });
          break;
        }
        case "p-remove":
          if (ui.confirm === el.dataset.id) {
            this._call({ type: "glass_messages/member/remove", member_id: el.dataset.id });
            ui.confirm = null;
            if (ui.editId === el.dataset.id) this._peopleUi = this._blankPerson();
          } else {
            ui.confirm = el.dataset.id;
          }
          break;
        case "p-ha":
          this._call({ type: "glass_messages/settings", include_ha_people: this._settings.include_ha_people === false });
          break;
      }
      this._renderPeople();
    }

    _expiryDate(k) {
      const now = new Date();
      switch (k) {
        case "1h":
          return new Date(now.getTime() + 3600e3);
        case "tonight": {
          const d = new Date(now);
          d.setHours(23, 59, 0, 0);
          return d.getTime() - now.getTime() < 3600e3 ? new Date(d.getTime() + 86400e3) : d;
        }
        case "1d":
          return new Date(now.getTime() + 86400e3);
        case "1w":
          return new Date(now.getTime() + 7 * 86400e3);
        default:
          return null;
      }
    }

    async _send() {
      const c = this._compose;
      if (!c || c.sending) return;
      const text = this.shadowRoot.querySelector(".compose-scrim textarea").value.trim();
      const payload = { type: "glass_messages/post", text, to: c.to, tint: c.tint, pinned: c.pinned, notify: true };
      if (c.from) {
        payload.from = c.from;
        storage.set(LAST_SENDER_KEY, c.from);
      }
      const exp = c.pinned ? null : this._expiryDate(c.expiry);
      if (exp) payload.expires_at = exp.toISOString();
      if (c.strokes.length) payload.drawing = { ar: Number(this._padAspect.toFixed(4)), strokes: c.strokes };
      c.sending = true;
      this._syncCompose();
      const ok = await this._call(payload);
      if (ok) {
        this._filter = "all";
        this._renderFilters();
        this._closeCompose();
        const main = this.shadowRoot.querySelector("main");
        if (main) main.scrollTo({ top: 0, behavior: "smooth" });
      } else if (this._compose) {
        this._compose.sending = false;
        this._syncCompose();
      }
    }

    // ------------------------------------------------------------ drawing
    _setupPad(pad) {
      const canvas = pad.querySelector("canvas");
      this._pad = { pad, canvas, ctx: canvas.getContext("2d"), active: null };
      this._padAspect = 16 / 9;
      this._padObserver = new ResizeObserver(() => this._resizePad());
      this._padObserver.observe(pad);

      const point = (e) => {
        const r = canvas.getBoundingClientRect();
        return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
      };
      canvas.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        canvas.setPointerCapture(e.pointerId);
        const stroke = { c: this._compose.ink, w: this._compose.width, p: [point(e).map((v) => +v.toFixed(4))] };
        this._compose.strokes.push(stroke);
        this._compose.groups.push(1);
        this._pad.active = stroke;
        this._redrawPad();
        this._syncCompose();
      });
      canvas.addEventListener("pointermove", (e) => {
        const s = this._pad.active;
        if (!s) return;
        const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
        for (const ev of events) {
          const p = point(ev);
          const last = s.p[s.p.length - 1];
          if (Math.hypot(p[0] - last[0], (p[1] - last[1]) / this._padAspect) > 0.004 && s.p.length < 1500) s.p.push(p.map((v) => +v.toFixed(4)));
        }
        this._redrawPad();
      });
      const end = () => (this._pad.active = null);
      canvas.addEventListener("pointerup", end);
      canvas.addEventListener("pointercancel", end);
    }

    _placeSticker(key) {
      const c = this._compose;
      const st = STICKERS[key];
      if (!c || !st) return;
      const ar = this._padAspect || 16 / 9;
      const size = 0.4; // fraction of pad height
      const w = size / ar;
      const cols = Math.max(1, Math.floor(0.92 / (w * 1.15)));
      const slot = c.stickersPlaced % (cols * 2);
      const col = slot % cols;
      const row = Math.floor(slot / cols);
      const gap = (1 - cols * w) / (cols + 1);
      const x0 = gap + col * (w + gap);
      const y0 = row ? 0.54 : 0.06;
      const r4 = (v) => Math.round(Math.min(1, Math.max(0, v)) * 10000) / 10000;
      const added = st.parts.map(([color, pts]) => ({ c: color, w: 0.011, p: pts.map(([x, y]) => [r4(x0 + x * w), r4(y0 + y * size)]) }));
      c.strokes.push(...added);
      c.groups.push(added.length);
      c.stickersPlaced++;
      this._redrawPad();
    }

    _resizePad() {
      if (!this._pad) return;
      const { pad, canvas } = this._pad;
      const r = pad.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      this._padAspect = r.width / r.height;
      this._redrawPad();
    }

    _redrawPad() {
      if (!this._pad || !this._compose) return;
      const { canvas, ctx } = this._pad;
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "rgba(0,0,0,.25)";
      ctx.shadowBlur = 4;
      for (const s of this._compose.strokes) {
        const pts = s.p.map(([x, y]) => [x * W, y * H]);
        ctx.strokeStyle = s.c;
        ctx.lineWidth = s.w * W;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        if (pts.length === 1) ctx.lineTo(pts[0][0] + 0.1, pts[0][1]);
        for (let i = 1; i < pts.length - 1; i++) {
          ctx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
        }
        if (pts.length > 1) ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
        ctx.stroke();
      }
    }

    // -------------------------------------------------------------- voice
    _toggleMic() {
      if (this._rec) return this._stopMic();
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) return;
      const sheet = this.shadowRoot.querySelector(".compose-scrim .sheet");
      const ta = sheet.querySelector("textarea");
      const base = ta.value ? ta.value.replace(/\s*$/, " ") : "";
      const rec = new SR();
      rec.lang = (this._hass && this._hass.locale && this._hass.locale.language) || navigator.language;
      rec.interimResults = true;
      rec.continuous = true;
      rec.onresult = (e) => {
        let said = "";
        for (let i = 0; i < e.results.length; i++) said += e.results[i][0].transcript;
        ta.value = (base + said).slice(0, 2000);
        this._syncCompose();
      };
      rec.onerror = (e) => {
        const err = sheet.querySelector(".err");
        if (err) err.textContent = e.error === "not-allowed" ? this._t("mic_blocked") : this._t("dictation", { e: e.error });
      };
      rec.onend = () => {
        this._rec = null;
        const b = this.shadowRoot.querySelector(".c-mic");
        if (b) b.classList.remove("on");
      };
      try {
        rec.start();
        this._rec = rec;
        sheet.querySelector(".c-mic").classList.add("on");
      } catch (err) {
        this._rec = null;
      }
    }

    _stopMic() {
      if (this._rec) {
        try {
          this._rec.stop();
        } catch (e) {
          /* already stopped */
        }
        this._rec = null;
      }
    }

    // ------------------------------------------------------------ ambient
    _resetIdle() {
      clearTimeout(this._idleTimer);
      const after = Number(this._config && this._config.ambient_after) || 0;
      if (this._ambient) this._setAmbient(false);
      if (after > 0 && this.isConnected) {
        this._idleTimer = setTimeout(() => {
          if (!this._compose && !this._openId) this._setAmbient(true);
          else this._resetIdle();
        }, after * 1000);
      }
    }

    _setAmbient(on) {
      if (on === this._ambient || !this._built) return;
      this._ambient = on;
      this.shadowRoot.querySelector(".root").classList.toggle("ambient-on", on);
      clearInterval(this._spotTimer);
      if (on) {
        this._spotIndex = 0;
        this._renderSpot(true);
        this._spotTimer = setInterval(() => {
          this._spotIndex++;
          this._renderSpot();
        }, 9000);
      } else {
        this._resetIdle();
      }
    }

    _spotlightList() {
      const me = this._me();
      const all = this._sorted();
      const score = (m) => (me && m.recipient === me.id ? 2 : 0) + (m.pinned ? 1 : 0);
      return all.slice().sort((a, b) => score(b) - score(a) || (a.created < b.created ? 1 : -1)).slice(0, 12);
    }

    _renderSpot(immediate = false) {
      const spot = this.shadowRoot.querySelector(".a-spot");
      const list = this._spotlightList();
      if (!list.length) {
        spot.style.display = "none";
        return;
      }
      spot.style.display = "";
      const m = list[this._spotIndex % list.length];
      const paint = () => {
        spot.style.setProperty("--tint", TINTS[m.tint] || TINTS.clear);
        spot.innerHTML = this._noteHTML(m, { bare: true });
        spot.classList.remove("out");
      };
      if (immediate) return paint();
      spot.classList.add("out");
      setTimeout(paint, 700);
    }
  }

  customElements.define(TAG, GlassMessageBoard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG,
    name: "Glass Message Board",
    description: "A frosted-glass household message board with handwriting, dictation and reactions.",
    preview: false,
    documentationURL: "https://github.com/Degederon/GlassMessageBoard",
  });
  console.info(`%c GLASS MESSAGE BOARD %c ${VERSION} `, "background:#5b6cff;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px", "background:#ff5fa2;color:#fff;border-radius:0 4px 4px 0;padding:2px 6px");
})();
