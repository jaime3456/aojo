// Banco de preguntas de "A ojo".
// Cada día = 3 preguntas. El día 1 corresponde a FECHA_INICIO (ver app.js).
// Campos: q = pregunta, u = unidad de la respuesta, a = respuesta (número),
// x = cómo se podía estimar, f = fuente (texto), l = enlace a la fuente (opcional).
// Para añadir días, añade más bloques de 3 al final del array.
window.PREGUNTAS = [
  // Día 1
  [
    { q: "¿Cuántos décimos de la Lotería de Navidad 2026 se han puesto a la venta?", u: "décimos", a: 205000000,
      x: "Cada número va del 00000 al 99999 (100.000 números), cada uno con unas 200 series, y cada billete se parte en 10 décimos: 100.000 × 200 × 10 ≈ 200 millones.",
      f: "Loterías y Apuestas del Estado (205 series de 100.000 números)", l: "https://www.loteriasyapuestas.es/" },
    { q: "¿Cuántas hormigas hay en la Tierra?", u: "hormigas", a: 2e16,
      x: "Un estudio de 2022 sumó cientos de muestreos de suelo y hojarasca: unos 20.000 billones de hormigas, ~2,5 millones por persona.",
      f: "Schultheiss et al., PNAS (2022)", l: "https://www.pnas.org/doi/10.1073/pnas.2201550119" },
    { q: "¿Cuántas copias ha vendido GTA V desde 2013 (dato de 2026)?", u: "copias", a: 230000000,
      x: "Lleva 13 años vendiendo ~5 millones por trimestre: 13 × 4 × 4,5 M ≈ 230 millones.",
      f: "Take-Two Interactive, resultados de agosto de 2026", l: "https://www.take2games.com/ir" }
  ],
  // Día 2
  [
    { q: "¿Cuántos viajes se hicieron en el Metro de Madrid en 2025?", u: "viajes", a: 736874012,
      x: "Unos 2 millones de viajes cada día laborable, algo menos en fines de semana: ~2 M × 365 ≈ 730 millones.",
      f: "Comunidad de Madrid, enero de 2026", l: "https://www.comunidad.madrid/node/107917" },
    { q: "¿Cuántas neuronas tiene un cerebro humano adulto?", u: "neuronas", a: 86000000000,
      x: "El dato clásico de \"100.000 millones\" se corrigió en 2009 contando núcleos celulares: unos 86.000 millones.",
      f: "Azevedo et al., Journal of Comparative Neurology (2009)", l: "https://pubmed.ncbi.nlm.nih.gov/19226510/" },
    { q: "¿Cuántas búsquedas recibe Google al día?", u: "búsquedas", a: 14000000000,
      x: "Unos 5.000 millones de usuarios haciendo ~3 búsquedas al día ≈ 15.000 millones. Google declaró más de 5 billones al año (≈ 14.000 millones/día).",
      f: "Google, marzo de 2025 (\"más de 5 billones de búsquedas al año\")", l: "https://searchengineland.com/google-5-trillion-searches-per-year-452928" }
  ],
  // Día 3
  [
    { q: "¿Cuántos turistas internacionales visitaron España en 2024?", u: "turistas", a: 93800000,
      x: "España rivaliza con Francia como país más visitado; casi 2 turistas por cada habitante: ~2 × 48 M ≈ 95 millones.",
      f: "INE, Frontur 2024", l: "https://www.ine.es/dyngs/Prensa/es/FRONTUR1224.htm" },
    { q: "¿Cuántos kilómetros hay de media entre la Tierra y la Luna?", u: "km", a: 384400,
      x: "La luz tarda algo más de 1 segundo en llegar: 1,28 s × 300.000 km/s ≈ 384.000 km.",
      f: "NASA", l: "https://science.nasa.gov/moon/facts/" },
    { q: "¿Cuántos restaurantes McDonald's había en el mundo a finales de 2025?", u: "restaurantes", a: 45356,
      x: "EE. UU. tiene ~14.000; China ~8.000; el resto del mundo suma otros ~23.000.",
      f: "McDonald's, Restaurants by Market 2025", l: "https://corporate.mcdonalds.com/" }
  ],
  // Día 4
  [
    { q: "¿Cuántos corredores participaron en la carrera popular de la San Silvestre Vallecana 2025?", u: "corredores", a: 42000,
      x: "Las calles de salida aguantan oleadas de unos 4.000 corredores cada pocos minutos; con unas 10 oleadas salen ~40.000.",
      f: "esMadrid / organización de la carrera", l: "https://www.esmadrid.com/agenda/sansilvestre-madrid" },
    { q: "¿Cuántos árboles hay en la Tierra?", u: "árboles", a: 3.04e12,
      x: "Unos 40 millones de km² de bosque con ~75.000 árboles por km² ≈ 3 billones.",
      f: "Crowther et al., Nature (2015)", l: "https://www.nature.com/articles/nature14967" },
    { q: "¿Cuántas personas vieron la Super Bowl LX (2026) en EE. UU.?", u: "espectadores", a: 125600000,
      x: "EE. UU. tiene ~340 M de habitantes; más de un tercio se sienta delante de la tele: ~120 millones.",
      f: "Nielsen, febrero de 2026", l: "https://www.nielsen.com/news-center/2026/super-bowl-lx/" }
  ],
  // Día 5
  [
    { q: "¿Cuántos euros reparte en premios la Lotería de Navidad 2026?", u: "€", a: 2870000000,
      x: "205 millones de décimos × 20 € = 4.100 M€ de emisión, y el 70 % va a premios: ≈ 2.870 M€.",
      f: "Loterías y Apuestas del Estado", l: "https://www.loteriasyapuestas.es/" },
    { q: "¿Cuántas combinaciones posibles tiene un cubo de Rubik 3×3?", u: "combinaciones", a: 43252003274489856000,
      x: "8 esquinas (8! × 3⁷ orientaciones) por 12 aristas (12! × 2¹¹ / 2): unos 43 trillones.",
      f: "Cálculo combinatorio clásico del cubo", l: "https://es.wikipedia.org/wiki/Cubo_de_Rubik" },
    { q: "¿Cuántos litros de cerveza se sirvieron en el Oktoberfest de Múnich 2026?", u: "litros", a: 6700000,
      x: "Unos 7 millones de visitantes, y la jarra típica (Maß) es de 1 litro: ~1 por visitante ≈ 7 millones de litros.",
      f: "Ciudad de Múnich, balance 2026", l: "https://www.muenchen.de/en/events/oktoberfest/numbers-records" }
  ],
  // Día 6
  [
    { q: "¿Cuántas Compostelas (certificado de peregrino) se entregaron en Santiago en 2025?", u: "compostelas", a: 530987,
      x: "En temporada alta llegan ~2.000 peregrinos al día y en invierno muy pocos; una media de ~1.400 al día × 365 ≈ 500.000.",
      f: "Oficina del Peregrino de Santiago", l: "https://www.ewtnnews.com/es/mundo/espana/camino-de-santiago-bate-record-de-peregrinos-en-2025-superando-los-500000" },
    { q: "¿Cuántas veces late un corazón en 80 años (a 70 latidos por minuto)?", u: "latidos", a: 2943360000,
      x: "70 × 60 × 24 × 365 × 80 ≈ 2.950 millones de latidos.",
      f: "Cálculo directo" },
    { q: "¿Cuántos transistores tiene el chip de IA Nvidia B200 (Blackwell)?", u: "transistores", a: 208000000000,
      x: "Son dos chips unidos, cada uno con ~104.000 millones de transistores: 208.000 millones.",
      f: "Nvidia, presentación de Blackwell (2024)", l: "https://www.nvidia.com/en-us/data-center/technologies/blackwell-architecture/" }
  ],
  // Día 7
  [
    { q: "¿Cuántos pasajeros pasaron por el aeropuerto de Madrid-Barajas en 2024?", u: "pasajeros", a: 66196984,
      x: "Unos 1.150 vuelos diarios × ~160 pasajeros ≈ 180.000 al día × 365 ≈ 66 millones.",
      f: "Aena, balance 2024", l: "https://www.aena.es/es/prensa/los-aeropuertos-del-grupo-aena-registran-mas-de-3694-millones-de---pasajeros-en-2024.html" },
    { q: "¿Cuántos kilómetros mide la Gran Muralla China contando todas sus secciones?", u: "km", a: 21196,
      x: "No es una sola muralla sino muchas de distintas dinastías; sumadas ocupan media vuelta a la Tierra.",
      f: "Administración Estatal del Patrimonio Cultural de China (2012)", l: "https://es.wikipedia.org/wiki/Gran_Muralla_China" },
    { q: "¿Cuántos mensajes de WhatsApp se envían al día en el mundo?", u: "mensajes", a: 100000000000,
      x: "~2.000 millones de usuarios activos × ~50 mensajes al día ≈ 100.000 millones.",
      f: "Meta/WhatsApp (2020)", l: "https://blog.whatsapp.com/" }
  ],
  // Día 8
  [
    { q: "¿Cuántos supermercados Mercadona había en España a finales de 2025?", u: "supermercados", a: 1603,
      x: "Hay unos 8.000 municipios; Mercadona está en los grandes y medianos, ~1 por cada 30.000 habitantes: 48 M / 30.000 ≈ 1.600.",
      f: "Mercadona, Memoria Anual 2025", l: "https://www.alimarket.es/alimentacion/noticia/422875/mercadona-consigue-un-crecimiento-del-8--en-ventas-en-2025-y-proyecta-la-apertura-de-34-supermercados-en-2026" },
    { q: "¿Cuántos huesos tiene un bebé al nacer (aproximadamente)?", u: "huesos", a: 300,
      x: "Un adulto tiene 206, pero muchos (cráneo, columna, pelvis) empiezan separados y se fusionan al crecer: ~300.",
      f: "Referencia anatómica estándar", l: "https://es.wikipedia.org/wiki/Esqueleto_humano" },
    { q: "¿Cuántas pelotas de tenis se usan en un Wimbledon?", u: "pelotas", a: 55000,
      x: "~650 partidos, se cambian 6 pelotas cada 9 juegos (~4-5 cambios por set): 650 × 3 sets × 6 × 4 ≈ 50.000.",
      f: "AELTC (organización de Wimbledon)", l: "https://www.redbull.com/us-en/wimbledon-tennis-interesting-facts" }
  ],
  // Día 9
  [
    { q: "¿Cuántos visitantes recibió el Museo del Prado (sede de Madrid) en 2025?", u: "visitantes", a: 3513402,
      x: "~10.000 visitantes al día × 350 días abierto ≈ 3,5 millones.",
      f: "Ministerio de Cultura, enero de 2026", l: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/cultura/paginas/2026/020126-visitantes-2025-museos-cultura.aspx" },
    { q: "¿Cuántas Tierras cabrían dentro del Sol (por volumen)?", u: "Tierras", a: 1300000,
      x: "El radio del Sol es ~109 veces el de la Tierra; el volumen escala al cubo: 109³ ≈ 1,3 millones.",
      f: "NASA", l: "https://science.nasa.gov/sun/facts/" },
    { q: "¿Cuántas PlayStation 2 se vendieron en total?", u: "consolas", a: 160000000,
      x: "Es la consola más vendida de la historia: ~13 años a la venta con ~12 millones al año.",
      f: "Sony Interactive Entertainment (2024)", l: "https://es.wikipedia.org/wiki/PlayStation_2" }
  ],
  // Día 10
  [
    { q: "¿Cuántos kilómetros de vía de alta velocidad tiene España?", u: "km", a: 4091,
      x: "Madrid está a ~500-600 km de Barcelona, Sevilla, Málaga, Valencia, Galicia y Asturias… sumando radiales y ramales salen unos 4.000 km.",
      f: "Ministerio de Transportes, noviembre de 2025", l: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/transportes-movilidad-sostenible/Paginas/2025/271125-puente-nuevos-trenes.aspx" },
    { q: "¿Cuántas células tiene el cuerpo humano?", u: "células", a: 37200000000000,
      x: "Unos 70 kg de tejido; la mayoría son glóbulos rojos diminutos. Sumando órgano a órgano salen ~37 billones.",
      f: "Bianconi et al., Annals of Human Biology (2013)", l: "https://pubmed.ncbi.nlm.nih.gov/23829164/" },
    { q: "¿Cuántas horas de vídeo se suben a YouTube cada minuto?", u: "horas", a: 500,
      x: "Si 1 de cada 100.000 personas sube un vídeo de 10 minutos al día: 80.000 × 10 min / 1.440 min ≈ 500 h por minuto.",
      f: "YouTube (dato público más reciente)", l: "https://blog.youtube/press/" }
  ],
  // Día 11
  [
    { q: "¿Cuántas personas tienen el español como lengua nativa?", u: "personas", a: 520000000,
      x: "México ~130 M, Colombia ~53 M, España ~48 M, Argentina ~46 M… más EE. UU. y el resto de Latinoamérica: ~520 millones.",
      f: "Instituto Cervantes, Anuario 2025", l: "https://cvc.cervantes.es/lengua/anuario/anuario_25/elm/p01.htm" },
    { q: "¿Cuántos rayos caen en la Tierra cada segundo?", u: "rayos", a: 44,
      x: "En cada momento hay ~2.000 tormentas activas; cada una lanza un rayo cada minuto o así: 2.000 / 60 ≈ 35-45.",
      f: "NASA / NOAA", l: "https://www.nssl.noaa.gov/education/svrwx101/lightning/faq/" },
    { q: "¿Cuántas ovejas había en Nueva Zelanda en junio de 2026?", u: "ovejas", a: 22780000,
      x: "Unos 5,3 millones de habitantes y la fama dice ~4 ovejas por persona: ≈ 22 millones.",
      f: "Beef + Lamb New Zealand, Stock Number Survey 2026", l: "https://beeflambnz.com/news/survey-shows-continued-shift-towards-beef-cattle" }
  ],
  // Día 12
  [
    { q: "¿Cuántas palabras tiene el Quijote (las dos partes)?", u: "palabras", a: 378590,
      x: "Unas 1.100 páginas × ~350 palabras por página ≈ 380.000 palabras.",
      f: "Antonio García Velasco, \"Las palabras del Quijote\"", l: "https://biblioteca.org.ar/libros/140174.pdf" },
    { q: "¿Cuántas gotas de agua caben en una piscina olímpica?", u: "gotas", a: 50000000000,
      x: "50 × 25 × 2 m = 2.500 m³ = 2,5 millones de litros; 1 ml ≈ 20 gotas → 2,5 × 10⁹ ml × 20 = 50.000 millones.",
      f: "Cálculo con piscina de 2 m de profundidad y gota de 0,05 ml" },
    { q: "¿Cuántas tazas de café se toman en el mundo cada día?", u: "tazas", a: 2250000000,
      x: "Si 1 de cada 3 personas toma café y lo toma ~1 vez al día: 8.000 M / 3 ≈ 2.500 millones.",
      f: "Estimación habitual del sector (International Coffee Organization)", l: "https://www.ico.org/" }
  ],
  // Día 13
  [
    { q: "¿Cuántos despegues y aterrizajes hubo en Madrid-Barajas en 2024?", u: "operaciones", a: 420182,
      x: "Unas 1.150 operaciones al día (casi una por minuto en horas punta) × 365 ≈ 420.000.",
      f: "Aena, balance 2024", l: "https://www.aena.es/es/prensa/los-aeropuertos-del-grupo-aena-registran-mas-de-3694-millones-de---pasajeros-en-2024.html" },
    { q: "¿Cuántos lagos de más de 5 áreas (500 m²) tiene Finlandia?", u: "lagos", a: 187888,
      x: "La \"tierra de los mil lagos\" se queda muy corta: el 10 % del país es agua, repartida en casi 190.000 lagos.",
      f: "Instituto Finlandés del Medio Ambiente (SYKE)", l: "https://es.wikipedia.org/wiki/Finlandia" },
    { q: "¿Cuántas personas vieron (al menos en parte) la final del Mundial 2022?", u: "personas", a: 1500000000,
      x: "~5.000 millones de personas con acceso a TV o internet; un 30 % la sigue: ≈ 1.500 millones.",
      f: "FIFA (2023)", l: "https://inside.fifa.com/" }
  ],
  // Día 14
  [
    { q: "¿Cuánto facturó Mercadona en 2025?", u: "€", a: 41858000000,
      x: "~6,4 millones de hogares compran allí y gastan ~120 € a la semana: 6,4 M × 120 € × 52 ≈ 40.000 M€.",
      f: "Mercadona, resultados 2025", l: "https://www.eldiario.es/canariasahora/economia/mercadona-factura-41-858-millones-8-beneficio-neto-1-729-millones_1_13056293.html" },
    { q: "¿Cuántos pelos tiene una cabeza humana (media)?", u: "pelos", a: 100000,
      x: "Unos 600 cm² de cuero cabelludo con ~170 pelos por cm² ≈ 100.000.",
      f: "Referencia dermatológica estándar", l: "https://es.wikipedia.org/wiki/Cabello" },
    { q: "¿Cuántas personas han viajado al espacio (por encima de 100 km), a noviembre de 2026?", u: "personas", a: 746,
      x: "Unos 65 años de vuelos tripulados con ~10-15 personas nuevas al año, más el boom reciente del turismo espacial.",
      f: "Lista de viajeros espaciales por primer vuelo (noviembre de 2026)", l: "https://aerocorner.com/blog/how-many-people-have-been-to-space/" }
  ],
  // Día 15
  [
    { q: "¿Cuántos viajes se hicieron en transporte público en la Comunidad de Madrid en 2024 (Metro, buses y Cercanías)?", u: "viajes", a: 1722000000,
      x: "Metro ~715 M + EMT ~476 M + interurbanos ~300 M + Cercanías ~200 M ≈ 1.700 millones.",
      f: "Consorcio Regional de Transportes / Comunidad de Madrid", l: "https://www.comunidad.madrid/node/71448" },
    { q: "¿Cuántos kilómetros recorre la Tierra en su órbita alrededor del Sol en un año?", u: "km", a: 940000000,
      x: "Órbita casi circular de radio ~150 millones de km: 2π × 150 M ≈ 940 millones de km.",
      f: "Cálculo con la unidad astronómica (149,6 M km)" },
    { q: "¿Cuántas canciones hay en el catálogo de Spotify?", u: "canciones", a: 100000000,
      x: "Se suben ~100.000 canciones al día a las plataformas; tras varios años acumulados el catálogo pasa de 100 millones.",
      f: "Spotify, About (\"más de 100 millones de canciones\")", l: "https://newsroom.spotify.com/company-info/" }
  ],
  // Día 16
  [
    { q: "¿Cuántos euros se gastaron los turistas internacionales en España en 2024?", u: "€", a: 126282000000,
      x: "94 millones de turistas × ~1.350 € por viaje ≈ 126.000 millones de euros.",
      f: "INE, Egatur 2024", l: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/industria-turismo/Paginas/2025/030225-gasto-turistico-2024.aspx" },
    { q: "¿Cuántos litros de sangre bombea el corazón en un día (en reposo)?", u: "litros", a: 7200,
      x: "~5 litros por minuto × 1.440 minutos ≈ 7.200 litros.",
      f: "Cálculo con un gasto cardiaco típico de 5 l/min" },
    { q: "¿Cuántas personas han nacido en toda la historia de la humanidad?", u: "personas", a: 117000000000,
      x: "Durante decenas de miles de años hubo pocos millones de personas pero con muchísimos nacimientos; las estimaciones dan ~117.000 millones.",
      f: "Population Reference Bureau (2022)", l: "https://www.prb.org/articles/how-many-people-have-ever-lived-on-earth/" }
  ],
  // Día 17
  [
    { q: "¿Cuántos supermercados (incluidos autoservicios e hipermercados) había en España a finales de 2025?", u: "tiendas", a: 26068,
      x: "Si hay uno por cada ~1.850 habitantes: 48 M / 1.850 ≈ 26.000.",
      f: "Alimarket, censo 2025", l: "https://www.elespanol.com/invertia/empresas/distribucion/20260526/boom-supermercados-no-techo-aperturas-superar-red-tiendas-espana/1003744259817_0.html" },
    { q: "¿Cuántas islas tiene Filipinas?", u: "islas", a: 7641,
      x: "Muchas son islotes diminutos; en 2016 un recuento por satélite subió la cifra clásica de 7.107 a 7.641.",
      f: "NAMRIA, Filipinas (2016)", l: "https://es.wikipedia.org/wiki/Filipinas" },
    { q: "¿Cuántos kilómetros de cables submarinos de internet hay en el mundo?", u: "km", a: 1400000,
      x: "~550 cables con una media de ~2.500 km cada uno ≈ 1,4 millones de km.",
      f: "TeleGeography", l: "https://www.submarinecablemap.com/" }
  ],
  // Día 18
  [
    { q: "¿Cuántos viajeros transportaron los autobuses de la EMT de Madrid en 2024?", u: "viajeros", a: 476000000,
      x: "~2.000 autobuses haciendo ~650 viajes de pasajero al día cada uno: 2.000 × 650 × 365 ≈ 475 millones.",
      f: "EMT Madrid / Comunidad de Madrid", l: "https://www.comunidad.madrid/node/71448" },
    { q: "¿Cuántos metros de profundidad tiene el punto más hondo del océano (Abismo Challenger)?", u: "m", a: 10935,
      x: "Si metieras el Everest (8.849 m) dentro, aún sobrarían más de 2 km de agua por encima.",
      f: "Mediciones de 2021 (Fosa de las Marianas)", l: "https://es.wikipedia.org/wiki/Abismo_Challenger" },
    { q: "¿Cuántos restaurantes McDonald's había en China continental a finales de 2025?", u: "restaurantes", a: 7740,
      x: "Llegó en 1990 y abre ~900 al año últimamente; ya es su segundo mercado tras EE. UU.",
      f: "McDonald's, Restaurants by Market 2025", l: "https://corporate.mcdonalds.com/" }
  ],
  // Día 19
  [
    { q: "¿Cuántos viajeros usaron la alta velocidad comercial en España en 2024?", u: "viajeros", a: 40000000,
      x: "Madrid-Barcelona sola mueve ~15 M; súmale Valencia, Sevilla, Málaga, Alicante y Galicia: ~40 millones.",
      f: "CNMC, informe del sector ferroviario 2024", l: "https://cnmc.es/gl/node/415438" },
    { q: "¿Cuántas toneladas pesa la estructura metálica de la Torre Eiffel?", u: "toneladas", a: 7300,
      x: "~18.000 piezas de hierro pudelado; la estructura metálica pesa ~7.300 t (con todo lo demás, ~10.000 t).",
      f: "Société d'Exploitation de la Tour Eiffel", l: "https://www.toureiffel.paris/es" },
    { q: "¿Cuántos billetes de euro hay en circulación?", u: "billetes", a: 30000000000,
      x: "Hay ~1,6 billones de euros en billetes y el valor medio es de ~50 €: 1,6 billones / 50 ≈ 32.000 millones.",
      f: "Banco Central Europeo", l: "https://www.ecb.europa.eu/banknotes-security.es.html" }
  ],
  // Día 20
  [
    { q: "¿Cuántos visitantes recibió el Museo Reina Sofía (sede principal) en 2025?", u: "visitantes", a: 1601732,
      x: "Menos de la mitad que el Prado: ~4.500 al día × 355 días ≈ 1,6 millones.",
      f: "Ministerio de Cultura, enero de 2026", l: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/cultura/paginas/2026/020126-visitantes-2025-museos-cultura.aspx" },
    { q: "¿Cuántos terremotos se detectan en el mundo cada año?", u: "terremotos", a: 500000,
      x: "La mayoría son tan pequeños que nadie los nota; solo ~100.000 se sienten y unos 100 causan daños.",
      f: "USGS (Servicio Geológico de EE. UU.)", l: "https://www.usgs.gov/programs/earthquake-hazards/lists-maps-and-statistics" },
    { q: "¿Cuántos visitantes tuvo el Oktoberfest de Múnich 2026 (récord)?", u: "visitantes", a: 7400000,
      x: "16-18 días de fiesta con ~400.000-450.000 personas al día ≈ 7 millones.",
      f: "Ciudad de Múnich, balance 2026", l: "https://www.muenchen.de/en/events/oktoberfest/numbers-records" }
  ],
  // Día 21
  [
    { q: "¿Cuántos kilómetros cuadrados mide España?", u: "km²", a: 505990,
      x: "Un cuadrado de ~710 × 710 km se le parece: 710² ≈ 504.000 km².",
      f: "INE / referencia geográfica", l: "https://es.wikipedia.org/wiki/Espa%C3%B1a" },
    { q: "¿De cuántas formas distintas se puede ordenar una baraja española de 40 cartas?", u: "ordenaciones", a: 8.159152832478977e47,
      x: "40 × 39 × 38 × … × 1 = 40! ≈ 8 × 10⁴⁷. Cada vez que barajas bien, casi seguro que esa ordenación nunca ha existido.",
      f: "Cálculo directo (40!)" },
    { q: "¿Cuántas pelotas se usaron en el partido más largo de la historia de Wimbledon (Isner-Mahut, 2010)?", u: "pelotas", a: 123,
      x: "Duró 11 horas y 183 juegos; con cambios de 6 pelotas cada 9 juegos: 183 / 9 × 6 ≈ 122.",
      f: "Wimbledon.com", l: "https://wimbledon.com/en_GB/news/galleries/2019-07-11/2019-07-09_wimbledon_by_the_numbers.html" }
  ],
  // Día 22
  [
    { q: "¿Cuántos pasajeros pasaron por los aeropuertos de Aena en España en 2024?", u: "pasajeros", a: 309300000,
      x: "Madrid ~66 M + Barcelona ~55 M + Palma ~33 M + Málaga ~25 M + otros 40 aeropuertos ≈ 310 millones.",
      f: "Aena, resultados 2024", l: "https://www.aena.es/es/prensa/resultados-anuales-2024--aena-obtiene-un-beneficio-neto-record-de-1.934-millones-de-euros-en-2024.html" },
    { q: "¿Cuántas palabras dice de media una persona al día?", u: "palabras", a: 16000,
      x: "~16 horas despierto, hablando ~1 hora en total a ~150 palabras por minuto: 60 × 150 ≈ 9.000-16.000.",
      f: "Mehl et al., Science (2007)", l: "https://www.science.org/doi/10.1126/science.1139940" },
    { q: "¿Cuántos kilómetros de líneas de alta velocidad hay en el mundo?", u: "km", a: 67000,
      x: "China tiene ~48.000 km (más de dos tercios); España ~4.000, Japón ~3.000, Francia ~2.800…",
      f: "UIC / Atlas de Alta Velocidad 2025", l: "https://forbes.es/?p=959345" }
  ],
  // Día 23
  [
    { q: "¿Cuántas personas trabajaban en Mercadona a finales de 2025?", u: "trabajadores", a: 115000,
      x: "~1.670 tiendas con ~65 trabajadores cada una, más logística y oficinas ≈ 115.000.",
      f: "Mercadona, Memoria Anual 2025", l: "https://www.cronista.com/espana/economia-finanzas/mercadona-arroja-ganancias-por-1729-millones-de-euros-un-aumento-del-25-en-el-ultimo-ano" },
    { q: "¿Cuántos litros de agua hay en todos los océanos?", u: "litros", a: 1.335e21,
      x: "361 millones de km² × 3,7 km de profundidad media ≈ 1.335 millones de km³; cada km³ son 10¹² litros.",
      f: "NOAA / USGS", l: "https://oceanservice.noaa.gov/facts/oceanwater.html" },
    { q: "¿Cuántos metros mide el Everest?", u: "m", a: 8849,
      x: "Los aviones comerciales vuelan a ~10-11 km; la cima está un poco por debajo.",
      f: "Medición conjunta China-Nepal (2020)", l: "https://es.wikipedia.org/wiki/Monte_Everest" }
  ],
  // Día 24
  [
    { q: "¿Cuántas toneladas de mercancía movió Madrid-Barajas en 2024?", u: "toneladas", a: 766818,
      x: "Unas 2.100 toneladas al día: muchos vuelos de pasajeros llevan carga en la bodega, más los cargueros puros.",
      f: "Aena, balance 2024", l: "https://www.aena.es/es/prensa/los-aeropuertos-del-grupo-aena-registran-mas-de-3694-millones-de---pasajeros-en-2024.html" },
    { q: "¿Cuántos litros de agua hacen falta para producir 1 kg de carne de ternera?", u: "litros", a: 15415,
      x: "Una vaca come ~1.300 kg de grano y ~7.000 kg de forraje en 3 años, y cada kg de pienso necesita cientos de litros: ~15.000 l por kg.",
      f: "Water Footprint Network", l: "https://www.waterfootprint.org/" },
    { q: "¿A cuántos kilómetros por segundo viaja la luz en el vacío?", u: "km/s", a: 299792,
      x: "Da unas 7,5 vueltas a la Tierra (40.000 km) en un segundo: 7,5 × 40.000 ≈ 300.000 km/s.",
      f: "Valor definido en el Sistema Internacional", l: "https://es.wikipedia.org/wiki/Velocidad_de_la_luz" }
  ],
  // Día 25
  [
    { q: "¿Cuántos supermercados Aldi había en España a finales de 2025?", u: "supermercados", a: 496,
      x: "Aproximadamente un tercio de Lidl (~700) y menos de un tercio de Mercadona (~1.600).",
      f: "Aldi Supermercados, cuentas 2025 (Alimarket)", l: "https://www.alimarket.es/alimentacion/noticia_amp/435973/aldi-supera-los-2-400-m--de-facturacion-y-se-mantiene-en-positivo" },
    { q: "¿Cuántos escalones hay desde el suelo hasta la cima de la Torre Eiffel?", u: "escalones", a: 1665,
      x: "Mide ~300 m y cada escalón sube ~18 cm: 300 / 0,18 ≈ 1.670.",
      f: "Société d'Exploitation de la Tour Eiffel", l: "https://www.toureiffel.paris/es" },
    { q: "¿Cuántos años tiene el universo?", u: "años", a: 13800000000,
      x: "La luz más antigua (fondo cósmico de microondas) y la expansión medida apuntan a ~13.800 millones de años.",
      f: "Misión Planck (ESA)", l: "https://www.esa.int/Science_Exploration/Space_Science/Planck" }
  ],
  // Día 26
  [
    { q: "¿Cuántos metros de altura tiene la torre de Jesucristo, la más alta de la Sagrada Familia?", u: "m", a: 172.5,
      x: "Gaudí quiso que fuera un poco más baja que Montjuïc (~177 m), porque la obra humana no debía superar a la de Dios.",
      f: "Basílica de la Sagrada Familia", l: "https://sagradafamilia.org/" },
    { q: "¿A cuántos km/h se mueve la Tierra alrededor del Sol?", u: "km/h", a: 107000,
      x: "940 millones de km en 8.766 horas ≈ 107.000 km/h.",
      f: "Cálculo con la órbita terrestre" },
    { q: "¿Cuántas estrellas se pueden ver a simple vista en todo el cielo (noche perfecta)?", u: "estrellas", a: 9000,
      x: "Desde un sitio muy oscuro ves ~3.000 a la vez; sumando ambos hemisferios salen unas 9.000.",
      f: "Catálogo de Estrellas Brillantes de Yale", l: "https://es.wikipedia.org/wiki/Bright_Star_Catalogue" }
  ],
  // Día 27
  [
    { q: "¿Cuántos kilómetros recorres en un día solo por el giro de la Tierra, si vives en Madrid?", u: "km", a: 30500,
      x: "El ecuador mide 40.075 km, pero Madrid está a 40,4° de latitud: 40.075 × cos(40,4°) ≈ 30.500 km.",
      f: "Cálculo con la latitud de Madrid" },
    { q: "¿Cuántos huevos pone al año una gallina ponedora moderna?", u: "huevos", a: 300,
      x: "Casi uno al día, con algunos días de descanso: ~300.",
      f: "Referencia del sector avícola", l: "https://es.wikipedia.org/wiki/Gallina" },
    { q: "¿Cuántos átomos tiene un cuerpo humano de 70 kg?", u: "átomos", a: 7e27,
      x: "Sobre todo agua: 70 kg / 18 g/mol ≈ 3.900 moles × 6 × 10²³ × 3 átomos ≈ 7 × 10²⁷.",
      f: "Cálculo con el número de Avogadro" }
  ],
  // Día 28
  [
    { q: "¿Cuántos municipios hay en España?", u: "municipios", a: 8132,
      x: "Castilla y León sola tiene más de 2.200; sumando las 17 comunidades salen algo más de 8.000.",
      f: "INE", l: "https://www.ine.es/daco/daco42/codmun/codmunmapa.htm" },
    { q: "¿Cuántos kilos de comida come un elefante africano adulto al día?", u: "kg", a: 150,
      x: "Come ~4-6 % de su peso (~4.000 kg) y se pasa 16 horas al día comiendo: ~150 kg.",
      f: "Referencia zoológica (WWF)", l: "https://www.worldwildlife.org/species/african-elephant" },
    { q: "¿Cuántas Lunas cabrían dentro de la Tierra (por volumen)?", u: "Lunas", a: 49,
      x: "El radio de la Luna es ~0,27 veces el de la Tierra: (1 / 0,273)³ ≈ 49.",
      f: "NASA", l: "https://science.nasa.gov/moon/facts/" }
  ],
  // Día 29
  [
    { q: "¿A cuántos grados Celsius está el núcleo del Sol?", u: "°C", a: 15000000,
      x: "Hace falta una temperatura enorme para fusionar hidrógeno: unos 15 millones de grados (la superficie \"solo\" ~5.500).",
      f: "NASA", l: "https://science.nasa.gov/sun/facts/" },
    { q: "¿Cuántas bacterias viven en (y sobre) un cuerpo humano?", u: "bacterias", a: 3.8e13,
      x: "Casi todas en el colon: ~0,4 litros de contenido con ~10¹¹ bacterias por gramo ≈ 4 × 10¹³. Más o menos tantas como células propias.",
      f: "Sender, Fuchs y Milo, PLOS Biology (2016)", l: "https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.1002533" },
    { q: "¿A cuántos años luz está Próxima Centauri, la estrella más cercana al Sol?", u: "años luz", a: 4.24,
      x: "Su luz tarda algo más de 4 años en llegar; con la nave más rápida actual tardaríamos miles de años.",
      f: "ESA / NASA", l: "https://es.wikipedia.org/wiki/Pr%C3%B3xima_Centauri" }
  ],
  // Día 30
  [
    { q: "¿Cuántos metros mide el ADN de una sola célula humana si lo estiras?", u: "m", a: 2,
      x: "6.400 millones de pares de bases × 0,34 nm por par ≈ 2,2 metros, metidos en un núcleo de 6 micras.",
      f: "Cálculo con la longitud de un par de bases" },
    { q: "¿Cuántos segundos tiene un año (de 365 días)?", u: "segundos", a: 31536000,
      x: "365 × 24 × 60 × 60 = 31.536.000. Truco: π × 10⁷ ≈ 31,4 millones.",
      f: "Cálculo directo" },
    { q: "¿Cuántas partidas de ajedrez distintas son posibles (número de Shannon)?", u: "partidas", a: 1e120,
      x: "~30 jugadas posibles por turno, dos jugadores, ~40 jugadas cada uno: (30 × 30)⁴⁰ ≈ 10¹²⁰. Más que átomos en el universo (~10⁸⁰).",
      f: "Claude Shannon (1950)", l: "https://es.wikipedia.org/wiki/N%C3%BAmero_de_Shannon" }
  ]
];
