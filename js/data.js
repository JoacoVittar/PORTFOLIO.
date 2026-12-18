/* Contenido del portfolio.
   Imágenes: grandes en /img, miniaturas en /img/t (mismo nombre).

   FEEDS    -> aparecen dentro de un celular, armados como un perfil de Instagram.
               grid: publicaciones en el orden del feed (arriba a la izquierda = la más nueva).
   PROJECTS -> casos de estudio. f: true = tarjeta grande destacada.
               cover: una imagen, o una lista de 3 para un collage.
   REELS    -> videos en /video, con su portada en /img. */

window.FEEDS = [
  {
    id: 'casaiphone', t: 'CasaIphone.Import', ini: 'CI', logo: 'logo-casaiphone', ring: ['#2b7cff', '#9b5cff'],
    tags: ['Social media', 'Portadas de reels'],
    d: 'Feed para una tienda de iPhone importados: portadas de reels con producto en primer plano, preguntas que generan curiosidad y una grilla con tonos oscuros y luces de neón que la hace reconocible.',
    role: 'Dirección de arte del feed y diseño de portadas',
    grid: ['ci-1', 'ci-2', 'ci-3', 'ci-4', 'ci-5', 'ci-6', 'ci-7', 'ci-8', 'ci-9']
  },
  {
    id: 'tombo', t: 'Tombo Mercería', ini: 'TM', logo: 'logo-tombo', ring: ['#c8323c', '#f2b6b9'],
    tags: ['Social media', 'Portadas de reels'],
    d: 'Feed para una mercería: tipografía serif con detalles en rosa y rojo, fotos de producto con texturas de tela y mensajes cercanos. Una estética cálida y consistente en cada publicación.',
    role: 'Dirección de arte del feed y diseño de portadas',
    grid: ['tb-1', 'tb-2', 'tb-3', 'tb-4', 'tb-5', 'tb-6', 'tb-7', 'tb-8', 'tb-9', 'tb-10']
  },
  {
    id: 'vip', t: 'VIP BA Experience', ini: 'VIP', logo: 'logo-vip', ring: ['#1b4dff', '#0a1f6b'],
    tags: ['Social media', 'Carrusel panorámico'],
    d: 'Feed para una propuesta de turismo exclusivo en Buenos Aires. La fila superior es un tríptico: tres publicaciones que, juntas en la grilla, forman una sola pieza panorámica.',
    role: 'Dirección de arte del feed, tríptico y posteos',
    grid: ['vip-t1', 'vip-t2', 'vip-t3', 'vip-p1', 'vip-p2', 'vip-p3']
  }
];

window.PROJECTS = [
  {
    id: 'ryf', f: true, t: 'RYF Mayorista', type: 'Freelance',
    tags: ['Publicidad', 'Producto'],
    d: 'Piezas publicitarias para RYF, distribuidora mayorista de tecnología: posteos de notebooks HP para redes y un panel para punto de venta, con el producto como protagonista y sus especificaciones claras.',
    role: 'Composición de producto y piezas publicitarias',
    cover: 'ryf-4', fit: true, g: 'mosaic', big: '1.4fr', a: '1', i: ['ryf-4', 'ryf-1', 'ryf-2', 'ryf-3', 'ryf-5']
  },
  {
    id: 'deportivo', f: true, t: 'Diseño deportivo', type: 'Personal',
    tags: ['Social media', 'Deportes'],
    d: 'Piezas deportivas para redes: jugadores, anuncios de partido y matchdays, con recortes, texturas de estadio y los colores de cada club.',
    role: 'Diseño de piezas para redes',
    cover: ['dep-enzo', 'dep-jalvarez', 'dep-driussi'], i: ['dep-jalvarez', 'dep-enzo', 'dep-driussi', 'dep-ferlopez', 'dep-davidtorres']
  },
  {
    id: 'posters', f: true, t: 'Posters', type: 'Personal',
    tags: ['Afiches', 'Arte digital'],
    d: 'Serie de afiches de arte digital: Robot, C. Fiction, Future Fem, Todd Terry y el afiche de Cro «Cuervos», presentado en un mockup de vía pública. Exploración de composición editorial, texturas y paletas saturadas.',
    role: 'Concepto, ilustración digital y diseño editorial',
    cover: ['pos-futurefem', 'pos-robot', 'pos-cfiction'], g: 'mosaic', big: '2fr', a: '4/5', i: ['pos-cro', 'pos-robot', 'pos-cfiction', 'pos-futurefem', 'pos-toddterry']
  },
  {
    id: 'foto', f: true, t: 'Fotografía', type: 'Personal',
    tags: ['Fotografía', 'Deportes'],
    d: 'Cobertura fotográfica de fútbol: acción en el campo, retratos de jugadores y fotos de equipo.',
    role: 'Fotografía y edición',
    cover: 'foto-7051', g: 'rows', i: ['foto-7051', 'foto-7063', 'foto-6613', 'foto-7333', 'foto-7178', 'foto-7109', 'foto-6629', 'foto-7154', 'foto-7170', 'foto-7562'],
    rows: [['foto-7051', 'foto-7063', 'foto-6613'], ['foto-7333', 'foto-7178', 'foto-7109'], ['foto-6629', 'foto-7154', 'foto-7562', 'foto-7170']]
  },
  {
    id: 'haras', f: false, t: 'Manual de marca HSM', type: 'Universidad',
    tags: ['Branding', 'Señalética'],
    d: 'Sistema de identidad y señalética para un haras. Logo, paleta, tipografía institucional, pictogramas y un sistema de cartelería pensado para recorrer el predio.',
    role: 'Identidad visual, pictogramas, señalética y manual de marca',
    cover: 'm-haras-cover', i: ['m-haras-cover'],
    l: { h: 'https://joaquinvittar.github.io/PORTFOLIO./MANUALHARAS.pdf', t: 'Ver manual de marca (PDF)' }
  },
  {
    id: 'video', f: false, t: 'Video musical', type: 'Universidad',
    tags: ['Video', 'Producción'],
    d: 'Producción del video musical «Voy a abrirte la puerta» de Mia Frankel. Trabajo grupal de seis personas en el que participé en todas las áreas: montaje, luces, dirección de fotografía y arte.',
    role: 'Producción audiovisual en equipo',
    cover: 'v-esta1', g: 'mini', i: ['v-esta1', 'v-esta2', 'v-esta3', 'v-foto1', 'v-foto2', 'v-foto3'],
    l: { h: 'https://www.youtube.com/watch?v=wJvT4pqnus4', t: 'Ver el video en YouTube' }
  }
];

window.REELS = [
  { id: 'reel-1', t: 'Estás arruinando tu iPhone', src: 'video/reel-1.mp4', poster: 'reel-1' },
  { id: 'reel-2', t: 'iPhone nuevo o usado', src: 'video/reel-2.mp4', poster: 'reel-2' }
];

window.SERVICES = [
  { t: 'Contenido para redes', d: 'Feeds, posteos, carruseles y portadas de reels. Diseño pensado para el formato, coherente en la grilla y hecho para frenar el scroll.', img: ['ci-1', 'tb-3', 'vip-p3'] },
  { t: 'Creación y edición de reels', d: 'Desde la idea hasta la edición final: gancho en los primeros segundos, ritmo, textos en pantalla y una portada que mantenga ordenado el feed.', img: ['reel-1', 'reel-2', 'tb-1'] },
  { t: 'Branding e identidad', d: 'Logos, sistemas visuales, señalética y manuales de marca. Una identidad clara que se sostiene en cada pieza.', img: 'm-haras-cover' },
  { t: 'Publicidad y afiches', d: 'Piezas de producto, campañas, posters y vía pública con composición fuerte y mensaje directo.', img: ['pos-robot', 'ryf-4', 'pos-cfiction'] },
  { t: 'Fotografía y video', d: 'Fotografía deportiva y de producto, producción audiovisual y edición de video.', img: 'foto-7051' }
];
