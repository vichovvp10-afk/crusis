import { CatholicStory, LiturgicalDay, Prayer, CatholicNewsItem, Sacramental, CuriousFact, PrayerIntention, FriendContact, MysteryDecade, MysteryType } from '../types';

export const CATHOLIC_STORIES: CatholicStory[] = [
  {
    id: 'jesus-routes',
    category: 'jesus',
    title: 'Itinerario Sagrado de Jesús de Nazaret',
    subtitle: 'Desde su Santo Nacimiento en Belén hasta la Pasión, Muerte y Resurrección en Jerusalén',
    character: 'Jesucristo, Hijo de Dios Vivo',
    summary: 'Recorre geográficamente los lugares donde el Salvador caminó, realizó milagros, enseñó las Bienaventuranzas y entregó su vida por la redención de la humanidad.',
    coverImage: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'bethlehem',
        name: 'Belén (Basílica de la Natividad)',
        locationName: 'Belén, Judea',
        lat: 31.7043,
        lng: 35.2069,
        yearOrPeriod: 'Año 1 a.C. / 1 d.C.',
        title: 'La Encarnación del Hijo de Dios',
        description: 'En una humilde gruta de Belén nació el Redentor del mundo, cumpliendo la profecía del profeta Miqueas.',
        whatDidHeDo: 'Nació en un pesebre de la Virgen María por obra del Espíritu Santo, fue adorado por los pastores y los Reyes Magos.',
        biblicalOrHistoricalQuote: '"El Verbo se hizo carne y habitó entre nosotros" — San Juan 1, 14',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'egypt',
        name: 'Huida y Refugio en Egipto',
        locationName: 'El Cairo / Menfis, Egipto',
        lat: 29.9870,
        lng: 31.2118,
        yearOrPeriod: 'Años 2 - 4 d.C.',
        title: 'Protección de la Sagrada Familia',
        description: 'San José, advertido por el Ángel en sueños, llevó a Jesús y a la Virgen María a Egipto para proteger al Niño de la persecución de Herodes.',
        whatDidHeDo: 'Vivió como refugiado junto a San José y María, santificando las tierras de Egipto antes de regresar a Nazaret.',
        biblicalOrHistoricalQuote: '"Levántate, toma al niño y a su madre, y huye a Egipto" — San Mateo 2, 13',
        imageUrl: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'nazareth',
        name: 'Nazaret de Galilea',
        locationName: 'Nazaret, Galilea',
        lat: 32.7019,
        lng: 35.3033,
        yearOrPeriod: 'Años 4 - 30 d.C.',
        title: 'Los Años Ocultos de Jesús',
        description: 'En el taller de San José en Nazaret, Jesús creció en sabiduría, estatura y gracia ante Dios y los hombres.',
        whatDidHeDo: 'Aprendió el oficio de carpintero, obedeció a la Santísima Virgen y a San José, y llevó una vida de constante oración y trabajo santificado.',
        biblicalOrHistoricalQuote: '"Y Jesús crecía en sabiduría, en estatura y en gracia delante de Dios y de los hombres" — San Lucas 2, 52',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'jordan',
        name: 'Río Jordán (Al-Maghtas)',
        locationName: 'Río Jordán',
        lat: 31.8373,
        lng: 35.5463,
        yearOrPeriod: 'Año 30 d.C.',
        title: 'El Bautismo del Señor y Manifestación Trinitaria',
        description: 'San Juan Bautista bautizó a Jesús en las aguas del Jordán. Se abrieron los cielos y se manifestó la Santísima Trinidad.',
        whatDidHeDo: 'Inauguró su ministerio público y santificó las aguas del Bautismo para la remisión de los pecados.',
        biblicalOrHistoricalQuote: '"Este es mi Hijo amado, en quien tengo mi complacencia" — San Mateo 3, 17',
        imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'capernaum',
        name: 'Cafarnaúm (La Ciudad de Jesús)',
        locationName: 'Cafarnaúm, Mar de Galilea',
        lat: 32.8811,
        lng: 35.5752,
        yearOrPeriod: 'Años 30 - 33 d.C.',
        title: 'Centro del Ministerio y Grandes Milagros',
        description: 'Cafarnaúm fue el centro de la predicación de Cristo en Galilea y el hogar de San Pedro.',
        whatDidHeDo: 'Sanó al paralítico, curó a la suegra de Pedro, expulsó demonios en la Sinagoga y pronunció el Discurso del Pan de Vida.',
        biblicalOrHistoricalQuote: '"Yo soy el pan vivo que ha bajado del cielo; el que coma de este pan vivirá para siempre" — San Juan 6, 51',
        imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'beatitudes',
        name: 'Monte de las Bienaventuranzas',
        locationName: 'Tabgha, Galilea',
        lat: 32.8806,
        lng: 35.5558,
        yearOrPeriod: 'Año 31 d.C.',
        title: 'El Sermón de la Montaña',
        description: 'En esta colina sobre el Mar de Galilea, Jesús proclamó las Bienaventuranzas, la Carta Magna del Reino de los Cielos.',
        whatDidHeDo: 'Promulgó la Nueva Ley del Amor, enseñó a sus discípulos el Padrenuestro y cómo ser sal de la tierra y luz del mundo.',
        biblicalOrHistoricalQuote: '"Bienaventurados los limpios de corazón, porque ellos verán a Dios" — San Mateo 5, 8',
        imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'jerusalem-holy-week',
        name: 'Jerusalén (Vía Dolorosa y Santo Sepulcro)',
        locationName: 'Jerusalén, Judea',
        lat: 31.7785,
        lng: 35.2296,
        yearOrPeriod: 'Pascua del Año 33 d.C.',
        title: 'Pasión, Muerte en la Cruz y Gloriosa Resurrección',
        description: 'En el Cenáculo instituyó la Sagrada Eucaristía, oró en Getsemaní, cargó la Cruz por la Vía Dolorosa, murió en el Calvario y Resucitó al tercer día.',
        whatDidHeDo: 'Venció a la muerte y al pecado, fundó la Iglesia Católica y abrió las puertas del Cielo a todos los creyentes.',
        biblicalOrHistoricalQuote: '"¡No está aquí, ha resucitado como lo había dicho!" — San Mateo 28, 6',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'mother-teresa',
    category: 'saints',
    title: 'Ruta Misionera de Santa Teresa de Calcuta',
    subtitle: 'El camino de la Apóstol de los más Pobres entre los Pobres',
    character: 'Santa Teresa de Calcuta (1910 - 1997)',
    summary: 'Sigue los pasos geográficos de Anjezë Gonxhe Bojaxhiu desde su Macedonia natal hasta la India, donde fundó las Misioneras de la Caridad y sirvió a Cristo en los moribundos.',
    coverImage: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb7?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'skopje',
        name: 'Skopje (Macedonia del Norte)',
        locationName: 'Skopje, Macedonia',
        lat: 41.9981,
        lng: 21.4254,
        yearOrPeriod: '1910 - 1928',
        title: 'Nacimiento y Primer Vlamado Misionero',
        description: 'Nació en una piadosa familia albanesa católica. En la parroquia del Corazón de Jesús sintió el llamado a consagrarse a Dios.',
        whatDidHeDo: 'Ingresó en la Congregación de las Hermanas de Loreto a los 18 años para partir como misionera a la India.',
        biblicalOrHistoricalQuote: '"Por mi sangre soy albanesa. Por mi ciudadanía, india. Por mi fe, monja católica" — Madre Teresa',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'rathfarnham',
        name: 'Rathfarnham (Irlanda)',
        locationName: 'Dublín, Irlanda',
        lat: 53.2882,
        lng: -6.2891,
        yearOrPeriod: '1928',
        title: 'Formación de Loreto y Aprendizaje del Inglés',
        description: 'Permaneció en la abadía de Rathfarnham aprendiendo el idioma inglés para la misión india y vistiendo el hábito religioso.',
        whatDidHeDo: 'Recibió formación espiritual antes de embarcarse hacia Calcuta.',
        biblicalOrHistoricalQuote: '"El fruto del silencio es la oración. El fruto de la oración es la fe."',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'kolkata',
        name: 'Calcuta (Hogar Nirmal Hriday)',
        locationName: 'Calcuta, India',
        lat: 22.5726,
        lng: 88.3639,
        yearOrPeriod: '1946 - 1997',
        title: 'El "Llamado dentro del Llamado" y las Misioneras de la Caridad',
        description: 'El 10 de septiembre de 1946, en el tren hacia Darjeeling, experimentó la sed inagotable de Jesús en la Cruz por las almas.',
        whatDidHeDo: 'Vistió el sari blanco con bordes azules, fundó las Misioneras de la Caridad y acogió a miles de moribundos en Nirmal Hriday.',
        biblicalOrHistoricalQuote: '"Tengo sed de ti" — Escrito junto al Crucifijo en todas las casas de las Misioneras de la Caridad',
        imageUrl: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb7?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'rome-vatican',
        name: 'Ciudad del Vaticano y Roma',
        locationName: 'Roma, Italia',
        lat: 41.9029,
        lng: 12.4534,
        yearOrPeriod: '1965 - 1997',
        title: 'Aprobación Pontificia y Canonización',
        description: 'San Pablo VI aprobó el decreto pontificio para la expansión mundial de la congregación.',
        whatDidHeDo: 'Abrió casas de acogida en Roma e Italia y colaboró estrechamente con San Juan Pablo II. Fue canonizada en San Pedro el 4 de septiembre de 2016.',
        biblicalOrHistoricalQuote: '"Lo que hacéis al más pequeño de mis hermanos, a mí me lo hacéis" — San Mateo 25, 40',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'john-paul-ii',
    category: 'popes',
    title: 'San Juan Pablo II: El Papa Viajero',
    subtitle: 'El Peregrino Apostólico de la Esperanza que cambió el siglo XX',
    character: 'San Juan Pablo II (Karol Wojtyła 1920 - 2005)',
    summary: 'Acompaña las históricas peregrinaciones de Karol Wojtyła, desde las catacumbas del nazismo en Polonia hasta convertirse en el Sumo Pontífice que besó la tierra de 129 naciones.',
    coverImage: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'wadowice-krakow',
        name: 'Wadowice y Cracovia (Polonia)',
        locationName: 'Wadowice / Cracovia, Polonia',
        lat: 49.8833,
        lng: 19.4939,
        yearOrPeriod: '1920 - 1978',
        title: 'Juventud, Seminario Clandestino y Arzobispado',
        description: 'Consagrado a la Virgen María bajo el lema "Totus Tuus". Vivió la Ocupación Nazi y el régimen comunista.',
        whatDidHeDo: 'Se ordenó sacerdote en 1946, fue nombrado Arzobispo de Cracovia y promovió el culto a la Divina Misericordia revelado a Santa Faustina Kowalska.',
        biblicalOrHistoricalQuote: '"¡Totus Tuus ego sum et omnia mea tua sunt!" (Soy todo tuyo, María)',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'vatican-election',
        name: 'Plaza de San Pedro (Vaticano)',
        locationName: 'Ciudad del Vaticano',
        lat: 41.9022,
        lng: 12.4539,
        yearOrPeriod: '16 de Octubre de 1978',
        title: 'Elección al Pontificado',
        description: 'El primer Papa no italiano en 455 años. Desde el balcón de San Pedro proclamó su histórico mensaje al mundo.',
        whatDidHeDo: 'Inauguró un pontificado de 26 años, promulgó el nuevo Catecismo de la Iglesia Católica e inició las Jornadas Mundiales de la Juventud (JMJ).',
        biblicalOrHistoricalQuote: '"¡No tengáis miedo! ¡Abrid de par en par las puertas a Cristo!" — San Juan Pablo II',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'puebla-mexico',
        name: 'Basílica de Guadalupe (Puebla / CDMX)',
        locationName: 'Ciudad de México, México',
        lat: 19.4846,
        lng: -99.1176,
        yearOrPeriod: 'Enero de 1979',
        title: 'Su Primer Viaje Apostólico al "Continente de la Esperanza"',
        description: 'Escogió México y la Virgen de Guadalupe para su primer viaje fuera de Italia como Papa.',
        whatDidHeDo: 'Consagró América a la Santísima Virgen de Guadalupe y celebró la III Conferencia del Episcopado Latinoamericano en Puebla.',
        biblicalOrHistoricalQuote: '"¡México siempre fiel!" — San Juan Pablo II',
        imageUrl: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'manila-jmj',
        name: 'Manila (Jornada Mundial de la Juventud 1995)',
        locationName: 'Manila, Filipinas',
        lat: 14.5830,
        lng: 120.9794,
        yearOrPeriod: 'Enero de 1995',
        title: 'La Mayor Concentración Humana de la Historia',
        description: 'Reunió a más de 5 millones de jóvenes en el Parque Rizal de Manila en un ambiente de intensa devoción católica.',
        whatDidHeDo: 'Inspiró a millones de jóvenes a ser los centinelas de la mañana del tercer milenio.',
        biblicalOrHistoricalQuote: '"Vosotros sois la esperanza de la Iglesia y del mundo"',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'saint-paul',
    category: 'apostles',
    title: 'Viajes Misioneros de San Pablo Apóstol',
    subtitle: 'El Apóstol de los Gentiles que llevó el Evangelio por todo el Mediterráneo',
    character: 'San Pablo de Tarso',
    summary: 'Recorre la dramática conversión de Saulo en el camino a Damasco y sus cuatro grandes viajes apostólicos fundando comunidades cristianas en Grecia, Turquía e Italia.',
    coverImage: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'damascus',
        name: 'Camino a Damasco',
        locationName: 'Damasco, Siria',
        lat: 33.5138,
        lng: 36.2913,
        yearOrPeriod: 'Año 34 d.C.',
        title: 'La Conversión Milagrosa de Saulo',
        description: 'Perseguidor fiero de los cristianos, Saulo fue envuelto por una luz celestial y escuchó la voz de Cristo.',
        whatDidHeDo: 'Se convirtió al cristianismo, recuperó la vista tras la oración de Ananías y fue bautizado.',
        biblicalOrHistoricalQuote: '"Saulo, Saulo, ¿por qué me persigues?" — Hechos 9, 4',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'antioch',
        name: 'Antioquía de Siria',
        locationName: 'Antakya, Turquía',
        lat: 36.2021,
        lng: 36.1606,
        yearOrPeriod: 'Año 45 - 48 d.C.',
        title: 'Cuna del Nombre "Cristianos"',
        description: 'En Antioquía, junto con Bernabé, enseñó a la multitud. Aquí los discípulos recibieron por primera vez el nombre de "Cristianos".',
        whatDidHeDo: 'Zarpó desde el puerto de Seleucia para su Primer Viaje Misionero.',
        biblicalOrHistoricalQuote: '"Fue en Antioquía donde por primera vez los discípulos recibieron el nombre de cristianos" — Hechos 11, 26',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'athens',
        name: 'Atenas (El Areópago)',
        locationName: 'Atenas, Grecia',
        lat: 37.9755,
        lng: 23.7258,
        yearOrPeriod: 'Año 51 d.C.',
        title: 'Discurso sobre el "Dios Desconocido"',
        description: 'Ante los filósofos estoicos y epicúreos en el Areópago de Atenas, Pablo anunció a Jesucristo resucitado.',
        whatDidHeDo: 'Convertió a Dionisio el Areopagita y a la mujer Dámaris.',
        biblicalOrHistoricalQuote: '"Al Dios no conocido... a Ese que adoráis sin conocerle, es al que yo os anuncio" — Hechos 17, 23',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'rome-paul',
        name: 'Roma (Basílica de San Pablo Extramuros)',
        locationName: 'Roma, Italia',
        lat: 41.8587,
        lng: 12.4768,
        yearOrPeriod: 'Año 67 d.C.',
        title: 'Martirio y Legado Apostólico',
        description: 'Encerrado en la Prisión Mamertina bajo Nerón, fue decapitado por testimonio de Cristo.',
        whatDidHeDo: 'Redactó las Cartas Apostólicas que forman parte primordial del Nuevo Testamento.',
        biblicalOrHistoricalQuote: '"He peleado el buen combate, he terminado la carrera, he guardado la fe" — 2 Timoteo 4, 7',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'saint-francis',
    category: 'saints',
    title: 'San Francisco de Asís: El Pobre de Cristo',
    subtitle: 'El Poverello que renovó la Iglesia con la paz, humildad y fraternidad universal',
    character: 'San Francisco de Asís (1181 - 1226)',
    summary: 'Sigue la vida del Santo de Asís, desde el momento en que escuchó la voz de Cristo en el Crucifijo de San Damián hasta recibir los Estigmas de la Pasión en el Monte La Verna.',
    coverImage: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'assisi-san-damiano',
        name: 'Asís (Iglesia de San Damián)',
        locationName: 'Asís, Ombría, Italia',
        lat: 43.0684,
        lng: 12.6133,
        yearOrPeriod: '1205 - 1206',
        title: 'La Llamada del Crucifijo: "Repara mi Iglesia"',
        description: 'Joven rico e hijo de un próspero comerciante de telas, Francisco oraba en la destruida ermita de San Damián cuando el Crucifijo milagroso le habló.',
        whatDidHeDo: 'Renunció públicamente a todas sus posesiones terrenales ante el Obispo de Asís, vistió un simple sayal de lana y comenzó a reconstruir iglesias y ayudar a los leprosos.',
        biblicalOrHistoricalQuote: '"Francisco, ve y repara mi Iglesia que, como ves, está a punto de arruinarse" — Cristo a San Francisco',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'assisi-porziuncola',
        name: 'La Porciúncula (Santa María de los Ángeles)',
        locationName: 'Asís, Italia',
        lat: 43.0586,
        lng: 12.5804,
        yearOrPeriod: '1209 - 1226',
        title: 'Cuna de la Orden Franciscana y de Santa Clara',
        description: 'En esta humilde ermita dedicada a la Virgen Madre de Dios, Francisco estableció la sede de los Hermanos Menores.',
        whatDidHeDo: 'Recibió a Santa Clara de Asís para la fundación de las Hermanas Clarisas y obtuvo del Papa la famosa Indulgencia de la Porciúncula.',
        biblicalOrHistoricalQuote: '"Señor, hazme un instrumento de tu paz; donde haya odio, ponga yo amor"',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'greccio-manger',
        name: 'Santuario de Greccio',
        locationName: 'Greccio, Rieti, Italia',
        lat: 42.4452,
        lng: 12.7533,
        yearOrPeriod: 'Navidad de 1223',
        title: 'El Primer Belén o Pesebre de la Historia',
        description: 'Deseando contemplar con sus propios ojos la humildad del nacimiento del Hijo de Dios, Francisco preparó una cueva con un pesebre, heno, un buey y un mulo.',
        whatDidHeDo: 'Inauguró la tradición católica mundial del Pesebre de Navidad y predicó con ardiente devoción sobre el Niño de Belén.',
        biblicalOrHistoricalQuote: '"Deseo recordar el niño que nació en Belén y contemplar de algún modo las incomodidades en que se encontró" — San Francisco',
        imageUrl: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'la-verna',
        name: 'Monte La Verna (Los Estigmas)',
        locationName: 'Toscana, Italia',
        lat: 43.7075,
        lng: 11.9328,
        yearOrPeriod: 'Septiembre de 1224',
        title: 'Impresión Sagrada de los Estigmas de Cristo',
        description: 'Durante un ayuno de 40 días en la cima del monte, se le apareció un Serafín crucificado.',
        whatDidHeDo: 'Recibió en sus manos, pies y costado las sagradas llagas de Nuestro Señor Jesucristo, siendo el primer santo estigmatizado de la historia.',
        biblicalOrHistoricalQuote: '"Alabado seas, mi Señor, por todas tus criaturas..." — Cántico de las Criaturas',
        imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'padre-pio',
    category: 'saints',
    title: 'San Padre Pío de Pietrelcina: El Confesor de las Almas',
    subtitle: 'El fraile capuchino marcado con las llagas de la Cruz y don insigne de misericordia',
    character: 'San Padre Pío (Francesco Forgione 1887 - 1968)',
    summary: 'Recorre la vida de uno de los santos más venerados del siglo XX, desde su modesta casa natal en Pietrelcina hasta su monasterio en San Giovanni Rotondo.',
    coverImage: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'pietrelcina',
        name: 'Pietrelcina (Casa Natal)',
        locationName: 'Campania, Italia',
        lat: 41.1969,
        lng: 14.8458,
        yearOrPeriod: '1887 - 1903',
        title: 'Nacimiento, Infancia y Primeras Visiones',
        description: 'Nació en un hogar humilde de campesinos profundamente devotos del Santo Rosario.',
        whatDidHeDo: 'A los 5 años entregó su vida a Cristo y tuvo las primeras visiones del Sagrado Corazón de Jesús, de la Virgen María y de su Ángel de la Guarda.',
        biblicalOrHistoricalQuote: '"La oración es la mejor arma que tenemos; es la llave que abre el corazón de Dios"',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'san-giovanni-rotondo',
        name: 'San Giovanni Rotondo (Monasterio Capuchino)',
        locationName: 'Foggia, Apulia, Italia',
        lat: 41.7067,
        lng: 15.7176,
        yearOrPeriod: '1916 - 1968',
        title: 'Los Estigmas de la Pasión y la Santa Misa',
        description: 'El 20 de septiembre de 1918, ante el Crucifijo del coro, recibió los estigmas sangrantes en pies, manos y costado que llevó durante 50 años.',
        whatDidHeDo: 'Celebraba la Santa Misa con profunda unción mística y pasaba hasta 16 horas diarias confesando a miles de peregrinos de todo el planeta.',
        biblicalOrHistoricalQuote: '"Sería más fácil que el mundo existiera sin el sol que sin la Santa Misa" — San Padre Pío',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'casa-sollievo',
        name: 'Casa Alivio del Sufrimiento',
        locationName: 'San Giovanni Rotondo, Italia',
        lat: 41.7081,
        lng: 15.7180,
        yearOrPeriod: '1956',
        title: 'Inauguración del Gran Hospital para los Enfermos',
        description: 'Concibió y construyó uno de los hospitales más modernos de Europa para curar los cuerpos y consolar las almas.',
        whatDidHeDo: 'Inauguró el hospital bendecido por Pío XII y fundó miles de Grupos de Oración del Padre Pío extendidos por todo el mundo.',
        biblicalOrHistoricalQuote: '"Reza, ten fe y no te preocupes. La preocupación es inútil. Dios es misericordioso"',
        imageUrl: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb7?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'therese-lisieux',
    category: 'saints',
    title: 'Santa Teresita de Lisieux: La Doctora del Caminito',
    subtitle: 'Patrona Universal de las Misiones y la pequeña vía de confianza y amor total a Dios',
    character: 'Santa Teresa del Niño Jesús y de la Santa Cara (1873 - 1897)',
    summary: 'Descubre el caminito espiritual de la joven carmelita francesa que prometió pasar su Cielo haciendo el bien sobre la tierra y derramando una lluvia de rosas.',
    coverImage: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'alencon',
        name: 'Alençon (Casa Natal de los Santos Esposos Martin)',
        locationName: 'Alençon, Normandía, Francia',
        lat: 48.4323,
        lng: 0.0913,
        yearOrPeriod: '1873 - 1877',
        title: 'Hogar Santo de San Luis Martin y Santa Celia Guérin',
        description: 'Nació en una familia canonizada por la Iglesia donde la oración y la caridad diaria eran la vida del hogar.',
        whatDidHeDo: 'Creció rodeada de amor santo, prometiendo desde niña no negar nada al Señor Dios.',
        biblicalOrHistoricalQuote: '"En el corazón de la Iglesia, mi Madre, yo seré el Amor" — Santa Teresita',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'rome-teresa-audience',
        name: 'Roma (Audiencia con el Papa León XIII)',
        locationName: 'Ciudad del Vaticano',
        lat: 41.9022,
        lng: 12.4539,
        yearOrPeriod: 'Noviembre de 1887',
        title: 'Súplica Audaz al Santo Padre',
        description: 'Con solo 14 años viajó a Roma en peregrinación y rompió el protocolo pontificio cayendo a los pies del Papa León XIII.',
        whatDidHeDo: 'Le pidió directamente la bendición para ingresar al Carmelo a los 15 años. El Pontífice le respondió: "Entrarás si Dios lo quiere".',
        biblicalOrHistoricalQuote: '"¡Santo Padre, si vos decís que sí, todos estarán de acuerdo!"',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'carmel-lisieux',
        name: 'Monasterio del Carmelo de Lisieux',
        locationName: 'Lisieux, Normandía, Francia',
        lat: 49.1458,
        lng: 0.2272,
        yearOrPeriod: '1888 - 1897',
        title: 'La Pequeña Vía y la Historia de un Alma',
        description: 'En el clausura del Carmelo redactó su autobiografía espiritual por orden de la Priora.',
        whatDidHeDo: 'Desarrolló la teología del "Caminito de Infancia Espiritual" confiando en la misericordia del Padre como un niño en brazos de su madre. Fue proclamada Doctora de la Iglesia.',
        biblicalOrHistoricalQuote: '"Quiero pasar mi Cielo haciendo el bien sobre la tierra. Haré caer una lluvia de rosas"',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'ignatius-loyola',
    category: 'saints',
    title: 'San Ignacio de Loyola: Soldado de Cristo',
    subtitle: 'Fundador de la Compañía de Jesús y autor de los Ejercicios Espirituales',
    character: 'San Ignacio de Loyola (Íñigo López de Loyola 1491 - 1556)',
    summary: 'Acompaña la transformación del noble e impetuoso soldado español en el gran maestro de la discernimiento místico que fundó los Jesuitas.',
    coverImage: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'loyola-castle',
        name: 'Santuario de Loyola (Azpeitia)',
        locationName: 'Guipúzcoa, País Vasco, España',
        lat: 43.1738,
        lng: -2.2825,
        yearOrPeriod: '1521',
        title: 'Herida en Pamplona y Lecturas de Conversión',
        description: 'Luchando en la defensa de Pamplona una bala de cañón le quebró ambas piernas. Durante la larga convalecencia en el Castillo de Loyola pidió libros de caballería, pero solo halló la Vida de Cristo y la Leyenda Dorada de los Santos.',
        whatDidHeDo: 'Sintió el profundo gozo de servir al Rey Celestial y exclamó: "¿Y si yo hiciera lo mismo que San Francisco y San Domingo?".',
        biblicalOrHistoricalQuote: '"¿De qué le sirve al hombre ganar el mundo entero si pierde su alma?" — San Ignacio',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'manresa-cave',
        name: 'Cueva de Manresa y Montserrat',
        locationName: 'Manresa, Cataluña, España',
        lat: 41.7224,
        lng: 1.8267,
        yearOrPeriod: '1522 - 1523',
        title: 'Vela de Armas y Redacción de los Ejercicios Espirituales',
        description: 'Ante la Virgen de Montserrat dejó sus vestiduras de noble y su espada, retirándose a una modesta cueva en Manresa.',
        whatDidHeDo: 'Vivió intensas luces místicas y redactó el cuaderno de los "Ejercicios Espirituales", la herramienta de discernimiento espiritual más difundida de la historia.',
        biblicalOrHistoricalQuote: '"Ad Maiorem Dei Gloriam" (Para la Mayor Gloria de Dios - AMDG)',
        imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'rome-gesu',
        name: 'Roma (Iglesia del Gesú y Bula Papa Pablo III)',
        locationName: 'Roma, Italia',
        lat: 41.8959,
        lng: 12.4798,
        yearOrPeriod: '1540 - 1556',
        title: 'Fundación de la Compañía de Jesús (Jesuitas)',
        description: 'En Roma, junto a San Francisco Javier y sus primeros compañeros de la Universidad de París, puso la Orden al servicio directo del Papa.',
        whatDidHeDo: 'El Papa Pablo III aprobó la Compañía de Jesús con la Bula "Regimini Militantis Ecclesiae", enviando misioneros a América, Asia y Europa.',
        biblicalOrHistoricalQuote: '"Id, poned el mundo en fuego" — San Ignacio a San Francisco Javier',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'rose-of-lima',
    category: 'saints',
    title: 'Santa Rosa de Lima: Primera Santa de América',
    subtitle: 'Patrona de las Américas, las Filipinas y las Indias Orientales',
    character: 'Santa Rosa de Lima (Isabel Flores de Oliva 1586 - 1617)',
    summary: 'Explora la devota vida de la flor de la Lima virreinal, primera flor de santidad del Nuevo Mundo canonizada por la Iglesia Universal.',
    coverImage: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'lima-hermitage',
        name: 'Santuario de Santa Rosa (Ermita y Pozo de los Deseos)',
        locationName: 'Lima, Perú',
        lat: -12.0433,
        lng: -77.0347,
        yearOrPeriod: '1586 - 1617',
        title: 'Vida de Oración, Penitenica y Servicio a los Pobres',
        description: 'Nació en Lima y recibió el nombre de Rosa por su extraordinaria belleza espiritual. Se consagró a Dios como Tercera Dominica.',
        whatDidHeDo: 'Construyó con sus manos una modesta ermita de madera en el jardín de su casa para la oración contemplation y atendió a enfermos e indios desamparados.',
        biblicalOrHistoricalQuote: '"Cuando somos juzgados por Dios, las únicas riquezas que llevamos son las buenas obras hechas por amor"',
        imageUrl: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'lima-basilica-dominic',
        name: 'Basílica de Santo Domingo (Lima)',
        locationName: 'Centro Histórico de Lima, Perú',
        lat: -12.0441,
        lng: -77.0322,
        yearOrPeriod: '1671 (Canonización)',
        title: 'Canonización y Veneración Mundial',
        description: 'Sus sagradas reliquias descansan junto a las de San Martín de Porres en la Basílica del Santísimo Rosario de Lima.',
        whatDidHeDo: 'Fue proclamada por el Papa Clemente X como la Primera Santa del Nuevo Mundo y Patrona de América, Filipinas y las Indias.',
        biblicalOrHistoricalQuote: '"Aparte de la Cruz, no hay otra escala por donde subir al Cielo" — Santa Rosa de Lima',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'saint-bernadette',
    category: 'saints',
    title: 'Santa Bernadette y las Apariciones de Lourdes',
    subtitle: 'La humilde pastorcilla elegida por la Inmaculada Concepción en la Gruta de Massabielle',
    character: 'Santa Bernadette Soubirous (1844 - 1879)',
    summary: 'Viaja a la gruta de las Ardenas francesas donde la Santísima Virgen María se apareció a una niña analfabeta dejando una fuente de agua milagrosa.',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'lourdes-grotto',
        name: 'Gruta de Massabielle (Lourdes)',
        locationName: 'Lourdes, Altos Pirineos, Francia',
        lat: 43.0975,
        lng: -0.0583,
        yearOrPeriod: '11 de Febrero - 16 de Julio de 1858',
        title: 'Las 18 Apariciones de la Santísima Virgen',
        description: 'La Virgen María, vestida de blanco con un ceñidor azul y una rosa de oro en cada pie, se apareció 18 veces a la pequeña Bernadette.',
        whatDidHeDo: 'Escarbó con sus manos en el suelo por indicación de la Señora, haciendo brotar el manantial inagotable del cual provienen innumerables milagros de sanación.',
        biblicalOrHistoricalQuote: '"Yo soy la Inmaculada Concepción" — Revelación de la Virgen María a Bernadette el 25 de Marzo de 1858',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'nevers-convent',
        name: 'Convento de San Gildard (Nevers)',
        locationName: 'Nevers, Francia',
        lat: 46.9930,
        lng: 3.1569,
        yearOrPeriod: '1866 - 1879',
        title: 'Vida Religiosa e Incorruptibilidad de su Cuerpo',
        description: 'Ingresó a la congregación de las Hermanas de la Caridad de Nevers para desaparecer del ojo público.',
        whatDidHeDo: 'Soportó con heroica paciencia el asma y la tuberculosis ósea. Su cuerpo se conserva intacto e incorrupto hasta el día de hoy en la capilla de Nevers.',
        biblicalOrHistoricalQuote: '"No te prometo hacerte feliz en este mundo, sino en el otro" — La Virgen María a Bernadette',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'carlo-acutis',
    category: 'saints',
    title: 'Beato Carlo Acutis: El Ciberapóstol de la Eucaristía',
    subtitle: 'El joven millennial enamorado del Santísimo Sacramento y pionero de la evangelización digital',
    character: 'Beato Carlo Acutis (1991 - 2006)',
    summary: 'Acompaña el itinerario de fe de Carlo Acutis, el joven que usó la tecnología e Internet para catequizar, documentar los Milagros Eucarísticos y guiar a las nuevas generaciones a Cristo.',
    coverImage: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'carlo-milan',
        name: 'Milán (Parroquia de Santa María Segreta)',
        locationName: 'Milán, Lombardía, Italia',
        lat: 45.4668,
        lng: 9.1678,
        yearOrPeriod: '1991 - 2006',
        title: 'Misa Diaria, Rosario y Caridad con los Desamparados',
        description: 'Tras recibir su Primera Comunión a los 7 años, Carlo decidió no faltar un solo día a la Santa Misa. Compraba sacos de dormir para los indigentes de Milán con sus propios ahorros.',
        whatDidHeDo: 'Asistía diariamente a la Eucaristía, rezaba el Santo Rosario y usaba sus conocimientos en informática para crear sitios web católicos de evangelización.',
        biblicalOrHistoricalQuote: '"La Eucaristía es mi autopista al Cielo" — Beato Carlo Acutis',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'carlo-eucharistic-exhibition',
        name: 'Exposición Virtual de Milagros Eucarísticos',
        locationName: 'Difundida en miles de parroquias de los 5 continentes',
        lat: 41.9028,
        lng: 12.4964,
        yearOrPeriod: '2002 - 2006',
        title: 'Diseño del Catálogo Mundial de Milagros Eucarísticos',
        description: 'Durante 2 años Carlo investigó y diseñó con su computadora una exposición interactiva conteniendo más de 130 milagros eucarísticos reconocidos por la Iglesia.',
        whatDidHeDo: 'Creó el recurso digital más importante sobre la Presencia Real de Jesús en el Santísimo Sacramento, recorrido hoy por millones de fieles.',
        biblicalOrHistoricalQuote: '"Todos nacen como originales, pero muchos mueren como fotocopias" — Beato Carlo Acutis',
        imageUrl: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'carlo-assisi',
        name: 'Asís (Santuario de la Expoliación - Tumba de Carlo)',
        locationName: 'Asís, Ombría, Italia',
        lat: 43.0684,
        lng: 12.6133,
        yearOrPeriod: '2006 (Ofrenda de su vida) - Actualidad',
        title: 'Ofrenda por el Papa, la Iglesia e Incorruptibilidad',
        description: 'Diagnosticado con una leucemia fulminante, ofreció todos sus sufrimientos por el Santo Padre y la Santa Iglesia Católica.',
        whatDidHeDo: 'Falleció el 12 de octubre de 2006 con solo 15 años. Su cuerpo sepultado en el Santuario de la Expoliación de Asís es venerado por multitud de jóvenes de todo el mundo.',
        biblicalOrHistoricalQuote: '"Ofrezco todos los sufrimientos que tendré que padecer al Señor por el Papa y por la Iglesia" — Beato Carlo Acutis',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'saint-benedict',
    category: 'saints',
    title: 'San Benito de Nursia: Padre del Monacato Occidental',
    subtitle: 'Patrono de Europa, autor de la Santa Regla "Ora et Labora" y vencedor del mal',
    character: 'San Benito de Nursia (480 - 547)',
    summary: 'Explora los lugares sagrados donde San Benito sentó las bases de la civilización cristiana en Europa mediante la oración profunda, el trabajo santificado y la Cruz Eucarística.',
    coverImage: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'nursia-birth',
        name: 'Nursia (Basílica de San Benito)',
        locationName: 'Nursia, Ombría, Italia',
        lat: 42.7931,
        lng: 13.0933,
        yearOrPeriod: '480',
        title: 'Nacimiento junto a su hermana Santa Escolástica',
        description: 'Nació en una noble familia romana en Nursia en un período de decadencia del Imperio Romano.',
        whatDidHeDo: 'Abandonó los estudios mundanos en Roma al ver la corrupción de la ciudad para entregarse enteramente a la contemplación divina.',
        biblicalOrHistoricalQuote: '"Nada anteponer al Amor de Cristo" — Regla de San Benito',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'subiaco-cave',
        name: 'Subiaco (Sacro Speco - La Cueva de Benito)',
        locationName: 'Subiaco, Lazio, Italia',
        lat: 41.9256,
        lng: 13.0922,
        yearOrPeriod: '500 - 529',
        title: 'Vida Eremítica y Vencedor de Tentaciones',
        description: 'Vivió 3 años escondido en una cueva inaccesible en los cerros de Subiaco alimentado por el monje Román.',
        whatDidHeDo: 'Superó feroces tentaciones del enemigo arrojándose a un matorral de espinas y fundó 12 monasterios para los numerosos discípulos que acudieron a su santidad.',
        biblicalOrHistoricalQuote: '"Crux Sancta Sit Mihi Lux / Non Draco Sit Mihi Dux" (La Santa Cruz sea mi luz / No sea el dragón mi guía)',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'montecassino-abbey',
        name: 'Abadía de Montecassino',
        locationName: 'Montecassino, Frosinone, Italia',
        lat: 41.4903,
        lng: 13.8136,
        yearOrPeriod: '529 - 547',
        title: 'Redacción de la Santa Regla "Ora et Labora"',
        description: 'En la cumbre del Monte Cassino destruyó los templos paganos de Apolo y erigió la célebre Abadía Matriz de la Orden Benedictina.',
        whatDidHeDo: 'Escribió la "Regla Benedictina" que equilibró el trabajo manual, el estudio de las Sagradas Escrituras y la Liturgia de las Horas, reconstruyendo la cultura europea.',
        biblicalOrHistoricalQuote: '"Ora et Labora" (Raza y Trabaja)',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'teresa-los-andes',
    category: 'saints',
    title: 'Santa Teresa de los Andes: Primera Santa de Chile',
    subtitle: 'La joven carmelita chilena que incendió el mundo con su amor desbordante a Dios',
    character: 'Santa Teresa de los Andes (Juana Fernández Solar 1900 - 1920)',
    summary: 'Acompaña la vida de la primera santa chilena, desde su alegra infancia en Santiago y Chacabuco hasta su consagración íntima como Esposa de Cristo en el Carmelo de Los Andes.',
    coverImage: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'teresa-santiago',
        name: 'Santiago de Chile (Colegio del Sagrado Corazón)',
        locationName: 'Santiago de Chile',
        lat: -33.4489,
        lng: -70.6693,
        yearOrPeriod: '1900 - 1919',
        title: 'Infancia Alegre, Deportes y Encuentro con Jesús',
        description: 'Nació en Santiago de Chile. Destacaba por su alegría, su amor a la hípica, la música y su entrega total a los pobres de la hacienda familiar.',
        whatDidHeDo: 'Recibió a Jesús en la Eucaristía a los 10 años y sintió desde muy joven el fuego ardiente de la vocación contemplativa carmelitana.',
        biblicalOrHistoricalQuote: '"Dios es alegría infinita... Mi única aspiración es amar a Jesús con locura"',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'teresa-los-andes-carmel',
        name: 'Santuario de Auco / Los Andes (Monasterio del Espíritu Santo)',
        locationName: 'Rinconada / Los Andes, Valparaíso, Chile',
        lat: -32.8333,
        lng: -70.6000,
        yearOrPeriod: '1919 - 1920',
        title: 'Consagración Carmelita, Ofrenda de la Vida y Pascua',
        description: 'Ingresó el 7 de mayo de 1919 al modesto Monasterio del Espíritu Santo de Los Andes tomando el nombre de Teresa de Jesús.',
        whatDidHeDo: 'Redactó sus célebres Cartas y Diario Intimo donde plasmó su unión mística. Enfermó gravemente de tifus y profesó sus votos religiosos antes de partir al Cielo a los 19 años.',
        biblicalOrHistoricalQuote: '"Jesús es nuestra belleza, nuestra vida, nuestro Todo. Amar es entregarse del todo"',
        imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'padre-hurtado',
    category: 'saints',
    title: 'San Alberto Hurtado: Apóstol del Amor y de los Pobres',
    subtitle: 'Sacerdote jesuita chileno, fundador del Hogar de Cristo y defensor del trabajador',
    character: 'San Alberto Hurtado Cruchaga (1901 - 1952)',
    summary: 'Recorre los pasos del Apóstol chileno de los marginados, cuyo célebre camioneta verde y testimonio incansable transformó el corazón social y cristiano de todo un país.',
    coverImage: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb7?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'hurtado-santiago-law',
        name: 'Santiago de Chile (Colegio San Ignacio y Universidad)',
        locationName: 'Santiago de Chile',
        lat: -33.4442,
        lng: -70.6543,
        yearOrPeriod: '1901 - 1933',
        title: 'Formación como Abogado y Vocación Sacerdotal',
        description: 'Huerfano de padre a los 4 años, experimentó de cerca las dificultades económicas. Destacó como brillante estudiante de Derecho antes de ingresar a la Compañía de Jesús.',
        whatDidHeDo: 'Viajó a Bélgica y España para doctorarse en Pedagogía y Teología, regresando a Chile lleno de ardor apostólico para guiar a la juventud universitaria y obrera.',
        biblicalOrHistoricalQuote: '"¿Qué haría Cristo en mi lugar?" — San Alberto Hurtado',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'hurtado-hogar-cristo',
        name: 'Santuario del Padre Hurtado y Hogar de Cristo',
        locationName: 'Estación Central, Santiago de Chile',
        lat: -33.4569,
        lng: -70.6865,
        yearOrPeriod: '1944 - 1952',
        title: 'Fundación del Hogar de Cristo y la Camioneta Verde',
        description: 'Impactado al encontrar a un hombre tiritando de fiebre bajo el puente del río Mapocho en una noche de invierno, concibió una obra nacional de refugio y pan.',
        whatDidHeDo: 'Adquirió su legendaria camioneta verde con la que salía por las noches a rescatar niños huérfanos y ancianos de las calles, brindándoles hogar, educación y dignidad.',
        biblicalOrHistoricalQuote: '"El pobre es Cristo. Lo que hagáis al más pequeño de mis hermanos, a Mí me lo hicisteis"',
        imageUrl: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb7?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'hurtado-asich',
        name: 'Acción Sindical Chilena y Pascua del Santo',
        locationName: 'Santiago de Chile',
        lat: -33.4372,
        lng: -70.6506,
        yearOrPeriod: '1947 - 1952',
        title: 'Defensa de la Doctrina Social de la Iglesia y Testimonio Final',
        description: 'Fundó la ASICH para formar a los trabajadores a la luz del Magisterio de la Iglesia y difundió numerosos libros sobre la justicia social.',
        whatDidHeDo: 'Afectado de un cáncer páncreas doloroso, no cesó de repetir con gozo: "¡Contento, Señor, contento!". Falleció el 18 de agosto de 1952 en el Hospital del Salvador.',
        biblicalOrHistoricalQuote: '"Dar hasta que duela. ¡Contento, Señor, contento!" — San Alberto Hurtado',
        imageUrl: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'don-bosco',
    category: 'saints',
    title: 'San Juan Bosco (Don Bosco): Padre de la Juventud',
    subtitle: 'Fundador de los Salesianos y maestro del Sistema Preventivo de la Educación',
    character: 'San Juan Bosco (1815 - 1888)',
    summary: 'Acompaña la vida del gran apóstol de los jóvenes marginados de Turín, guía del Oratorio de Valdocco y padre espiritual de miles de muchachos en todo el mundo.',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'becchi-birth',
        name: 'Becchi (Castelnuovo Don Bosco)',
        locationName: 'Piamonte, Italia',
        lat: 45.0411,
        lng: 7.9625,
        yearOrPeriod: '1815 - 1831',
        title: 'El Sueño de los 9 Años y la Venerable Mamá Margarita',
        description: 'Nació en una modesta casa campesina. A los 9 años tuvo un sueño profético enviado por la Virgen María donde los fieros lobos se transformaban en mansos corderos.',
        whatDidHeDo: 'Aprendió juegos de magia, malabares y acrobacias para atraer a los muchachos del pueblo y rezar con ellos el Rosario antes de cada espectáculo.',
        biblicalOrHistoricalQuote: '"No con golpes, sino con la mansedumbre y con la caridad ganarás a estos tus amigos" — Revelación de María Auxiliadora a Don Bosco',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'valdocco-oratory',
        name: 'Turín (Barrio de Valdocco - Basílica María Auxiliadora)',
        locationName: 'Turín, Piamonte, Italia',
        lat: 45.0808,
        lng: 7.6811,
        yearOrPeriod: '1846 - 1888',
        title: 'El Oratorio Festivo, Talleres y la Familia Salesiana',
        description: 'En el barrio proletario de Valdocco acogió a cientos de jóvenes trabajadores y huérfanos que vagaban por las calles tras la Revolución Industrial.',
        whatDidHeDo: 'Creó el "Sistema Preventivo" (Razón, Religión y Amor), erigió escuelas y talleres de oficios, y fundó la Congregación Salesiana y las Hijas de María Auxiliadora (junto a Santa María Mazzarello).',
        biblicalOrHistoricalQuote: '"Para vosotros estudio, por vosotros trabajo, por vosotros vivo y por vosotros estoy dispuesto a dar la vida"',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'saint-peter',
    category: 'saints',
    title: 'San Pedro Apóstol: El Primer Papa',
    subtitle: 'Príncipe de los Apóstoles, Piedra Fundamental de la Iglesia y Mártir de Roma',
    character: 'San Pedro (Simón Pedro d. 64 - 67 d.C.)',
    summary: 'Sigue la trayectoria del pescador de Galilea llamado por Cristo a ser roca de la Iglesia, desde el Lago de Genesaret hasta su martirio crucificado cabeza abajo en la Colina del Vaticano.',
    coverImage: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'capernaum-home',
        name: 'Cafarnaúm (Casa de San Pedro)',
        locationName: 'Cafarnaúm, Mar de Galilea, Israel',
        lat: 32.8806,
        lng: 35.5750,
        yearOrPeriod: '28 - 30 d.C.',
        title: 'El Pescador de Hombres y Curación de la Suegra',
        description: 'Simón y su hermano Andrés pescaban en el lago de Galilea cuando Jesús caminó por la orilla y les dijo: "Seguidme y os haré pescadores de hombres".',
        whatDidHeDo: 'Acogió a Jesús en su casa de Cafarnaúm, centro de la predicación galilea donde Jesús sanó a la suegra de Pedro y perdonó los pecados del paralítico.',
        biblicalOrHistoricalQuote: '"Tú eres el Cristo, el Hijo del Dios vivo... Y yo te digo que tú eres Pedro, y sobre esta piedra edificaré mi Iglesia" (Mt 16, 16-18)',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'antioch-see',
        name: 'Antioquía (Catedral de San Pedro)',
        locationName: 'Antakya, Turquía',
        lat: 36.2066,
        lng: 36.1572,
        yearOrPeriod: '45 - 53 d.C.',
        title: 'Primera Sede Apostólica y el Nombre de "Cristianos"',
        description: 'Tras Pentecostés y la persecución en Jerusalén, Pedro viajó a Antioquía, una de las mayores metrópolis del mundo grecorromano.',
        whatDidHeDo: 'Fundó la Santa Sede de Antioquía siendo su primer obispo durante varios años antes de partir hacia la capital del Imperio Romano.',
        biblicalOrHistoricalQuote: '"Fue en Antioquía donde por primera vez los discípulos recibieron el nombre de cristianos" (Hch 11, 26)',
        imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'vatican-martyrdom',
        name: 'Roma (Basílica de San Pedro - Colina Vaticana)',
        locationName: 'Ciudad del Vaticano, Roma',
        lat: 41.9022,
        lng: 12.4539,
        yearOrPeriod: '64 - 67 d.C.',
        title: 'Martirio en la Colina Vaticana y Cimiento de los Papas',
        description: 'Durante la atroz persecución del emperador Nerón tras el incendio de Roma, Pedro fue arrestado.',
        whatDidHeDo: 'Solicitó ser crucificado cabeza abajo por no considerarse digno de morir del mismo modo que su Señor Jesús. Su tumba bajo el Altar Mayor es el centro de la Iglesia Católica.',
        biblicalOrHistoricalQuote: '"Señor, ¿a quién iremos? Tú tienes palabras de vida eterna" (Jn 6, 68)',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'saint-paul',
    category: 'saints',
    title: 'San Pablo de Tarso: El Apóstol de las Gentes',
    subtitle: 'De perseguidor de los cristianos a insigne misionero que llevó la Fe por todo el Mediterráneo',
    character: 'San Pablo (Saulo de Tarso 5 - 67 d.C.)',
    summary: 'Acompaña la milagrosa conversión de Saulo en el camino a Damasco y sus intrépidos viajes apostólicos por Grecia, Asia Menor y Roma.',
    coverImage: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'damascus-road',
        name: 'Camino a Damasco (Casa de Ananías)',
        locationName: 'Damasco, Siria',
        lat: 33.5138,
        lng: 36.2919,
        yearOrPeriod: '33 - 36 d.C.',
        title: 'Luz Celestial y Conversión del Perseguidor',
        description: 'Saulo, fariseo celoso que encarcelaba a los seguidores de Jesús, viajaba a Damasco cuando una resplandeciente luz del cielo lo derribó del caballo.',
        whatDidHeDo: 'Escuchó la voz de Cristo: "Saulo, Saulo, ¿por qué me persigues?". Tras tres días ciego, fue bautizado por Ananías en Damasco y comenzó a predicar con fervor.',
        biblicalOrHistoricalQuote: '"Ya no vivo yo, sino que es Cristo quien vive en mí" (Gal 2, 20)',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'athens-areopagus',
        name: 'Atenas (Areópago)',
        locationName: 'Atenas, Grecia',
        lat: 37.9723,
        lng: 23.7258,
        yearOrPeriod: '51 d.C.',
        title: 'Discurso sobre el Dios Desconocido',
        description: 'Durante su segundo viaje misionero llegó a la cuna de la filosofía griega.',
        whatDidHeDo: 'Predicó en el Areópago ante sabios y filósofos sobre "El Dios Desconocido" que resucitó de entre los muertos, convirtiendo al obispo Dionisio Areopagita.',
        biblicalOrHistoricalQuote: '"El Dios que hizo el mundo no habita en templos hechos por manos humanas. En Él vivimos, nos movemos y existimos" (Hch 17, 24-28)',
        imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'rome-tre-fontane',
        name: 'Roma (Abadía de Tre Fontane y San Pablo Extramuros)',
        locationName: 'Roma, Italia',
        lat: 41.8586,
        lng: 12.4797,
        yearOrPeriod: '67 d.C.',
        title: 'Decapitación y CARTA a Timoteo',
        description: 'Prisionero en Roma, escribió sus Epístolas pastorales a las iglesias.',
        whatDidHeDo: 'Fue decapitado con espada por ser ciudadano romano. Su sagrado cuerpo reposa en la majestuosa Basílica de San Pablo Extramuros.',
        biblicalOrHistoricalQuote: '"He peleado el buen combate, he alcanzado la meta, he conservado la fe" (2 Tim 4, 7)',
        imageUrl: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'martin-de-porres',
    category: 'saints',
    title: 'San Martín de Porres: El Santo de la Escoba',
    subtitle: 'El humilde hermano dominico limeno que unió perro, pericote y gato en un mismo plato',
    character: 'San Martín de Porres (1579 - 1639)',
    summary: 'Conoce al patrón de la justicia social y los enfermos de Lima, famoso por su bondad inagotable, bilocación y caridad milagrosa.',
    coverImage: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb7?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'lima-convent-st-dominic',
        name: 'Convento de Santo Domingo (Lima)',
        locationName: 'Lima, Perú',
        lat: -12.0441,
        lng: -77.0322,
        yearOrPeriod: '1594 - 1639',
        title: 'Servicio en la Enfermería y Escoba de Humildad',
        description: 'Hijo de un hidalgo español y una mujer afroperuana, ingresó al Convento de Santo Domingo de Lima como hermano donado encargándose de los oficios más humildes.',
        whatDidHeDo: 'Curó a miles de heridos y enfermos en la enfermería del convento, alimentó diariamente a más de 200 indigentes y logró que un perro, un gato y un ratón comieran pacíficamente juntos.',
        biblicalOrHistoricalQuote: '"Yo te curo y Dios te sana" — San Martín de Porres',
        imageUrl: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb7?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'teresa-de-avila',
    category: 'saints',
    title: 'Santa Teresa de Jesús (de Ávila): La Doctora del Misticismo',
    subtitle: 'Fundadora de las Carmelitas Descalzas y autora de "Las Moradas" y "El Camino de Perfección"',
    character: 'Santa Teresa de Jesús (1515 - 1582)',
    summary: 'Recorre la España del Siglo de Oro guiado por la intrépida andariega de Dios que reformó la Orden Carmelita con amor vivo e inteligencia santa.',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'avila-convent-joseph',
        name: 'Ávila (Convento de San José y Murallas)',
        locationName: 'Ávila, Castilla y León, España',
        lat: 40.6567,
        lng: -4.6989,
        yearOrPeriod: '1562',
        title: 'Fundación del Primer Carmelo Descalzo',
        description: 'Decidida a retornar a la primitiva regla de austeridad, oración continua y pobreza extrema, fundó el Convento de San José en Ávila.',
        whatDidHeDo: 'Inició la Reforma Carmelitana y fundó más de 17 conventos por toda España viajando en rudos carros de mulas.',
        biblicalOrHistoricalQuote: '"Nada te turbe, nada te espante, todo se pasa, Dios no se muda; la paciencia todo lo alcanza; quien a Dios tiene nada le falta: Solo Dios basta"',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'anthony-of-padua',
    category: 'saints',
    title: 'San Antonio de Padua: El Doctor Evangélico',
    subtitle: 'El gran franciscano portugués, predicador insigne y patrón de las cosas perdidas',
    character: 'San Antonio de Padua (Fernando de Bulhões 1195 - 1231)',
    summary: 'Descubre los milagros de la lengua incorrupta del santo predicador que hizo arrodillar a una mula ante la Eucaristía y habló a los peces.',
    coverImage: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'lisbon-birth',
        name: 'Lisboa (Iglesia de San Antonio)',
        locationName: 'Lisboa, Portugal',
        lat: 38.7097,
        lng: -9.1333,
        yearOrPeriod: '1195 - 1220',
        title: 'Nacimiento e Ingreso a la Orden Franciscana',
        description: 'Nació en Lisboa en una familia noble. Impactado por las reliquias de los primeros mártires franciscanos de Marruecos, ingresó a los Hermanos Menores.',
        whatDidHeDo: 'Viajó por Francia e Italia convirtiendo a miles con sus sermones bíblicos e inspirados milagros.',
        biblicalOrHistoricalQuote: '"Si predicas a Jesús, Él ablanda los corazones duros; si le invocas, dulcificas las tentaciones amargas"',
        imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'padua-basilica',
        name: 'Padua (Basílica del Santo)',
        locationName: 'Padua, Véneto, Italia',
        lat: 45.4014,
        lng: 11.8800,
        yearOrPeriod: '1231',
        title: 'Muerte y Veneración de la Lengua Incorrupta',
        description: 'Falleció a los 36 años en las afueras de Padua.',
        whatDidHeDo: 'Fue canonizado en menos de un año por el Papa Gregorio IX. Su lengua incorrupta se venera intacta en la imponente Basílica de Padua.',
        biblicalOrHistoricalQuote: '"El gran peligro del cristiano es no predicar con el ejemplo" — San Antonio',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'augustine-hippo',
    category: 'saints',
    title: 'San Agustín de Hipona: El Doctor de la Gracia',
    subtitle: 'El genio filósofo que halló la Verdad tras una juventud inquieta y las oraciones de Santa Mónica',
    character: 'San Agustín (354 - 430 d.C.)',
    summary: 'Acompaña la célebre conversión del autor de "Las Confesiones" y "La Ciudad de Dios", pilar de la teología y filosofía de la Cristiandad.',
    coverImage: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'milan-baptistery',
        name: 'Milán (Catedral y Bautisterio de San Ambrosio)',
        locationName: 'Milán, Italia',
        lat: 45.4642,
        lng: 9.1900,
        yearOrPeriod: '386 - 387 d.C.',
        title: 'La Voz "Tolle, Lege" y Bautismo por San Ambrosio',
        description: 'Buscando la verdad en Maniqueísmo y Filosofía, escuchó la voz de un niño en un jardín diciendo: "Tolle, Lege" (Toma y lee).',
        whatDidHeDo: 'Abre la Biblia en las cartas de San Pablo, se convierte instantáneamente y es bautizado por el gran San Ambrosio de Milán.',
        biblicalOrHistoricalQuote: '"Nos hiciste, Señor, para Ti, y nuestro corazón está inquieto hasta que descanse en Ti" — San Agustín',
        imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'juan-diego-guadalupe',
    category: 'saints',
    title: 'San Juan Diego y Nuestra Señora de Guadalupe',
    subtitle: 'El humilde indígena azteca mensajero de la Morenita del Tepeyac, Emperatriz de América',
    character: 'San Juan Diego Cuauhtlatoatzin (1474 - 1548)',
    summary: 'Vive el milagro de las rosas de Castilla y la tilma milagrosa estampada con la imagen de la Santísima Virgen María en la colina del Tepeyac.',
    coverImage: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1200&q=80',
    stops: [
      {
        id: 'tepeyac-hill',
        name: 'Basílica de Guadalupe (Cerro del Tepeyac)',
        locationName: 'Ciudad de México, México',
        lat: 19.4847,
        lng: -99.1175,
        yearOrPeriod: 'Diciembre de 1531',
        title: 'Aparición en el Tepeyac y el Milagro de la Tilma',
        description: 'La Virgen María se le apareció al indio Juan Diego llamándolo "Juanito, el más pequeño de mis hijos".',
        whatDidHeDo: 'Recogió rosas frescas en invierno en la cumbre del cerro y al desplegar su ayate o tilma ante el Obispo Juan de Zumárraga, apareció milagrosamente plasmada la imagen de la Virgen de Guadalupe.',
        biblicalOrHistoricalQuote: '"¿No estoy yo aquí que soy tu Madre? ¿No estás bajo mi sombra y resguardo?" — La Virgen de Guadalupe a San Juan Diego',
        imageUrl: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80'
      }
    ]
  }
];

export const CURRENT_LITURGICAL_DAY: LiturgicalDay = {
  dateString: '2026-07-24',
  dayName: 'Viernes de la XVI Semana del Tiempo Ordinario',
  season: 'Tiempo Ordinario',
  color: 'verde',
  saintOfDay: 'San Charbel Makhlouf / San Francisco Solano',
  saintTitle: 'Monje y Eremita Maronita / Misionero Apóstol de América',
  saintBiography: 'San Charbel (1828-1898) fue un monje sirio-maronita libanés célebre por su devoción al Santísimo Sacramento, su ayuno y los miles de milagros eucarísticos y curaciones obradas tras su muerte.',
  type: 'memorial',
  firstReading: {
    reference: 'Jeremías 3, 14-17',
    text: 'Convertíos, hijos apóstatas, oráculo del Señor, porque yo soy vuestro dueño; os tomaré, uno de cada ciudad, dos de cada clan, y os llevaré a Sión. Os daré pastores según mi corazón, que os apacienten con saber y prudencia.'
  },
  psalm: {
    reference: 'Salmo Jeremías 31, 10. 11-12ab. 13',
    response: 'El Señor nos guardará como un pastor a su rebaño.',
    text: 'Escuchad, naciones, la palabra del Señor, anunciadla en las islas remotas: El que dispersó a Israel lo reunirá, lo guardará como un pastor a su rebaño. Porque el Señor redimió a Jacob, lo rescató de una mano más fuerte.'
  },
  gospel: {
    reference: 'San Mateo 13, 18-23',
    text: 'En aquel tiempo, dijo Jesús a sus discípulos: «Escuchad vosotros la parábola del sembrador. A todo el que escucha la palabra del reino sin entenderla, viene el Maligno y le arrebata lo sembrado en su corazón. Éste es lo sembrado al borde del camino. Lo sembrado en terreno pedregoso es el que escucha la palabra y al momento la acoge con alegría; pero no tiene raíz en sí mismo, sino que es temporal... Pero lo sembrado en tierra buena es el que escucha la palabra y la entiende; ése da fruto y produce ciento, o sesenta, o treinta».'
  }
};

export const CATHOLIC_PRAYERS: Prayer[] = [
  {
    id: 'padrenuestro',
    category: 'basicas',
    title: {
      es: 'Padrenuestro (Oración del Señor)',
      en: 'Our Father (The Lord\'s Prayer)',
      la: 'Pater Noster',
      it: 'Padre Nostro',
      fr: 'Notre Père',
      pt: 'Pai Nosso'
    },
    text: {
      es: 'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.',
      en: 'Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.',
      la: 'Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.',
      it: 'Padre nostro che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà, come in cielo così in terra. Dacci oggi il nostro pane quotidiano, e rimetti a noi i nostri debiti come anche noi li rimettiamo ai nostri debitori, e non abbandonarci alla tentazione, ma liberaci dal male. Amen.',
      fr: 'Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd’hui notre pain de ce jour. Pardonne-nous nos offenses, comme nous pardonnons aussi à ceux qui nous ont offensés. Et ne nous laisse pas entrer en tentation, mais délivre-nous du Mal. Amen.',
      pt: 'Pai Nosso que estais no céu, santificado seja o Vosso nome, venha a nós o Vosso reino, seja feita a Vossa vontade assim na terra como no céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.'
    }
  },
  {
    id: 'avemaria',
    category: 'marianas',
    title: {
      es: 'Avemaría',
      en: 'Hail Mary',
      la: 'Ave Maria',
      it: 'Ave Maria',
      fr: 'Je vous salue Marie',
      pt: 'Ave Maria'
    },
    text: {
      es: 'Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.',
      en: 'Hail Mary, full of grace, the Lord is with thee. Blessed art thou amongst women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.',
      la: 'Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.',
      it: 'Ave, o Maria, piena di grazia, il Signore è con te. Tu sei benedetta tra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell\'ora della nostra morte. Amen.',
      fr: 'Je vous salue Marie, pleine de grâce; Le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l\'heure de notre mort. Amen.',
      pt: 'Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós pecadores, agora e na hora da nossa morte. Amém.'
    }
  },
  {
    id: 'gloria',
    category: 'basicas',
    title: {
      es: 'Gloria al Padre',
      en: 'Glory Be',
      la: 'Gloria Patri',
      it: 'Gloria al Padre',
      fr: 'Gloire au Père',
      pt: 'Glória ao Pai'
    },
    text: {
      es: 'Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.',
      en: 'Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.',
      la: 'Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.',
      it: 'Gloria al Padre e al Figlio e allo Spirito Santo. Come era nel principio, e ora e sempre nei secoli dei secoli. Amen.',
      fr: 'Gloire au Père, et au Fils, et au Saint-Esprit. Comme il était au commencement, maintenant et toujours, pour les siècles des siècles. Amen.',
      pt: 'Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre, pelos séculos dos séculos. Amém.'
    }
  },
  {
    id: 'sanmiguel',
    category: 'proteccion',
    title: {
      es: 'Oración a San Miguel Arcángel',
      en: 'Saint Michael Prayer',
      la: 'Oratio ad Sanctum Michael',
      it: 'Preghiera a San Michele Arcangelo',
      fr: 'Prière à Saint Michel Archange',
      pt: 'Oração a São Miguel Arcanjo'
    },
    text: {
      es: 'San Miguel Arcángel, defiéndenos en la pelea. Sé nuestro amparo contra la perversidad y las asechanzas del demonio. Reprímale Dios, pedimos suplicantes, y tú, Príncipe de la Milicia Celestial, arroja al infierno con el divino poder a Satanás y a los demás espíritus malignos que vagan por el mundo para la perdición de las almas. Amén.',
      en: 'Saint Michael the Archangel, defend us in battle. Be our protection against the wickedness and snares of the devil. May God rebuke him, we humbly pray; and do thou, O Prince of the Heavenly Host, by the power of God, cast into hell Satan and all evil spirits who prowl about the world seeking the ruin of souls. Amen.',
      la: 'Sancte Michael Archangele, defende nos in praelio; contra nequitiam et insidias diaboli esto praesidium. Imperet illi Deus, supplices deprecamur: tuque, Princeps militiae caelestis, Satanam aliosque spiritus malignos, qui ad perditionem animarum pervagantur in mundo, divina virtute in infernum detrude. Amen.',
      it: 'San Michele Arcangelo, difendici nella lotta; sii nostro aiuto contro la malvagità e le insidie del demonio. Gli comandi Dio, supplichevoli lo preghiamo: e tu, Principe della Milizia Celeste, con la potenza divina, incatena nell\'inferno Satana e gli altri spiriti maligni che si aggirano per il mondo a perdizione delle anime. Amen.',
      fr: 'Saint Michel Archange, défendez-nous dans le combat; soyez notre secours contre la malice et les embûches du démon. Que Dieu lui commande, nous l’en supplions. Et vous, Prince de la Milice Céleste, repoussez en enfer, par la force divine, Satan et les autres esprits mauvais qui rôdent dans le monde pour la perte des âmes. Amen.',
      pt: 'São Miguel Arcanjo, defendei-nos no combate. Sede o nosso refúgio contra as maldades e ciladas do demônio. Ordene-lhe Deus, instantemente o pedimos, e vós, príncipe da milícia celeste, pela virtude divina, precipitai no inferno a Satanás e a todos os espíritos malignos que vagam pelo mundo para perder as almas. Amém.'
    }
  }
];

export const ROSARY_MYSTERIES: Record<MysteryType, { name: string; days: string; decades: MysteryDecade[] }> = {
  gozosos: {
    name: 'Misterios Gozosos',
    days: 'Lunes y Sábados',
    decades: [
      {
        number: 1,
        title: 'La Anunciación del Ángel a la Santísima Virgen María',
        fruitOfMystery: 'Humildad',
        scriptureReference: 'San Lucas 1, 26-38',
        meditation: 'Contemplamos el momento en que el Arcángel Gabriel anuncia a la Virgen María que concebirá por obra del Espíritu Santo al Hijo del Altísimo.'
      },
      {
        number: 2,
        title: 'La Visitación de María a su prima Santa Isabel',
        fruitOfMystery: 'Caridad Fraterna',
        scriptureReference: 'San Lucas 1, 39-56',
        meditation: 'María parte presurosa a las montañas de Judea para servir a su prima Isabel, proclamando el gozoso himno del Magnificat.'
      },
      {
        number: 3,
        title: 'El Nacimiento de Nuestro Señor Jesucristo en Belén',
        fruitOfMystery: 'Pobreza de Espíritu',
        scriptureReference: 'San Lucas 2, 1-20',
        meditation: 'El Salvador del mundo nace en la pobreza de un pesebre. Los ángeles cantan ¡Gloria a Dios en el cielo!'
      },
      {
        number: 4,
        title: 'La Presentación del Niño Jesús en el Templo',
        fruitOfMystery: 'Obediencia y Pureza',
        scriptureReference: 'San Lucas 2, 22-40',
        meditation: 'María y José llevan a Jesús al Templo de Jerusalén. El anciano Simeón lo reconoce como la Luz de las naciones.'
      },
      {
        number: 5,
        title: 'El Niño Jesús hallado en el Templo entre los Doctores',
        fruitOfMystery: 'Búsqueda constante de Dios',
        scriptureReference: 'San Lucas 2, 41-52',
        meditation: 'Tras tres días de búsqueda angustiosa, la Virgen María y San José encuentran al Niño Jesús enseñando la sabiduría divina.'
      }
    ]
  },
  luminosos: {
    name: 'Misterios Luminosos',
    days: 'Jueves',
    decades: [
      {
        number: 1,
        title: 'El Bautismo de Jesús en el Río Jordán',
        fruitOfMystery: 'Gratitud por el Bautismo',
        scriptureReference: 'San Mateo 3, 13-17',
        meditation: 'Jesús entra en las aguas del Jordán. El Padre proclama su complacencia y el Espíritu Santo desciende como paloma.'
      },
      {
        number: 2,
        title: 'La Autorrevelación en las Bodas de Caná',
        fruitOfMystery: 'Confianza en la Intercesión de María',
        scriptureReference: 'San Juan 2, 1-11',
        meditation: 'Por intercesión de la Santísima Virgen, Jesús realiza su primer milagro transformando el agua en vino excelente.'
      },
      {
        number: 3,
        title: 'El Anuncio del Reino de Dios invitando a la Conversión',
        fruitOfMystery: 'Conversión de Corazón',
        scriptureReference: 'San Marcos 1, 14-15',
        meditation: 'Jesús predica la llegada del Reino y perdona las culpas de quienes se acercan con fe sincera.'
      },
      {
        number: 4,
        title: 'La Transfiguración del Señor en el Monte Tabor',
        fruitOfMystery: 'Deseo de Santidad',
        scriptureReference: 'San Mateo 17, 1-9',
        meditation: 'Jesús muestra su gloria divina a Pedro, Santiago y Juan para fortalecer su fe antes de la Pasión.'
      },
      {
        number: 5,
        title: 'La Institución de la Eucaristía en la Última Cena',
        fruitOfMystery: 'Devoción a la Sagrada Eucaristía',
        scriptureReference: 'San Mateo 26, 26-29',
        meditation: 'Jesús ofrece su Cuerpo y su Sangre bajo las especies de pan y vino como alimento de vida eterna.'
      }
    ]
  },
  dolorosos: {
    name: 'Misterios Dolorosos',
    days: 'Martes y Viernes',
    decades: [
      {
        number: 1,
        title: 'La Oración de Jesús en el Huerto de Getsemaní',
        fruitOfMystery: 'Contrición y Aceptación de la Voluntad Divina',
        scriptureReference: 'San Lucas 22, 39-46',
        meditation: 'En la agonía del huerto, Jesús suda gotas de sangre al asumir los pecados del mundo.'
      },
      {
        number: 2,
        title: 'La Flagelación de Nuestro Señor atado a la Columna',
        fruitOfMystery: 'Mortificación de los Sentidos',
        scriptureReference: 'San Juan 19, 1',
        meditation: 'Pilato ordena flagelar salvajemente al Inocente, quien ofrece sus heridas por la sanación de nuestras almas.'
      },
      {
        number: 3,
        title: 'La Coronación de Espinas',
        fruitOfMystery: 'Fortaleza contra la Vanidad',
        scriptureReference: 'San Mateo 27, 27-31',
        meditation: 'Los soldados romanos se burlan del Rey de Reyes colocándole una corona de espinas y un manto de púrpura.'
      },
      {
        number: 4,
        title: 'Jesús con la Cruz a cuestas camino del Calvario',
        fruitOfMystery: 'Paciencia en la Cruz',
        scriptureReference: 'San Juan 19, 16-17',
        meditation: 'Jesús carga con amor el madero de la Cruz por las calles de Jerusalén, encontrándose con su Madre acongojada.'
      },
      {
        number: 5,
        title: 'La Crucifixión y Muerte de Jesús en la Cruz',
        fruitOfMystery: 'Perdón y Salvación de las Almas',
        scriptureReference: 'San Lucas 23, 33-46',
        meditation: 'Clavado en la Cruz entre dos ladrones, Jesús nos entrega a María como Madre y encomienda su espíritu al Padre.'
      }
    ]
  },
  gloriosos: {
    name: 'Misterios Gloriosos',
    days: 'Miércoles y Domingos',
    decades: [
      {
        number: 1,
        title: 'La Triunfal Resurrección del Hijo de Dios',
        fruitOfMystery: 'Fe Viva',
        scriptureReference: 'San Marcos 16, 1-8',
        meditation: 'Jesús resucita victorioso de la tumba al tercer día, venciendo el pecado y la muerte eterna.'
      },
      {
        number: 2,
        title: 'La Ascensión de Jesús a los Cielos',
        fruitOfMystery: 'Esperanza del Cielo',
        scriptureReference: 'Hechos 1, 6-11',
        meditation: 'El Señor Jesús asciende a los cielos a la vista de los Apóstoles y se sienta a la derecha de Dios Padre.'
      },
      {
        number: 3,
        title: 'La Venida del Espíritu Santo sobre María y los Apóstoles',
        fruitOfMystery: 'Amor y Dones del Espíritu Santo',
        scriptureReference: 'Hechos 2, 1-13',
        meditation: 'En el Cenáculo, el Espíritu Santo desciende en forma de lenguas de fuego sobre la Iglesia naciente.'
      },
      {
        number: 4,
        title: 'La Asunción de la Virgen María en Cuerpo y Alma al Cielo',
        fruitOfMystery: 'Gracia de una Buena Muerte y Devoción Mariana',
        scriptureReference: 'Catecismo 966',
        meditation: 'Concluida su vida terrenal, la Madre de Dios es elevada en cuerpo y alma a las glorias celestiales.'
      },
      {
        number: 5,
        title: 'La Coronación de María como Reina de Cielos y Tierra',
        fruitOfMystery: 'Perseverancia Final',
        scriptureReference: 'Apocalipsis 12, 1',
        meditation: 'La Santísima Trinidad corona a la Virgen María como Reina de los Ángeles, de los Santos y del Universo.'
      }
    ]
  }
};

export const CATHOLIC_NEWS: CatholicNewsItem[] = [
  {
    id: 'news-1',
    title: 'El Santo Padre nombra nuevo año de Oración y Reflexión Eucarística',
    summary: 'Desde la Plaza de San Pedro, la Sede Apostólica exhorta a todas las diócesis del mundo a intensificar la Adoración Nocturna y el culto Eucarístico.',
    source: 'Vatican News',
    date: '24 Julio 2026',
    category: 'Vaticano',
    imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
    link: 'https://www.vaticannews.va'
  },
  {
    id: 'news-2',
    title: 'Avanza la causa de canonización de los mártires del siglo XXI',
    summary: 'La Congregación para las Causas de los Santos reconoció el martirio por odio a la fe de misioneros católicos en Medio Oriente y África.',
    source: 'ACI Prensa',
    date: '23 Julio 2026',
    category: 'Mundo Católico',
    imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80',
    link: 'https://www.aciprensa.com'
  },
  {
    id: 'news-3',
    title: 'El Santuario de la Virgen de Fátima recibe masiva peregrinación juvenil',
    summary: 'Más de 300,000 jóvenes se reunieron para el rezo del Santo Rosario por la paz de las familias y el florecimiento de vocaciones sacerdotales.',
    source: 'EWTN',
    date: '22 Julio 2026',
    category: 'Devociones',
    imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80',
    link: 'https://www.ewtnnoticias.com'
  }
];

export const SACRAMENTALS: Sacramental[] = [
  {
    id: 'agua-bendita',
    name: 'Agua Bendita',
    subtitle: 'Signo sagrado que nos recuerda la gracia de nuestro Santo Bautismo',
    meaning: 'Es el sacramental más usado en la Iglesia Católica. Representa la purificación espiritual, el perdón de los pecados veniales y la protección contra el enemigo.',
    properUse: 'Se usa al entrar al templo persignándose, al bendecir el hogar, objetos religiosos o en momentos de prueba y tentación.',
    history: 'Su uso se remonta a los primeros siglos del cristianismo (San Alejandro I, Papa en 105 d.C.) combinando agua y sal bendecida.',
    imageUrl: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'escapulario-carmen',
    name: 'Escapulario de la Virgen del Carmen',
    subtitle: 'Manto de protección maternal entregado a San Simón Stock en 1251',
    meaning: 'Signo de consagración a la Santísima Virgen María y vestido del alma que exige una vida de fidelidad a los Mandamientos.',
    properUse: 'Debe ser impuesto solemnemente por un sacerdote con la fórmula oficial de la Iglesia. Promesa sabatina de auxilio en la muerte.',
    history: 'Entregado por la Madre de Dios en Cambridge, Inglaterra, prometiendo gracia de perseverancia final a quienes lo lleven con devoción.',
    imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'medalla-san-benito',
    name: 'Medalla Crux Sancti Patris Benedicti',
    subtitle: 'Poderoso sacramental de la Iglesia contra los ataques del maligno',
    meaning: 'Contiene las siglas latinas de la célebre oración de exorcismo: "Vade Retro Satana, Nunquam Suade Mihi Vana" (¡Apártate Satanás!).',
    properUse: 'Llevarla sobre el pecho, colocarla en la entrada de las casas o rosarios tras recibir la bendición exorcística sacerdotal.',
    history: 'Aprobada por el Papa Benedicto XIV en 1742. La cruz grabada recuerda el triunfo absoluto de Jesucristo sobre el infierno.',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80'
  }
];

export const CURIOUS_FACTS: CuriousFact[] = [
  {
    id: 'fact-1',
    title: '¿Por qué la vestidura oficial del Papa es de Color Blanco?',
    category: 'Historia',
    fact: 'El uso habitual de la sotana blanca papal fue iniciado por San Pío V en el siglo XVI.',
    explanation: 'Antes del siglo XVI, los Papas vestían la púrpura o el rojo pontificio. Sin embargo, en 1566 fue elegido Papa San Pío V, un fraile dominico austero. Por fidelidad a su hábito dominico, continuó vistiendo de blanco. Los Papas posteriores mantuvieron esta vestidura blanca, que simboliza la pureza, la luz de Cristo y la inocencia del Vicario de Cristo.',
    sourceOrDoc: 'Historia de la Liturgia Papal & Biblioteca Apostólica Vaticana'
  },
  {
    id: 'fact-2',
    title: 'El Milagro Eucarístico de Lanciano (Siglo VIII)',
    category: 'Liturgia',
    fact: 'La Sagrada Hostia se transformó físicamente en Carne y el Vino en Sangre Humana real (Grupo AB).',
    explanation: 'En el año 750, en la iglesia de San Legonziano en Lanciano (Italia), un monje basilio dudó de la Presencia Real de Jesús en la Eucaristía. Durante las palabras de la Consagración, la Hostia se convirtió en un trozo de carne de miocardio corazón humano y el vino en sangre real. Exámenes científicos realizados en 1971 por la Universidad de Siena confirmaron que el tejido pertenece a corazón humano fresco tipo AB, idéntico al de la Sábana Santa de Turín.',
    sourceOrDoc: 'Informe Científico Prof. Odoardo Linoli (1971) & Catecismo 1374'
  },
  {
    id: 'fact-3',
    title: '¿Qué significan exactamente las siglas IHS en el arte católico?',
    category: 'Símbolos',
    fact: 'IHS proviene de las tres primeras letras del Nombre de Jesús en griego (ΙΗΣΟΥΣ).',
    explanation: 'Es un monograma del Santísimo Nombre de Jesús. En latín también fue adaptado popularmente por San Bernardino de Sena y San Ignacio de Loyola como "Iesus Hominum Salvator" (Jesús Salvador de los Hombres).',
    sourceOrDoc: 'Simbología Cristiana Primitiva'
  }
];

export const INITIAL_INTENTIONS: PrayerIntention[] = [
  {
    id: 'intent-1',
    authorUid: 'demo-uid-1',
    authorName: 'Hermana María de la Cruz',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    intentionText: 'Por la salud y pronta recuperación de mi madre en el hospital. Nos encomendamos a la intercesión de la Virgen de Guadalupe.',
    category: 'Salud',
    candlesLitCount: 42,
    litByUids: [],
    moderationStatus: 'approved',
    flaggedCount: 0,
    createdAt: 'Hace 2 horas'
  },
  {
    id: 'intent-2',
    authorUid: 'demo-uid-2',
    authorName: 'Carlos M. (Familia Católica)',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    intentionText: 'Por el descanso eterno de nuestro querido abuelo José. Que la luz perpetua brille para él.',
    category: 'Difuntos',
    candlesLitCount: 89,
    litByUids: [],
    moderationStatus: 'approved',
    flaggedCount: 0,
    createdAt: 'Hace 5 horas'
  },
  {
    id: 'intent-3',
    authorUid: 'demo-uid-3',
    authorName: 'Padre Juan Pablo',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    intentionText: 'Petición especial por el aumento de vocaciones al Sagrado Pincipado Sacerdotal y la vida consagrada en nuestras diócesis.',
    category: 'Vocaciones',
    candlesLitCount: 134,
    litByUids: [],
    moderationStatus: 'approved',
    flaggedCount: 0,
    createdAt: 'Ayer'
  }
];

export const MOCK_CONTACTS: FriendContact[] = [
  {
    id: 'c1',
    name: 'Lucía Fernández',
    phoneOrEmail: '+34 612 345 678',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    isCrucisUser: true,
    status: 'friend',
    recentIntention: 'Rezando el Rosario por la paz'
  },
  {
    id: 'c2',
    name: 'Mateo Rossi',
    phoneOrEmail: 'mateo.rossi@catolicos.org',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    isCrucisUser: true,
    status: 'friend',
    recentIntention: 'Vela encendida por su examen de grado'
  },
  {
    id: 'c3',
    name: 'Sofía Morales',
    phoneOrEmail: '+52 55 9876 5432',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    isCrucisUser: false,
    status: 'invite'
  }
];
