// Banco de preguntas de "A ojo": 182 días (del 20-dic-2026 al 19-jun-2027).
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
  ],
  // Día 31
  [
    { q: "¿Cuántos metros cuadrados mide la superficie interior de los pulmones?", u: "m²", a: 70,
      x: "Unos 500 millones de alveolos diminutos: extendidos ocuparían lo que un piso de 70 m².",
      f: "Referencia fisiológica estándar" },
    { q: "¿Cuántas combinaciones distintas hay en la Lotería Primitiva (6 números del 1 al 49)?", u: "combinaciones", a: 13983816,
      x: "49 × 48 × 47 × 46 × 45 × 44, dividido entre 6! (el orden no importa) = casi 14 millones.",
      f: "Cálculo combinatorio" },
    { q: "¿Cuántos kilos pesa la armadura completa de un caballero medieval?", u: "kg", a: 25,
      x: "Entre 15 y 30 kg, repartidos por todo el cuerpo: menos que la mochila de un soldado actual.",
      f: "Museo Metropolitano de Arte (Nueva York)" }
  ],
  // Día 32
  [
    { q: "¿Cuántos pies de altura son 10.000 metros (altitud de crucero de un avión)?", u: "pies", a: 32808,
      x: "1 m ≈ 3,28 pies: por eso los pilotos hablan de «nivel 330» o «35.000 pies».",
      f: "Cálculo directo" },
    { q: "¿Cuántos kilómetros mide el Volga, el río más largo de Europa?", u: "km", a: 3530,
      x: "Más de tres veces el Tajo; desemboca en el mar Caspio.",
      f: "Enciclopedia Británica" },
    { q: "¿Cuántos meses dura el embarazo de una elefanta?", u: "meses", a: 22,
      x: "Casi dos años: el más largo de todos los mamíferos. La cría nace pesando ~100 kg.",
      f: "WWF" }
  ],
  // Día 33
  [
    { q: "¿Qué porcentaje del aire es nitrógeno?", u: "%", a: 78,
      x: "El oxígeno es solo ~21 %; el nitrógeno es el gas mayoritario.",
      f: "NOAA" },
    { q: "¿Cuántas hectáreas tiene el parque del Retiro de Madrid?", u: "hectáreas", a: 118,
      x: "Más o menos 1,4 km × 0,85 km ≈ 1,2 km², es decir, unas 120 hectáreas.",
      f: "Ayuntamiento de Madrid" },
    { q: "¿Cuántas horas de vídeo en alta definición (3 GB por hora) caben en 1 TB?", u: "horas", a: 333,
      x: "1.000 GB ÷ 3 GB ≈ 333 horas: casi dos semanas seguidas.",
      f: "Cálculo directo" }
  ],
  // Día 34
  [
    { q: "Si das 7.000 pasos al día (75 cm) durante 80 años, ¿cuántos kilómetros recorres en tu vida?", u: "km", a: 153405,
      x: "5,25 km al día × 29.220 días ≈ 153.000 km: casi 4 vueltas a la Tierra.",
      f: "Cálculo directo" },
    { q: "¿Cuántos espectadores cabían en el Coliseo de Roma?", u: "espectadores", a: 50000,
      x: "Unos 80 accesos, gradas en elipse de ~190 × 155 m y varias alturas: entre 50.000 y 80.000 según la estimación; la cifra más citada es 50.000.",
      f: "Estimación arqueológica habitual" },
    { q: "¿Cuántos glóbulos rojos hay en el cuerpo humano?", u: "glóbulos rojos", a: 25000000000000,
      x: "5 litros de sangre × 5.000 millones por mililitro ≈ 25 billones: dos de cada tres células de tu cuerpo.",
      f: "Bianconi et al. (2013)" }
  ],
  // Día 35
  [
    { q: "¿Cuántos kilovatios-hora gasta una bombilla LED de 10 W encendida todo un año?", u: "kWh", a: 87.6,
      x: "10 W × 8.760 horas = 87.600 Wh ≈ 88 kWh, unos 13 € de luz.",
      f: "Cálculo directo" },
    { q: "¿Cuántos kilómetros recorre el Transiberiano de Moscú a Vladivostok?", u: "km", a: 9289,
      x: "Cruza 8 husos horarios en ~7 días a una media de ~55 km/h.",
      f: "Ferrocarriles Rusos" },
    { q: "¿Qué porcentaje de un iceberg queda bajo el agua?", u: "%", a: 90,
      x: "El hielo es solo un 10 % menos denso que el agua de mar: por eso asoma tan poco.",
      f: "NOAA" }
  ],
  // Día 36
  [
    { q: "Si la Tierra fuera una canica de 1 cm, ¿a cuántos metros estaría el Sol?", u: "m", a: 117,
      x: "150 millones de km ÷ 12.742 km = ~11.700 diámetros terrestres: 11.700 cm ≈ 117 m, más que un campo de fútbol.",
      f: "Cálculo a escala" },
    { q: "¿Cuántos países tienen el español como lengua oficial?", u: "países", a: 21,
      x: "19 en América (contando Puerto Rico), más España y Guinea Ecuatorial.",
      f: "Instituto Cervantes" },
    { q: "¿Cuántos litros de agua puede beber un camello de una sola vez?", u: "litros", a: 110,
      x: "Puede beber más de 100 litros en unos 10 minutos tras días sin beber.",
      f: "Referencia veterinaria estándar" }
  ],
  // Día 37
  [
    { q: "¿Cuántos kilómetros de calzadas pavimentadas llegó a tener el Imperio romano?", u: "km", a: 80000,
      x: "Contando caminos secundarios, más de 400.000 km: «todos los caminos llevan a Roma».",
      f: "Estimaciones de historiadores" },
    { q: "¿Cuántos granos tiene una mazorca de maíz?", u: "granos", a: 800,
      x: "Suele tener 16 filas de ~50 granos: 16 × 50 = 800.",
      f: "Referencia agronómica estándar" },
    { q: "¿A cuántos km/h llegó Usain Bolt en su récord de 100 metros (9,58 s)?", u: "km/h", a: 44.7,
      x: "Su media fue 100 m / 9,58 s ≈ 37,6 km/h, y en su tramo más rápido rozó los 45 km/h.",
      f: "Análisis biomecánico de la IAAF (Berlín 2009)" }
  ],
  // Día 38
  [
    { q: "¿A cuántos km/h sube el ascensor más rápido del mundo (CTF Finance Centre, Cantón)?", u: "km/h", a: 75.6,
      x: "21 metros por segundo: sube 95 plantas en unos 42 segundos.",
      f: "Hitachi" },
    { q: "¿Cuántos bolígrafos BIC Cristal se habían vendido ya en 2006?", u: "bolígrafos", a: 100000000000,
      x: "Se venden ~57 cada segundo desde 1950: más de 100.000 millones.",
      f: "Société BIC" },
    { q: "¿Cuántos metros de profundidad tiene el lago Baikal, el más profundo del mundo?", u: "m", a: 1642,
      x: "Guarda más agua dulce que los cinco Grandes Lagos de América juntos.",
      f: "Academia Rusa de Ciencias" }
  ],
  // Día 39
  [
    { q: "¿Cuántos granos de trigo harían falta si pones 1 en la primera casilla del ajedrez y doblas en cada una de las 64?", u: "granos", a: 1.8446744073709552e+19,
      x: "1 + 2 + 4 + … + 2⁶³ = 2⁶⁴ − 1 ≈ 18 trillones: más trigo del que se ha cosechado en toda la historia.",
      f: "Leyenda clásica del ajedrez" },
    { q: "¿Cuántos kilos de rocas lunares trajeron las misiones Apolo?", u: "kg", a: 382,
      x: "Seis misiones con alunizaje; cada una trajo de media unos 60 kg.",
      f: "NASA" },
    { q: "¿Cuántos transistores tenía el Intel 4004, el primer microprocesador (1971)?", u: "transistores", a: 2300,
      x: "Hoy un chip de móvil tiene decenas de miles de millones: unos 10 millones de veces más.",
      f: "Intel" }
  ],
  // Día 40
  [
    { q: "¿Cuántos km² mide el desierto del Sahara?", u: "km²", a: 9200000,
      x: "Casi tan grande como Estados Unidos o China: unas 18 Españas.",
      f: "Enciclopedia Británica" },
    { q: "Si vives 80 años y duermes 8 horas al día, ¿cuántos años pasas durmiendo?", u: "años", a: 26.7,
      x: "8 de cada 24 horas = un tercio de la vida: 80 ÷ 3 ≈ 26,7 años.",
      f: "Cálculo directo" },
    { q: "¿Cuántos coches hay en el mundo?", u: "coches", a: 1500000000,
      x: "Más o menos 1 por cada 5-6 personas: 8.200 millones ÷ 5,5 ≈ 1.500 millones.",
      f: "Estimaciones de la industria del automóvil" }
  ],
  // Día 41
  [
    { q: "¿A cuántos centímetros del suelo está el aro de una canasta de baloncesto?", u: "cm", a: 305,
      x: "Son 10 pies exactos, una medida que se mantiene desde que se inventó el juego en 1891.",
      f: "Reglamento FIBA" },
    { q: "¿Cuántos píxeles tiene una pantalla 4K?", u: "píxeles", a: 8294400,
      x: "3.840 × 2.160 = 8.294.400: cuatro veces una pantalla Full HD.",
      f: "Estándar UHD" },
    { q: "¿Cuántos kilos pesa toda la atmósfera de la Tierra?", u: "kg", a: 5.15e+18,
      x: "Cada m² aguanta ~10 toneladas de aire encima (1 atmósfera) × 510 millones de km² ≈ 5 × 10¹⁸ kg.",
      f: "NOAA" }
  ],
  // Día 42
  [
    { q: "¿Cuántas horas tarda la luz del Sol en llegar a Plutón?", u: "horas", a: 5.5,
      x: "Plutón está de media a ~5.900 millones de km: ÷ 300.000 km/s ≈ 19.700 s ≈ 5,5 horas.",
      f: "Cálculo con la distancia media de Plutón" },
    { q: "¿A cuántos km por segundo se mueve el Sol alrededor del centro de la galaxia?", u: "km/s", a: 230,
      x: "Unos 830.000 km/h, y aun así tarda ~230 millones de años en dar una vuelta.",
      f: "NASA" },
    { q: "¿Cuántas especies de Pokémon existen hasta la novena generación?", u: "Pokémon", a: 1025,
      x: "Empezaron siendo 151 en 1996 y cada generación añade ~100.",
      f: "The Pokémon Company" }
  ],
  // Día 43
  [
    { q: "¿Cuántas bebidas de Coca-Cola (de la compañía) se toman en el mundo cada día?", u: "bebidas", a: 2200000000,
      x: "Una de cada cuatro personas del planeta, cada día, con alguna de sus marcas.",
      f: "The Coca-Cola Company" },
    { q: "¿Cuántas toneladas pesa la gran campana del Big Ben?", u: "toneladas", a: 13.7,
      x: "Como dos elefantes africanos; suena en mi y se oye a kilómetros.",
      f: "Parlamento del Reino Unido" },
    { q: "¿Cuántos kilos pesa la Estación Espacial Internacional?", u: "kg", a: 420000,
      x: "Tanto como ~300 coches. Se montó por piezas en más de 40 lanzamientos.",
      f: "NASA" }
  ],
  // Día 44
  [
    { q: "¿Cuántos kilómetros mide el estrecho de Gibraltar en su punto más estrecho?", u: "km", a: 14.4,
      x: "Desde Tarifa se ve Marruecos a simple vista: unos 14 km entre Punta Oliveros y Punta Cires.",
      f: "Instituto Geográfico Nacional" },
    { q: "¿Cuántos balcones tiene la Plaza Mayor de Madrid?", u: "balcones", a: 237,
      x: "Una plaza rectangular de ~129 × 94 m rodeada de edificios de 3 plantas con balcón.",
      f: "Ayuntamiento de Madrid" },
    { q: "¿Cuántas veces por segundo baten las alas los colibríes más pequeños?", u: "aleteos", a: 80,
      x: "Por eso zumban: unas 50-80 veces por segundo, más rápido de lo que ve el ojo.",
      f: "Smithsonian National Zoo" }
  ],
  // Día 45
  [
    { q: "¿Cuántos contenedores (TEU) caben en los mayores portacontenedores del mundo?", u: "contenedores", a: 24000,
      x: "Miden ~400 m de largo y 61 de ancho; si pusieras los contenedores en fila, ocuparían ~150 km.",
      f: "Datos de navieras (clase MSC Irina)" },
    { q: "¿Cada cuántos años vuelve el cometa Halley?", u: "años", a: 76,
      x: "Pasó en 1986 y volverá en 2061: se puede ver como mucho dos veces en una vida.",
      f: "NASA" },
    { q: "¿Cuántos años tarda en duplicarse el dinero invertido al 6 % anual?", u: "años", a: 11.9,
      x: "Regla del 72: 72 ÷ 6 = 12 años. La cuenta exacta da 11,9.",
      f: "Cálculo de interés compuesto" }
  ],
  // Día 46
  [
    { q: "¿Cuántos gramos pesa una moneda de 1 euro?", u: "g", a: 7.5,
      x: "Pesa algo menos que una moneda de 2 € (8,5 g) y bastante más que una de 1 céntimo (2,3 g).",
      f: "Banco Central Europeo" },
    { q: "¿Cuántos años tiene el templo de Debod, en Madrid?", u: "años", a: 2200,
      x: "Se construyó en Egipto en el siglo II a. C. y Egipto lo regaló a España en 1968.",
      f: "Ayuntamiento de Madrid" },
    { q: "¿Cuántos metros cúbicos de agua echa el Amazonas al mar cada segundo?", u: "m³/s", a: 209000,
      x: "Más que los siete siguientes ríos más caudalosos juntos; el Ebro lleva unos 400 m³/s.",
      f: "Agencia Nacional de Aguas de Brasil" }
  ],
  // Día 47
  [
    { q: "¿Cuántos días vive de media una abeja obrera en verano?", u: "días", a: 40,
      x: "En temporada de trabajo vive unas 5-6 semanas; en invierno, varios meses.",
      f: "Referencia apícola estándar" },
    { q: "¿Cuántos kilómetros mide el río Tajo, el más largo de la península ibérica?", u: "km", a: 1007,
      x: "Nace en la sierra de Albarracín (Teruel) y desemboca en Lisboa, cruzando casi toda la Península de este a oeste.",
      f: "Instituto Geográfico Nacional" },
    { q: "Si el núcleo de un átomo fuera una canica de 1 cm, ¿cuántos metros mediría el átomo entero?", u: "m", a: 1000,
      x: "Un átomo es ~100.000 veces más grande que su núcleo: un kilómetro casi vacío alrededor de una canica.",
      f: "Estimación estándar de física atómica" }
  ],
  // Día 48
  [
    { q: "¿Cuántos idiomas vivos se hablan en el mundo?", u: "idiomas", a: 7100,
      x: "Solo en Papúa Nueva Guinea hay más de 800; en total, unos 7.100.",
      f: "Ethnologue" },
    { q: "¿A cuántos km/h viaja la Estación Espacial Internacional?", u: "km/h", a: 28000,
      x: "Da una vuelta a la Tierra (~42.500 km a esa altura) en ~92 minutos: unos 28.000 km/h.",
      f: "NASA" },
    { q: "¿Cuántos decimales de π memorizó y recitó Suresh Kumar Sharma, récord Guinness en 2015?", u: "decimales", a: 70030,
      x: "Tardó más de 17 horas en recitarlos.",
      f: "Guinness World Records" }
  ],
  // Día 49
  [
    { q: "¿Con cuántos años murió Miguel de Cervantes?", u: "años", a: 68,
      x: "Nació en 1547 y murió en 1616, un año después de publicar la segunda parte del Quijote.",
      f: "Biblioteca Nacional de España" },
    { q: "¿Cuántos segundos tarda la luz del Sol en llegar a la Tierra?", u: "segundos", a: 499,
      x: "150 millones de km ÷ 300.000 km/s ≈ 500 s: si el Sol se apagara, tardaríamos 8 minutos en enterarnos.",
      f: "Cálculo con la unidad astronómica" },
    { q: "¿Cuántas donaciones de sangre se necesitan al día en España?", u: "donaciones", a: 5000,
      x: "Unas 1,7 millones al año ÷ 365 ≈ 4.700-5.000 diarias.",
      f: "Federación Española de Donantes de Sangre" }
  ],
  // Día 50
  [
    { q: "¿Con cuántos países tiene frontera China?", u: "países", a: 14,
      x: "Empata con Rusia como el país con más vecinos terrestres.",
      f: "Atlas geográficos" },
    { q: "¿Cuántos centímetros crece el pelo de la cabeza al mes?", u: "cm", a: 1.25,
      x: "Unos 15 cm al año; por eso una melena hasta la cintura tarda 5-6 años.",
      f: "Academia Americana de Dermatología" },
    { q: "Si juntaras la sangre de toda la humanidad (5 litros por persona) en un cubo, ¿cuántos metros mediría cada lado?", u: "m", a: 345,
      x: "8.200 millones × 5 l = 41 millones de m³; la raíz cúbica da ~345 m, como la Torre Eiffel.",
      f: "Cálculo directo" }
  ],
  // Día 51
  [
    { q: "¿Cuántos torreones tiene la muralla de Ávila?", u: "torreones", a: 87,
      x: "2,5 km de muralla con una torre cada ~30 m ≈ 85.",
      f: "Ayuntamiento de Ávila" },
    { q: "¿Cuántas Tierras cabrían dentro de Júpiter (por volumen)?", u: "Tierras", a: 1321,
      x: "Su radio es ~11 veces el de la Tierra: 11³ ≈ 1.330.",
      f: "NASA" },
    { q: "¿Cuántas libras pesa una persona de 70 kg?", u: "libras", a: 154,
      x: "1 kg ≈ 2,2 libras: 70 × 2,2 ≈ 154.",
      f: "Cálculo directo" }
  ],
  // Día 52
  [
    { q: "¿Cuántos litros de agua hacen falta para fabricar unos vaqueros?", u: "litros", a: 7500,
      x: "Casi todo para cultivar el algodón: ~1 kg por pantalón.",
      f: "Naciones Unidas (2019)" },
    { q: "¿Cuál es el viento más rápido medido en un tornado (Oklahoma, 1999)?", u: "km/h", a: 484,
      x: "Medido con radar Doppler: más rápido que un Fórmula 1 a toda velocidad.",
      f: "NOAA" },
    { q: "¿Cuántos fotogramas tiene la película «Toy Story» (81 minutos a 24 fotogramas por segundo)?", u: "fotogramas", a: 116640,
      x: "81 min × 60 s × 24 = 116.640. Cada uno tardaba horas en renderizarse en 1995.",
      f: "Cálculo con la duración de la película" }
  ],
  // Día 53
  [
    { q: "¿Cuántos aeropuertos gestiona Aena en España?", u: "aeropuertos", a: 46,
      x: "Hay aeropuerto en casi todas las provincias y en las islas: 46, más 2 helipuertos.",
      f: "Aena" },
    { q: "¿Qué porcentaje del agua de la Tierra es dulce?", u: "%", a: 2.5,
      x: "Y casi toda está congelada o bajo tierra: la de ríos y lagos es menos del 1 % de ese 2,5 %.",
      f: "Servicio Geológico de EE. UU. (USGS)" },
    { q: "¿Cuántos años tardarías en escuchar todo el catálogo de Spotify (100 millones de canciones de 3,5 minutos)?", u: "años", a: 665,
      x: "350 millones de minutos ≈ 5,8 millones de horas ≈ 665 años sin parar.",
      f: "Cálculo directo" }
  ],
  // Día 54
  [
    { q: "¿Cuántas unidades de Scoville tiene el Pepper X, el chile más picante del mundo?", u: "SHU", a: 2693000,
      x: "Un jalapeño tiene ~5.000: el Pepper X pica unas 500 veces más.",
      f: "Guinness World Records (2023)" },
    { q: "¿A cuántos km por segundo hay que lanzar algo para que escape de la gravedad de la Tierra?", u: "km/s", a: 11.2,
      x: "Unos 40.000 km/h: Madrid-Barcelona en 45 segundos.",
      f: "NASA" },
    { q: "¿Cuántos km² mide Groenlandia?", u: "km²", a: 2166086,
      x: "En los mapas parece tan grande como África, pero es unas 14 veces más pequeña: algo más de 4 Españas.",
      f: "Gobierno de Groenlandia" }
  ],
  // Día 55
  [
    { q: "¿Cuántos huesos tiene la mano humana (con la muñeca)?", u: "huesos", a: 27,
      x: "8 en la muñeca, 5 en la palma y 14 falanges: un cuarto de los huesos del cuerpo están en las manos.",
      f: "Referencia anatómica estándar" },
    { q: "¿Cuántos goles marcó España en todo el Mundial de 2010, el que ganó?", u: "goles", a: 8,
      x: "Ganó casi todo por 1-0: 7 partidos y solo 8 goles, el campeón menos goleador de la historia.",
      f: "FIFA" },
    { q: "¿A cuántos km/h va el disparo de fútbol más rápido medido?", u: "km/h", a: 211,
      x: "Lo lanzó Ronny Heberson en Portugal en 2006: el portero tuvo ~0,3 s para reaccionar.",
      f: "Registros de la Liga Portuguesa" }
  ],
  // Día 56
  [
    { q: "¿Cuántos bits caben en un DVD de 4,7 GB?", u: "bits", a: 37600000000,
      x: "4,7 × 10⁹ bytes × 8 bits ≈ 37.600 millones de bits, grabados en surcos microscópicos.",
      f: "Cálculo directo" },
    { q: "¿Cuántos músculos tiene el cuerpo humano?", u: "músculos", a: 600,
      x: "Más de 600: solo en la cara hay más de 40.",
      f: "Referencia anatómica estándar" },
    { q: "¿Cuántos husos horarios tiene Rusia?", u: "husos horarios", a: 11,
      x: "Cuando en Kaliningrado son las 12, en Kamchatka son las 22.",
      f: "Gobierno de Rusia" }
  ],
  // Día 57
  [
    { q: "¿Cuántos ángulos interiores suman los de un hexágono (en grados)?", u: "°", a: 720,
      x: "Se divide en 4 triángulos de 180°: 4 × 180 = 720°.",
      f: "Geometría elemental" },
    { q: "¿Cuántos partidos se juegan en el Mundial 2026 de 48 selecciones?", u: "partidos", a: 104,
      x: "12 grupos de 4 (72 partidos) + dieciseisavos, octavos, cuartos, semis, 3.º puesto y final (32).",
      f: "FIFA" },
    { q: "¿Cuántos metros mide Hyperion, el árbol más alto del mundo?", u: "m", a: 116,
      x: "Una secuoya roja de California: más alta que la Giralda (104 m).",
      f: "Parque Nacional Redwood" }
  ],
  // Día 58
  [
    { q: "¿Cuántos litros de agua hacen falta para producir una taza de café?", u: "litros", a: 130,
      x: "Casi todo es el agua para cultivar los ~7 g de café de la taza.",
      f: "Water Footprint Network" },
    { q: "¿Cuántas cabezas de ganado vacuno hay en el mundo?", u: "vacas", a: 1500000000,
      x: "Más o menos una por cada 5 personas; India y Brasil son los países con más.",
      f: "FAO" },
    { q: "¿Qué porcentaje de sal tiene el agua del mar Muerto?", u: "%", a: 34,
      x: "Unas 10 veces más salada que el océano (3,5 %): por eso flotas sin esfuerzo.",
      f: "Estudios hidrológicos del mar Muerto" }
  ],
  // Día 59
  [
    { q: "¿Cuántas toneladas de masa convierte el Sol en energía cada segundo?", u: "toneladas", a: 4300000,
      x: "E = mc²: el Sol emite 3,8 × 10²⁶ W, lo que equivale a perder ~4 millones de toneladas por segundo.",
      f: "Cálculo con la luminosidad solar" },
    { q: "¿Cuántas personas trabajaron en la construcción de la Gran Muralla, según las estimaciones más citadas?", u: "personas", a: 1000000,
      x: "Se habla de cerca de un millón de trabajadores solo en la dinastía Ming.",
      f: "Estimaciones históricas" },
    { q: "¿Cuántas combinaciones distintas hay en el Euromillones (5 de 50 + 2 estrellas de 12)?", u: "combinaciones", a: 139838160,
      x: "5 de 50 son 2.118.760 combinaciones y 2 estrellas de 12 son 66: multiplicado, ~140 millones.",
      f: "Cálculo combinatorio" }
  ],
  // Día 60
  [
    { q: "¿Cuántos minutos tiene un año (de 365 días)?", u: "minutos", a: 525600,
      x: "365 × 24 × 60 = 525.600 (sí, como la canción del musical «Rent»).",
      f: "Cálculo directo" },
    { q: "¿Cuántos segundos duró el cambio de ruedas más rápido de la historia de la Fórmula 1?", u: "segundos", a: 1.8,
      x: "McLaren cambió las cuatro ruedas de Lando Norris en 1,80 segundos (Catar 2023). Un parpadeo dura 0,3 s.",
      f: "Fórmula 1 / DHL Fastest Pit Stop Award" },
    { q: "¿Cuántos metros de profundidad alcanzó el pozo superprofundo de Kola, el agujero más hondo hecho por el ser humano?", u: "m", a: 12262,
      x: "Tardaron 20 años en perforarlo y solo atravesaron un tercio de la corteza; abajo había 180 °C.",
      f: "Academia Rusa de Ciencias" }
  ],
  // Día 61
  [
    { q: "¿Cuántos kilómetros recorre al año el charrán ártico en su migración?", u: "km", a: 71000,
      x: "Va del Ártico a la Antártida y vuelve: en su vida recorre como ir y volver tres veces a la Luna.",
      f: "Egevang et al., PNAS (2010)" },
    { q: "¿Cuántas veces cabe la Luna en la distancia entre la Tierra y la Luna, puestas en fila?", u: "Lunas", a: 110,
      x: "384.400 km ÷ 3.474 km ≈ 110 Lunas en fila.",
      f: "Cálculo directo" },
    { q: "¿Cuántos años de antigüedad tienen los restos de Homo antecessor de Atapuerca (Gran Dolina)?", u: "años", a: 850000,
      x: "Son los europeos más antiguos conocidos de su especie: unos 850.000 años.",
      f: "Fundación Atapuerca" }
  ],
  // Día 62
  [
    { q: "¿Cuántos años puede vivir una tortuga gigante de las Galápagos?", u: "años", a: 175,
      x: "Pueden pasar de los 100 años con facilidad; la más vieja documentada vivió unos 175.",
      f: "Galapagos Conservancy" },
    { q: "¿Cuántos decimales de π usa la NASA para calcular trayectorias de sus naves?", u: "decimales", a: 15,
      x: "Con 15 decimales, el error al calcular la órbita de la Voyager es de centímetros.",
      f: "NASA JPL" },
    { q: "¿Cuántos gramos pesa un balón de fútbol reglamentario?", u: "g", a: 430,
      x: "El reglamento exige entre 410 y 450 g: casi medio kilo.",
      f: "Reglas de juego de la IFAB" }
  ],
  // Día 63
  [
    { q: "¿Cuántos centímetros mide la diagonal de una pantalla de 55 pulgadas?", u: "cm", a: 139.7,
      x: "1 pulgada = 2,54 cm: 55 × 2,54 ≈ 140 cm.",
      f: "Cálculo directo" },
    { q: "¿Cuántos años tiene la Torre de Hércules de A Coruña, el faro romano en uso más antiguo?", u: "años", a: 1900,
      x: "Se construyó en el siglo I-II d. C. y sigue funcionando: unos 1.900 años.",
      f: "Ayuntamiento de A Coruña" },
    { q: "¿Cuántos kilómetros vuelan en total las abejas para hacer medio kilo de miel?", u: "km", a: 88000,
      x: "Más de dos vueltas a la Tierra para un solo tarro.",
      f: "National Honey Board (EE. UU.)" }
  ],
  // Día 64
  [
    { q: "¿Cuántos grados está inclinada la torre de Pisa?", u: "grados", a: 4,
      x: "Llegó a 5,5° antes de las obras de los años 90; hoy está en torno a 4°.",
      f: "Opera della Primaziale Pisana" },
    { q: "¿Cuántos kilos de bambú come al día un oso panda?", u: "kg", a: 15,
      x: "Entre 12 y 38 kg según la parte de la planta (15 kg es lo típico con tallos y hojas): se pasa 14 horas al día comiendo.",
      f: "WWF" },
    { q: "¿Cuántos km² mide Mónaco?", u: "km²", a: 2.08,
      x: "Más pequeño que muchos barrios de Madrid; con ~38.000 habitantes, es el país más denso del mundo.",
      f: "Gobierno de Mónaco" }
  ],
  // Día 65
  [
    { q: "¿Cuántas veces más masa tiene el Sol que la Tierra?", u: "veces", a: 333000,
      x: "El Sol concentra el 99,8 % de la masa de todo el sistema solar.",
      f: "NASA" },
    { q: "¿Cuántas fichas tiene un dominó clásico (doble seis)?", u: "fichas", a: 28,
      x: "Todas las parejas de 0 a 6 sin repetir: 7 × 8 ÷ 2 = 28.",
      f: "Cálculo combinatorio" },
    { q: "¿Cuántos centímetros medía Robert Wadlow, el hombre más alto documentado?", u: "cm", a: 272,
      x: "Más que una puerta normal (2 m) con más de medio metro de margen.",
      f: "Guinness World Records" }
  ],
  // Día 66
  [
    { q: "¿Cuántos receptores olfativos tiene la nariz de un perro?", u: "receptores", a: 300000000,
      x: "Unas 50 veces más que una persona (~6 millones).",
      f: "Estudios veterinarios de olfato canino" },
    { q: "¿Cuántos arcos tiene el acueducto romano de Segovia?", u: "arcos", a: 167,
      x: "Mide unos 800 m en su parte visible; con arcos de ~5 m de ancho, salen ~160.",
      f: "Ayuntamiento de Segovia" },
    { q: "¿Cuántos pasos (de 75 cm) harían falta para dar la vuelta a la Tierra por el ecuador?", u: "pasos", a: 53433333,
      x: "40.075 km = 40.075.000 m ÷ 0,75 m ≈ 53 millones de pasos.",
      f: "Cálculo con la circunferencia terrestre" }
  ],
  // Día 67
  [
    { q: "¿Cuántos kilómetros recorre de media el Tour de Francia?", u: "km", a: 3400,
      x: "21 etapas de ~160 km cada una ≈ 3.400 km en tres semanas.",
      f: "Amaury Sport Organisation" },
    { q: "¿Cuántos kilovatios-hora consume al año un hogar medio en España?", u: "kWh", a: 3500,
      x: "Unos 10 kWh al día: nevera, iluminación, electrodomésticos…",
      f: "Red Eléctrica / IDAE" },
    { q: "¿A cuántos kilómetros de altura orbita la Estación Espacial Internacional?", u: "km", a: 400,
      x: "Algo más que de Madrid a Valencia, pero hacia arriba.",
      f: "NASA" }
  ],
  // Día 68
  [
    { q: "¿Cuántas monedas de 1 euro harían falta para igualar el peso de una persona de 70 kg?", u: "monedas", a: 9333,
      x: "70.000 g ÷ 7,5 g ≈ 9.300 monedas: pesarías 9.333 euros.",
      f: "Cálculo con el peso de la moneda" },
    { q: "¿A cuántos km/h circulan como máximo los AVE en servicio comercial?", u: "km/h", a: 300,
      x: "Madrid-Barcelona (620 km) en ~2,5 horas, con tramos a 300 km/h.",
      f: "Renfe / Adif" },
    { q: "¿Cuántas especies de escarabajos se han descrito?", u: "especies", a: 400000,
      x: "Una de cada cuatro especies animales conocidas es un escarabajo.",
      f: "Estimaciones de entomólogos" }
  ],
  // Día 69
  [
    { q: "¿Cuántos años vivió Jeanne Calment, la persona más longeva documentada?", u: "años", a: 122,
      x: "Nació en 1875, antes de que Edison patentara la bombilla, y murió en 1997.",
      f: "Guinness World Records" },
    { q: "¿Cuántas latas de refresco se pueden fabricar con un kilo de aluminio reciclado?", u: "latas", a: 67,
      x: "Cada lata pesa unos 15 g: 1.000 ÷ 15 ≈ 67.",
      f: "Cálculo con el peso de una lata" },
    { q: "¿Cuántos metros mide el intestino delgado de un adulto?", u: "m", a: 6,
      x: "Unos 3-4 veces tu altura, plegado dentro del abdomen.",
      f: "Referencia anatómica estándar" }
  ],
  // Día 70
  [
    { q: "¿Cuántos centímetros de ancho mide el «Guernica» de Picasso?", u: "cm", a: 777,
      x: "Ocupa una pared entera del Reina Sofía: 3,49 × 7,77 m.",
      f: "Museo Reina Sofía" },
    { q: "¿Cuántos trasplantes de órganos se hicieron en España en 2024 (líder mundial)?", u: "trasplantes", a: 6400,
      x: "España tiene la mayor tasa de donantes del mundo desde hace más de 30 años.",
      f: "Organización Nacional de Trasplantes" },
    { q: "¿Cuántos colores distintos puede distinguir el ojo humano?", u: "colores", a: 1000000,
      x: "Con 3 tipos de conos que distinguen ~100 tonos cada uno: 100³ ≈ 1 millón.",
      f: "Estimación estándar de visión del color" }
  ],
  // Día 71
  [
    { q: "¿Cuántos kilos pesa el aire de una habitación de 4 × 3 × 2,5 m?", u: "kg", a: 36,
      x: "30 m³ × 1,2 kg por m³ ≈ 36 kg: como un niño de 10 años.",
      f: "Cálculo con la densidad del aire" },
    { q: "¿A cuántos años luz está la galaxia de Andrómeda?", u: "años luz", a: 2500000,
      x: "Es el objeto más lejano visible a simple vista: la luz que ves salió antes de que existiera el ser humano.",
      f: "NASA" },
    { q: "¿Cuántos metros de alto mediría un fajo de 1 millón de euros en billetes de 10 €?", u: "m", a: 10,
      x: "100.000 billetes × ~0,1 mm de grosor = 10.000 mm = 10 m, como un edificio de 3 plantas.",
      f: "Cálculo con el grosor de un billete" }
  ],
  // Día 72
  [
    { q: "¿Cuántas diagonales tiene un octógono?", u: "diagonales", a: 20,
      x: "Cada vértice une con 5 no vecinos: 8 × 5 ÷ 2 = 20.",
      f: "Geometría elemental" },
    { q: "¿Cuántos kilos pesa la Tierra?", u: "kg", a: 5.97e+24,
      x: "Volumen de ~1,1 × 10²¹ m³ × densidad media 5,5 t/m³ ≈ 6 × 10²⁴ kg.",
      f: "NASA" },
    { q: "¿Cuántos metros de altitud tiene el Teide, el pico más alto de España?", u: "m", a: 3715,
      x: "Se eleva desde el fondo del océano: contando desde ahí supera los 7.000 m. Sobre el nivel del mar, 3.715.",
      f: "Instituto Geográfico Nacional" }
  ],
  // Día 73
  [
    { q: "¿Cuál es el récord del mundo de salto de altura (Javier Sotomayor, 1993)?", u: "m", a: 2.45,
      x: "Más alto que una puerta de garaje: unos 50 cm por encima de su cabeza.",
      f: "World Athletics" },
    { q: "¿Cuántos gramos pesa una lata de refresco vacía?", u: "g", a: 15,
      x: "Las de los años 70 pesaban más del doble; hoy son finísimas.",
      f: "Asociación Europea del Aluminio" },
    { q: "¿Cuántos huevos puede poner un pez luna en una sola puesta?", u: "huevos", a: 300000000,
      x: "Es el récord de todos los vertebrados conocidos.",
      f: "Guinness World Records" }
  ],
  // Día 74
  [
    { q: "¿Cuántos kilos de basura genera un español al año?", u: "kg", a: 470,
      x: "Algo menos de 1,3 kg al día por persona.",
      f: "Eurostat" },
    { q: "¿A cuántas flores tienen que ir las abejas para hacer un tarro de medio kilo de miel?", u: "flores", a: 2000000,
      x: "Cada abeja obrera produce en toda su vida ~1/12 de cucharadita de miel.",
      f: "National Honey Board (EE. UU.)" },
    { q: "¿Cuántos kilómetros hay en línea recta entre Madrid y Nueva York?", u: "km", a: 5768,
      x: "Un vuelo dura ~8 horas a ~800 km/h de media: ~6.000 km, contando despegue y viento.",
      f: "Cálculo sobre la esfera terrestre" }
  ],
  // Día 75
  [
    { q: "¿Cuál es el récord del mundo de salto de longitud (Mike Powell, 1991)?", u: "m", a: 8.95,
      x: "Casi lo que mide un autobús urbano corto. Lleva más de 30 años sin batirse.",
      f: "World Athletics" },
    { q: "¿Cuántos años puede vivir un tiburón de Groenlandia, el vertebrado más longevo?", u: "años", a: 400,
      x: "Se dató uno de ~400 años por el carbono de sus ojos: algunos de los que nadan hoy nacieron en el siglo XVII.",
      f: "Nielsen et al., Science (2016)" },
    { q: "¿Cuántas calorías tiene un gramo de grasa?", u: "kcal", a: 9,
      x: "Más del doble que un gramo de azúcar o proteína (4 kcal).",
      f: "Referencia nutricional estándar" }
  ],
  // Día 76
  [
    { q: "¿Cuántas personas iban a bordo del Titanic en su único viaje?", u: "personas", a: 2224,
      x: "Unos 1.300 pasajeros y casi 900 tripulantes. Solo había botes para ~1.180 personas.",
      f: "Investigación británica y estadounidense (1912)" },
    { q: "¿Cuántos años se tardó en terminar la catedral de Colonia?", u: "años", a: 632,
      x: "Se empezó en 1248, se paró durante siglos y se terminó en 1880.",
      f: "Catedral de Colonia" },
    { q: "¿Cuál es la temperatura más alta registrada en la Tierra (Valle de la Muerte, 1913)?", u: "°C", a: 56.7,
      x: "El récord de España está en ~47 °C; el del Valle de la Muerte lleva más de 100 años vigente.",
      f: "Organización Meteorológica Mundial" }
  ],
  // Día 77
  [
    { q: "¿Cuántas obras catalogó Köchel en la vida de Mozart (el número del Réquiem)?", u: "obras", a: 626,
      x: "Murió con 35 años y compuso desde los 5: unas 20 obras por año. El Réquiem es la K. 626.",
      f: "Catálogo Köchel" },
    { q: "¿Cuántos metros medía de largo un tiranosaurio adulto?", u: "m", a: 12,
      x: "Como un autobús urbano, con una cabeza de ~1,5 m.",
      f: "Museo Field de Chicago (ejemplar «Sue»)" },
    { q: "¿Cuántos días se tarda en hacer el Camino de Santiago francés a pie desde Saint-Jean-Pied-de-Port?", u: "días", a: 33,
      x: "Unos 780 km en etapas de ~24 km: 780 ÷ 24 ≈ 33 días.",
      f: "Guías del Camino (etapas oficiales)" }
  ],
  // Día 78
  [
    { q: "¿Cuántos kilos de krill come al día una ballena azul?", u: "kg", a: 3600,
      x: "Unos 40 millones de krill al día en temporada de alimentación.",
      f: "NOAA" },
    { q: "¿Cuántas ventanas tiene el monasterio de El Escorial?", u: "ventanas", a: 2673,
      x: "Es un edificio de ~33.000 m² con 4 fachadas largas: se citan 2.673 ventanas y unas 1.200 puertas.",
      f: "Patrimonio Nacional" },
    { q: "¿Cuántos gramos de oro hay aproximadamente en una tonelada de móviles viejos?", u: "g", a: 300,
      x: "Unos 300 g por tonelada: más que en una tonelada de mineral de una mina de oro típica (~5 g).",
      f: "Estudios de reciclaje electrónico (ONU)" }
  ],
  // Día 79
  [
    { q: "¿A cuántos kilómetros de altura vuela un avión comercial en crucero?", u: "km", a: 11,
      x: "Más alto que el Everest (8,8 km), donde el aire es más fino y se gasta menos combustible.",
      f: "Referencia aeronáutica estándar" },
    { q: "¿Cuántos kilos pesarías en la Luna si en la Tierra pesas 70 kg?", u: "kg", a: 11.6,
      x: "La gravedad de la Luna es ~1/6 de la terrestre: 70 ÷ 6 ≈ 11,7 kg.",
      f: "Cálculo con la gravedad lunar (1,62 m/s²)" },
    { q: "¿Cuántas palabras escribió Shakespeare en todas sus obras conservadas?", u: "palabras", a: 884647,
      x: "37-39 obras de teatro de ~22.000 palabras cada una, más sonetos y poemas: ~880.000.",
      f: "Recuento del Open Source Shakespeare" }
  ],
  // Día 80
  [
    { q: "¿Cuántas personas tienen el chino mandarín como lengua materna?", u: "personas", a: 940000000,
      x: "China tiene 1.400 millones de habitantes y unos dos tercios son hablantes nativos de mandarín.",
      f: "Ethnologue" },
    { q: "¿Cuántas toneladas pesan en total todos los objetos que orbitan la Tierra (satélites y basura espacial)?", u: "toneladas", a: 14000,
      x: "Unos 40.000 objetos rastreados, de los que solo ~11.000 son satélites activos: el doble de lo que pesa la Torre Eiffel, dando vueltas a 28.000 km/h.",
      f: "Agencia Espacial Europea (2025)" },
    { q: "¿Cuántos volcanes potencialmente activos hay en la Tierra (sin contar los submarinos)?", u: "volcanes", a: 1350,
      x: "Unos 50-70 entran en erupción cada año.",
      f: "Servicio Geológico de EE. UU. (USGS)" }
  ],
  // Día 81
  [
    { q: "Si comes 1,5 kg de comida al día durante 80 años, ¿cuántos kilos comes en total?", u: "kg", a: 43830,
      x: "1,5 × 365,25 × 80 ≈ 43.800 kg: lo que pesan unos 7 elefantes africanos.",
      f: "Cálculo directo" },
    { q: "¿Cuántas especies de tiburones existen?", u: "especies", a: 540,
      x: "Desde el tiburón linterna (20 cm) hasta el tiburón ballena (12 m).",
      f: "Florida Museum of Natural History" },
    { q: "¿A cuántos km/h volaba el Concorde en crucero?", u: "km/h", a: 2180,
      x: "Volaba a Mach 2, el doble de la velocidad del sonido (~1.080 km/h a esa altitud): París-Nueva York en ~3,5 horas.",
      f: "Air France / British Airways" }
  ],
  // Día 82
  [
    { q: "¿Cuántos vatios consume un cerebro humano?", u: "W", a: 20,
      x: "Como una bombilla de bajo consumo: el ordenador más eficiente que existe.",
      f: "Referencia fisiológica estándar" },
    { q: "¿Cuántos metros mide el Monte Olimpo de Marte, el volcán más alto del sistema solar?", u: "m", a: 21900,
      x: "Unas 2,5 veces el Everest, y tan ancho como Italia.",
      f: "NASA" },
    { q: "¿Cuántos libros distintos se habían publicado en toda la historia, según Google en 2010?", u: "libros", a: 129864880,
      x: "Google cruzó catálogos de bibliotecas de todo el mundo para su proyecto de digitalización: unos 130 millones.",
      f: "Google Books (2010)" }
  ],
  // Día 83
  [
    { q: "¿Cuántas cifras tiene el número primo más grande conocido (descubierto en 2024)?", u: "cifras", a: 41024320,
      x: "Es 2¹³⁶²⁷⁹⁸⁴¹ − 1. Impreso en letra normal ocuparía unos 8.000 folios.",
      f: "GIMPS (Great Internet Mersenne Prime Search)" },
    { q: "¿Cuántos años de antigüedad tienen las pinturas más antiguas de la cueva de Altamira?", u: "años", a: 36000,
      x: "Los bisontes famosos tienen ~14.500 años, pero algunos signos se dataron en ~36.000.",
      f: "Museo de Altamira" },
    { q: "¿A cuántos km/h cae una gota de lluvia grande?", u: "km/h", a: 32,
      x: "El aire la frena: cae a ~9 m/s, unos 32 km/h. Sin aire, desde una nube a 2 km llegaría a 700 km/h.",
      f: "Estudios de física atmosférica" }
  ],
  // Día 84
  [
    { q: "¿Qué porcentaje de la tierra emergida del planeta está cubierta de bosque?", u: "%", a: 31,
      x: "Unos 4.000 millones de hectáreas; casi la mitad, en solo 5 países (Rusia, Brasil, Canadá, EE. UU. y China).",
      f: "FAO" },
    { q: "¿Cuántos hoyuelos suele tener una pelota de golf?", u: "hoyuelos", a: 336,
      x: "Tienen entre 300 y 500; el diseño clásico tiene 336. Gracias a ellos vuela casi el doble que una lisa.",
      f: "Fabricantes de pelotas de golf" },
    { q: "¿Cuántos kilos de comida lleva al año un astronauta a la Estación Espacial?", u: "kg", a: 700,
      x: "Cerca de 1,8 kg al día por astronauta, incluido el envase.",
      f: "NASA" }
  ],
  // Día 85
  [
    { q: "¿Cuántas contraseñas distintas de 8 letras minúsculas se pueden formar (sin ñ)?", u: "contraseñas", a: 208827064576,
      x: "26⁸ ≈ 209.000 millones; un ordenador potente las prueba todas en segundos.",
      f: "Cálculo combinatorio" },
    { q: "¿Cuántas copias se distribuyeron del Super Mario Bros. original de NES (1985)?", u: "copias", a: 40240000,
      x: "Venía incluido con muchas consolas NES, que vendieron ~62 millones.",
      f: "Nintendo" },
    { q: "¿Cuántos granos de arena hay en todas las playas y desiertos de la Tierra?", u: "granos", a: 7.5e+18,
      x: "Investigadores de la Universidad de Hawái calcularon el volumen de playas y desiertos y lo dividieron entre el tamaño de un grano.",
      f: "Estimación de la Universidad de Hawái" }
  ],
  // Día 86
  [
    { q: "¿Hace cuántos años se extinguieron los dinosaurios (no avianos)?", u: "años", a: 66000000,
      x: "Un asteroide de ~10 km cayó en Yucatán. Las aves son sus descendientes.",
      f: "Datación del cráter de Chicxulub" },
    { q: "¿Hace cuántos años se inauguró el Museo del Prado?", u: "años", a: 208,
      x: "Abrió en 1819 con 311 cuadros: 2027 − 1819 = 208 años.",
      f: "Museo del Prado" },
    { q: "¿Cuántas toneladas de pintura se usan cada vez que se repinta la Torre Eiffel?", u: "toneladas", a: 60,
      x: "Se repinta a mano cada ~7 años: unos 250.000 m² de superficie metálica con varias capas.",
      f: "Société d'Exploitation de la Tour Eiffel" }
  ],
  // Día 87
  [
    { q: "¿Cuántos días terrestres dura un año en Marte?", u: "días", a: 687,
      x: "Marte está 1,5 veces más lejos del Sol y va más despacio: casi 2 años terrestres.",
      f: "NASA" },
    { q: "¿Cuántos metros mide la Torre de Cristal, el edificio más alto de España?", u: "m", a: 249,
      x: "Es una de las Cuatro Torres de la Castellana, en Madrid.",
      f: "Ayuntamiento de Madrid" },
    { q: "¿Cuántos kilómetros hay en línea recta entre Madrid y Barcelona?", u: "km", a: 505,
      x: "Por carretera son ~620 km; en línea recta, unos 500.",
      f: "Cálculo sobre la esfera terrestre" }
  ],
  // Día 88
  [
    { q: "¿Cuántos megabytes ocupa una canción de 3 minutos en MP3 a 128 kbps?", u: "MB", a: 2.88,
      x: "128.000 bits/s × 180 s ÷ 8 = 2,88 millones de bytes.",
      f: "Cálculo directo" },
    { q: "¿A cuántos km/h gira la superficie de la Tierra en el ecuador?", u: "km/h", a: 1670,
      x: "40.075 km en 24 horas ≈ 1.670 km/h: más rápido que el sonido, y no lo notas.",
      f: "Cálculo con la circunferencia terrestre" },
    { q: "¿Cuántos libros de Harry Potter se han vendido en el mundo?", u: "libros", a: 600000000,
      x: "Siete libros traducidos a más de 80 idiomas; cada uno, de media, unos 85 millones de copias.",
      f: "Bloomsbury (2023)" }
  ],
  // Día 89
  [
    { q: "¿Cuántas vueltas a la galaxia ha dado el Sol desde que nació?", u: "vueltas", a: 20,
      x: "4.600 millones de años ÷ 230 millones por vuelta ≈ 20 «años galácticos».",
      f: "Cálculo con datos de la NASA" },
    { q: "Si juntaras todo el oro extraído en la historia en un cubo, ¿cuántos metros mediría cada lado?", u: "m", a: 22.4,
      x: "216.000 t ÷ 19,3 t por m³ ≈ 11.200 m³; la raíz cúbica da ~22 m, como un edificio de 7 plantas.",
      f: "Cálculo con datos del World Gold Council" },
    { q: "¿A cuántos idiomas se ha traducido el Quijote?", u: "idiomas", a: 140,
      x: "Es una de las obras más traducidas de la historia, después de la Biblia.",
      f: "Instituto Cervantes" }
  ],
  // Día 90
  [
    { q: "¿A cuántos grados está la superficie del Sol?", u: "°C", a: 5500,
      x: "Su núcleo está a 15 millones de grados, pero la superficie «solo» a ~5.500.",
      f: "NASA" },
    { q: "¿Cuántas plantas tiene el Burj Khalifa?", u: "plantas", a: 163,
      x: "828 m de altura, pero los últimos ~200 m son una aguja sin plantas habitables: unos 600 m ÷ 3,7 m ≈ 160.",
      f: "Emaar Properties" },
    { q: "¿Cuántas fotos de 3 MB caben en un disco de 1 TB?", u: "fotos", a: 333333,
      x: "1.000.000 MB ÷ 3 MB ≈ 333.000 fotos: 10 fotos al día durante 90 años.",
      f: "Cálculo directo" }
  ],
  // Día 91
  [
    { q: "¿Cuántas personas llegó a haber en órbita a la vez en el récord de septiembre de 2024?", u: "personas", a: 19,
      x: "Coincidieron la Estación Espacial, la estación china Tiangong y una misión privada de SpaceX.",
      f: "NASA / registros de vuelos tripulados" },
    { q: "¿Cuántos kilos pesa el cerebro humano adulto?", u: "kg", a: 1.4,
      x: "El 2 % del peso del cuerpo, pero gasta el 20 % de la energía.",
      f: "Referencia anatómica estándar" },
    { q: "¿Cuántos metros mide la Estatua de la Libertad contando el pedestal?", u: "m", a: 93,
      x: "La estatua sola mide 46 m y el pedestal con su base otros 47 m.",
      f: "National Park Service (EE. UU.)" }
  ],
  // Día 92
  [
    { q: "¿Cuántos megabytes cabían en el primer disco duro de la historia (IBM 350, 1956)?", u: "MB", a: 3.75,
      x: "Pesaba casi una tonelada y guardaba lo que hoy ocupa una canción en MP3.",
      f: "IBM" },
    { q: "¿Cuántas veces por minuto puede latir el corazón de un colibrí?", u: "latidos", a: 1260,
      x: "Unas 20 veces por segundo; el tuyo late ~70 veces por minuto.",
      f: "Smithsonian National Zoo" },
    { q: "¿Cuántos kilos de CO₂ emite un coche de gasolina por cada litro que quema?", u: "kg", a: 2.3,
      x: "El carbono de la gasolina se une al oxígeno del aire: por eso el CO₂ pesa más que la gasolina quemada.",
      f: "Factor de emisión estándar (IPCC)" }
  ],
  // Día 93
  [
    { q: "¿Cuántas especies de arañas se han descrito?", u: "especies", a: 52000,
      x: "Casi todas son inofensivas para las personas.",
      f: "World Spider Catalog" },
    { q: "¿Cuántos decimales de π harían falta para medir el universo observable con la precisión de un átomo de hidrógeno?", u: "decimales", a: 40,
      x: "El universo mide ~10²⁷ m y un átomo ~10⁻¹⁰ m: hace falta precisión de 10⁻³⁷, unos 40 decimales.",
      f: "NASA JPL" },
    { q: "¿Cuántos kilómetros mide la Gran Barrera de Coral australiana?", u: "km", a: 2300,
      x: "Casi como de Madrid a Estocolmo; se ve desde el espacio.",
      f: "Great Barrier Reef Marine Park Authority" }
  ],
  // Día 94
  [
    { q: "¿De cuántas formas distintas se pueden sentar 10 personas en 10 sillas en fila?", u: "formas", a: 3628800,
      x: "10! = 10 × 9 × … × 1 ≈ 3,6 millones. Probar una cada segundo llevaría 42 días.",
      f: "Cálculo combinatorio" },
    { q: "¿Cuántas copias vendió Minecraft hasta 2023?", u: "copias", a: 300000000,
      x: "Es el videojuego más vendido de la historia; superó los 300 millones en octubre de 2023.",
      f: "Mojang / Microsoft" },
    { q: "¿Cuántos kilómetros por hora alcanza un pez vela, el pez más rápido?", u: "km/h", a: 110,
      x: "Se ha citado esa cifra, aunque es difícil de medir: sería como un guepardo, pero en el agua.",
      f: "Estudios de biología marina" }
  ],
  // Día 95
  [
    { q: "¿Cuántos kilómetros mide la circunferencia de la Tierra por el ecuador?", u: "km", a: 40075,
      x: "El metro se definió originalmente como la diezmillonésima parte del cuarto de meridiano: por eso da ~40.000 km.",
      f: "IERS / WGS84" },
    { q: "¿Cuál era la esperanza de vida al nacer en España en 1900?", u: "años", a: 35,
      x: "Muchísimos niños morían antes de cumplir 5 años, lo que bajaba la media a ~35. Hoy pasa de 83.",
      f: "INE" },
    { q: "¿Cuántos números primos hay por debajo de 1.000?", u: "primos", a: 168,
      x: "Cada vez son más escasos: hasta 100 hay 25, hasta 1.000 hay 168.",
      f: "Cálculo directo" }
  ],
  // Día 96
  [
    { q: "¿Cuál es el récord de velocidad de un tren (maglev japonés, 2015)?", u: "km/h", a: 603,
      x: "Un tren de levitación magnética sin ruedas que roce la vía: el doble que un AVE.",
      f: "Central Japan Railway Company" },
    { q: "¿Cuántas palabras por minuto escribe de media una persona en un teclado de ordenador?", u: "palabras/min", a: 40,
      x: "Los mecanógrafos profesionales superan las 80.",
      f: "Estudios de mecanografía" },
    { q: "¿Cuántos metros subiría el nivel del mar si se derritiera todo el hielo de la Antártida?", u: "m", a: 58,
      x: "26,5 millones de km³ de hielo repartidos por 361 millones de km² de océano: unos 58 m.",
      f: "British Antarctic Survey (Bedmap2)" }
  ],
  // Día 97
  [
    { q: "¿Cuántos metros mide el Burj Khalifa de Dubái, el edificio más alto del mundo?", u: "m", a: 828,
      x: "Tiene 163 plantas; con ~3,5 m por planta ya salen ~570 m, y la aguja final suma más de 200 m.",
      f: "Emaar Properties" },
    { q: "¿Cuántas posiciones legales posibles hay en el tablero de Go (19 × 19)?", u: "posiciones", a: 2.08e+170,
      x: "Cada uno de los 361 puntos puede estar vacío, blanco o negro (3³⁶¹ ≈ 10¹⁷²) y ~1 % son legales.",
      f: "Tromp y Farnebäck (2016)" },
    { q: "¿Cuántas vueltas a la Tierra da la Estación Espacial Internacional cada día?", u: "vueltas", a: 15.5,
      x: "Tarda ~92 minutos por vuelta: 1.440 min ÷ 92 ≈ 15,5. Sus astronautas ven 16 amaneceres al día.",
      f: "NASA" }
  ],
  // Día 98
  [
    { q: "¿Cuántos mililitros caben en una cucharada sopera?", u: "ml", a: 15,
      x: "Una cucharadita de café son 5 ml; una sopera, el triple.",
      f: "Medidas de cocina estándar" },
    { q: "¿Cuántos centímetros se aleja la Luna de la Tierra cada año?", u: "cm", a: 3.8,
      x: "Más o menos lo que te crecen las uñas en un año. Se mide con láseres rebotados en espejos que dejó el Apolo.",
      f: "NASA, experimento Lunar Laser Ranging" },
    { q: "¿Cuántas personas vivían en el mundo en el año 1800?", u: "personas", a: 1000000000,
      x: "La población no llegó a 1.000 millones hasta principios del siglo XIX; hoy somos más de 8 veces más.",
      f: "Naciones Unidas" }
  ],
  // Día 99
  [
    { q: "¿Cuántas columnas distintas se pueden rellenar en una quiniela de 15 partidos (1, X o 2)?", u: "columnas", a: 14348907,
      x: "Tres opciones por partido, 15 partidos: 3¹⁵ ≈ 14 millones. Acertar al azar es casi como la Primitiva.",
      f: "Cálculo combinatorio" },
    { q: "¿Hace cuántos años se extinguió el dodo?", u: "años", a: 365,
      x: "El último avistamiento fiable en la isla Mauricio fue en 1662.",
      f: "Registros históricos de Mauricio" },
    { q: "Si cuentas un número por segundo sin parar, ¿cuántos años tardas en llegar a mil millones?", u: "años", a: 31.7,
      x: "1.000.000.000 s ÷ 31,5 millones de s por año ≈ 31,7 años. Un millón son 12 días; mil millones, media vida.",
      f: "Cálculo directo" }
  ],
  // Día 100
  [
    { q: "¿Cuántas medallas de oro ganó España en los Juegos Olímpicos de Barcelona 92?", u: "medallas", a: 13,
      x: "Su mejor actuación de la historia: 13 oros y 22 medallas en total.",
      f: "Comité Olímpico Español" },
    { q: "¿A cuántos km/h vuela un avión comercial en crucero?", u: "km/h", a: 900,
      x: "Madrid-Nueva York (~5.800 km) en ~7-8 horas.",
      f: "Referencia aeronáutica estándar" },
    { q: "¿Cuántos neutrinos del Sol atraviesan tu cuerpo cada segundo?", u: "neutrinos", a: 100000000000000.0,
      x: "Unos 65.000 millones por cm² cada segundo: te atraviesan sin tocar nada, también de noche.",
      f: "Estimaciones de física de partículas" }
  ],
  // Día 101
  [
    { q: "¿Cuántos kilómetros mide el túnel del Canal de la Mancha?", u: "km", a: 50.45,
      x: "Va de Folkestone a Coquelles; el estrecho de Dover tiene ~34 km, pero el túnel arranca tierra adentro a ambos lados.",
      f: "Eurotunnel" },
    { q: "¿Cuántas atmósferas de presión hay en el fondo de la fosa de las Marianas?", u: "atmósferas", a: 1071,
      x: "Cada 10 m de agua suman 1 atmósfera: 11.000 m ≈ 1.100 atm, como tener un elefante sobre cada sello.",
      f: "NOAA" },
    { q: "¿Cuánto vale 20! (20 × 19 × 18 × … × 1)?", u: "(número)", a: 2.43e+18,
      x: "Los factoriales crecen brutalmente: 10! son 3,6 millones y 20! ya son 2,4 trillones.",
      f: "Cálculo directo" }
  ],
  // Día 102
  [
    { q: "Si inviertes 1.000 € al 7 % anual durante 30 años, ¿cuántos euros tendrás?", u: "€", a: 7612,
      x: "1,07³⁰ ≈ 7,6: el interés compuesto multiplica el dinero por más de 7. Por la regla del 72, se duplica cada ~10 años.",
      f: "Cálculo de interés compuesto" },
    { q: "¿Cuántos litros de combustible caben en un Boeing 747-400?", u: "litros", a: 216840,
      x: "Un vuelo de 12 horas gasta ~12.000 litros por hora: 12 × 12.000 ≈ 150.000 l, más reservas: ~217.000 l.",
      f: "Boeing" },
    { q: "¿A partir de cuántos km/h de viento un huracán es de categoría 5?", u: "km/h", a: 252,
      x: "Destruye casas enteras; en el Atlántico se forman muy pocos al año.",
      f: "Centro Nacional de Huracanes (EE. UU.)" }
  ],
  // Día 103
  [
    { q: "Si el Sol fuera una pelota de playa de 30 cm, ¿a cuántos metros estaría la Tierra?", u: "m", a: 32,
      x: "La distancia es ~107 veces el diámetro del Sol: 107 × 0,3 m ≈ 32 m. La Tierra sería un grano de 3 mm.",
      f: "Cálculo a escala" },
    { q: "¿Cuántos centímetros de ancho mide la Mona Lisa?", u: "cm", a: 53,
      x: "Es sorprendentemente pequeña: 77 × 53 cm, poco más que una hoja A2.",
      f: "Museo del Louvre" },
    { q: "¿Cuántos kilómetros mide el diámetro de la Luna?", u: "km", a: 3474,
      x: "Algo más que la cuarta parte de la Tierra; más o menos la distancia de Madrid a Moscú.",
      f: "NASA" }
  ],
  // Día 104
  [
    { q: "¿Cuántos metros avanza un caracol en una hora?", u: "m", a: 48,
      x: "A ~1,3 cm por segundo tardaría casi un día entero en recorrer un kilómetro.",
      f: "Estudios de locomoción de gasterópodos" },
    { q: "¿Cuántos kilómetros mide el puente más largo del mundo (Danyang-Kunshan, China)?", u: "km", a: 164.8,
      x: "Es un viaducto ferroviario de alta velocidad: más largo que de Madrid a Valladolid.",
      f: "Guinness World Records" },
    { q: "¿Hace cuántos años se terminó de construir el Partenón de Atenas?", u: "años", a: 2459,
      x: "Se terminó hacia el 432 a. C.: 432 + 2.027 ≈ 2.460 años.",
      f: "Ministerio de Cultura de Grecia" }
  ],
  // Día 105
  [
    { q: "¿Cuántos metros mide de alto una jirafa macho adulta?", u: "m", a: 5.5,
      x: "Podría mirar por la ventana de un segundo piso; solo el cuello mide ~2 m.",
      f: "Smithsonian National Zoo" },
    { q: "¿Cuántos granos tiene una granada?", u: "granos", a: 600,
      x: "Varía mucho (de 200 a más de 1.000), pero la media ronda los 600.",
      f: "Estudios agronómicos de la granada" },
    { q: "¿Cuántos kilómetros de autovías y autopistas tiene España?", u: "km", a: 17000,
      x: "Es la red de vías de gran capacidad más larga de Europa: unos 17.000 km.",
      f: "Ministerio de Transportes" }
  ],
  // Día 106
  [
    { q: "¿Cuántas palabras recoge el Diccionario Oxford de inglés (OED), incluidas sus formas?", u: "palabras", a: 600000,
      x: "Incluye palabras antiguas, técnicas y variantes: más de 600.000 formas.",
      f: "Oxford University Press" },
    { q: "¿Cuántas plumas tiene un cisne?", u: "plumas", a: 25000,
      x: "Se contaron una a una en un cisne silbador: 25.216, la mayoría en el cuello.",
      f: "Recuento clásico de ornitólogos (Wetmore, 1936)" },
    { q: "¿Cuántas gotas hay en un litro de agua (gota de 0,05 ml)?", u: "gotas", a: 20000,
      x: "1.000 ml × 20 gotas por ml = 20.000 gotas.",
      f: "Cálculo con el volumen estándar de una gota" }
  ],
  // Día 107
  [
    { q: "¿Cuántos bytes de memoria RAM tenía el ordenador que llevó el Apolo 11 a la Luna?", u: "bytes", a: 4096,
      x: "2.048 palabras de 16 bits: unos 4 KB, un millón de veces menos que un móvil básico.",
      f: "Museo del MIT / NASA" },
    { q: "¿Cuántos huesos tiene un pie humano?", u: "huesos", a: 26,
      x: "Entre manos y pies suman más de la mitad de los 206 huesos del cuerpo.",
      f: "Referencia anatómica estándar" },
    { q: "¿Cuántos tomos tenía la última edición impresa de la Enciclopedia Británica (2010)?", u: "tomos", a: 32,
      x: "Después pasó a ser solo digital, en parte por la competencia de Wikipedia.",
      f: "Encyclopædia Britannica" }
  ],
  // Día 108
  [
    { q: "¿Cuántos años terrestres dura un año en Neptuno?", u: "años", a: 165,
      x: "Se descubrió en 1846 y completó su primera vuelta «observada» en 2011.",
      f: "NASA" },
    { q: "¿Por cuántos países pasa el Danubio?", u: "países", a: 10,
      x: "De la Selva Negra al mar Negro: Alemania, Austria, Eslovaquia, Hungría, Croacia, Serbia, Rumanía, Bulgaria, Moldavia y Ucrania.",
      f: "Comisión del Danubio" },
    { q: "¿Cuántos Roland Garros ganó Rafa Nadal?", u: "títulos", a: 14,
      x: "Ganó 112 de sus 116 partidos en París.",
      f: "ATP / Roland Garros" }
  ],
  // Día 109
  [
    { q: "¿Cuántos metros de altitud tiene el Mulhacén, el pico más alto de la Península?", u: "m", a: 3479,
      x: "Sierra Nevada: unos 240 m menos que el Teide.",
      f: "Instituto Geográfico Nacional" },
    { q: "¿Cuántos centímetros puede crecer el bambú en un solo día?", u: "cm", a: 91,
      x: "Algunas especies crecen casi un metro diario: se puede ver crecer en una tarde.",
      f: "Guinness World Records" },
    { q: "¿Hace cuántos años se publicó la primera página web?", u: "años", a: 36,
      x: "Tim Berners-Lee la publicó en el CERN en 1991: explicaba qué era la web.",
      f: "CERN" }
  ],
  // Día 110
  [
    { q: "¿Cuántos años luz mide de diámetro la Vía Láctea?", u: "años luz", a: 100000,
      x: "El Sol está a unos 26.000 años luz del centro, en un brazo de la espiral.",
      f: "NASA" },
    { q: "¿Cuántas búsquedas en Google hace de media una persona al día?", u: "búsquedas", a: 3,
      x: "Unas 14.000 millones de búsquedas diarias ÷ ~5.000 millones de usuarios ≈ 3.",
      f: "Cálculo con datos de Google" },
    { q: "¿Cuántos parques nacionales tiene España?", u: "parques", a: 16,
      x: "El último fue la Sierra de las Nieves (Málaga), en 2021.",
      f: "Red de Parques Nacionales" }
  ],
  // Día 111
  [
    { q: "Si toda la humanidad se diera la mano en fila (1,5 m por persona), ¿cuántas vueltas daría a la Tierra?", u: "vueltas", a: 307,
      x: "8.200 millones × 1,5 m = 12,3 millones de km ÷ 40.075 km ≈ 307 vueltas.",
      f: "Cálculo directo" },
    { q: "¿Cuántos hombres volvieron de la primera vuelta al mundo de Magallanes y Elcano (salieron ~240)?", u: "hombres", a: 18,
      x: "De 5 naves y unos 240 hombres, solo la nao Victoria volvió en 1522, con 18 supervivientes.",
      f: "Crónica de Antonio Pigafetta" },
    { q: "¿Cuántos días vive un glóbulo rojo?", u: "días", a: 120,
      x: "Tu cuerpo fabrica unos 2,5 millones por segundo para reponerlos.",
      f: "Referencia hematológica estándar" }
  ],
  // Día 112
  [
    { q: "¿Cuántos metros miden las torres Petronas de Kuala Lumpur?", u: "m", a: 452,
      x: "Fueron los edificios más altos del mundo de 1998 a 2004.",
      f: "Petronas" },
    { q: "¿Cuántos metros medía de alto la Gran Pirámide de Guiza cuando se terminó?", u: "m", a: 146.6,
      x: "Fue el edificio más alto del mundo durante casi 4.000 años; equivale a un edificio de unas 45 plantas.",
      f: "Medición clásica (hoy mide ~139 m por la erosión)" },
    { q: "¿A cuántos km/h puede correr un guepardo?", u: "km/h", a: 110,
      x: "Pasa de 0 a 100 km/h en unos 3 segundos, pero solo aguanta ~30 segundos a tope.",
      f: "Smithsonian National Zoo" }
  ],
  // Día 113
  [
    { q: "¿Cuántos km² mide el océano Pacífico?", u: "km²", a: 165250000,
      x: "Ocupa casi un tercio del planeta: cabría toda la tierra emergida (149 millones de km²) y sobraría sitio.",
      f: "NOAA" },
    { q: "¿Cuántos atletas participaron en los Juegos Olímpicos de París 2024?", u: "atletas", a: 10500,
      x: "Unos 200 países con ~50 deportistas de media.",
      f: "Comité Olímpico Internacional" },
    { q: "¿Cuántos emojis distintos hay en el estándar Unicode?", u: "emojis", a: 3790,
      x: "Contando tonos de piel y combinaciones: algo menos de 3.800.",
      f: "Unicode Consortium (Emoji 16.0)" }
  ],
  // Día 114
  [
    { q: "¿Cuánto vale 2 elevado a 100?", u: "(número)", a: 1.2676506002282294e+30,
      x: "2¹⁰ ≈ 1.000, así que 2¹⁰⁰ ≈ 1.000¹⁰ = 10³⁰.",
      f: "Cálculo directo" },
    { q: "¿Cuántas partes por millón de CO₂ había en la atmósfera en 2025?", u: "ppm", a: 425,
      x: "Antes de la Revolución Industrial había ~280 ppm: un 50 % más en dos siglos.",
      f: "NOAA, observatorio de Mauna Loa" },
    { q: "¿Hace cuántos años se inauguró el metro de Londres, el primero del mundo?", u: "años", a: 164,
      x: "Se abrió en 1863, con trenes de vapor: 2027 − 1863 = 164 años.",
      f: "Transport for London" }
  ],
  // Día 115
  [
    { q: "¿Hace cuántos años se hizo la primera llamada desde un teléfono móvil?", u: "años", a: 54,
      x: "Martin Cooper (Motorola) llamó en 1973 desde una calle de Nueva York con un aparato de 1 kg.",
      f: "Motorola" },
    { q: "¿Cuántos bloques de piedra se usaron para construir la Gran Pirámide de Guiza?", u: "bloques", a: 2300000,
      x: "Mide unos 230 × 230 m de base y 146 m de alto. Su volumen (~2,5 millones de m³) entre bloques de algo más de 1 m³ da ~2,3 millones.",
      f: "Estimación clásica de egiptólogos" },
    { q: "¿Qué porcentaje de la superficie de la Tierra está cubierta por océanos?", u: "%", a: 71,
      x: "Casi tres cuartas partes: por eso desde el espacio se ve azul.",
      f: "NOAA" }
  ],
  // Día 116
  [
    { q: "¿Cuántos milímetros crecen las uñas de las manos al mes?", u: "mm", a: 3.5,
      x: "Una uña entera tarda unos 6 meses en renovarse; las de los pies, el doble.",
      f: "Academia Americana de Dermatología" },
    { q: "¿Cuántas personas cabrían de pie en España a 4 por m²?", u: "personas", a: 2020000000000.0,
      x: "505.990 km² × 1.000.000 m² × 4 ≈ 2 billones: unas 250 humanidades enteras.",
      f: "Cálculo directo" },
    { q: "¿Cuántos metros mide el recorrido del encierro de San Fermín?", u: "m", a: 875,
      x: "De los corrales de Santo Domingo a la plaza de toros, en unos 2-3 minutos.",
      f: "Ayuntamiento de Pamplona" }
  ],
  // Día 117
  [
    { q: "¿Cuántas hectáreas tiene la Casa de Campo de Madrid?", u: "hectáreas", a: 1722,
      x: "Es unas 15 veces el Retiro y casi 5 veces Central Park de Nueva York.",
      f: "Ayuntamiento de Madrid" },
    { q: "¿A cuántos km/h cae en picado un halcón peregrino?", u: "km/h", a: 390,
      x: "Es el animal más rápido del mundo: más que un Fórmula 1.",
      f: "Guinness World Records" },
    { q: "A la velocidad de la sonda Voyager 1 (17 km/s), ¿cuántos años tardarías en llegar a Próxima Centauri?", u: "años", a: 75000,
      x: "4,24 años luz = 40 billones de km ÷ 17 km/s ÷ 31,5 millones de s por año ≈ 75.000 años.",
      f: "Cálculo con datos de la NASA" }
  ],
  // Día 118
  [
    { q: "¿Cuántas horas tardarías en leer el Quijote entero a 250 palabras por minuto?", u: "horas", a: 25.2,
      x: "~378.600 palabras ÷ 250 ≈ 1.500 minutos ≈ 25 horas: una hora al día durante casi un mes.",
      f: "Cálculo directo" },
    { q: "¿Cuántos kilos pesa el corazón de una ballena azul?", u: "kg", a: 180,
      x: "Tanto como dos personas adultas; se midió uno real en 2015 en Canadá: 181 kg.",
      f: "Museo Real de Ontario" },
    { q: "¿Cuántos kilómetros mide el canal de Panamá?", u: "km", a: 82,
      x: "Cruza el istmo por su parte más estrecha, con esclusas que suben los barcos 26 m.",
      f: "Autoridad del Canal de Panamá" }
  ],
  // Día 119
  [
    { q: "¿Cuántos kilómetros hay en línea recta entre Madrid y Sevilla?", u: "km", a: 390,
      x: "El AVE tarda ~2,5 horas por una vía de ~470 km que no va en línea recta.",
      f: "Cálculo sobre la esfera terrestre" },
    { q: "¿Cuántas kilocalorías quema una persona adulta en reposo al día (metabolismo basal)?", u: "kcal", a: 1600,
      x: "Entre 1.300 y 1.900 según tamaño y sexo, solo por estar viva.",
      f: "Referencia fisiológica estándar" },
    { q: "¿Cuántos grados se había calentado la Tierra en 2024 respecto a la época preindustrial?", u: "°C", a: 1.55,
      x: "2024 fue el primer año completo por encima de 1,5 °C, el límite del Acuerdo de París.",
      f: "Organización Meteorológica Mundial" }
  ],
  // Día 120
  [
    { q: "¿Cuántas palabras tiene la Biblia en su versión inglesa clásica (King James)?", u: "palabras", a: 783137,
      x: "Unas 1.200 páginas × ~650 palabras por página ≈ 780.000; el doble que el Quijote.",
      f: "Recuentos de la versión King James" },
    { q: "¿Cuántos kilómetros mide el sistema de cuevas más largo del mundo (Mammoth Cave, EE. UU.)?", u: "km", a: 686,
      x: "Y sigue creciendo a medida que se exploran nuevas galerías.",
      f: "Servicio de Parques Nacionales de EE. UU." },
    { q: "Si el PIB mundial (~110 billones de $) se repartiera a partes iguales, ¿cuántos dólares tocaría por persona al año?", u: "$", a: 13400,
      x: "110 billones ÷ 8.200 millones de personas ≈ 13.400 $ al año, unos 1.100 al mes.",
      f: "Cálculo con datos del FMI" }
  ],
  // Día 121
  [
    { q: "¿Cuántos kilómetros mide el río Ebro?", u: "km", a: 910,
      x: "De Fontibre (Cantabria) al delta en Tarragona: algo menos que el Tajo.",
      f: "Confederación Hidrográfica del Ebro" },
    { q: "¿Cuántos milímetros de lluvia caen al año en Mawsynram (India), el lugar más lluvioso del mundo?", u: "mm", a: 11872,
      x: "Casi 30 veces lo que llueve en Madrid (~420 mm).",
      f: "Guinness World Records" },
    { q: "¿De cuántas formas distintas se pueden combinar seis piezas de LEGO de 2×4 del mismo color?", u: "combinaciones", a: 915103765,
      x: "Un matemático las contó por ordenador en 2005: más de 915 millones.",
      f: "Søren Eilers, Universidad de Copenhague" }
  ],
  // Día 122
  [
    { q: "¿A cuántos metros de altitud está el lago Titicaca?", u: "m", a: 3812,
      x: "Es el lago navegable más alto del mundo, entre Perú y Bolivia.",
      f: "Autoridad Binacional del Lago Titicaca" },
    { q: "¿Cuántos días has vivido cuando cumples 80 años?", u: "días", a: 29220,
      x: "80 × 365,25 = 29.220 días. Si has vivido 20 años, llevas ~7.300.",
      f: "Cálculo directo" },
    { q: "¿Cuántos kilómetros mide el diámetro de la Tierra?", u: "km", a: 12742,
      x: "La circunferencia es ~40.000 km; dividida entre π ≈ 12.700 km.",
      f: "NASA" }
  ],
  // Día 123
  [
    { q: "¿Cuántos números primos hay por debajo de un millón?", u: "primos", a: 78498,
      x: "La regla aproximada n ÷ ln(n) da 1.000.000 ÷ 13,8 ≈ 72.000.",
      f: "Cálculo directo" },
    { q: "¿Cuántas islas tiene Japón según su último recuento oficial (2023)?", u: "islas", a: 14125,
      x: "Al contar con mapas digitales más precisos, la cifra pasó de 6.852 a 14.125.",
      f: "Autoridad de Información Geoespacial de Japón" },
    { q: "¿Cuántos años terrestres dura un año en Plutón?", u: "años", a: 248,
      x: "Desde que se descubrió en 1930 aún no ha completado ni la mitad de una vuelta al Sol.",
      f: "NASA" }
  ],
  // Día 124
  [
    { q: "¿Hace cuántos años se inventó la escritura?", u: "años", a: 5200,
      x: "Las primeras tablillas cuneiformes de Mesopotamia son de hacia el 3200 a. C.",
      f: "Arqueología de Uruk" },
    { q: "Si juntaras toda el agua de los océanos en un cubo, ¿cuántos kilómetros mediría cada lado?", u: "km", a: 1100,
      x: "Raíz cúbica de 1.335 millones de km³ ≈ 1.100 km: un cubo más alto que la órbita de la Estación Espacial.",
      f: "Cálculo con datos de la NOAA" },
    { q: "¿Cuántas especies de hormigas se han descrito?", u: "especies", a: 14000,
      x: "Y probablemente queden otras tantas por descubrir.",
      f: "AntCat (catálogo mundial de hormigas)" }
  ],
  // Día 125
  [
    { q: "¿Cuántos años tiene Matusalén, uno de los árboles vivos más viejos del mundo?", u: "años", a: 4850,
      x: "Un pino de California que ya tenía siglos cuando se construyó la Gran Pirámide.",
      f: "Servicio Forestal de EE. UU." },
    { q: "¿Cuántas matrículas distintas permite el sistema español actual (4 números y 3 letras)?", u: "matrículas", a: 80000000,
      x: "10.000 combinaciones de números × 20³ = 8.000 de letras (solo se usan 20 consonantes, sin vocales ni Ñ ni Q).",
      f: "Cálculo con el formato de la DGT" },
    { q: "¿Cuántos ceros tiene un trillón (en español)?", u: "ceros", a: 18,
      x: "En español: millón (6 ceros), billón (12), trillón (18). En inglés «trillion» es nuestro billón.",
      f: "Real Academia Española" }
  ],
  // Día 126
  [
    { q: "¿Cuántos metros mide de largo una cancha de baloncesto FIBA?", u: "m", a: 28,
      x: "28 × 15 m: cabría unas 17 veces en un campo de fútbol.",
      f: "Reglamento FIBA" },
    { q: "¿Cuántos megavatios de potencia tiene la presa de las Tres Gargantas (China), la mayor central del mundo?", u: "MW", a: 22500,
      x: "32 turbinas de 700 MW: unos 22.500 MW, como unas 20 centrales nucleares grandes.",
      f: "China Three Gorges Corporation" },
    { q: "¿A cuántos metros por segundo viaja el sonido bajo el agua?", u: "m/s", a: 1480,
      x: "Más de 4 veces más rápido que en el aire: por eso las ballenas se oyen a cientos de km.",
      f: "Valor estándar del agua a 20 °C" }
  ],
  // Día 127
  [
    { q: "¿Cuántos litros de aire respira una persona al día?", u: "litros", a: 11000,
      x: "~0,5 litros por respiración × 20.000 respiraciones ≈ 10.000-11.000 litros.",
      f: "Referencia fisiológica estándar" },
    { q: "Si apilaras a toda la humanidad (1,7 m por persona) uno encima de otro, ¿cuántos km de altura alcanzaría?", u: "km", a: 13940000,
      x: "8.200 millones × 1,7 m ≈ 14 millones de km: 36 veces la distancia a la Luna.",
      f: "Cálculo directo" },
    { q: "¿Cuántos pasajeros como máximo tiene certificados el Airbus A380?", u: "pasajeros", a: 853,
      x: "Dos pisos completos; en configuración solo turista caben 853, aunque las aerolíneas suelen llevar ~500 con business.",
      f: "Airbus" }
  ],
  // Día 128
  [
    { q: "¿A cuántos metros por segundo viajan las señales nerviosas más rápidas?", u: "m/s", a: 120,
      x: "Unos 430 km/h: la señal de pisar algo llega del pie al cerebro en ~1/60 de segundo.",
      f: "Referencia fisiológica estándar" },
    { q: "¿Cuántos euros tendrías si ahorras 1 € al día desde que naces hasta los 80 años?", u: "€", a: 29220,
      x: "1 € × 365,25 × 80 ≈ 29.200 €: menos de lo que parece.",
      f: "Cálculo directo" },
    { q: "¿Cuántos años pasaron entre el inicio y el final de la Reconquista (711-1492)?", u: "años", a: 781,
      x: "1492 − 711 = 781 años, más tiempo que el que ha pasado desde 1245 hasta hoy.",
      f: "Cronología histórica" }
  ],
  // Día 129
  [
    { q: "¿Cuántos años duró el Imperio romano de Occidente (de Augusto a su caída)?", u: "años", a: 503,
      x: "Del 27 a. C. al 476 d. C.: 27 + 476 = 503 años.",
      f: "Cronología clásica" },
    { q: "¿Hace cuántos años murieron los últimos mamuts lanudos?", u: "años", a: 4000,
      x: "Sobrevivieron en la isla de Wrangel (Siberia) mientras se construían las pirámides de Egipto.",
      f: "Estudios de datación de la isla de Wrangel" },
    { q: "Si cuentas un número por segundo sin parar, ¿cuántos días tardas en llegar a un millón?", u: "días", a: 11.6,
      x: "1.000.000 s ÷ 86.400 s por día ≈ 11,6 días, sin dormir ni comer.",
      f: "Cálculo directo" }
  ],
  // Día 130
  [
    { q: "¿Cuántas hormigas obreras puede tener una colonia de hormiga cortadora de hojas?", u: "hormigas", a: 8000000,
      x: "Sus nidos pueden ocupar decenas de metros cuadrados bajo tierra y cultivan su propio hongo.",
      f: "Hölldobler y Wilson, «The Ants»" },
    { q: "¿Cuántos barcos formaban la Armada Invencible (1588)?", u: "barcos", a: 130,
      x: "Llevaba unos 30.000 hombres entre marinos y soldados.",
      f: "Archivo General de Simancas" },
    { q: "¿Hace cuántos años se envió el primer correo electrónico?", u: "años", a: 56,
      x: "Ray Tomlinson lo envió en 1971 entre dos ordenadores que estaban uno al lado del otro.",
      f: "Historia de ARPANET" }
  ],
  // Día 131
  [
    { q: "¿Cuántos pasajeros pasaron en 2024 por el aeropuerto de Atlanta, el más transitado del mundo?", u: "pasajeros", a: 108100000,
      x: "Unos 300.000 al día × 365 ≈ 108 millones: más de un tercio más que Barajas.",
      f: "ACI World / Aeropuerto de Atlanta" },
    { q: "¿Cuántas Tierras cabrían en fila entre la Tierra y la Luna?", u: "Tierras", a: 30,
      x: "384.400 km ÷ 12.742 km ≈ 30. Todos los planetas del sistema solar caben en ese hueco.",
      f: "Cálculo directo" },
    { q: "¿Cuántos metros puede medir una ballena azul, el animal más grande de la historia?", u: "m", a: 30,
      x: "Más larga que una pista de baloncesto (28 m) y más pesada que cualquier dinosaurio.",
      f: "NOAA" }
  ],
  // Día 132
  [
    { q: "¿Cuántas «pinturas negras» pintó Goya en las paredes de su casa?", u: "pinturas", a: 14,
      x: "Las pintó en la Quinta del Sordo entre 1819 y 1823; hoy están en el Prado, entre ellas «Saturno».",
      f: "Museo del Prado" },
    { q: "¿Cuántos años tarda en desaparecer la mitad del carbono-14 de un fósil?", u: "años", a: 5730,
      x: "Por eso el método del carbono-14 solo sirve para restos de menos de ~50.000 años.",
      f: "Datación radiocarbónica estándar" },
    { q: "¿A cuántos metros de altitud está Machu Picchu?", u: "m", a: 2430,
      x: "Más o menos la altura de la cima del Moncayo (2.314 m).",
      f: "Ministerio de Cultura del Perú" }
  ],
  // Día 133
  [
    { q: "¿Cuántos días terrestres dura un solo giro de Venus sobre sí mismo?", u: "días", a: 243,
      x: "Venus gira tan despacio que su día es más largo que su año (225 días).",
      f: "NASA" },
    { q: "¿Cuántos km² mide el municipio de Madrid?", u: "km²", a: 604,
      x: "Algo más que un cuadrado de 25 × 25 km; la mitad es campo y monte (Casa de Campo, El Pardo).",
      f: "Ayuntamiento de Madrid" },
    { q: "¿Cuántos folios (0,1 mm de grosor) tendrías que apilar para llegar a la Luna?", u: "folios", a: 3840000000000.0,
      x: "384.400 km = 3,844 × 10¹¹ mm; ÷ 0,1 mm ≈ 3,8 billones de folios.",
      f: "Cálculo con la distancia Tierra-Luna" }
  ],
  // Día 134
  [
    { q: "¿Cuántas moléculas de agua hay en un vaso de 250 ml?", u: "moléculas", a: 8.36e+24,
      x: "250 g ÷ 18 g/mol ≈ 14 moles × 6 × 10²³ ≈ 8 × 10²⁴: más que estrellas en el universo observable.",
      f: "Cálculo con el número de Avogadro" },
    { q: "¿Qué porcentaje de la energía del cuerpo gasta el cerebro?", u: "%", a: 20,
      x: "Pesa ~1,4 kg (2 % del cuerpo) pero consume unos 20 W de los ~100 W que gasta un adulto en reposo.",
      f: "Referencia fisiológica estándar" },
    { q: "¿Cuántos km² mide la isla de Tenerife?", u: "km²", a: 2034,
      x: "La isla más grande de Canarias: un triángulo de ~80 km de largo.",
      f: "Gobierno de Canarias" }
  ],
  // Día 135
  [
    { q: "¿A cuántos grados hierve el agua en la cima del Everest?", u: "°C", a: 71,
      x: "Con un tercio de la presión del nivel del mar, el agua hierve mucho antes: un huevo no se cuece bien.",
      f: "Cálculo con la presión atmosférica a 8.849 m" },
    { q: "¿Cuántas personas hablan inglés en el mundo (nativos y no nativos)?", u: "personas", a: 1500000000,
      x: "Solo ~380 millones lo tienen como lengua materna, pero lo hablan como segunda lengua más de 1.000 millones.",
      f: "Ethnologue" },
    { q: "¿Cuántos pasos (de 75 cm) son los ~780 km del Camino de Santiago francés?", u: "pasos", a: 1040000,
      x: "780.000 m ÷ 0,75 m ≈ 1,04 millones de pasos.",
      f: "Cálculo directo" }
  ],
  // Día 136
  [
    { q: "¿Cuántos km² mide Rusia, el país más grande del mundo?", u: "km²", a: 17098246,
      x: "Unas 34 Españas: ocupa la octava parte de toda la tierra emergida.",
      f: "Naciones Unidas" },
    { q: "¿Cuántas especies de mamíferos hay en el mundo?", u: "especies", a: 6500,
      x: "Cerca de una de cada cinco es un murciélago.",
      f: "American Society of Mammalogists" },
    { q: "¿Cuántos cuadrados de cualquier tamaño hay en un tablero de ajedrez?", u: "cuadrados", a: 204,
      x: "64 de 1×1, 49 de 2×2, 36 de 3×3… hasta 1 de 8×8: 1² + 2² + … + 8² = 204.",
      f: "Cálculo combinatorio" }
  ],
  // Día 137
  [
    { q: "¿Cuántos centímetros mide un espagueti estándar sin cocer?", u: "cm", a: 25,
      x: "Lo justo para caber en el paquete estándar; los hay de hasta 50 cm.",
      f: "Medidas habituales de los fabricantes" },
    { q: "¿Cuántos años tiene la Tierra?", u: "años", a: 4540000000,
      x: "Los meteoritos y las rocas más antiguas datadas por radiactividad dan ~4.540 millones de años.",
      f: "Servicio Geológico de EE. UU. (USGS)" },
    { q: "¿Cuántos pisos tiene el castell más alto que se ha levantado nunca?", u: "pisos", a: 10,
      x: "El «3 de 10 amb folre i manilles»: personas sobre personas, más de 15 m de alto.",
      f: "Coordinadora de Colles Castelleres de Catalunya" }
  ],
  // Día 138
  [
    { q: "¿Cuántos km² mide la Ciudad del Vaticano, el país más pequeño del mundo?", u: "km²", a: 0.44,
      x: "Cabría unas 3 veces en el Retiro de Madrid.",
      f: "Santa Sede" },
    { q: "Si guardas 1 céntimo el día 1, 2 el día 2, 4 el día 3… doblando cada día, ¿cuántos euros tendrás en total tras 30 días?", u: "€", a: 10737418,
      x: "La suma es 2³⁰ − 1 céntimos ≈ 10,7 millones de euros. El último día solo pones 5,4 millones.",
      f: "Cálculo con potencias de 2" },
    { q: "¿Hace cuántos años apareció el Homo sapiens?", u: "años", a: 300000,
      x: "Los fósiles más antiguos de nuestra especie, de Marruecos, tienen ~300.000 años.",
      f: "Hublin et al., Nature (2017)" }
  ],
  // Día 139
  [
    { q: "¿Cuántas hojas de papel se pueden fabricar con un árbol adulto?", u: "hojas", a: 8333,
      x: "Un árbol da ~16 paquetes de 500 folios: unas 8.300 hojas.",
      f: "Estimación habitual de la industria papelera" },
    { q: "¿Cuántos kilómetros hay de media entre la Tierra y el Sol?", u: "km", a: 149600000,
      x: "La luz tarda unos 8 min 20 s (500 s) en llegar: 500 × 300.000 km/s = 150 millones de km.",
      f: "Unión Astronómica Internacional" },
    { q: "¿Cuántas obras de arte hay expuestas en el Museo del Louvre?", u: "obras", a: 35000,
      x: "Su colección pasa de 500.000 objetos, pero solo se exhibe una parte: unas 35.000 piezas.",
      f: "Museo del Louvre" }
  ],
  // Día 140
  [
    { q: "¿Cuál es el récord de velocidad en tierra de un coche (Thrust SSC, 1997)?", u: "km/h", a: 1228,
      x: "Fue el primer coche en romper la barrera del sonido, con dos motores de avión de combate.",
      f: "Guinness World Records" },
    { q: "¿Cuántas especies de aves hay en el mundo?", u: "especies", a: 11000,
      x: "En España se han visto unas 600.",
      f: "BirdLife International" },
    { q: "¿Cuántas personas caben de pie en un campo de fútbol (105 × 68 m) a 4 personas por m²?", u: "personas", a: 28560,
      x: "105 × 68 = 7.140 m² × 4 ≈ 28.600, como un concierto lleno.",
      f: "Cálculo directo" }
  ],
  // Día 141
  [
    { q: "¿Cuántos km³ de hielo hay en la Antártida?", u: "km³", a: 26500000,
      x: "14 millones de km² de superficie con ~1,9 km de grosor medio ≈ 26 millones de km³.",
      f: "British Antarctic Survey (Bedmap2)" },
    { q: "¿Cuántos barriles de petróleo consume el mundo cada día?", u: "barriles", a: 103000000,
      x: "Unos 0,013 barriles por persona y día × 8.200 millones ≈ 100 millones.",
      f: "Agencia Internacional de la Energía (2024)" },
    { q: "¿Cuántas medallas olímpicas ganó Michael Phelps?", u: "medallas", a: 28,
      x: "23 de oro: más que la mayoría de países en toda su historia olímpica.",
      f: "Comité Olímpico Internacional" }
  ],
  // Día 142
  [
    { q: "¿Hace cuántos años se celebraron los primeros Juegos Olímpicos de la Antigüedad?", u: "años", a: 2803,
      x: "Se datan en el 776 a. C.: 776 + 2.027 ≈ 2.800 años.",
      f: "Cronología clásica" },
    { q: "¿Hasta cuántos hercios puede oír una persona joven?", u: "Hz", a: 20000,
      x: "Con la edad se pierden los agudos: los adultos suelen quedarse en ~15.000 Hz.",
      f: "Referencia de audiología estándar" },
    { q: "¿Cuántos metros mide una milla?", u: "m", a: 1609,
      x: "La milla romana eran 1.000 pasos dobles; la actual es 1.609 m.",
      f: "Definición internacional" }
  ],
  // Día 143
  [
    { q: "¿Cuántas horas tardó el Apolo 11 en llegar a la órbita de la Luna?", u: "horas", a: 76,
      x: "Despegó el 16 de julio de 1969 y entró en órbita lunar tres días después.",
      f: "NASA" },
    { q: "¿Cuántas columnas tiene la Mezquita-Catedral de Córdoba?", u: "columnas", a: 856,
      x: "Un bosque de arcos rojiblancos: tuvo más de 1.000 y se conservan unas 850.",
      f: "Cabildo Catedral de Córdoba" },
    { q: "¿Cuántos kilómetros recorrían al día las legiones romanas en marcha normal?", u: "km", a: 30,
      x: "Unas 20 millas romanas en 5 horas, cargando ~30 kg de equipo.",
      f: "Vegecio, «De re militari»" }
  ],
  // Día 144
  [
    { q: "¿Cuántos billones de dólares vale toda la economía mundial en un año (PIB 2024)?", u: "billones de $", a: 110,
      x: "8.200 millones de personas × ~13.500 $ por persona ≈ 110 billones.",
      f: "FMI, World Economic Outlook" },
    { q: "¿Cuántas personas vivían en Roma en su máximo esplendor (siglo II)?", u: "personas", a: 1000000,
      x: "Fue la primera ciudad del mundo en alcanzar el millón; Londres no lo logró hasta 1800.",
      f: "Estimaciones de historiadores" },
    { q: "¿Cuántos días tardó el róver Perseverance en llegar de la Tierra a Marte?", u: "días", a: 203,
      x: "Salió el 30 de julio de 2020 y aterrizó el 18 de febrero de 2021: casi 7 meses.",
      f: "NASA" }
  ],
  // Día 145
  [
    { q: "¿Cuántos caracteres tenía como máximo un SMS?", u: "caracteres", a: 160,
      x: "Por eso Twitter empezó con 140: dejaba 20 para el nombre de usuario.",
      f: "Estándar GSM" },
    { q: "¿Cuántos metros de eslora tenía el Titanic?", u: "m", a: 269,
      x: "Casi tres campos de fútbol en fila (105 m cada uno ≈ 2,5 campos).",
      f: "Registros de Harland and Wolff" },
    { q: "¿Cuántos kilómetros de diámetro tenía el asteroide que extinguió a los dinosaurios?", u: "km", a: 10,
      x: "Un objeto como el Everest cayendo a ~20 km/s: el cráter mide 180 km.",
      f: "Estudios del cráter de Chicxulub" }
  ],
  // Día 146
  [
    { q: "¿Cuántos metros mide de largo el puente Golden Gate de San Francisco?", u: "m", a: 2737,
      x: "Su tramo principal entre torres mide 1.280 m; con los accesos llega a ~2,7 km.",
      f: "Golden Gate Bridge District" },
    { q: "¿Cuántos sudokus válidos distintos existen?", u: "sudokus", a: 6.67e+21,
      x: "Calculado por ordenador en 2005: 6.670.903.752.021.072.936.960. Nunca te quedarás sin sudokus.",
      f: "Felgenhauer y Jarvis (2005)" },
    { q: "¿Cuántos huevos pone al día la reina de una colmena en temporada alta?", u: "huevos", a: 1500,
      x: "Más que su propio peso en huevos cada día.",
      f: "Referencia apícola estándar" }
  ],
  // Día 147
  [
    { q: "¿Cuántas toneladas de plástico se produjeron en el mundo en 2019?", u: "toneladas", a: 460000000,
      x: "Unos 60 kg por persona y año; solo se recicla menos del 10 %.",
      f: "OCDE (Global Plastics Outlook)" },
    { q: "¿Hace cuántos años se fundó la Universidad de Salamanca?", u: "años", a: 809,
      x: "Alfonso IX la fundó en 1218: es la universidad en activo más antigua de España.",
      f: "Universidad de Salamanca" },
    { q: "¿Cuántos dientes puede llegar a tener un tiburón blanco a lo largo de su vida?", u: "dientes", a: 20000,
      x: "Los pierde y los repone continuamente, en filas que avanzan como una cinta.",
      f: "Florida Museum of Natural History" }
  ],
  // Día 148
  [
    { q: "¿Cuántos metros de profundidad media tienen los océanos?", u: "m", a: 3688,
      x: "Casi como el Teide hundido; la mayor parte del fondo es una llanura a ~4 km.",
      f: "NOAA" },
    { q: "¿Cuántas veces al día mira el móvil de media una persona?", u: "veces", a: 96,
      x: "Una vez cada 10 minutos despierto, según estudios de 2019.",
      f: "Asurion (2019)" },
    { q: "¿Cuántos km² mide la isla de Mallorca?", u: "km²", a: 3640,
      x: "Unos 100 km de este a oeste y 75 de norte a sur, con forma irregular.",
      f: "Govern de les Illes Balears" }
  ],
  // Día 149
  [
    { q: "¿Cuántas biblias de Gutenberg (el primer gran libro impreso, ~1455) se conservan?", u: "ejemplares", a: 49,
      x: "Se imprimieron unas 180; se conservan 49, algunas incompletas. Una en España, en Burgos.",
      f: "Censo de ejemplares de la Biblia de Gutenberg" },
    { q: "¿Cuántos metros mide el salto Ángel de Venezuela, la cascada más alta del mundo?", u: "m", a: 979,
      x: "Unas 19 veces la altura del Niágara (51 m); el agua se convierte en niebla antes de llegar abajo.",
      f: "Instituto Nacional de Parques de Venezuela" },
    { q: "¿Cuántos granos de arroz hay en un kilo?", u: "granos", a: 50000,
      x: "Cada grano de arroz largo pesa unos 20 mg: 1.000.000 mg ÷ 20 ≈ 50.000.",
      f: "Cálculo con el peso de un grano" }
  ],
  // Día 150
  [
    { q: "¿Cuántas pulgadas medía la pantalla del primer iPhone (2007)?", u: "pulgadas", a: 3.5,
      x: "Hoy la mayoría de móviles pasan de 6 pulgadas.",
      f: "Apple" },
    { q: "¿Con cuántos años murió Antoni Gaudí?", u: "años", a: 73,
      x: "Nació en 1852 y murió en 1926 atropellado por un tranvía; trabajó 43 años en la Sagrada Familia.",
      f: "Basílica de la Sagrada Familia" },
    { q: "¿Cuántos kilómetros mide el diámetro del Sol?", u: "km", a: 1392700,
      x: "Caben 109 Tierras en fila de lado a lado: 109 × 12.742 km ≈ 1,39 millones.",
      f: "NASA" }
  ],
  // Día 151
  [
    { q: "¿Cuántos años lleva en construcción la Sagrada Familia (a 2027)?", u: "años", a: 145,
      x: "Se puso la primera piedra en 1882: 2027 − 1882 = 145 años.",
      f: "Basílica de la Sagrada Familia" },
    { q: "¿A cuántos idiomas se ha traducido la Biblia completa?", u: "idiomas", a: 750,
      x: "Partes de ella están en más de 3.500 idiomas; completa, en unos 750.",
      f: "Wycliffe Global Alliance (2024)" },
    { q: "¿A cuántos metros por segundo viaja el sonido en el aire?", u: "m/s", a: 343,
      x: "Por eso un trueno a 1 km tarda unos 3 segundos en oírse después del rayo.",
      f: "Valor a 20 °C" }
  ],
  // Día 152
  [
    { q: "¿Cuántas toneladas pesa una nube de tipo cúmulo (algodonosa) mediana?", u: "toneladas", a: 500,
      x: "1 km³ de nube con ~0,5 g de agua por m³ ≈ 500 t, lo que pesan unos 100 elefantes flotando.",
      f: "Servicio Geológico de EE. UU. (USGS)" },
    { q: "¿Cuántos kilómetros recorre un coche medio en España al año?", u: "km", a: 12000,
      x: "Unos 33 km al día.",
      f: "DGT / Encuesta de movilidad" },
    { q: "¿Cuántos kilómetros mide el canal de Suez?", u: "km", a: 193,
      x: "Une Puerto Said y Suez, más del doble que el de Panamá.",
      f: "Autoridad del Canal de Suez" }
  ],
  // Día 153
  [
    { q: "¿A cuántos grados Celsius llega el aire en un rayo?", u: "°C", a: 30000,
      x: "Unas 5 veces la superficie del Sol, durante una fracción de segundo; por eso el aire explota y suena el trueno.",
      f: "NOAA" },
    { q: "¿Cuántas personas usan internet en el mundo (2025)?", u: "personas", a: 6000000000,
      x: "Casi tres de cada cuatro personas del planeta.",
      f: "Unión Internacional de Telecomunicaciones (ITU)" },
    { q: "¿Cuántos años tarda en degradarse una botella de plástico en el mar?", u: "años", a: 450,
      x: "Se fragmenta en microplásticos que nunca desaparecen del todo.",
      f: "NOAA (estimación)" }
  ],
  // Día 154
  [
    { q: "¿Cuántos saltos de agua forman las cataratas de Iguazú?", u: "saltos", a: 275,
      x: "Casi 3 km de cataratas entre Argentina y Brasil, divididas en unos 275 saltos.",
      f: "Parque Nacional Iguazú" },
    { q: "¿Cuántos kilos de café toma al año de media un finlandés?", u: "kg", a: 12,
      x: "Finlandia es el país que más café bebe: unas 4 tazas diarias por persona.",
      f: "Organización Internacional del Café" },
    { q: "¿Cuántas neuronas tiene un pulpo?", u: "neuronas", a: 500000000,
      x: "Como un perro; dos tercios están en sus brazos, que «piensan» casi por su cuenta.",
      f: "Estudios de neurobiología de cefalópodos" }
  ],
  // Día 155
  [
    { q: "¿Cuántas veces cabe un estadio de fútbol (105 × 68 m) en un km²?", u: "campos", a: 140,
      x: "1.000.000 m² ÷ 7.140 m² ≈ 140 campos.",
      f: "Cálculo directo" },
    { q: "¿Cuántos metros de profundidad tiene el punto más hondo del Mediterráneo?", u: "m", a: 5267,
      x: "La fosa de Calipso, frente a Grecia: más de 5 km bajo el agua.",
      f: "Expedición Five Deeps (2020)" },
    { q: "¿Cuántas horas al día duerme un gato?", u: "horas", a: 15,
      x: "Entre 12 y 16 horas: dos tercios de su vida durmiendo.",
      f: "Referencia veterinaria estándar" }
  ],
  // Día 156
  [
    { q: "¿Cuántas combinaciones distintas tiene un candado de 4 ruedas con números del 0 al 9?", u: "combinaciones", a: 10000,
      x: "10 × 10 × 10 × 10: probando una cada 2 segundos tardarías ~5,5 horas como mucho.",
      f: "Cálculo directo" },
    { q: "¿Cuántos kilos de té toma al año de media un turco?", u: "kg", a: 3,
      x: "Turquía es el país que más té bebe por persona: más de 1.000 tazas al año.",
      f: "Estadísticas de consumo de té" },
    { q: "¿Cuántos kilómetros hay en línea recta entre Madrid y Las Palmas de Gran Canaria?", u: "km", a: 1737,
      x: "El vuelo dura unas 2 h 40 min; casi tanto como Madrid-Berlín.",
      f: "Cálculo sobre la esfera terrestre" }
  ],
  // Día 157
  [
    { q: "¿A cuántos grados está el núcleo interno de la Tierra?", u: "°C", a: 5200,
      x: "Casi tan caliente como la superficie del Sol, pero sólido por la enorme presión.",
      f: "Servicio Geológico de EE. UU. (USGS)" },
    { q: "¿Cuántos números de móvil distintos pueden existir en España (9 cifras empezando por 6 o 7)?", u: "números", a: 200000000,
      x: "Tras el 6 o el 7 quedan 8 cifras libres: 2 × 10⁸ = 200 millones, unas 4 líneas por habitante.",
      f: "Cálculo con el plan de numeración" },
    { q: "¿Cuántos fotogramas tiene una película de 2 horas a 24 fotogramas por segundo?", u: "fotogramas", a: 172800,
      x: "2 × 3.600 s × 24 = 172.800 imágenes.",
      f: "Cálculo directo" }
  ],
  // Día 158
  [
    { q: "¿Cuántos metros mide el Cristo Redentor de Río de Janeiro (sin pedestal)?", u: "m", a: 30,
      x: "Con el pedestal llega a 38 m; sus brazos abiertos miden 28 m.",
      f: "Santuario Cristo Redentor" },
    { q: "¿Cuántos metros mide el Kilimanjaro, la montaña más alta de África?", u: "m", a: 5895,
      x: "Es un volcán aislado: desde su base sube casi 5 km de golpe.",
      f: "Autoridad de Parques de Tanzania" },
    { q: "¿Cuántos kilómetros mide un año luz?", u: "km", a: 9460000000000.0,
      x: "300.000 km/s × 31,5 millones de segundos en un año ≈ 9,5 billones de km.",
      f: "Unión Astronómica Internacional" }
  ],
  // Día 159
  [
    { q: "¿Cuántas formas distintas hay de jugar una partida completa de tres en raya?", u: "partidas", a: 255168,
      x: "Contando todas las secuencias de jugadas posibles hasta que alguien gana o se llena el tablero.",
      f: "Cálculo exhaustivo clásico" },
    { q: "¿Qué porcentaje del oxígeno de la Tierra producen los océanos?", u: "%", a: 50,
      x: "El plancton marino hace la mitad de la fotosíntesis del planeta.",
      f: "NOAA" },
    { q: "¿Cuántas viviendas hay en España?", u: "viviendas", a: 26600000,
      x: "Unos 19 millones de hogares, más segundas residencias y viviendas vacías: ~26,6 millones.",
      f: "INE, censo de 2021" }
  ],
  // Día 160
  [
    { q: "¿Cuántos olores distintos puede distinguir el ser humano?", u: "olores", a: 1000000000000.0,
      x: "Un experimento mezclando moléculas estimó al menos un billón de olores distinguibles.",
      f: "Bushdid et al., Science (2014)" },
    { q: "Si 20 personas se dan la mano todas con todas, ¿cuántos apretones de manos hay?", u: "apretones", a: 190,
      x: "Cada uno da 19 apretones, pero cada apretón cuenta dos personas: 20 × 19 ÷ 2 = 190.",
      f: "Cálculo combinatorio" },
    { q: "¿Cuántos picos de más de 8.000 metros hay en la Tierra?", u: "picos", a: 14,
      x: "Todos en el Himalaya y el Karakórum, en Asia.",
      f: "Federación Internacional de Montañismo" }
  ],
  // Día 161
  [
    { q: "¿Cuántas veces respira una persona adulta al día?", u: "respiraciones", a: 20000,
      x: "~14 respiraciones por minuto × 1.440 minutos ≈ 20.000.",
      f: "Cálculo con la frecuencia respiratoria en reposo" },
    { q: "¿Qué porcentaje del aceite de oliva del mundo produce España?", u: "%", a: 45,
      x: "Casi la mitad: Jaén sola produce más que países enteros como Grecia en muchos años.",
      f: "Consejo Oleícola Internacional" },
    { q: "¿A cuántos nanómetros por segundo crecen tus uñas?", u: "nm/s", a: 1.33,
      x: "3,5 mm al mes = 3.500.000 nm ÷ 2,6 millones de segundos ≈ 1,3 nm cada segundo.",
      f: "Cálculo con el crecimiento de las uñas" }
  ],
  // Día 162
  [
    { q: "¿Cuántos kilos pesa la lengua de una ballena azul?", u: "kg", a: 2700,
      x: "Tanto como un elefante pequeño o un todoterreno grande.",
      f: "Smithsonian / NOAA" },
    { q: "¿Cuántos kilómetros mide Chile de norte a sur?", u: "km", a: 4270,
      x: "Más que de Madrid a Moscú (~3.400 km), y solo ~180 km de ancho de media.",
      f: "Instituto Geográfico Militar de Chile" },
    { q: "¿Cuántos Balones de Oro ha ganado Leo Messi?", u: "Balones de Oro", a: 8,
      x: "El último, en 2023 tras ganar el Mundial de Catar.",
      f: "France Football" }
  ],
  // Día 163
  [
    { q: "¿A cuántos grados Celsius está la superficie de Venus?", u: "°C", a: 465,
      x: "Más caliente que Mercurio, aunque esté más lejos del Sol: su atmósfera de CO₂ atrapa el calor. Se funde el plomo.",
      f: "NASA" },
    { q: "¿Cuántas pelotas de tenis caben en una piscina olímpica?", u: "pelotas", a: 10900000,
      x: "2.500 m³ de piscina × 64 % de espacio aprovechable ÷ 0,00015 m³ por pelota ≈ 11 millones.",
      f: "Cálculo con el volumen de una pelota (6,5 cm de diámetro)" },
    { q: "¿Cuántos metros mide el Aconcagua, la montaña más alta de América?", u: "m", a: 6961,
      x: "La más alta fuera de Asia, en la frontera de Argentina con Chile.",
      f: "Gobierno de Mendoza" }
  ],
  // Día 164
  [
    { q: "¿Cuántos goles se marcaron en el Mundial de fútbol de Catar 2022 (récord)?", u: "goles", a: 172,
      x: "64 partidos × ~2,7 goles por partido ≈ 172.",
      f: "FIFA" },
    { q: "¿Cuántos kilómetros de red tiene el Metro de Madrid?", u: "km", a: 296,
      x: "12 líneas, un ramal y unas 300 estaciones: la tercera red más larga de Europa tras Moscú y Londres.",
      f: "Metro de Madrid" },
    { q: "¿Cuántos km² ocuparía toda la humanidad de pie, a 4 personas por m²?", u: "km²", a: 2050,
      x: "8.200 millones ÷ 4 = 2.050 millones de m² = 2.050 km²: más o menos lo que mide la isla de Tenerife.",
      f: "Cálculo directo" }
  ],
  // Día 165
  [
    { q: "¿Cuántas lentejas hay en un paquete de 1 kg?", u: "lentejas", a: 25000,
      x: "Cada lenteja pesa unos 40 mg: 1.000 g ÷ 0,04 g ≈ 25.000.",
      f: "Cálculo con el peso de una lenteja" },
    { q: "¿Cuántos cubos de Rubik se han vendido en el mundo?", u: "cubos", a: 450000000,
      x: "Desde 1980: el juguete más vendido de la historia según muchos recuentos.",
      f: "Rubik's Brand" },
    { q: "¿Hace cuántos años se fundó la Real Academia Española?", u: "años", a: 314,
      x: "Se fundó en 1713: 2027 − 1713 = 314 años.",
      f: "Real Academia Española" }
  ],
  // Día 166
  [
    { q: "¿Cuántas teclas tiene un teclado de ordenador estándar español?", u: "teclas", a: 105,
      x: "El formato europeo (ISO) tiene una tecla más que el estadounidense: la de < y >.",
      f: "Norma ISO/IEC 9995" },
    { q: "¿Cuántos kilómetros por hora son 100 nudos?", u: "km/h", a: 185.2,
      x: "Un nudo es una milla náutica por hora (1,852 km/h).",
      f: "Definición internacional" },
    { q: "¿Cuántas semillas tiene una fresa por fuera?", u: "semillas", a: 200,
      x: "Cada puntito es en realidad un fruto con su semilla.",
      f: "Referencia botánica estándar" }
  ],
  // Día 167
  [
    { q: "¿Cuántas personas vivían en España en 1900?", u: "personas", a: 18600000,
      x: "El censo de 1900 contó 18,6 millones: menos de la mitad que hoy.",
      f: "INE, censo de 1900" },
    { q: "En una liga de 20 equipos a doble vuelta, ¿cuántos partidos se juegan en una temporada?", u: "partidos", a: 380,
      x: "Cada equipo juega contra los otros 19 en casa: 20 × 19 = 380 partidos (38 jornadas de 10).",
      f: "Cálculo directo" },
    { q: "Si toda la historia de la Tierra fuera un día de 24 horas, ¿cuántos segundos antes de medianoche aparecería el Homo sapiens?", u: "segundos", a: 5.7,
      x: "300.000 años ÷ 4.540 millones × 86.400 s ≈ 5,7 s. Toda la historia escrita cabría en el último décimo de segundo.",
      f: "Cálculo con la edad de la Tierra" }
  ],
  // Día 168
  [
    { q: "¿Cuántas toneladas de oro se han extraído en toda la historia?", u: "toneladas", a: 216000,
      x: "Hoy se extraen ~3.500 t al año, y la mayoría del oro se ha sacado desde 1950.",
      f: "World Gold Council (finales de 2023)" },
    { q: "¿Cuántas personas tiene que haber en una sala para que haya un 50 % de probabilidad de que dos cumplan años el mismo día?", u: "personas", a: 23,
      x: "Con 23 personas hay 253 parejas posibles: muchas más oportunidades de coincidir de lo que parece.",
      f: "Paradoja del cumpleaños" },
    { q: "¿En cuántos días se construyó el Empire State Building?", u: "días", a: 410,
      x: "Subían más de 4 plantas por semana: se terminó en 1931 en poco más de un año.",
      f: "Empire State Realty Trust" }
  ],
  // Día 169
  [
    { q: "¿Cuántas hectáreas de viñedo tenía España en 2024, el mayor del mundo?", u: "hectáreas", a: 930000,
      x: "Más que Francia (783.000) o Italia (728.000), aunque suele producir menos vino que ellos.",
      f: "Organización Internacional de la Viña y el Vino (2025)" },
    { q: "¿Cuántas monedas de 1 céntimo harían falta para cubrir un campo de fútbol (105 × 68 m)?", u: "monedas", a: 27000000,
      x: "Cada moneda mide 16,25 mm: en cuadrícula ocupa ~2,6 cm². 7.140 m² ÷ 0,00026 m² ≈ 27 millones (270.000 €).",
      f: "Cálculo con el tamaño de la moneda" },
    { q: "¿Hace cuántos años perdió Kasparov al ajedrez contra el ordenador Deep Blue?", u: "años", a: 30,
      x: "Fue en 1997, en Nueva York: la primera vez que una máquina ganó un match al campeón del mundo.",
      f: "IBM" }
  ],
  // Día 170
  [
    { q: "¿Hace cuántos años se construyó la Gran Pirámide de Guiza?", u: "años", a: 4587,
      x: "Se terminó hacia el 2560 a. C.: 2.560 + 2.027 ≈ 4.600 años. Cleopatra vivió más cerca de nosotros que de su construcción.",
      f: "Cronología egipcia (Cuarta Dinastía)" },
    { q: "¿Cuántos años tardó en construirse el Taj Mahal?", u: "años", a: 22,
      x: "Trabajaron unos 20.000 artesanos y 1.000 elefantes, entre 1632 y ~1653.",
      f: "Archaeological Survey of India" },
    { q: "¿Cuántos litros de agua gasta una ducha de 10 minutos (10 litros por minuto)?", u: "litros", a: 100,
      x: "Media bañera; una ducha de 5 minutos gasta la mitad.",
      f: "Cálculo directo" }
  ],
  // Día 171
  [
    { q: "¿Cuántos años tiene Stonehenge?", u: "años", a: 5000,
      x: "La primera fase es de hacia el 3000 a. C.; las grandes piedras se colocaron hacia el 2500 a. C.",
      f: "English Heritage" },
    { q: "¿Hace cuántos años se inauguró el Metro de Madrid?", u: "años", a: 108,
      x: "Lo inauguró Alfonso XIII en 1919, entre Sol y Cuatro Caminos: 2027 − 1919 = 108.",
      f: "Metro de Madrid" },
    { q: "¿Cuántos ejemplares se han vendido de «Cien años de soledad»?", u: "ejemplares", a: 50000000,
      x: "Publicada en 1967, sigue vendiéndose como una novela recién salida.",
      f: "Editorial Penguin Random House" }
  ],
  // Día 172
  [
    { q: "¿Cuántos años tardaría un avión comercial (900 km/h) en llegar al Sol?", u: "años", a: 19,
      x: "150 millones de km ÷ 900 km/h ≈ 166.000 horas ≈ 19 años.",
      f: "Cálculo directo" },
    { q: "¿Cuántas toneladas pesaba el ENIAC, uno de los primeros ordenadores (1945)?", u: "toneladas", a: 27,
      x: "Ocupaba una sala de 170 m² y usaba ~18.000 válvulas de vacío.",
      f: "Universidad de Pensilvania" },
    { q: "¿Cuántos centímetros cuadrados tiene un metro cuadrado?", u: "cm²", a: 10000,
      x: "100 × 100 = 10.000: el error clásico es decir 100.",
      f: "Definición del sistema métrico" }
  ],
  // Día 173
  [
    { q: "¿Cuántos metros mide la Giralda de Sevilla?", u: "m", a: 104,
      x: "El alminar almohade mide ~50 m; el campanario renacentista añadido después la llevó a 104.",
      f: "Catedral de Sevilla" },
    { q: "¿Cuántos kilos de chocolate come al año de media un suizo?", u: "kg", a: 11,
      x: "Unos 30 g al día, el país del mundo que más chocolate come.",
      f: "Chocosuisse" },
    { q: "¿Cuántas páginas tenía la primera edición de la Enciclopedia Británica (1768-1771)?", u: "páginas", a: 2391,
      x: "Tres volúmenes; la edición de 2010, la última impresa, tenía 32 tomos.",
      f: "Encyclopædia Britannica" }
  ],
  // Día 174
  [
    { q: "¿Cuántos segundos tardaría la luz en dar una vuelta a la Tierra por el ecuador?", u: "segundos", a: 0.134,
      x: "40.075 km ÷ 300.000 km/s ≈ 0,13 s: más de 7 vueltas por segundo.",
      f: "Cálculo con la velocidad de la luz" },
    { q: "¿Cuántos píxeles tiene una pantalla Full HD?", u: "píxeles", a: 2073600,
      x: "1.920 × 1.080 ≈ 2,07 millones.",
      f: "Estándar Full HD" },
    { q: "¿Cuántos días duró el primer viaje de Colón desde Palos hasta llegar a América?", u: "días", a: 70,
      x: "Salió el 3 de agosto y llegó el 12 de octubre de 1492, con parada larga en Canarias.",
      f: "Diario de a bordo de Colón" }
  ],
  // Día 175
  [
    { q: "¿Cuántos kilómetros hay en línea recta entre Madrid y Tokio?", u: "km", a: 10762,
      x: "Un cuarto de vuelta al mundo son 10.000 km: Tokio queda algo más lejos.",
      f: "Cálculo sobre la esfera terrestre" },
    { q: "¿Cuántos dólares movió el mercado mundial de los videojuegos en 2024?", u: "$", a: 182700000000,
      x: "Más de 3.400 millones de jugadores; la mitad del dinero viene de juegos de móvil.",
      f: "Newzoo (cifra final de 2024)" },
    { q: "¿Cuántos días tardarías en llegar a la Luna en coche a 120 km/h sin parar?", u: "días", a: 133.5,
      x: "384.400 km ÷ 120 km/h ≈ 3.200 horas ≈ 133 días: algo más de 4 meses.",
      f: "Cálculo directo" }
  ],
  // Día 176
  [
    { q: "Si todos los españoles se pusieran en fila hombro con hombro (50 cm cada uno), ¿cuántos km mediría la fila?", u: "km", a: 24500,
      x: "49 millones × 0,5 m ≈ 24.500 km: más de media vuelta al mundo.",
      f: "Cálculo directo" },
    { q: "¿Cuántos gramos de azúcar lleva una lata de refresco de cola normal (330 ml)?", u: "g", a: 35,
      x: "Unos 10,6 g por cada 100 ml: casi 9 terrones.",
      f: "Información nutricional del fabricante" },
    { q: "¿A cuántos km/h volaba el avión espía SR-71 Blackbird, el más rápido con motor a reacción?", u: "km/h", a: 3530,
      x: "Más de 3 veces la velocidad del sonido: Londres-Nueva York en menos de 2 horas.",
      f: "Registros de la Fuerza Aérea de EE. UU." }
  ],
  // Día 177
  [
    { q: "¿Cuántos metros mide el Empire State Building hasta la azotea?", u: "m", a: 381,
      x: "102 plantas; con la antena llega a 443 m.",
      f: "Empire State Realty Trust" },
    { q: "¿Cuántos teléfonos móviles se venden en el mundo cada año?", u: "móviles", a: 1200000000,
      x: "Casi uno por cada siete personas cada año.",
      f: "IDC (2024)" },
    { q: "¿Cuántos centímetros de alto mide «Las meninas» de Velázquez?", u: "cm", a: 318,
      x: "Las figuras son casi de tamaño real: el cuadro mide 3,18 × 2,76 m.",
      f: "Museo del Prado" }
  ],
  // Día 178
  [
    { q: "¿Hace cuántos años se fundó la Biblioteca Nacional de España?", u: "años", a: 315,
      x: "La fundó Felipe V en 1712 como Real Biblioteca Pública.",
      f: "Biblioteca Nacional de España" },
    { q: "¿Cuántas islas tiene Suecia?", u: "islas", a: 267570,
      x: "Es el país con más islas del mundo; la mayoría son islotes sin habitar en el Báltico.",
      f: "Oficina de Estadística de Suecia" },
    { q: "¿Cuántos litros de lluvia caen al año sobre el municipio de Madrid (~420 mm, 604 km²)?", u: "litros", a: 254000000000,
      x: "0,42 m × 604 millones de m² ≈ 254 millones de m³ = 254.000 millones de litros.",
      f: "Cálculo con datos de AEMET" }
  ],
  // Día 179
  [
    { q: "Si cada persona del mundo pesa de media 50 kg (contando niños), ¿cuántas toneladas pesa toda la humanidad?", u: "toneladas", a: 410000000,
      x: "8.200 millones × 50 kg = 410.000 millones de kg = 410 millones de toneladas.",
      f: "Cálculo directo" },
    { q: "¿Cuántas palabras por minuto habla una persona en una conversación normal?", u: "palabras/min", a: 150,
      x: "Unas 2,5 por segundo; los locutores rápidos llegan a 200.",
      f: "Estudios de fonética" },
    { q: "¿Cuántos mililitros de sangre se extraen en una donación?", u: "ml", a: 450,
      x: "Casi medio litro, un 10 % de tu sangre, que recuperas en pocas semanas.",
      f: "Centros de Transfusión de España" }
  ],
  // Día 180
  [
    { q: "¿Cuántas salas tiene el Palacio Real de Madrid?", u: "salas", a: 3418,
      x: "Es el palacio real más grande de Europa occidental: más de cuatro veces las 775 habitaciones de Buckingham.",
      f: "Patrimonio Nacional" },
    { q: "Si bebes 2 litros de agua al día durante 80 años, ¿cuántos litros bebes en total?", u: "litros", a: 58440,
      x: "2 × 365,25 × 80 ≈ 58.000 litros: unas 300 bañeras llenas.",
      f: "Cálculo directo" },
    { q: "¿Cuántas manos distintas de 5 cartas se pueden repartir con una baraja de póker de 52?", u: "manos", a: 2598960,
      x: "52 × 51 × 50 × 49 × 48 ÷ 120 ≈ 2,6 millones. Solo 4 son escaleras reales de color.",
      f: "Cálculo combinatorio" }
  ],
  // Día 181
  [
    { q: "¿Cuántos átomos hay en un grano de arena (1 mg)?", u: "átomos", a: 3e+19,
      x: "1 mg de cuarzo (SiO₂, 60 g/mol) son 1,7 × 10⁻⁵ moles × 6 × 10²³ × 3 átomos ≈ 3 × 10¹⁹.",
      f: "Cálculo con el número de Avogadro" },
    { q: "¿Cuántos litros de agua hay en el cuerpo de una persona de 70 kg?", u: "litros", a: 42,
      x: "Alrededor del 60 % del peso es agua: 70 × 0,6 ≈ 42 litros.",
      f: "Referencia fisiológica estándar" },
    { q: "¿A cuántos grados Fahrenheit equivalen 37 °C (temperatura del cuerpo)?", u: "°F", a: 98.6,
      x: "°F = °C × 1,8 + 32 = 37 × 1,8 + 32 = 98,6.",
      f: "Cálculo directo" }
  ],
  // Día 182
  [
    { q: "¿Cuántas hojas tiene un rollo de papel higiénico doméstico típico?", u: "hojas", a: 200,
      x: "Entre 150 y 300 según la marca; muchas traen ~200 de 12 cm.",
      f: "Fabricantes de papel tisú" },
    { q: "¿Cuántas veces tendrías que doblar por la mitad un folio de 0,1 mm para que su grosor llegara a la Luna?", u: "dobleces", a: 42,
      x: "Cada doblez duplica el grosor: 0,1 mm × 2⁴² ≈ 440.000 km. Con 42 basta (en la práctica no pasas de 7).",
      f: "Cálculo con potencias de 2" },
    { q: "¿Cuántos años tardarías en llegar andando a la Luna (5 km/h, sin parar nunca)?", u: "años", a: 8.8,
      x: "384.400 km ÷ 5 km/h ≈ 77.000 horas ≈ 8,8 años andando día y noche.",
      f: "Cálculo directo" }
  ]
];
