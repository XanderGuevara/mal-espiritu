// src/lib/seed.ts
import type { CmsDatabase } from './types';

export const INITIAL_CMS_DATA: CmsDatabase = {
    settings: {
        siteName: 'Mal Espíritu',
        siteTagline: 'Archivo Paranormal Mundial',
        seoDescription: 'Archivo global de fenómenos paranormales, noticias de misterio, crónicas reales de terror y expedientes clasificados.',
        heroKicker: 'Archivo Paranormal Mundial',
        heroTitleLine1: 'El Miedo no tiene',
        heroTitleAccent: 'Fronteras',
        heroSubtitle: 'Desde las catacumbas de París hasta los bosques suicidas de Japón.',
        heroWelcome: 'Bienvenido al archivo.',
        heroPrimaryCtaText: 'Leer Archivos',
        heroSecondaryCtaText: 'Confesar Historia',
        heroBackgroundImage: '',
        featuredSectionLabel: 'Selección del Editor',
        featuredBadge: 'Historia del Mes',
        featuredStorySlug: 'mexico',
        curiositiesTitle: 'Curiosidades del',
        curiositiesAccent: 'Más Allá',
        curiosities: [
            {
                id: 'cur-1',
                title: '3:00 AM',
                description: 'Conocida como "La Hora del Diablo". Se cree que en este momento la barrera entre los vivos y los muertos es más delgada.'
            },
            {
                id: 'cur-2',
                title: 'EVP',
                description: 'Fenómeno de Voz Electrónica. Sonidos captados en grabadoras que no son audibles para el oído humano en tiempo real.'
            },
            {
                id: 'cur-3',
                title: 'Pareidolia',
                description: 'El fenómeno psicológico que hace que veas caras en las sombras. Pero... ¿y si a veces esas caras realmente están ahí?'
            }
        ],
        inboxTitle: 'Confiesa tu Historia',
        inboxSubtitle: 'El mundo necesita saber lo que viste. Tu identidad será protegida y nuestro equipo revisará tu testimonio para el archivo.',
        footerText: '© 2026 Mal Espíritu · Archivo Paranormal Clasificado'
    },
    historias: [
        {
            slug: 'mexico',
            title: 'La Isla de las Muñecas',
            location: 'Xochimilco, México',
            image: '/img/munecas.jpg',
            gallery: [
                { url: '/img/munecas.jpg', caption: 'Muñecas deterioradas colgando entre los árboles de los canales de Xochimilco.' }
            ],
            extract: 'Julián Santana Barrera encontró el cuerpo de una niña ahogada. Atormentado por su espíritu, comenzó a colgar muñecas en los árboles para apaciguarla.',
            content: `La Isla de las Muñecas, situada en los canales de Xochimilco, al sur del centro de la Ciudad de México, es uno de los lugares más extraños y espeluznantes del mundo.

La leyenda cuenta que Julián Santana Barrera, el cuidador de la isla, encontró el cuerpo de una niña que se había ahogado en extrañas circunstancias. Poco después, encontró una muñeca flotando cerca del lugar y, como muestra de respeto y para apaciguar el espíritu de la niña, la colgó de un árbol.

Con el tiempo, Julián comenzó a asegurar que el espíritu de la niña lo atormentaba. Para protegerse, comenzó a recolectar muñecas de la basura y de los canales, colgándolas por toda la isla. Hoy en día, miles de muñecas mutiladas, decapitadas y sucias "adornan" los árboles.

Los lugareños dicen que las muñecas cobran vida por la noche, moviendo sus cabezas y susurrándose entre ellas. La historia tomó un giro aún más oscuro cuando, en 2001, Julián fue encontrado ahogado en el mismo lugar donde dijo haber visto a la niña décadas atrás.`,
            author: 'Archivo Central',
            publishedAt: '2026-11-18',
            tags: ['Maldiciones', 'Muñecos'],
            isNew: false,
            isPopular: true,
            dangerLevel: 'Alto',
            audioUrl: '/audio/ambiente.mp3',
            status: 'published'
        },
        {
            slug: 'finlandia',
            title: 'La Verdadera Noche de Paz',
            location: 'Rovaniemi, Finlandia',
            image: '/img/navidad.jpg',
            gallery: [
                { url: '/img/navidad.jpg', caption: 'Cabaña aislada al norte de Rovaniemi durante el solsticio invernal.' }
            ],
            extract: "Aquí no esperan a un hombre gordo de rojo. Aquí apagan las luces, atrancan las puertas y rezan para que 'El Cornudo' pase de largo.",
            content: `Todos conocen a Rovaniemi como "el hogar oficial de Santa Claus". Es una trampa para turistas, llena de luces de neón, renos mansos y elfos sonrientes en centros comerciales. Pero si conduces ochenta kilómetros hacia el norte, donde la carretera termina y comienza el bosque virgen de Laponia, la Navidad tiene un significado muy diferente.

Llegué allí el 23 de diciembre con la intención de documentar las tradiciones del solsticio de invierno. Me alojé en una cabaña alquilada a un anciano local llamado Einar. Lo primero que hizo Einar no fue desearme felices fiestas, sino entregarme un saco de sal y tres tablones de madera gruesa.

*"Para las ventanas"*, me dijo en un inglés roto. *"La Nochebuena es para el silencio. Si oyes cascabeles, no mires. Si oyes rasguños en el techo, no reces. Él huele el miedo, pero odia la sal"*.

Pensé que era folclore local para asustar a los extranjeros. Esa noche, encendí la chimenea y me serví un whisky, riéndome de las supersticiones. El bosque fuera estaba en calma absoluta, una blancura sepulcral bajo la aurora boreal.

A las 11:55 PM, la electricidad se cortó.

No fue un apagón normal. El silencio se hizo repentinamente pesado, como si la presión atmosférica hubiera caído en picado. Entonces, lo oí. No eran cascos de reno. Era el sonido de pezuñas hendidas, pesadas y bípedas, caminando sobre la nieve crujiente. *Crunch. Crunch. Crunch.*

Caminaban alrededor de la cabaña. Lentamente.

Me acerqué a la ventana, olvidando la advertencia de Einar. A través de la escarcha del cristal, vi una silueta. No era un hombre. Medía casi tres metros, estaba cubierto de un pelaje enmarañado y sucio que hedía a carne podrida incluso a través de las paredes. Tenía cuernos, largos y retorcidos como ramas muertas, y de ellos colgaban cosas... no eran adornos. Eran huesos. Pequeños huesos.

La cosa se detuvo. Giró su cabeza lentamente hacia mi ventana. Sus ojos no eran humanos; eran pupilas horizontales de cabra, brillando con un amarillo enfermo.

*"Joulupukki"*, susurró una voz en mi mente, no en mis oídos. La antigua Cabra de Yule. No la versión de Coca-Cola que trae regalos, sino la entidad pagana que exige tributo.

Golpeó la puerta. Un golpe seco, brutal, que hizo temblar la estructura.
*"Abre"*, gruñó una voz que sonaba como madera rompiéndose. *"He traído tu regalo"*.

Corrí hacia la puerta y vi que el cerrojo empezaba a ceder. Recordé la sal. La esparcí frenéticamente en el umbral mientras los golpes se convertían en arañazos frenéticos. La criatura aullaba afuera, un sonido mezcla de risa humana y balido de animal.

Pasé la noche acurrucado junto a la chimenea apagada, con el atizador en la mano, escuchando cómo *eso* caminaba por el techo, buscando una entrada. Por la chimenea cayeron hollín y... un diente. Un diente humano, pequeño, de leche.

Al amanecer, los ruidos cesaron. Cuando me atreví a salir, la nieve alrededor de la cabaña estaba pisoteada por pezuñas enormes. En la puerta, clavado con una astilla de hueso, había un trozo de carne cruda envuelto en papel de regalo rojo.

Me fui de Finlandia esa misma mañana. No he vuelto a celebrar la Navidad. Porque ahora sé que la lista de "niños malos" no es para dejarlos sin regalos. Es un menú.`,
            author: 'Enviado Especial · Laponia',
            publishedAt: '2026-12-10',
            tags: ['Navidad', 'Demonios', 'Nieve', 'Leyendas'],
            isNew: true,
            isPopular: true,
            dangerLevel: 'Extremo',
            status: 'published'
        },
        {
            slug: 'colombia',
            title: 'El Hotel de los Suicidas',
            location: 'Bogotá, Colombia',
            image: '/img/colombia.jpg',
            gallery: [
                { url: '/img/colombia.jpg', caption: 'Antiguo Hotel del Salto envuelto por la neblina del Tequendama.' }
            ],
            extract: 'La niebla oculta el fondo del abismo. Durante décadas, cientos de personas eligieron este hermoso hotel para su última noche.',
            content: `El Hotel del Salto abrió sus puertas en 1923 como un símbolo de la opulencia colombiana. Con su arquitectura gótica francesa, se balanceaba peligrosamente al borde del abismo, ofreciendo una vista espectacular de la catarata del Tequendama, de 157 metros de altura.

Pero la belleza del lugar escondía una llamada oscura.

La leyenda cuenta que los indígenas muiscas saltaban desde allí para convertirse en águilas y volar hacia la libertad. Sin embargo, en el siglo XX, quienes saltaban no buscaban la libertad, sino el fin. Se dice que la "llamada del vacío" en este lugar es sobrenaturalmente fuerte. Los huéspedes reportaban escuchar voces en la niebla que subía de la catarata, voces que los invitaban suavemente a acercarse al borde.

Tras su cierre en los años 90, el edificio quedó abandonado. Los vigilantes nocturnos aseguran que las fiestas nunca terminaron: se escuchan copas brindando, música de piano desafinada y, puntualmente a las 3:00 AM, el grito desgarrador de una mujer que cae eternamente.`,
            author: 'Archivo Central',
            publishedAt: '2026-11-22',
            tags: ['Suicidios', 'Leyendas', 'Hotel'],
            isNew: true,
            isPopular: false,
            dangerLevel: 'Alto',
            status: 'published'
        },
        {
            slug: 'japon',
            title: 'El Bosque del Silencio',
            location: 'Aokigahara, Japón',
            image: '/img/japon.jpg',
            gallery: [
                { url: '/img/japon.jpg', caption: 'Sendero interior de Aokigahara sobre roca volcánica del Monte Fuji.' }
            ],
            extract: 'El suelo es de lava volcánica endurecida. Absorbe el sonido. Si gritas, nadie te oye. Y la brújula gira sin parar.',
            content: `Al noroeste del Monte Fuji se extiende un mar de árboles tan denso que, incluso al mediodía, hay zonas donde reina la oscuridad perpetua. Es Aokigahara, conocido mundialmente como el "Bosque de los Suicidios".

Pero el horror de este lugar es anterior a su fama moderna. En el siglo XIX, durante las grandes hambrunas, las familias pobres practicaban el *Ubasute*: llevaban a los ancianos y enfermos al interior del bosque y los abandonaban allí para que murieran, reduciendo así las bocas que alimentar.

Se dice que los *Yurei* (fantasmas vengativos) de aquellos ancianos impregnaron la tierra. Hoy, los senderistas encuentran cintas de plástico atadas a los árboles; rastros dejados por aquellos que entraron dudando si volver o no.

Lo más inquietante no es lo que se ve, sino lo que no se oye. El hierro volcánico del subsuelo anula las señales de GPS y celulares, y la densidad de la madera absorbe cualquier ruido. En Aokigahara, el silencio tiene peso físico, y te observa.`,
            author: 'Archivo Central',
            publishedAt: '2026-11-15',
            tags: ['Suicidios', 'Bosques', 'Fantasmas'],
            isNew: false,
            isPopular: true,
            dangerLevel: 'Extremo',
            status: 'published'
        },
        {
            slug: 'espana',
            title: 'El Pueblo que Murió Dos Veces',
            location: 'Zaragoza, España',
            image: '/img/espana.jpg',
            gallery: [
                { url: '/img/espana.jpg', caption: 'Ruinas de la Iglesia de San Martín en el Pueblo Viejo de Belchite.' }
            ],
            extract: 'Las bombas pararon en 1937, pero el sonido no. Las ruinas de Belchite son el epicentro de psicofonías más activo de Europa.',
            content: `En el verano de 1937, la Batalla de Belchite redujo una próspera localidad a un esqueleto de piedra y polvo. Murieron más de 5.000 personas en apenas dos semanas. Franco ordenó dejar las ruinas intactas como "monumento", construyendo un pueblo nuevo al lado.

Pero los muertos no se mudaron.

Los equipos de investigación paranormal han grabado aquí algunas de las psicofonías más claras de la historia. No son simples susurros: se ha grabado el sonido inconfundible de aviones de la Legión Cóndor, el silbido de las bombas cayendo y gritos de niños llamando a sus madres.

Los guardias de seguridad nocturnos se niegan a patrullar solos la zona de la Iglesia de San Martín. Aseguran que, en las noches sin luna, las sombras de los soldados se proyectan en las paredes derruidas, repitiendo su última batalla noche tras noche.`,
            author: 'Unidad de Psicofonías',
            publishedAt: '2026-11-10',
            tags: ['Guerra', 'Psicofonías', 'Ruinas'],
            isNew: false,
            isPopular: false,
            dangerLevel: 'Alto',
            status: 'published'
        },
        {
            slug: 'francia',
            title: 'El Imperio de la Muerte',
            location: 'París, Francia',
            image: '/img/paris.jpg',
            gallery: [
                { url: '/img/paris.jpg', caption: 'Osario subterráneo a 20 metros bajo las calles de París.' }
            ],
            extract: 'Bajo la Ciudad de la Luz, seis millones de esqueletos forman las paredes de un laberinto del que es fácil no salir jamás.',
            content: `A 20 metros bajo el suelo de París, el silencio es absoluto. Las Catacumbas contienen los restos de más de seis millones de personas, trasladados allí en el siglo XVIII cuando los cementerios de la ciudad reventaron por el exceso de cuerpos.

Las paredes están hechas, literalmente, de fémures y calaveras apilados artísticamente. Aunque una pequeña sección es visitable, existen más de 300 kilómetros de túneles prohibidos: la "Zona".

Los *cataphiles* (exploradores ilegales) cuentan historias aterradoras. La más famosa es la de una videocámara encontrada en los años 90. La grabación muestra a un hombre solo, corriendo despavorido por los túneles, respirando con pánico, hasta que la cámara cae al suelo y la imagen se corta. El hombre nunca fue encontrado. Se dice que si la linterna se te apaga ahí abajo, la oscuridad tiene peso, y comienza a susurrarte.`,
            author: 'Archivo Central',
            publishedAt: '2026-11-05',
            tags: ['Huesos', 'Laberinto', 'Catacumbas'],
            isNew: false,
            isPopular: true,
            dangerLevel: 'Extremo',
            status: 'published'
        },
        {
            slug: 'italia',
            title: 'La Isla de la Peste',
            location: 'Venecia, Italia',
            image: '/img/italia.jpg',
            gallery: [
                { url: '/img/italia.jpg', caption: 'Campanario del antiguo hospital psiquiátrico abandonado en Poveglia.' }
            ],
            extract: 'Prohibida. Maldita. Se dice que el 50% del suelo de la isla está compuesto por ceniza humana compactada.',
            content: `En la laguna de Venecia hay una isla que no aparece en los folletos turísticos. Poveglia fue usada durante siglos como vertedero de enfermos. Durante la Peste Negra, los barcos arrojaban allí a los moribundos. Se estima que 160.000 personas fueron quemadas en piras gigantescas que ardieron durante meses.

Pero el horror continuó. En 1922 se construyó un psiquiátrico. La leyenda dice que un médico sádico realizaba lobotomías con taladros manuales y martillos en la torre del campanario, torturando a pacientes que ya decían ver a los fantasmas de la peste.

El médico terminó lanzándose (o siendo empujado) desde esa misma torre. Hoy la isla está estrictamente cerrada al público. Los pescadores locales se mantienen alejados, temerosos de que sus redes saquen a la superficie huesos humanos pulidos por el mar.`,
            author: 'Archivo Central',
            publishedAt: '2026-10-29',
            tags: ['Peste', 'Hospital', 'Isla'],
            isNew: false,
            isPopular: false,
            dangerLevel: 'Extremo',
            status: 'published'
        },
        {
            slug: 'winchester',
            title: 'La Mansión Interminable',
            location: 'California, USA',
            image: '/img/winchester.jpg',
            gallery: [
                { url: '/img/winchester.jpg', caption: 'Fachada victoriana de la Mansión Winchester en San José, California.' }
            ],
            extract: 'Una casa con escaleras que no llevan a ninguna parte y puertas que se abren al vacío. Construida durante 38 años sin descanso para confundir a los muertos.',
            content: `En San José, California, existe una mansión que desafía toda lógica arquitectónica. Fue el hogar de Sarah Winchester, la viuda del magnate de los rifles de repetición.

Tras la muerte de su marido y su hija, una médium le reveló a Sarah una verdad aterradora: las almas de las miles de personas asesinadas por los rifles Winchester la perseguían buscando venganza. La única forma de apaciguarlos era construir una casa para ellos... y nunca dejar de construir.

Desde 1884 hasta su muerte en 1922, los carpinteros trabajaron las 24 horas del día, los 7 días de la semana. El resultado es un laberinto de 160 habitaciones.

La casa es una trampa para espíritus: hay escaleras que suben directamente al techo, puertas que se abren a caídas de tres pisos, ventanas en el suelo y pasillos que se hacen cada vez más estrechos hasta asfixiarte. Sarah dormía en una habitación diferente cada noche para que los espectros no pudieran encontrarla.

Hoy en día, los turistas y guías aseguran escuchar pasos en los pasillos cerrados y ver el pomo de las puertas girar solo, como si Sarah siguiera intentando escapar de su propia creación.`,
            author: 'Archivo Central',
            publishedAt: '2026-11-21',
            tags: ['Maldiciones', 'Fantasmas', 'Arquitectura'],
            isNew: true,
            isPopular: false,
            dangerLevel: 'Moderado',
            status: 'published'
        },
        {
            slug: 'usa',
            title: 'La Casa de las Siete Chimeneas',
            location: 'Salem, USA',
            image: '/img/usa.jpg',
            gallery: [
                { url: '/img/usa.jpg', caption: 'Estructura colonial de 1668 vinculada a los juicios de Salem.' }
            ],
            extract: 'La madera cruje con el peso de la historia. En esta ciudad, la histeria condenó a 20 inocentes a la horca.',
            content: `Salem, Massachusetts, 1692. La histeria puritana llevó a uno de los episodios más oscuros de la historia americana. La Casa de las Siete Chimeneas (The House of the Seven Gables) es una de las pocas estructuras que quedan de esa época, construida por el Capitán John Turner.

La casa es famosa por su atmósfera opresiva y su escalera secreta construida en la chimenea principal. Pero la verdadera maldición está ligada a la familia Hawthorne. El bisabuelo del autor Nathaniel Hawthorne fue el juez John Hathorne, el único magistrado de los juicios de brujas que nunca se arrepintió de sus sentencias.

Se dice que una de las "brujas" condenadas maldijo el linaje del juez: *"Dios te dará sangre para beber"*. Los visitantes reportan ver la figura de un hombre con ropa del siglo XVII subiendo la escalera secreta, y una sensación de frío intenso que emana de las paredes, incluso en verano.`,
            author: 'Archivo Central',
            publishedAt: '2026-10-18',
            tags: ['Brujas', 'Maldiciones', 'Historia'],
            isNew: false,
            isPopular: false,
            dangerLevel: 'Moderado',
            status: 'published'
        }
    ],
    noticias: [
        {
            slug: 'nuevas-psicofonias-captadas-en-belchite-2026',
            title: 'Captan anomalías acústicas inéditas bajo el campanario de Belchite durante tormenta geomagnética',
            category: 'Investigación',
            location: 'Zaragoza, España',
            image: '/img/espana.jpg',
            gallery: [
                { url: '/img/espana.jpg', caption: 'Zona acordonada junto a la torre de San Martín durante el monitoreo nocturno.' }
            ],
            summary: 'Un equipo acústico independiente registró tres bandas de frecuencia con patrones vocales articulados a las 3:12 AM donde no existía fuente sonora humana a menos de dos kilómetros.',
            content: `Durante la madrugada del pasado jueves, un grupo de ingenieros de sonido e investigadores documentales instaló micrófonos parabólicos de ultra baja frecuencia en el perímetro interior del Pueblo Viejo de Belchite.

El objetivo inicial era medir la reverberación estructural de las ruinas ante rachas de viento seco. Sin embargo, al analizar el espectrograma entre los **180 Hz y 420 Hz**, aparecieron formantes vocales claramente diferenciados del ruido ambiental.

> "Lo inquietante no es escuchar un murmullo aislado, sino que tres micrófonos separados por ochenta metros captaron la misma frase con retardo espacial, como si algo caminara físicamente por la nave central derruida", explicó el coordinador técnico del registro.

Los archivos sin comprimir están siendo sometidos a doble verificación para descartar interferencias de radiofrecuencia de onda corta. En las próximas semanas se publicará el informe espectral completo en nuestro archivo.`,
            author: 'Redacción Mal Espíritu',
            publishedAt: '2026-12-16',
            source: 'Observatorio Acústico Europeo',
            isBreaking: true,
            status: 'published'
        },
        {
            slug: 'sellan-galeria-subterranea-no-cartografiada-paris',
            title: 'Descubren cámara sellada con inscripciones del siglo XVIII en un ramal prohibido bajo París',
            category: 'Arqueología Oscura',
            location: 'París, Francia',
            image: '/img/paris.jpg',
            gallery: [
                { url: '/img/paris.jpg', caption: 'Acceso calcáreo similar al corredor clausurado por la brigada subterránea.' }
            ],
            summary: 'Inspectores de canteras localizaron tras un derrumbe parcial una sala circular con marcas rituales de carbón y restos óseos dispuestos en espiral.',
            content: `Una inspección rutinaria de subsidencia en el distrito XIV de París obligó a clausurar temporalmente un tramo secundario de las antiguas canteras subterráneas tras detectarse una cavidad que no figuraba en los planos de 1786.

Detrás de un muro de mampostería seca levantado hace más de dos siglos, los técnicos hallaron una bóveda baja de cinco metros de diámetro con inscripciones en latín vulgar trazadas con hollín de sebo.

Las autoridades municipales han restringido las coordenadas exactas para evitar incursiones de *cataphiles*, mientras historiadores forenses catalogan los objetos metálicos oxidados hallados en el centro de la cámara.`,
            author: ' Mesa Internacional',
            publishedAt: '2026-12-12',
            source: 'Crónicas Subterráneas',
            isBreaking: false,
            status: 'published'
        },
        {
            slug: 'sensores-termicos-registran-descenso-subito-poveglia',
            title: 'Cámaras térmicas costeras registran desplomes súbitos de temperatura en el islote de Poveglia',
            category: 'Fenómenos Térmicos',
            location: 'Venecia, Italia',
            image: '/img/italia.jpg',
            gallery: [
                { url: '/img/italia.jpg', caption: 'Vista del antiguo complejo hospitalario de Poveglia desde la laguna.' }
            ],
            summary: 'Navegantes nocturnos y sensores ambientales reportaron núcleos fríos localizados de hasta 9 °C por debajo de la temperatura superficial de la laguna.',
            content: `A pesar de que el acceso civil a la isla de Poveglia continúa restringido, estaciones de observación ambiental instaladas en embarcaciones de monitoreo lagunar documentaron anomalías térmicas puntuales alrededor del antiguo campanario psiquiátrico.

A diferencia de las corrientes húmedas habituales del Adriático, los puntos fríos permanecieron estáticos durante casi dieciocho minutos en el tercer nivel del edificio abandonado antes de disiparse abruptamente al amanecer.`,
            author: 'Redacción Mal Espíritu',
            publishedAt: '2026-12-04',
            source: 'Archivo Adriático',
            isBreaking: false,
            status: 'published'
        }
    ],
    confesiones: [
        {
            id: 'conf-demo-1',
            name: 'Carlos M.',
            email: 'lector@ejemplo.com',
            location: 'San Miguel, El Salvador',
            title: 'Pasos en el corredor a las 3:15 AM',
            message: 'Vivo frente a una antigua casona de adobe que quedó deshabitada hace doce años. Desde noviembre, todas las madrugadas entre las 3:10 y las 3:20 se escucha claramente cómo arrastran cadenas en el patio interior y una luz de vela recorre las ventanas clausuradas con tablas.',
            createdAt: '2026-12-17T09:15:00.000Z',
            status: 'pending'
        }
    ],
    media: [
        { name: 'munecas.jpg', url: '/img/munecas.jpg', type: 'image', uploadedAt: '2026-11-01', isBuiltIn: true },
        { name: 'navidad.jpg', url: '/img/navidad.jpg', type: 'image', uploadedAt: '2026-11-01', isBuiltIn: true },
        { name: 'colombia.jpg', url: '/img/colombia.jpg', type: 'image', uploadedAt: '2026-11-01', isBuiltIn: true },
        { name: 'japon.jpg', url: '/img/japon.jpg', type: 'image', uploadedAt: '2026-11-01', isBuiltIn: true },
        { name: 'espana.jpg', url: '/img/espana.jpg', type: 'image', uploadedAt: '2026-11-01', isBuiltIn: true },
        { name: 'paris.jpg', url: '/img/paris.jpg', type: 'image', uploadedAt: '2026-11-01', isBuiltIn: true },
        { name: 'italia.jpg', url: '/img/italia.jpg', type: 'image', uploadedAt: '2026-11-01', isBuiltIn: true },
        { name: 'winchester.jpg', url: '/img/winchester.jpg', type: 'image', uploadedAt: '2026-11-01', isBuiltIn: true },
        { name: 'usa.jpg', url: '/img/usa.jpg', type: 'image', uploadedAt: '2026-11-01', isBuiltIn: true },
        { name: 'ambiente.mp3', url: '/audio/ambiente.mp3', type: 'audio', uploadedAt: '2026-11-01', isBuiltIn: true }
    ]
};
