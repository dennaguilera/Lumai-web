/**
 * LUMAI — Catálogo de destinos y excursiones
 * ───────────────────────────────────────────
 * Fuente única de verdad para todo el catálogo.
 * Los precios NO están incluidos — se consultan por WhatsApp.
 * No inventar disponibilidad, precios ni condiciones no confirmadas.
 */

export type Locale = "pt-BR" | "es" | "en";
export type LocalizedString = Record<Locale, string>;
export type LocalizedStringArray = Record<Locale, string[]>;

export type Destination = {
  id: string;
  slug: string;
  name: LocalizedString;
  description: LocalizedString;
  coverImage: string;
  region: string;
};

export type ExcursionCategory =
  | "barco"
  | "buggy"
  | "quadriciclo"
  | "mergulho"
  | "lancha"
  | "jetski"
  | "surf"
  | "kayak"
  | "transfer"
  | "city-tour";

export type FormType =
  | "barco-compartilhado"
  | "lancha-privada"
  | "buggy-tradicional"
  | "buggy-arubinha"
  | "quadriciclo"
  | "mergulho"
  | "city-tour-cabo-frio"
  | "city-tour-buzios"
  | "rio";

export type Excursion = {
  id: string;
  slug: string;
  destinationId: string;
  category: ExcursionCategory;
  formType: FormType;
  name: LocalizedString;
  shortDescription: LocalizedString;
  description: LocalizedString;
  duration: LocalizedString;
  schedules: string[];
  capacity: LocalizedString | null;
  route: LocalizedStringArray;
  includes: LocalizedStringArray;
  notIncludes: LocalizedStringArray;
  requirements: LocalizedStringArray;
  restrictions: LocalizedStringArray;
  extras: LocalizedStringArray;
  languages: string[];
  weatherNote: LocalizedString | null;
  images: string[];
  coverImage: string;
  /** Precio no disponible — se consulta por WhatsApp */
  priceNote: LocalizedString;
  featured: boolean;
};

// ─────────────────────────────────────────────────────
// DESTINOS
// ─────────────────────────────────────────────────────

export const destinations: Destination[] = [
  {
    id: "arraial-do-cabo",
    slug: "arraial-do-cabo",
    name: {
      "pt-BR": "Arraial do Cabo",
      es: "Arraial do Cabo",
      en: "Arraial do Cabo",
    },
    description: {
      "pt-BR":
        "Conhecida como o 'Caribe brasileiro', Arraial do Cabo encanta com suas águas cristalinas e paisagens deslumbrantes.",
      es: "Conocida como el 'Caribe brasileño', Arraial do Cabo deslumbra con sus aguas cristalinas y paisajes impresionantes.",
      en: "Known as the 'Brazilian Caribbean', Arraial do Cabo captivates with its crystal-clear waters and breathtaking landscapes.",
    },
    coverImage: "/images/arraial-do-cabo/praia-do-farol.jpeg",
    region: "Região dos Lagos",
  },
  {
    id: "cabo-frio",
    slug: "cabo-frio",
    name: {
      "pt-BR": "Cabo Frio",
      es: "Cabo Frio",
      en: "Cabo Frio",
    },
    description: {
      "pt-BR":
        "Cabo Frio é famosa pelas suas dunas, lagoas e praias com águas esverdeadas. Um destino completo com história e natureza.",
      es: "Cabo Frio es famosa por sus dunas, lagunas y playas de aguas verdes. Un destino completo con historia y naturaleza.",
      en: "Cabo Frio is famous for its dunes, lagoons and green-water beaches. A complete destination with history and nature.",
    },
    coverImage: "/images/cabo-frio/praia-do-forte.png",
    region: "Região dos Lagos",
  },
  {
    id: "buzios",
    slug: "buzios",
    name: {
      "pt-BR": "Armação dos Búzios",
      es: "Armação dos Búzios",
      en: "Armação dos Búzios",
    },
    description: {
      "pt-BR":
        "Búzios é um paraíso com mais de 20 praias, vida noturna vibrante e charme internacional. O destino favorito de quem busca sofisticação e mar.",
      es: "Búzios es un paraíso con más de 20 playas, vida nocturna vibrante y encanto internacional. El destino favorito de quienes buscan sofisticación y mar.",
      en: "Búzios is a paradise with more than 20 beaches, vibrant nightlife and international charm. The favorite destination for those seeking sophistication and sea.",
    },
    coverImage: "/images/buzios/passeio-barco-2.jpeg",
    region: "Região dos Lagos",
  },
  {
    id: "rio-de-janeiro",
    slug: "rio-de-janeiro",
    name: {
      "pt-BR": "Rio de Janeiro",
      es: "Río de Janeiro",
      en: "Rio de Janeiro",
    },
    description: {
      "pt-BR":
        "A Cidade Maravilhosa com o Cristo Redentor, Pão de Açúcar e muito mais. Uma experiência inesquecível a poucos quilômetros da Região dos Lagos.",
      es: "La Ciudad Maravillosa con el Cristo Redentor, el Pan de Azúcar y mucho más. Una experiencia inolvidable a pocos kilómetros de la Região dos Lagos.",
      en: "The Marvelous City with Christ the Redeemer, Sugarloaf Mountain and much more. An unforgettable experience just a few kilometers from the Região dos Lagos.",
    },
    coverImage: "/images/rio-de-janeiro/cristo.jpg",
    region: "Rio de Janeiro",
  },
];

// ─────────────────────────────────────────────────────
// EXCURSIONES
// ─────────────────────────────────────────────────────

export const excursiones: Excursion[] = [
  // ── ARRAIAL DO CABO ──────────────────────────────

  {
    id: "arraial-quadriciclo",
    slug: "passeio-quadriciclo-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "quadriciclo",
    formType: "quadriciclo",
    name: {
      "pt-BR": "Passeio de Quadriciclo",
      es: "Paseo en Cuatriciclo",
      en: "ATV Quad Ride",
    },
    shortDescription: {
      "pt-BR": "Aventura off-road pelas dunas e trilhas de Arraial do Cabo.",
      es: "Aventura off-road por las dunas y senderos de Arraial do Cabo.",
      en: "Off-road adventure through the dunes and trails of Arraial do Cabo.",
    },
    description: {
      "pt-BR":
        "Explore Arraial do Cabo de uma forma única: a bordo de quadriciclos automáticos com guia acompanhante. O percurso passa por paisagens deslumbrantes, incluindo o deserto da Praia Grande, trilhas exclusivas e mirantes panorâmicos. Uma sessão de fotos pode ser combinada com o guia durante o passeio.",
      es: "Explorá Arraial do Cabo de una forma única: a bordo de cuatriciclos automáticos con guía acompañante. El recorrido pasa por paisajes deslumbrantes, incluyendo el desierto de Praia Grande, senderos exclusivos y miradores panorámicos. Una sesión de fotos puede coordinarse con el guía durante el paseo.",
      en: "Explore Arraial do Cabo in a unique way: aboard automatic ATVs with a guide. The route passes through stunning landscapes, including the Praia Grande desert, exclusive trails and panoramic viewpoints. A photo session can be arranged with the guide during the ride.",
    },
    duration: {
      "pt-BR": "Aproximadamente 2 horas",
      es: "Aproximadamente 2 horas",
      en: "Approximately 2 hours",
    },
    schedules: ["08:00", "10:00", "13:00", "15:30"],
    capacity: {
      "pt-BR": "Até 2 pessoas por quadriciclo",
      es: "Hasta 2 personas por cuatriciclo",
      en: "Up to 2 people per ATV",
    },
    route: {
      "pt-BR": ["Rebeche", "Estrada das Casuarinas", "Pedreira", "Trilha Nova", "Estrada das Salinas", "Pórtico", "Deserto da Praia Grande"],
      es: ["Rebeche", "Estrada das Casuarinas", "Pedreira", "Trilha Nova", "Estrada das Salinas", "Pórtico", "Desierto de Praia Grande"],
      en: ["Rebeche", "Estrada das Casuarinas", "Pedreira", "Trilha Nova", "Estrada das Salinas", "Pórtico", "Praia Grande Desert"],
    },
    includes: {
      "pt-BR": ["Quadriciclos automáticos", "Guia acompanhante", "Uso off-road"],
      es: ["Cuatriciclos automáticos", "Guía acompañante", "Uso off-road"],
      en: ["Automatic ATVs", "Accompanying guide", "Off-road use"],
    },
    notIncludes: {
      "pt-BR": ["Sessão de fotos (coordenar com o guia)", "Combustível extra"],
      es: ["Sesión de fotos (coordinar con el guía)", "Combustible extra"],
      en: ["Photo session (arrange with guide)", "Extra fuel"],
    },
    requirements: {
      "pt-BR": ["CNH obrigatória para conduzir", "Calçado fechado obrigatório"],
      es: ["Licencia de conducir obligatoria para conducir", "Calzado cerrado obligatorio"],
      en: ["Driver's license required to drive", "Closed-toe shoes required"],
    },
    restrictions: {
      "pt-BR": ["Crianças a partir de 10 anos como acompanhantes, conforme condições informadas pelo operador"],
      es: ["Niños desde los 10 años como acompañantes, según las condiciones informadas por el operador"],
      en: ["Children from 10 years old as passengers, as per operator's conditions"],
    },
    extras: {
      "pt-BR": ["Saída das 15:30 com opção de pôr do sol"],
      es: ["Salida de las 15:30 con opción de puesta de sol"],
      en: ["15:30 departure with sunset option"],
    },
    languages: ["pt-BR", "es"],
    weatherNote: null,
    images: ["/images/arraial-do-cabo/quadriciclo.png"],
    coverImage: "/images/arraial-do-cabo/quadriciclo.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
  },

  {
    id: "arraial-buggy-tradicional",
    slug: "passeio-buggy-tradicional-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "buggy",
    formType: "buggy-tradicional",
    name: {
      "pt-BR": "Passeio de Buggy Tradicional",
      es: "Paseo en Buggy Tradicional",
      en: "Traditional Buggy Ride",
    },
    shortDescription: {
      "pt-BR": "Os pontos mais icônicos de Arraial do Cabo a bordo de um buggy.",
      es: "Los puntos más icónicos de Arraial do Cabo a bordo de un buggy.",
      en: "The most iconic spots of Arraial do Cabo aboard a buggy.",
    },
    description: {
      "pt-BR":
        "Um passeio clássico pelos pontos mais bonitos de Arraial do Cabo. Visite mirantes com vistas deslumbrantes, a Lagoa Vermelha e as praias mais famosas da região, tudo a bordo de um buggy confortável com capacidade para até 4 pessoas.",
      es: "Un paseo clásico por los puntos más bonitos de Arraial do Cabo. Visitá miradores con vistas deslumbrantes, la Lagoa Vermelha y las playas más famosas de la región, todo a bordo de un buggy cómodo con capacidad para hasta 4 personas.",
      en: "A classic tour through the most beautiful spots of Arraial do Cabo. Visit viewpoints with stunning views, Lagoa Vermelha and the most famous beaches in the region, all aboard a comfortable buggy with capacity for up to 4 people.",
    },
    duration: {
      "pt-BR": "Aproximadamente 2 horas",
      es: "Aproximadamente 2 horas",
      en: "Approximately 2 hours",
    },
    schedules: ["08:00", "10:30", "13:00", "15:30"],
    capacity: {
      "pt-BR": "Até 4 pessoas por buggy",
      es: "Hasta 4 personas por buggy",
      en: "Up to 4 people per buggy",
    },
    route: {
      "pt-BR": ["Mirante da Prainha", "Deck das Tartarugas", "Ilha e Praia do Pontal", "Lagoa Vermelha", "Pórtico", "Praia Grande"],
      es: ["Mirante da Prainha", "Deck das Tartarugas", "Ilha e Praia do Pontal", "Lagoa Vermelha", "Pórtico", "Praia Grande"],
      en: ["Mirante da Prainha", "Deck das Tartarugas", "Ilha e Praia do Pontal", "Lagoa Vermelha", "Pórtico", "Praia Grande"],
    },
    includes: {
      "pt-BR": ["Buggy com motorista", "Guia"],
      es: ["Buggy con conductor", "Guía"],
      en: ["Buggy with driver", "Guide"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: { "pt-BR": [], es: [], en: [] },
    restrictions: { "pt-BR": [], es: [], en: [] },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es"],
    weatherNote: null,
    images: ["/images/arraial-do-cabo/buggy-tradicional.png"],
    coverImage: "/images/arraial-do-cabo/buggy-tradicional.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
  },

  {
    id: "arraial-buggy-arubinha",
    slug: "passeio-buggy-arubinha-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "buggy",
    formType: "buggy-arubinha",
    name: {
      "pt-BR": "Buggy até Arubinha",
      es: "Buggy hasta Arubinha",
      en: "Buggy to Arubinha",
    },
    shortDescription: {
      "pt-BR": "Passeio de buggy de 4 horas com parada longa na paradisíaca Ponta de Alcaíra.",
      es: "Paseo en buggy de 4 horas con parada larga en la paradisíaca Ponta de Alcaíra.",
      en: "4-hour buggy ride with extended stop at the paradise Ponta de Alcaíra.",
    },
    description: {
      "pt-BR":
        "Uma versão estendida do passeio de buggy que inclui paradas em praias exclusivas e culmina na Ponta de Alcaíra (Arubinha), um dos pontos mais belos de Arraial do Cabo. O transporte de busca pode ser organizado a partir da sua pousada — consulte as condições por WhatsApp.",
      es: "Una versión extendida del paseo en buggy que incluye paradas en playas exclusivas y culmina en la Ponta de Alcaíra (Arubinha), uno de los puntos más bellos de Arraial do Cabo. El transporte de recogida puede organizarse desde tu posada — consultá las condiciones por WhatsApp.",
      en: "An extended version of the buggy ride that includes stops at exclusive beaches and culminates at Ponta de Alcaíra (Arubinha), one of the most beautiful spots in Arraial do Cabo. Pickup transport can be arranged from your pousada — check conditions on WhatsApp.",
    },
    duration: {
      "pt-BR": "Aproximadamente 4 horas",
      es: "Aproximadamente 4 horas",
      en: "Approximately 4 hours",
    },
    schedules: ["08:30", "14:00"],
    capacity: null,
    route: {
      "pt-BR": [
        "Mirante da Prainha",
        "Pórtico",
        "Praia de Monte Alto (aprox. 30 min)",
        "Praia Grande / Figueira (aprox. 30 min)",
        "Ponta de Alcaíra / Arubinha (aprox. 60 min)",
      ],
      es: [
        "Mirante da Prainha",
        "Pórtico",
        "Praia de Monte Alto (aprox. 30 min)",
        "Praia Grande / Figueira (aprox. 30 min)",
        "Ponta de Alcaíra / Arubinha (aprox. 60 min)",
      ],
      en: [
        "Mirante da Prainha",
        "Pórtico",
        "Praia de Monte Alto (approx. 30 min)",
        "Praia Grande / Figueira (approx. 30 min)",
        "Ponta de Alcaíra / Arubinha (approx. 60 min)",
      ],
    },
    includes: {
      "pt-BR": ["Buggy com motorista", "Guia"],
      es: ["Buggy con conductor", "Guía"],
      en: ["Buggy with driver", "Guide"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: { "pt-BR": [], es: [], en: [] },
    restrictions: { "pt-BR": [], es: [], en: [] },
    extras: {
      "pt-BR": ["Busca na pousada (consultar disponibilidade e ponto de encontro por WhatsApp)"],
      es: ["Recogida en la posada (consultar disponibilidad y punto de encuentro por WhatsApp)"],
      en: ["Pickup at pousada (check availability and meeting point on WhatsApp)"],
    },
    languages: ["pt-BR", "es"],
    weatherNote: null,
    images: ["/images/arraial-do-cabo/buggy-arubinha.png", "/images/arraial-do-cabo/buggy-arubinha-2.jpeg"],
    coverImage: "/images/arraial-do-cabo/buggy-arubinha.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
  },

  {
    id: "arraial-passeio-barco",
    slug: "passeio-de-barco-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "barco",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Passeio de Barco",
      es: "Paseo en Barco",
      en: "Boat Trip",
    },
    shortDescription: {
      "pt-BR": "Navegue pelas águas cristalinas de Arraial do Cabo e descubra suas ilhas e grutas.",
      es: "Navegá por las aguas cristalinas de Arraial do Cabo y descubrí sus islas y grutas.",
      en: "Sail through the crystal-clear waters of Arraial do Cabo and discover its islands and grottoes.",
    },
    description: {
      "pt-BR":
        "Um dos passeios mais completos de Arraial do Cabo. A bordo de um barco equipado, você vai descobrir as praias mais belas da região, com parada na Ilha do Farol e na Praia do Forno para banho (conforme condições de operação). O passeio conta com atendimento bilíngue em português e espanhol.\n\nNota: Taxa de embarque municipal de R$ 15 por pessoa.",
      es: "Uno de los paseos más completos de Arraial do Cabo. A bordo de un barco equipado, descubrís las playas más bellas de la región, con parada en la Ilha do Farol y en la Praia do Forno para nadar (según condiciones de operación). El paseo cuenta con atención bilingüe en portugués y español.\n\nNota: Tasa de embarque municipal de R$ 15 por persona.",
      en: "One of the most complete tours in Arraial do Cabo. Aboard a fully equipped boat, you will discover the most beautiful beaches in the region, with a stop at Ilha do Farol and Praia do Forno for swimming (as per operating conditions). The tour features bilingual service in Portuguese and Spanish.\n\nNote: Municipal boarding fee of R$ 15 per person.",
    },
    duration: {
      "pt-BR": "Entre 4 e 5 horas",
      es: "Entre 4 y 5 horas",
      en: "Between 4 and 5 hours",
    },
    schedules: ["10:30"],
    capacity: {
      "pt-BR": "Capacidade máxima informada: 80 passageiros (não representa disponibilidade atual)",
      es: "Capacidad máxima informada: 80 pasajeros (no representa disponibilidad actual)",
      en: "Reported maximum capacity: 80 passengers (does not represent current availability)",
    },
    route: {
      "pt-BR": [
        "Prainhas do Pontal (panorâmica)",
        "Ilha do Farol (aprox. 40 min em terra)",
        "Praia do Forno (banho, conforme condições)",
        "Gruta Azul (panorâmica)",
        "Pedra do Gorila (panorâmica)",
        "Fenda de Nossa Senhora (panorâmica)",
        "Farol Novo (panorâmico)",
        "Enseada do Guriri (panorâmica)",
      ],
      es: [
        "Prainhas do Pontal (panorámica)",
        "Ilha do Farol (aprox. 40 min en tierra)",
        "Praia do Forno (baño, según condiciones)",
        "Gruta Azul (panorámica)",
        "Pedra do Gorila (panorámica)",
        "Fenda de Nossa Senhora (panorámica)",
        "Farol Novo (panorámica)",
        "Enseada do Guriri (panorámica)",
      ],
      en: [
        "Prainhas do Pontal (panoramic)",
        "Ilha do Farol (approx. 40 min ashore)",
        "Praia do Forno (swimming, as per conditions)",
        "Gruta Azul (panoramic)",
        "Pedra do Gorila (panoramic)",
        "Fenda de Nossa Senhora (panoramic)",
        "Farol Novo (panoramic)",
        "Enseada do Guriri (panoramic)",
      ],
    },
    includes: {
      "pt-BR": ["Água", "Wi-Fi a bordo", "Promoção 2x1 em caipirinha", "Banheiros", "Escorregador", "Fotógrafos a bordo", "Animador", "Coletes salva-vidas"],
      es: ["Agua", "Wi-Fi a bordo", "Promoción 2x1 en caipirinha", "Baños", "Tobogán", "Fotógrafos a bordo", "Animador", "Chalecos salvavidas"],
      en: ["Water", "On-board Wi-Fi", "2-for-1 caipirinha promotion", "Bathrooms", "Slide", "On-board photographers", "Entertainer", "Life jackets"],
    },
    notIncludes: {
      "pt-BR": ["Taxa de embarque (R$ 15 por pessoa)"],
      es: ["Tasa de embarque (R$ 15 por persona)"],
      en: ["Boarding fee (R$ 15 per person)"],
    },
    requirements: {
      "pt-BR": ["Apresentação 30 minutos antes da saída"],
      es: ["Presentación 30 minutos antes de la salida"],
      en: ["Check-in 30 minutes before departure"],
    },
    restrictions: {
      "pt-BR": ["As condições climáticas podem alterar as paradas do roteiro"],
      es: ["Las condiciones climáticas pueden modificar las paradas del recorrido"],
      en: ["Weather conditions may alter the itinerary stops"],
    },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "As paradas do roteiro podem ser alteradas por condições climáticas ou determinações da Marinha.",
      es: "Las paradas del recorrido pueden modificarse por condiciones climáticas o indicaciones de la Marina.",
      en: "Itinerary stops may be altered due to weather conditions or the Navy's directives.",
    },
    images: [
      "/images/arraial-do-cabo/passeio-barco.png",
      "/images/arraial-do-cabo/barco-aereo.png",
      "/images/arraial-do-cabo/passeio-barco-2.jpeg",
      "/images/arraial-do-cabo/passeio-barco-3.jpeg",
    ],
    coverImage: "/images/arraial-do-cabo/passeio-barco.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
  },

  {
    id: "arraial-mergulho",
    slug: "mergulho-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "mergulho",
    formType: "mergulho",
    name: {
      "pt-BR": "Batismo de Mergulho",
      es: "Bautismo de Buceo",
      en: "Discover Scuba Diving",
    },
    shortDescription: {
      "pt-BR": "Respire debaixo d'água pela primeira vez, com instrutor individual e programa PADI.",
      es: "Respirá bajo el agua por primera vez, con instructor individual y programa PADI.",
      en: "Breathe underwater for the first time, with a one-on-one instructor and the PADI program.",
    },
    description: {
      "pt-BR": "Viva sua primeira experiência de mergulho autônomo seguindo o programa PADI Discover Scuba Diving, feito para quem nunca mergulhou. Antes de entrar no mar você recebe orientação teórica e pratica as habilidades essenciais em águas rasas. Depois, explora o fundo do mar com acompanhamento individual de um profissional, entre peixes, corais, tartarugas e arraias.\n\nO ponto de mergulho (região da Ilha dos Porcos e arredores da Ilha do Farol) é definido no dia conforme as condições do mar.",
      es: "Viví tu primera experiencia de buceo autónomo con el programa PADI Discover Scuba Diving, pensado para quienes nunca bucearon. Antes de entrar al mar recibís orientación teórica y practicás las habilidades básicas en aguas poco profundas. Después explorás el fondo del mar con acompañamiento individual de un profesional, entre peces, corales, tortugas y rayas.\n\nEl punto de buceo (zona de Ilha dos Porcos y alrededores de Ilha do Farol) se define el mismo día según las condiciones del mar.",
      en: "Enjoy your first scuba experience with the PADI Discover Scuba Diving program, designed for people who have never dived. Before entering the sea you get a theory briefing and practice the basic skills in shallow water. Then you explore the seabed with a one-on-one professional, among fish, corals, turtles and rays.\n\nThe dive site (Ilha dos Porcos area and around Ilha do Farol) is chosen on the day based on sea conditions.",
    },
    duration: {
      "pt-BR": "Manhã inteira (30 a 40 min debaixo d'água)",
      es: "Mañana completa (30 a 40 min bajo el agua)",
      en: "Full morning (30 to 40 min underwater)",
    },
    schedules: ["08:00"],
    capacity: null,
    route: {
      "pt-BR": ["Check-in às 08:00 e embarque às 08:30", "Orientação teórica", "Adaptação e habilidades em águas rasas", "Exploração guiada (até 12 m de profundidade)"],
      es: ["Check-in a las 08:00 y embarque a las 08:30", "Orientación teórica", "Adaptación y habilidades en aguas poco profundas", "Exploración guiada (hasta 12 m de profundidad)"],
      en: ["Check-in at 08:00, boarding at 08:30", "Theory briefing", "Shallow-water skills practice", "Guided dive (up to 12 m deep)"],
    },
    includes: {
      "pt-BR": ["Equipamento completo e roupa de neoprene 5 mm", "Cilindro de ar e lastro", "Passeio de barco", "Acompanhamento individual", "Água e lanche a bordo", "Fotos e vídeos com GoPro (entrega em 48 a 72 h)", "Registro PADI Discover Scuba Diving"],
      es: ["Equipo completo y traje de neopreno de 5 mm", "Cilindro de aire y lastre", "Paseo en barco", "Acompañamiento individual", "Agua y refrigerio a bordo", "Fotos y videos con GoPro (entrega en 48 a 72 h)", "Registro PADI Discover Scuba Diving"],
      en: ["Full gear and 5 mm wetsuit", "Air tank and weights", "Boat trip", "One-on-one guidance", "Water and snack on board", "GoPro photos and videos (delivered in 48 to 72 h)", "PADI Discover Scuba Diving record"],
    },
    notIncludes: {
      "pt-BR": ["Taxa de embarque (R$ 10 por pessoa)", "Fotografia profissional (opcional)"],
      es: ["Tasa de embarque (R$ 10 por persona)", "Fotografía profesional (opcional)"],
      en: ["Boarding fee (R$ 10 per person)", "Professional photography (optional)"],
    },
    requirements: {
      "pt-BR": ["Sem experiência prévia", "Saber nadar não é obrigatório (avaliação individual)"],
      es: ["Sin experiencia previa", "Saber nadar no es obligatorio (evaluación individual)"],
      en: ["No previous experience", "Swimming not required (individual assessment)"],
    },
    restrictions: {
      "pt-BR": ["Sujeito à ficha de saúde: algumas condições podem exigir autorização médica"],
      es: ["Sujeto a la ficha de salud: algunas condiciones pueden requerir autorización médica"],
      en: ["Subject to a health form: some conditions may require medical clearance"],
    },
    extras: {
      "pt-BR": ["Para preparar o equipamento, informe: número do traje, peso aproximado (kg) e número do calçado"],
      es: ["Para preparar el equipo, indicá: talle de traje, peso aproximado (kg) y número de calzado"],
      en: ["To prepare the gear, tell us: wetsuit size, approximate weight (kg) and shoe size"],
    },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "A atividade está sujeita às condições do mar e do tempo, sempre priorizando a segurança.",
      es: "La actividad está sujeta a las condiciones del mar y del clima, siempre priorizando la seguridad.",
      en: "The activity depends on sea and weather conditions, always prioritizing safety.",
    },
    images: ["/images/arraial-do-cabo/mergulho.png", "/images/arraial-do-cabo/mergulho-extra.jpg", "/images/arraial-do-cabo/mergulho-extra-2.jpg", "/images/arraial-do-cabo/mergulho-extra-3.jpg"],
    coverImage: "/images/arraial-do-cabo/mergulho.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
  },

  {
    id: "arraial-snorkel-diver",
    slug: "snorkel-diver-santuario-tartarugas-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "mergulho",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Snorkel Diver | Santuário das Tartarugas",
      es: "Snorkel Diver | Santuario de las Tortugas",
      en: "Snorkel Diver | Turtle Sanctuary",
    },
    shortDescription: {
      "pt-BR": "Snorkel guiado com tartarugas na Enseada da Graçainha. Não precisa saber nadar.",
      es: "Snorkel guiado entre tortugas en la Enseada da Graçainha. No hace falta saber nadar.",
      en: "Guided snorkeling among turtles at Enseada da Graçainha. No swimming skills needed.",
    },
    description: {
      "pt-BR": "Uma experiência pensada para quem nunca mergulhou, não sabe nadar ou ainda não se sente seguro no mar. Você recebe orientação, equipamento completo e adaptação em águas rasas, e depois explora a Enseada da Graçainha, o nosso Santuário das Tartarugas, sempre acompanhado por uma equipe especializada.\n\nAs tartarugas vivem livres no seu ambiente natural: os encontros são frequentes, mas não podem ser garantidos.",
      es: "Una experiencia pensada para quienes nunca bucearon, no saben nadar o todavía no se sienten seguros en el mar. Recibís orientación, equipo completo y adaptación en aguas poco profundas, y después explorás la Enseada da Graçainha, nuestro Santuario de las Tortugas, siempre acompañado por un equipo especializado.\n\nLas tortugas viven libres en su ambiente natural: los encuentros son frecuentes, pero no pueden garantizarse.",
      en: "An experience designed for people who have never dived, can't swim or don't feel confident in the sea yet. You get guidance, full equipment and shallow-water practice, then explore Enseada da Graçainha, our Turtle Sanctuary, always with a specialized team.\n\nTurtles live freely in their natural habitat: sightings are frequent but cannot be guaranteed.",
    },
    duration: {
      "pt-BR": "Aproximadamente 2 horas (40 a 60 min no mar)",
      es: "Aproximadamente 2 horas (40 a 60 min en el mar)",
      en: "Approximately 2 hours (40 to 60 min in the sea)",
    },
    schedules: ["10:00", "14:00"],
    capacity: null,
    route: {
      "pt-BR": ["Check-in na agência da Prainha", "Caminhada de 5 a 10 min até a enseada", "Adaptação em águas rasas", "Exploração guiada na Enseada da Graçainha (1 a 5 m)"],
      es: ["Check-in en la agencia de Prainha", "Caminata de 5 a 10 min hasta la ensenada", "Adaptación en aguas poco profundas", "Exploración guiada en la Enseada da Graçainha (1 a 5 m)"],
      en: ["Check-in at the Prainha agency", "5 to 10 min walk to the cove", "Shallow-water practice", "Guided exploration at Enseada da Graçainha (1 to 5 m)"],
    },
    includes: {
      "pt-BR": ["Máscara e snorkel", "Nadadeiras", "Colete de flutuação", "Camiseta UV 50+", "Fotos e vídeos com GoPro (entrega em 48 a 72 h)"],
      es: ["Máscara y snorkel", "Aletas", "Chaleco de flotación", "Camiseta UV 50+", "Fotos y videos con GoPro (entrega en 48 a 72 h)"],
      en: ["Mask and snorkel", "Fins", "Flotation vest", "UV 50+ shirt", "GoPro photos and videos (delivered in 48 to 72 h)"],
    },
    notIncludes: {
      "pt-BR": ["Fotografia profissional (opcional)"],
      es: ["Fotografía profesional (opcional)"],
      en: ["Professional photography (optional)"],
    },
    requirements: {
      "pt-BR": ["Sem experiência prévia", "Saber nadar não é obrigatório (avaliação individual)"],
      es: ["Sin experiencia previa", "Saber nadar no es obligatorio (evaluación individual)"],
      en: ["No previous experience", "Swimming not required (individual assessment)"],
    },
    restrictions: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    extras: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    languages: ["pt-BR", "es", "en"],
    weatherNote: {
      "pt-BR": "A atividade está sujeita às condições do mar e do tempo, sempre priorizando a segurança.",
      es: "La actividad está sujeta a las condiciones del mar y del clima, siempre priorizando la seguridad.",
      en: "The activity depends on sea and weather conditions, always prioritizing safety.",
    },
    images: ["/images/arraial-do-cabo/snorkel-diver.jpg", "/images/arraial-do-cabo/snorkel-diver-2.jpg", "/images/arraial-do-cabo/snorkel-diver-3.jpeg", "/images/arraial-do-cabo/snorkel-diver-4.jpg"],
    coverImage: "/images/arraial-do-cabo/snorkel-diver.jpg",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
  },

  {
    id: "arraial-snorkel",
    slug: "snorkel-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "mergulho",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Snorkel em Arraial do Cabo",
      es: "Snorkel en Arraial do Cabo",
      en: "Snorkeling in Arraial do Cabo",
    },
    shortDescription: {
      "pt-BR": "Batismo de snorkel para toda a família, com acompanhamento o tempo todo.",
      es: "Bautismo de snorkel para toda la familia, con acompañamiento todo el tiempo.",
      en: "Snorkel intro for the whole family, with a guide at all times.",
    },
    description: {
      "pt-BR": "Descubra o mundo submarino de Arraial do Cabo como nunca. Não precisa de experiência: antes de entrar na água, ensinamos passo a passo a usar o equipamento e respirar com tranquilidade, com uma prática inicial em local calmo. Ideal para famílias, casais e amigos.",
      es: "Descubrí el mundo submarino de Arraial do Cabo como nunca antes. No necesitás experiencia: antes de entrar al agua te enseñamos paso a paso a usar el equipo y respirar con calma, con una práctica inicial en un lugar tranquilo. Ideal para familias, parejas y amigos.",
      en: "Discover Arraial do Cabo's underwater world like never before. No experience needed: before getting in the water we teach you step by step how to use the gear and breathe calmly, starting in a quiet spot. Ideal for families, couples and friends.",
    },
    duration: {
      "pt-BR": "1 hora e 30 minutos",
      es: "1 hora y 30 minutos",
      en: "1 hour 30 minutes",
    },
    schedules: [],
    capacity: null,
    route: {
      "pt-BR": ["Opção 1: Prainha (Canto Direito)", "Opção 2: Graçainha"],
      es: ["Opción 1: Prainha (Canto Derecho)", "Opción 2: Graçainha"],
      en: ["Option 1: Prainha (right corner)", "Option 2: Graçainha"],
    },
    includes: {
      "pt-BR": ["Equipamento de snorkel", "Instrução passo a passo", "Acompanhamento durante toda a atividade"],
      es: ["Equipo de snorkel", "Instrucción paso a paso", "Acompañamiento durante toda la actividad"],
      en: ["Snorkel gear", "Step-by-step instruction", "Guide throughout the activity"],
    },
    notIncludes: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    requirements: {
      "pt-BR": ["Sem experiência prévia"],
      es: ["Sin experiencia previa"],
      en: ["No previous experience"],
    },
    restrictions: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    extras: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "A atividade está sujeita às condições do mar e do tempo, sempre priorizando a segurança.",
      es: "La actividad está sujeta a las condiciones del mar y del clima, siempre priorizando la seguridad.",
      en: "The activity depends on sea and weather conditions, always prioritizing safety.",
    },
    images: ["/images/arraial-do-cabo/snorkel.png", "/images/arraial-do-cabo/snorkel-2.jpg", "/images/arraial-do-cabo/snorkel-3.jpg", "/images/arraial-do-cabo/snorkel-4.jpg", "/images/arraial-do-cabo/snorkel-5.jpg", "/images/arraial-do-cabo/snorkel-6.jpg"],
    coverImage: "/images/arraial-do-cabo/snorkel.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "arraial-kayak",
    slug: "passeio-de-caiaque-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "kayak",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Passeio de Caiaque",
      es: "Paseo en Kayak",
      en: "Kayak Tour",
    },
    shortDescription: {
      "pt-BR": "Reme por praias, grutas e formações naturais de Arraial do Cabo.",
      es: "Remá por playas, grutas y formaciones naturales de Arraial do Cabo.",
      en: "Paddle past Arraial do Cabo's beaches, grottoes and rock formations.",
    },
    description: {
      "pt-BR": "Explore as paisagens únicas de Arraial do Cabo a partir do mar e descubra cantinhos incríveis, praias e formações naturais. A saída é da Praia dos Anjos e você escolhe o roteiro.",
      es: "Explorá los paisajes únicos de Arraial do Cabo desde el mar y descubrí rincones increíbles, playas y formaciones naturales. La salida es desde Praia dos Anjos y vos elegís el recorrido.",
      en: "Explore Arraial do Cabo's unique scenery from the sea and discover amazing spots, beaches and rock formations. It departs from Praia dos Anjos and you choose the route.",
    },
    duration: {
      "pt-BR": "3 horas e 30 minutos",
      es: "3 horas y 30 minutos",
      en: "3 hours 30 minutes",
    },
    schedules: [],
    capacity: null,
    route: {
      "pt-BR": ["Ponto de encontro: Praia dos Anjos", "Canto da Baleia", "Condomínios Gregos", "Atalaia e Gruta do Amor", "Praia do Forno", "Ilha do Farol"],
      es: ["Punto de encuentro: Praia dos Anjos", "Canto da Baleia", "Condomínios Gregos", "Atalaia y Gruta do Amor", "Praia do Forno", "Ilha do Farol"],
      en: ["Meeting point: Praia dos Anjos", "Canto da Baleia", "Condomínios Gregos", "Atalaia and Gruta do Amor", "Praia do Forno", "Ilha do Farol"],
    },
    includes: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    notIncludes: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    requirements: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    restrictions: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    extras: {
      "pt-BR": ["Os destinos são opções de roteiro: combine o seu pelo WhatsApp"],
      es: ["Los destinos son opciones de recorrido: coordiná el tuyo por WhatsApp"],
      en: ["Destinations are route options: arrange yours on WhatsApp"],
    },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "A atividade está sujeita às condições do mar e do tempo, sempre priorizando a segurança.",
      es: "La actividad está sujeta a las condiciones del mar y del clima, siempre priorizando la seguridad.",
      en: "The activity depends on sea and weather conditions, always prioritizing safety.",
    },
    images: ["/images/arraial-do-cabo/kayak.png", "/images/arraial-do-cabo/kayak-2.jpg", "/images/arraial-do-cabo/kayak-3.jpg", "/images/arraial-do-cabo/kayak-4.jpg", "/images/arraial-do-cabo/kayak-5.jpg"],
    coverImage: "/images/arraial-do-cabo/kayak.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "arraial-surf",
    slug: "aulas-de-surf-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "surf",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Aulas de Surf em Arraial do Cabo",
      es: "Clases de Surf en Arraial do Cabo",
      en: "Surf Lessons in Arraial do Cabo",
    },
    shortDescription: {
      "pt-BR": "Aprenda a surfar na Praia Grande com instrutores e todo o material incluído.",
      es: "Aprendé a surfear en Praia Grande con instructores y todo el material incluido.",
      en: "Learn to surf at Praia Grande with instructors and all gear included.",
    },
    description: {
      "pt-BR": "Viva a experiência de surfar nas lindas praias de Arraial do Cabo. As aulas da Arraial Surf School combinam teoria e prática, sempre com acompanhamento de instrutores e adaptadas a quem está começando.",
      es: "Viví la experiencia de surfear en las hermosas playas de Arraial do Cabo. Las clases de Arraial Surf School combinan teoría y práctica, siempre con acompañamiento de instructores y adaptadas a quienes recién empiezan.",
      en: "Experience surfing on Arraial do Cabo's beautiful beaches. Arraial Surf School lessons combine theory and practice, always with instructors and adapted to beginners.",
    },
    duration: {
      "pt-BR": "Consulte pelo WhatsApp",
      es: "Consultá por WhatsApp",
      en: "Ask us on WhatsApp",
    },
    schedules: [],
    capacity: null,
    route: {
      "pt-BR": ["Praia Grande, Arraial do Cabo"],
      es: ["Praia Grande, Arraial do Cabo"],
      en: ["Praia Grande, Arraial do Cabo"],
    },
    includes: {
      "pt-BR": ["Todo o material", "Parte teórica e prática", "Acompanhamento de instrutores"],
      es: ["Todo el material", "Parte teórica y práctica", "Acompañamiento de instructores"],
      en: ["All equipment", "Theory and practice", "Instructor guidance"],
    },
    notIncludes: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    requirements: {
      "pt-BR": ["Sinal de 50% para confirmar a reserva"],
      es: ["Seña del 50% para confirmar la reserva"],
      en: ["50% deposit to confirm the booking"],
    },
    restrictions: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    extras: {
      "pt-BR": ["Aulas todos os dias, das 06:00 às 18:00, conforme disponibilidade e condições do mar"],
      es: ["Clases todos los días, de 06:00 a 18:00, según disponibilidad y condiciones del mar"],
      en: ["Lessons every day from 06:00 to 18:00, depending on availability and sea conditions"],
    },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "A atividade está sujeita às condições do mar e do tempo, sempre priorizando a segurança.",
      es: "La actividad está sujeta a las condiciones del mar y del clima, siempre priorizando la seguridad.",
      en: "The activity depends on sea and weather conditions, always prioritizing safety.",
    },
    images: ["/images/arraial-do-cabo/surf.png", "/images/arraial-do-cabo/surf-2.png", "/images/arraial-do-cabo/surf-3.png", "/images/arraial-do-cabo/surf-4.png", "/images/arraial-do-cabo/surf-5.png", "/images/arraial-do-cabo/surf-6.png"],
    coverImage: "/images/arraial-do-cabo/surf.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "arraial-barco-taxi",
    slug: "barco-taxi-praia-dos-anjos-arraial-do-cabo",
    destinationId: "arraial-do-cabo",
    category: "barco",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Barco Táxi Praia dos Anjos",
      es: "Barco Taxi Praia dos Anjos",
      en: "Water Taxi from Praia dos Anjos",
    },
    shortDescription: {
      "pt-BR": "Chegue pelo mar à Praia do Forno ou às Prainhas do Pontal do Atalaia.",
      es: "Llegá por mar a la Praia do Forno o a las Prainhas do Pontal do Atalaia.",
      en: "Reach Praia do Forno or Prainhas do Pontal do Atalaia by sea.",
    },
    description: {
      "pt-BR": "A forma mais prática de chegar a duas das praias mais lindas de Arraial do Cabo, sem fazer todo o caminho a pé nem enfrentar o acesso por estrada. Escolha o destino, embarque no píer da Praia dos Anjos e desça direto na praia.",
      es: "La forma más práctica de llegar a dos de las playas más lindas de Arraial do Cabo, sin hacer todo el camino a pie ni enfrentar el acceso por ruta. Elegís el destino, embarcás en el muelle de Praia dos Anjos y bajás directo en la playa.",
      en: "The easiest way to reach two of Arraial do Cabo's most beautiful beaches, without the long walk or the road access. Choose your destination, board at the Praia dos Anjos pier and get off right at the beach.",
    },
    duration: {
      "pt-BR": "Consulte pelo WhatsApp",
      es: "Consultá por WhatsApp",
      en: "Ask us on WhatsApp",
    },
    schedules: [],
    capacity: null,
    route: {
      "pt-BR": ["Embarque: píer da Praia dos Anjos", "Destino 1: Praia do Forno", "Destino 2: Prainhas do Pontal do Atalaia"],
      es: ["Embarque: muelle de Praia dos Anjos", "Destino 1: Praia do Forno", "Destino 2: Prainhas do Pontal do Atalaia"],
      en: ["Boarding: Praia dos Anjos pier", "Destination 1: Praia do Forno", "Destination 2: Prainhas do Pontal do Atalaia"],
    },
    includes: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    notIncludes: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    requirements: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    restrictions: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    extras: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "A atividade está sujeita às condições do mar e do tempo, sempre priorizando a segurança.",
      es: "La actividad está sujeta a las condiciones del mar y del clima, siempre priorizando la seguridad.",
      en: "The activity depends on sea and weather conditions, always prioritizing safety.",
    },
    images: ["/images/arraial-do-cabo/barco-taxi.png", "/images/arraial-do-cabo/barco-taxi-2.png", "/images/arraial-do-cabo/barco-taxi-3.jpeg", "/images/arraial-do-cabo/barco-taxi-4.png"],
    coverImage: "/images/arraial-do-cabo/barco-taxi.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  // ── CABO FRIO ────────────────────────────────────

  {
    id: "cabo-frio-lancha-privada",
    slug: "passeio-lancha-privada-cabo-frio",
    destinationId: "cabo-frio",
    category: "lancha",
    formType: "lancha-privada",
    name: {
      "pt-BR": "Passeio de Lancha Privada",
      es: "Paseo en Lancha Privada",
      en: "Private Speedboat Tour",
    },
    shortDescription: {
      "pt-BR": "Explore as ilhas de Cabo Frio em uma lancha privada para até 9 pessoas.",
      es: "Explorá las islas de Cabo Frio en una lancha privada para hasta 9 personas.",
      en: "Explore the islands of Cabo Frio on a private speedboat for up to 9 people.",
    },
    description: {
      "pt-BR":
        "Uma experiência exclusiva a bordo de uma lancha privada para até 9 pessoas, com saída a partir da marina de Cabo Frio. Escolha entre três roteiros diferentes e aproveite o dia no mar com total privacidade. A lancha conta com ducha de água doce, banheiro e churrasqueira a bordo.\n\nNota operacional: As lanchas partem de Cabo Frio. Para roteiros que incluem Arraial do Cabo, consulte as condições e saídas disponíveis com nossa equipe.",
      es: "Una experiencia exclusiva a bordo de una lancha privada para hasta 9 personas, con salida desde la marina de Cabo Frio. Elegí entre tres recorridos diferentes y disfrutá el día en el mar con total privacidad. La lancha cuenta con ducha de agua dulce, baño y parrilla a bordo.\n\nNota operativa: Las lanchas salen desde Cabo Frio. Para recorridos que incluyen Arraial do Cabo, consultá las condiciones y salidas disponibles con nuestro equipo.",
      en: "An exclusive experience aboard a private speedboat for up to 9 people, departing from Cabo Frio marina. Choose from three different itineraries and enjoy the day at sea in complete privacy. The boat features a freshwater shower, bathroom and on-board grill.\n\nOperational note: Boats depart from Cabo Frio. For itineraries that include Arraial do Cabo, please check conditions and available departures with our team.",
    },
    duration: {
      "pt-BR": "Aproximadamente 6 horas",
      es: "Aproximadamente 6 horas",
      en: "Approximately 6 hours",
    },
    schedules: [],
    capacity: {
      "pt-BR": "Até 9 pessoas",
      es: "Hasta 9 personas",
      en: "Up to 9 people",
    },
    route: {
      "pt-BR": [
        "Opção A — Ilha do Japonês: Saída da marina · Praia do Forte (parada para nadar) · Ilha do Japonês",
        "Opção B — Ilha do Papagaio: Ilha do Papagaio · Praia do Forte · Ilha do Japonês",
        "Opção C — Arraial do Cabo: Praia do Forte · Ilha do Farol · Pontal do Atalaia · Prainhas · Praia do Forno",
      ],
      es: [
        "Opción A — Ilha do Japonês: Salida de la marina · Praia do Forte (parada para nadar) · Ilha do Japonês",
        "Opción B — Ilha do Papagaio: Ilha do Papagaio · Praia do Forte · Ilha do Japonês",
        "Opción C — Arraial do Cabo: Praia do Forte · Ilha do Farol · Pontal do Atalaia · Prainhas · Praia do Forno",
      ],
      en: [
        "Option A — Ilha do Japonês: Marina departure · Praia do Forte (swimming stop) · Ilha do Japonês",
        "Option B — Ilha do Papagaio: Ilha do Papagaio · Praia do Forte · Ilha do Japonês",
        "Option C — Arraial do Cabo: Praia do Forte · Ilha do Farol · Pontal do Atalaia · Prainhas · Praia do Forno",
      ],
    },
    includes: {
      "pt-BR": ["Combustível", "Água", "Carvão", "Marinheiro", "Ducha de água doce a bordo", "Banheiro a bordo", "Churrasqueira a bordo"],
      es: ["Combustible", "Agua", "Carbón", "Marinero", "Ducha de agua dulce a bordo", "Baño a bordo", "Parrilla a bordo"],
      en: ["Fuel", "Water", "Charcoal", "Sailor", "Freshwater shower on board", "Bathroom on board", "Grill on board"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: { "pt-BR": [], es: [], en: [] },
    restrictions: {
      "pt-BR": ["Saídas realizadas a partir de Cabo Frio — verificar condições para roteiros até Arraial do Cabo"],
      es: ["Salidas desde Cabo Frio — verificar condiciones para recorridos hasta Arraial do Cabo"],
      en: ["Departures from Cabo Frio — verify conditions for itineraries to Arraial do Cabo"],
    },
    extras: {
      "pt-BR": ["Churrasco opcional na Ilha do Japonês (consulte condições)"],
      es: ["Parrillada opcional en Ilha do Japonês (consultá condiciones)"],
      en: ["Optional BBQ at Ilha do Japonês (check conditions)"],
    },
    languages: ["pt-BR", "es"],
    weatherNote: null,
    images: ["/images/cabo-frio/passeio-lancha.png", "/images/cabo-frio/passeio-lancha-2.jpeg"],
    coverImage: "/images/cabo-frio/passeio-lancha.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "cabo-frio-city-tour",
    slug: "city-tour-cabo-frio",
    destinationId: "cabo-frio",
    category: "city-tour",
    formType: "city-tour-cabo-frio",
    name: {
      "pt-BR": "City Tour Cabo Frio",
      es: "City Tour Cabo Frio",
      en: "Cabo Frio City Tour",
    },
    shortDescription: {
      "pt-BR": "Conheça os principais pontos de Cabo Frio saindo de Arraial do Cabo, com guia em espanhol e português.",
      es: "Conocé los principales puntos de Cabo Frio saliendo de Arraial do Cabo, con guía en español y portugués.",
      en: "Discover the main highlights of Cabo Frio departing from Arraial do Cabo, with a guide in Spanish and Portuguese.",
    },
    description: {
      "pt-BR":
        "Um city tour completo que combina natureza, história e cultura. Saindo de Arraial do Cabo às 08:30, você vai explorar as dunas, a Praia do Forte, o Forte São Mateus e os mirantes mais bonitos da região. O passeio inclui 20 fotos de cortesia e guia bilíngue.",
      es: "Un city tour completo que combina naturaleza, historia y cultura. Saliendo de Arraial do Cabo a las 08:30, explorás las dunas, la Praia do Forte, el Forte São Mateus y los miradores más bonitos de la región. El paseo incluye 20 fotos de cortesía y guía bilingüe.",
      en: "A complete city tour combining nature, history and culture. Departing from Arraial do Cabo at 08:30, you will explore the dunes, Praia do Forte, Forte São Mateus and the most beautiful viewpoints in the region. The tour includes 20 complimentary photos and a bilingual guide.",
    },
    duration: {
      "pt-BR": "Consulte duração pelo WhatsApp",
      es: "Consultá la duración por WhatsApp",
      en: "Check duration on WhatsApp",
    },
    schedules: ["08:30"],
    capacity: null,
    route: {
      "pt-BR": [
        "Praia do Foguete",
        "Praia do Forte e Dunas (panorâmica)",
        "Forte São Mateus (aprox. 30 min)",
        "Prainha do Forte",
        "Mirante do Arpoador",
        "Mirante Ilha do Japonês",
        "Bairro da Passagem (aprox. 30 min)",
        "Praia do Peró (aprox. 30 min)",
      ],
      es: [
        "Praia do Foguete",
        "Praia do Forte y Dunas (panorámica)",
        "Forte São Mateus (aprox. 30 min)",
        "Prainha do Forte",
        "Mirante do Arpoador",
        "Mirante Ilha do Japonês",
        "Bairro da Passagem (aprox. 30 min)",
        "Praia do Peró (aprox. 30 min)",
      ],
      en: [
        "Praia do Foguete",
        "Praia do Forte and Dunes (panoramic)",
        "Forte São Mateus (approx. 30 min)",
        "Prainha do Forte",
        "Mirante do Arpoador",
        "Mirante Ilha do Japonês",
        "Bairro da Passagem (approx. 30 min)",
        "Praia do Peró (approx. 30 min)",
      ],
    },
    includes: {
      "pt-BR": ["20 fotos de cortesia", "Guia bilíngue (espanhol e português)"],
      es: ["20 fotos de cortesía", "Guía bilingüe (español y portugués)"],
      en: ["20 complimentary photos", "Bilingual guide (Spanish and Portuguese)"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: {
      "pt-BR": ["Saída de Arraial do Cabo às 08:30 — busca na pousada sujeita a confirmação"],
      es: ["Salida de Arraial do Cabo a las 08:30 — recogida en la posada sujeta a confirmación"],
      en: ["Departure from Arraial do Cabo at 08:30 — pousada pickup subject to confirmation"],
    },
    restrictions: { "pt-BR": [], es: [], en: [] },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es"],
    weatherNote: null,
    images: ["/images/cabo-frio/city-tour.png", "/images/cabo-frio/city-tour-2.jpeg"],
    coverImage: "/images/cabo-frio/city-tour.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "cabo-frio-catamara",
    slug: "passeio-de-catamara-cabo-frio",
    destinationId: "cabo-frio",
    category: "barco",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Passeio de Catamarã",
      es: "Paseo en Catamarán",
      en: "Catamaran Trip",
    },
    shortDescription: {
      "pt-BR": "Navegue no catamarã mais charmoso de Cabo Frio, com toboágua, piscina infantil e bar a bordo.",
      es: "Navegá a bordo del catamarán más encantador de Cabo Frio, con tobogán, piscina infantil y bar a bordo.",
      en: "Sail aboard Cabo Frio's most charming catamaran, with a water slide, kids' pool and on-board bar.",
    },
    description: {
      "pt-BR":
        "Viva uma experiência incrível no catamarã mais charmoso de Cabo Frio, com paisagens deslumbrantes, diversão e conforto a bordo. O roteiro passa pela Ilha do Japonês, Ilha dos Papagaios e Forte São Mateus, com paradas para banho, além do Bairro da Passagem.\n\nNão é cobrada taxa de embarque.",
      es: "Viví una experiencia increíble a bordo del catamarán más encantador de Cabo Frio, con paisajes deslumbrantes, diversión y todo el confort a bordo. El recorrido pasa por la Ilha do Japonês, la Ilha dos Papagaios y el Forte São Mateus, con paradas para nadar, además del Bairro da Passagem.\n\nSin tasa de embarque.",
      en: "Enjoy an amazing experience aboard Cabo Frio's most charming catamaran, with stunning scenery, fun and comfort on board. The route passes Ilha do Japonês, Ilha dos Papagaios and Forte São Mateus, with swimming stops, plus the Passagem neighborhood.\n\nNo boarding fee.",
    },
    duration: {
      "pt-BR": "Aproximadamente 3 horas",
      es: "Aproximadamente 3 horas",
      en: "Approximately 3 hours",
    },
    schedules: ["11:00"],
    capacity: null,
    route: {
      "pt-BR": [
        "Embarque: Boulevard Canal",
        "Ilha do Japonês",
        "Ilha dos Papagaios (parada para banho)",
        "Forte São Mateus (parada para banho em frente à Praia do Forte)",
        "Bairro da Passagem",
      ],
      es: [
        "Embarque: Boulevard Canal",
        "Ilha do Japonês",
        "Ilha dos Papagaios (parada para nadar)",
        "Forte São Mateus (parada para nadar frente a la Praia do Forte)",
        "Bairro da Passagem",
      ],
      en: [
        "Boarding: Boulevard Canal",
        "Ilha do Japonês",
        "Ilha dos Papagaios (swimming stop)",
        "Forte São Mateus (swimming stop in front of Praia do Forte)",
        "Passagem neighborhood",
      ],
    },
    includes: {
      "pt-BR": ["Toboágua", "Piscina infantil", "Banheiros a bordo", "Tripulação especializada", "Sem taxa de embarque"],
      es: ["Tobogán acuático", "Piscina infantil", "Baños a bordo", "Tripulación especializada", "Sin tasa de embarque"],
      en: ["Water slide", "Kids' pool", "On-board bathrooms", "Specialized crew", "No boarding fee"],
    },
    notIncludes: {
      "pt-BR": ["Alimentos e bebidas (vendidos no bar e restaurante a bordo)"],
      es: ["Comida y bebidas (se venden en el bar y restaurante a bordo)"],
      en: ["Food and drinks (sold at the on-board bar and restaurant)"],
    },
    requirements: {
      "pt-BR": ["Check-in das 10:00 às 10:45"],
      es: ["Check-in de 10:00 a 10:45"],
      en: ["Check-in from 10:00 to 10:45"],
    },
    restrictions: {
      "pt-BR": ["Não é permitido embarcar com coolers, bolsas térmicas com alimentos e bebidas para consumo próprio nem itens de vidro"],
      es: ["No se permite embarcar con conservadoras, bolsos térmicos con comida o bebida para consumo propio ni objetos de vidrio"],
      en: ["Coolers, thermal bags with your own food and drinks, and glass items are not allowed on board"],
    },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "O roteiro pode ser alterado por condições climáticas ou determinações da Marinha.",
      es: "El recorrido puede modificarse por condiciones climáticas o indicaciones de la Marina.",
      en: "The itinerary may change due to weather conditions or Navy directives.",
    },
    images: [
      "/images/cabo-frio/catamaran.jpg",
      "/images/cabo-frio/catamaran-2.jpg",
      "/images/cabo-frio/catamaran-3.jpg",
      "/images/cabo-frio/catamaran-4.jpg",
      "/images/cabo-frio/catamaran-5.jpg",
      "/images/cabo-frio/catamaran-6.jpg",
      "/images/cabo-frio/catamaran-7.jpg",
      "/images/cabo-frio/catamaran-8.jpg",
    ],
    coverImage: "/images/cabo-frio/catamaran.jpg",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "cabo-frio-escuna",
    slug: "passeio-de-escuna-cabo-frio",
    destinationId: "cabo-frio",
    category: "barco",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Passeio de Escuna",
      es: "Paseo en Escuna",
      en: "Schooner Trip",
    },
    shortDescription: {
      "pt-BR": "As belezas naturais de Cabo Frio a bordo de uma escuna clássica, com paradas para banho.",
      es: "Las bellezas naturales de Cabo Frio a bordo de una escuna clásica, con paradas para nadar.",
      en: "Cabo Frio's natural beauty aboard a classic schooner, with swimming stops.",
    },
    description: {
      "pt-BR":
        "Conheça as belezas naturais de Cabo Frio a bordo da escuna mais clássica e charmosa da cidade, de uma empresa com mais de 20 anos de tradição em passeios turísticos. São duas paradas de cerca de 50 minutos para banho, na Ilha do Japonês e na Ilha dos Papagaios, onde é possível fazer snorkel entre peixes, tartarugas e estrelas-do-mar.\n\nTaxa de embarque inclusa.",
      es: "Descubrí las bellezas naturales de Cabo Frio a bordo de la escuna más clásica y encantadora de la ciudad, de una empresa con más de 20 años de trayectoria en paseos turísticos. Son dos paradas de unos 50 minutos para nadar, en la Ilha do Japonês y en la Ilha dos Papagaios, donde podés hacer snorkel entre peces, tortugas y estrellas de mar.\n\nTasa de embarque incluida.",
      en: "Discover Cabo Frio's natural beauty aboard the city's most classic and charming schooner, run by a company with over 20 years of experience in tourist trips. There are two swimming stops of about 50 minutes, at Ilha do Japonês and Ilha dos Papagaios, where you can snorkel among fish, turtles and starfish.\n\nBoarding fee included.",
    },
    duration: {
      "pt-BR": "Aproximadamente 3 horas",
      es: "Aproximadamente 3 horas",
      en: "Approximately 3 hours",
    },
    schedules: ["11:00"],
    capacity: null,
    route: {
      "pt-BR": [
        "Canal Itajuru",
        "Condomínio dos Artistas (Moringa)",
        "Passagem (1º polo de colonização da cidade)",
        "Ilha do Japonês (parada para banho, aprox. 50 min)",
        "Forte São Mateus",
        "Praia do Forte",
        "Farol da Lajinha (farol da Marinha)",
        "Praia Brava (naturismo)",
        "Ilha dos Papagaios (parada para banho, aprox. 50 min)",
      ],
      es: [
        "Canal Itajuru",
        "Condominio dos Artistas (Moringa)",
        "Passagem (primer polo de colonización de la ciudad)",
        "Ilha do Japonês (parada para nadar, aprox. 50 min)",
        "Forte São Mateus",
        "Praia do Forte",
        "Farol da Lajinha (faro de la Marina)",
        "Praia Brava (playa nudista)",
        "Ilha dos Papagaios (parada para nadar, aprox. 50 min)",
      ],
      en: [
        "Itajuru Canal",
        "Condomínio dos Artistas (Moringa)",
        "Passagem (the city's first settlement)",
        "Ilha do Japonês (swimming stop, approx. 50 min)",
        "Forte São Mateus",
        "Praia do Forte",
        "Farol da Lajinha (Navy lighthouse)",
        "Praia Brava (naturist beach)",
        "Ilha dos Papagaios (swimming stop, approx. 50 min)",
      ],
    },
    includes: {
      "pt-BR": ["Taxa de embarque"],
      es: ["Tasa de embarque"],
      en: ["Boarding fee"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: {
      "pt-BR": ["Embarque às 10:30"],
      es: ["Embarque a las 10:30"],
      en: ["Boarding at 10:30"],
    },
    restrictions: {
      "pt-BR": ["As paradas para banho são em enseadas abrigadas, sem desembarque nas praias"],
      es: ["Las paradas para nadar se hacen en ensenadas protegidas, sin desembarco en las playas"],
      en: ["Swimming stops are in sheltered coves, without going ashore"],
    },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "O roteiro pode ser alterado por condições climáticas ou determinações da Marinha.",
      es: "El recorrido puede modificarse por condiciones climáticas o indicaciones de la Marina.",
      en: "The itinerary may change due to weather conditions or Navy directives.",
    },
    images: [
      "/images/cabo-frio/escuna.jpeg",
      "/images/cabo-frio/escuna-2.jpeg",
      "/images/cabo-frio/escuna-3.jpeg",
    ],
    coverImage: "/images/cabo-frio/escuna.jpeg",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "cabo-frio-jetski",
    slug: "passeio-de-jetski-cabo-frio",
    destinationId: "cabo-frio",
    category: "jetski",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Passeio de Jet Ski",
      es: "Paseo en Jet Ski",
      en: "Jet Ski Ride",
    },
    shortDescription: {
      "pt-BR": "Adrenalina pelo mar de Cabo Frio até a Ilha do Japonês e a Praia do Forte.",
      es: "Adrenalina por el mar de Cabo Frio hasta la Ilha do Japonês y la Praia do Forte.",
      en: "An adrenaline ride across Cabo Frio's sea to Ilha do Japonês and Praia do Forte.",
    },
    description: {
      "pt-BR":
        "Sinta a adrenalina de percorrer o mar de Cabo Frio de jet ski e descubra suas ilhas e praias mais bonitas de uma perspectiva única. O passeio guiado passa pela Ilha do Japonês, Praia do Forte e Enseada da Carolina. Não é necessária habilitação no passeio guiado.\n\nTambém há outras opções, como pilotagem livre, pôr do sol e saídas mais longas: consulte pelo WhatsApp.",
      es: "Sentí la adrenalina de recorrer el mar de Cabo Frio en jet ski y descubrí sus islas y playas más lindas desde una perspectiva única. El paseo guiado pasa por la Ilha do Japonês, la Praia do Forte y la Enseada da Carolina. En el paseo guiado no hace falta licencia.\n\nTambién hay otras opciones, como pilotaje libre, atardecer y salidas más largas: consultalas por WhatsApp.",
      en: "Feel the adrenaline of riding across Cabo Frio's sea on a jet ski and discover its most beautiful islands and beaches from a unique perspective. The guided ride passes Ilha do Japonês, Praia do Forte and Enseada da Carolina. No license is needed for the guided ride.\n\nOther options such as free riding, sunset rides and longer trips are also available: ask us on WhatsApp.",
    },
    duration: {
      "pt-BR": "Aproximadamente 30 minutos (passeio guiado)",
      es: "Aproximadamente 30 minutos (paseo guiado)",
      en: "Approximately 30 minutes (guided ride)",
    },
    schedules: [],
    capacity: {
      "pt-BR": "Até 2 pessoas por jet ski",
      es: "Hasta 2 personas por jet ski",
      en: "Up to 2 people per jet ski",
    },
    route: {
      "pt-BR": ["Saída: Marina na Gamboa", "Ilha do Japonês", "Praia do Forte", "Enseada da Carolina"],
      es: ["Salida: marina en Gamboa", "Ilha do Japonês", "Praia do Forte", "Enseada da Carolina"],
      en: ["Departure: marina in Gamboa", "Ilha do Japonês", "Praia do Forte", "Enseada da Carolina"],
    },
    includes: {
      "pt-BR": ["Colete salva-vidas", "Briefing de segurança", "Acompanhamento da equipe no passeio guiado"],
      es: ["Chaleco salvavidas", "Charla de seguridad", "Acompañamiento del equipo en el paseo guiado"],
      en: ["Life jacket", "Safety briefing", "Team escort on the guided ride"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: {
      "pt-BR": ["Habilitação náutica (CHA) apenas para pilotagem sem instrutor"],
      es: ["Licencia náutica (CHA) solo para conducir sin instructor"],
      en: ["Nautical license (CHA) only for riding without an instructor"],
    },
    restrictions: {
      "pt-BR": ["Não é permitido pilotar sob efeito de álcool"],
      es: ["No se permite conducir bajo los efectos del alcohol"],
      en: ["Riding under the influence of alcohol is not allowed"],
    },
    extras: {
      "pt-BR": ["Outras opções: pilotagem livre, pôr do sol, meia diária, dia completo e Búzios (consultar)"],
      es: ["Otras opciones: pilotaje libre, atardecer, media jornada, día completo y Búzios (consultar)"],
      en: ["Other options: free riding, sunset, half day, full day and Búzios (ask us)"],
    },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "A saída pode ser suspensa ou reagendada conforme as condições do mar e do tempo, sempre priorizando a segurança.",
      es: "La salida puede suspenderse o reprogramarse según las condiciones del mar y del clima, siempre priorizando la seguridad.",
      en: "The ride may be suspended or rescheduled depending on sea and weather conditions, always prioritizing safety.",
    },
    images: [
      "/images/cabo-frio/jetski-2.jpg",
      "/images/cabo-frio/jetski.jpg",
      "/images/cabo-frio/jetski-3.jpg",
      "/images/cabo-frio/jetski-4.jpg",
      "/images/cabo-frio/jetski-5.jpeg",
      "/images/cabo-frio/jetski-6.jpeg",
      "/images/cabo-frio/jetski-7.jpeg",
    ],
    coverImage: "/images/cabo-frio/jetski-2.jpg",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "cabo-frio-surf",
    slug: "aulas-de-surf-cabo-frio",
    destinationId: "cabo-frio",
    category: "surf",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Aulas de Surf em Cabo Frio",
      es: "Clases de Surf en Cabo Frio",
      en: "Surf Lessons in Cabo Frio",
    },
    shortDescription: {
      "pt-BR": "Aprenda a surfar na Praia do Forte com instrutores, em aula individual ou em grupo.",
      es: "Aprendé a surfear en Praia do Forte con instructores, en clase individual o grupal.",
      en: "Learn to surf at Praia do Forte with instructors, in private or group lessons.",
    },
    description: {
      "pt-BR": "Descubra o surf em uma das praias mais bonitas de Cabo Frio. Aprenda a surfar e curta o mar na Praia do Forte, sempre acompanhado por instrutores. Aulas individuais ou em grupo.",
      es: "Descubrí el surf en una de las playas más lindas de Cabo Frio. Aprendé a surfear y disfrutá del mar en Praia do Forte, siempre acompañado por instructores. Clases individuales o grupales.",
      en: "Discover surfing on one of Cabo Frio's most beautiful beaches. Learn to surf and enjoy the sea at Praia do Forte, always with instructors. Private or group lessons.",
    },
    duration: {
      "pt-BR": "Consulte pelo WhatsApp",
      es: "Consultá por WhatsApp",
      en: "Ask us on WhatsApp",
    },
    schedules: [],
    capacity: null,
    route: {
      "pt-BR": ["Praia do Forte, Cabo Frio"],
      es: ["Praia do Forte, Cabo Frio"],
      en: ["Praia do Forte, Cabo Frio"],
    },
    includes: {
      "pt-BR": ["Acompanhamento de instrutores", "Aulas individuais ou em grupo"],
      es: ["Acompañamiento de instructores", "Clases individuales o grupales"],
      en: ["Instructor guidance", "Private or group lessons"],
    },
    notIncludes: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    requirements: {
      "pt-BR": ["Sinal de 50% para confirmar a reserva; o restante é pago no dia"],
      es: ["Seña del 50% para confirmar la reserva; el resto se paga el día de la clase"],
      en: ["50% deposit to confirm; the rest is paid on the day"],
    },
    restrictions: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    extras: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "A atividade está sujeita às condições do mar e do tempo, sempre priorizando a segurança.",
      es: "La actividad está sujeta a las condiciones del mar y del clima, siempre priorizando la seguridad.",
      en: "The activity depends on sea and weather conditions, always prioritizing safety.",
    },
    images: ["/images/cabo-frio/surf.png", "/images/cabo-frio/surf-2.jpg", "/images/cabo-frio/surf-3.jpg", "/images/cabo-frio/surf-4.jpg", "/images/cabo-frio/surf-5.jpg", "/images/cabo-frio/surf-6.jpg"],
    coverImage: "/images/cabo-frio/surf.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  // ── BÚZIOS ───────────────────────────────────────

  {
    id: "buzios-passeio-barco",
    slug: "passeio-barco-buzios",
    destinationId: "buzios",
    category: "barco",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Passeio de Barco em Búzios",
      es: "Paseo en Barco en Búzios",
      en: "Boat Trip in Búzios",
    },
    shortDescription: {
      "pt-BR": "Navegue por 12 praias e 3 ilhas de Búzios em um passeio compartilhado inesquecível.",
      es: "Navegá por 12 playas y 3 islas de Búzios en un paseo compartido inolvidable.",
      en: "Sail through 12 beaches and 3 islands of Búzios on an unforgettable shared boat trip.",
    },
    description: {
      "pt-BR":
        "Um passeio de 3 horas que percorre 12 praias e 3 ilhas do arquipélago de Búzios. Com saída às 12:30, o barco faz três paradas de aproximadamente 20 minutos cada. A bordo há coletes salva-vidas, flutuadores e música. Não é permitido levar conservadoras, mas bolsas térmicas são aceitas. O passeio é compartilhado — não há desembarque nas praias.",
      es: "Un paseo de 3 horas que recorre 12 playas y 3 islas del archipiélago de Búzios. Con salida a las 12:30, el barco hace tres paradas de aproximadamente 20 minutos cada una. A bordo hay chalecos salvavidas, flotadores y música. No se permiten conservadoras, pero sí bolsas térmicas. El paseo es compartido — no se desembarca en las playas.",
      en: "A 3-hour trip covering 12 beaches and 3 islands of the Búzios archipelago. Departing at 12:30, the boat makes three stops of approximately 20 minutes each. On board there are life jackets, floats and music. Cooler boxes are not permitted, but thermal bags are allowed. The trip is shared — no disembarkation at the beaches.",
    },
    duration: {
      "pt-BR": "Aproximadamente 3 horas",
      es: "Aproximadamente 3 horas",
      en: "Approximately 3 hours",
    },
    schedules: ["12:30"],
    capacity: null,
    route: {
      "pt-BR": [
        "12 praias e 3 ilhas (roteiro completo)",
        "Parada: João Fernandes",
        "Parada: Ilha Feia",
        "Parada: Praia da Tartaruga",
      ],
      es: [
        "12 playas y 3 islas (recorrido completo)",
        "Parada: João Fernandes",
        "Parada: Ilha Feia",
        "Parada: Praia da Tartaruga",
      ],
      en: [
        "12 beaches and 3 islands (full itinerary)",
        "Stop: João Fernandes",
        "Stop: Ilha Feia",
        "Stop: Praia da Tartaruga",
      ],
    },
    includes: {
      "pt-BR": ["Coletes salva-vidas", "Flutuadores", "Música a bordo"],
      es: ["Chalecos salvavidas", "Flotadores", "Música a bordo"],
      en: ["Life jackets", "Floats", "On-board music"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: { "pt-BR": [], es: [], en: [] },
    restrictions: {
      "pt-BR": ["Não é permitido levar conservadoras", "Bolsas térmicas são aceitas", "Não há desembarque nas praias"],
      es: ["No se permiten conservadoras", "Se permiten bolsas térmicas", "No se desembarca en las playas"],
      en: ["Cooler boxes not permitted", "Thermal bags allowed", "No beach disembarkation"],
    },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "O roteiro pode ser alterado por condições do mar e do vento.",
      es: "El recorrido puede modificarse por condiciones del mar y el viento.",
      en: "The itinerary may be altered due to sea and wind conditions.",
    },
    images: ["/images/buzios/passeio-barco.png", "/images/buzios/passeio-barco-2.jpeg"],
    coverImage: "/images/buzios/passeio-barco.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
  },

  {
    id: "buzios-lancha-privada",
    slug: "passeio-lancha-privada-buzios",
    destinationId: "buzios",
    category: "lancha",
    formType: "lancha-privada",
    name: {
      "pt-BR": "Passeio de Lancha Privada em Búzios",
      es: "Paseo en Lancha Privada en Búzios",
      en: "Private Speedboat in Búzios",
    },
    shortDescription: {
      "pt-BR": "Explore as praias mais bonitas de Búzios com toda a privacidade de uma lancha particular.",
      es: "Explorá las playas más bonitas de Búzios con toda la privacidad de una lancha particular.",
      en: "Explore the most beautiful beaches of Búzios in complete privacy aboard a private speedboat.",
    },
    description: {
      "pt-BR":
        "Um passeio privado de 4 horas pelas praias e pontos mais bonitos de Búzios. Com atendimento em português e espanhol, o roteiro pode variar conforme as condições do mar e do vento. Consulte capacidade, equipamentos incluídos e ponto de saída pelo WhatsApp.",
      es: "Un paseo privado de 4 horas por las playas y puntos más bonitos de Búzios. Con atención en portugués y español, el recorrido puede variar según las condiciones del mar y el viento. Consultá capacidad, equipamiento incluido y punto de salida por WhatsApp.",
      en: "A 4-hour private tour through the most beautiful beaches and spots of Búzios. With service in Portuguese and Spanish, the itinerary may vary depending on sea and wind conditions. Check capacity, included equipment and departure point on WhatsApp.",
    },
    duration: {
      "pt-BR": "Aproximadamente 4 horas",
      es: "Aproximadamente 4 horas",
      en: "Approximately 4 hours",
    },
    schedules: [],
    capacity: null,
    route: {
      "pt-BR": [
        "Armação e Ossos",
        "Azeda e Azedinha",
        "João Fernandes e João Fernandinho",
        "Ilha Feia",
        "Praia da Tartaruga",
      ],
      es: [
        "Armação y Ossos",
        "Azeda y Azedinha",
        "João Fernandes y João Fernandinho",
        "Ilha Feia",
        "Praia da Tartaruga",
      ],
      en: [
        "Armação and Ossos",
        "Azeda and Azedinha",
        "João Fernandes and João Fernandinho",
        "Ilha Feia",
        "Praia da Tartaruga",
      ],
    },
    includes: { "pt-BR": [], es: [], en: [] },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: { "pt-BR": [], es: [], en: [] },
    restrictions: {
      "pt-BR": ["O roteiro pode ser alterado por condições do mar e do vento"],
      es: ["El recorrido puede modificarse por condiciones del mar y el viento"],
      en: ["Itinerary may change due to sea and wind conditions"],
    },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "O roteiro pode ser alterado por condições do mar e do vento.",
      es: "El recorrido puede modificarse por condiciones del mar y el viento.",
      en: "The itinerary may be altered due to sea and wind conditions.",
    },
    images: ["/images/buzios/passeio-lancha.png", "/images/buzios/passeio-lancha-2.jpeg"],
    coverImage: "/images/buzios/passeio-lancha.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "buzios-city-tour",
    slug: "city-tour-arraial-buzios-dia-completo",
    destinationId: "buzios",
    category: "city-tour",
    formType: "city-tour-buzios",
    name: {
      "pt-BR": "City Tour Privado Arraial → Búzios (Dia Completo)",
      es: "City Tour Privado Arraial → Búzios (Día Completo)",
      en: "Private City Tour Arraial → Búzios (Full Day)",
    },
    shortDescription: {
      "pt-BR": "Um dia completo explorando Cabo Frio e Búzios, com passeio de barco e almoço incluído.",
      es: "Un día completo explorando Cabo Frio y Búzios, con paseo en barco y almuerzo incluido.",
      en: "A full day exploring Cabo Frio and Búzios, with a boat trip and lunch included.",
    },
    description: {
      "pt-BR":
        "O tour mais completo da região: um dia inteiro saindo de Arraial do Cabo às 08:30, explorando os principais pontos de Cabo Frio e terminando em Búzios com passeio de barco de aproximadamente 3h30 e almoço com 5 opções informadas. O horário do passeio de barco será coordenado com o operador para garantir compatibilidade com o itinerário. Consulte as opções de almoço e condições de recogida por WhatsApp.",
      es: "El tour más completo de la región: un día entero saliendo de Arraial do Cabo a las 08:30, explorando los principales puntos de Cabo Frio y terminando en Búzios con paseo en barco de aproximadamente 3h30 y almuerzo con 5 opciones informadas. El horario del paseo en barco se coordinará con el operador para garantizar compatibilidad con el itinerario. Consultá las opciones de almuerzo y condiciones de recogida por WhatsApp.",
      en: "The most complete tour in the region: a full day departing from Arraial do Cabo at 08:30, exploring the main highlights of Cabo Frio and ending in Búzios with a boat trip of approximately 3h30 and lunch with 5 reported options. The boat trip schedule will be coordinated with the operator to ensure compatibility with the itinerary. Check lunch options and pickup conditions on WhatsApp.",
    },
    duration: {
      "pt-BR": "Dia completo (saída 08:30 de Arraial do Cabo)",
      es: "Día completo (salida 08:30 de Arraial do Cabo)",
      en: "Full day (08:30 departure from Arraial do Cabo)",
    },
    schedules: ["08:30"],
    capacity: null,
    route: {
      "pt-BR": [
        "Praia do Foguete (aprox. 30 min)",
        "Praia do Forte (panorâmica)",
        "Bairro da Passagem (aprox. 30 min)",
        "São Bento e Canal de Itajuru (panorâmica)",
        "Praia de Geribá (aprox. 45 min)",
        "Passeio de barco em Búzios (aprox. 3h30)",
        "Almoço incluído (5 opções — consultar detalhes)",
        "Rua das Pedras (30 min livres)",
        "Mirantes de João Fernandes e João Fernandinho",
        "Mirante da Brava",
        "Retorno a Arraial do Cabo",
      ],
      es: [
        "Praia do Foguete (aprox. 30 min)",
        "Praia do Forte (panorámica)",
        "Bairro da Passagem (aprox. 30 min)",
        "São Bento y Canal de Itajuru (panorámica)",
        "Praia de Geribá (aprox. 45 min)",
        "Paseo en barco en Búzios (aprox. 3h30)",
        "Almuerzo incluido (5 opciones — consultar detalles)",
        "Rua das Pedras (30 min libres)",
        "Mirantes de João Fernandes y João Fernandinho",
        "Mirante da Brava",
        "Regreso a Arraial do Cabo",
      ],
      en: [
        "Praia do Foguete (approx. 30 min)",
        "Praia do Forte (panoramic)",
        "Bairro da Passagem (approx. 30 min)",
        "São Bento and Canal de Itajuru (panoramic)",
        "Praia de Geribá (approx. 45 min)",
        "Boat trip in Búzios (approx. 3h30)",
        "Lunch included (5 options — check details)",
        "Rua das Pedras (30 free minutes)",
        "João Fernandes and João Fernandinho viewpoints",
        "Mirante da Brava",
        "Return to Arraial do Cabo",
      ],
    },
    includes: {
      "pt-BR": ["Transporte privado", "Passeio de barco em Búzios", "Almoço (5 opções informadas — consultar detalhes por WhatsApp)", "Guia"],
      es: ["Transporte privado", "Paseo en barco en Búzios", "Almuerzo (5 opciones informadas — consultar detalles por WhatsApp)", "Guía"],
      en: ["Private transport", "Boat trip in Búzios", "Lunch (5 reported options — check details on WhatsApp)", "Guide"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: {
      "pt-BR": ["Ponto de busca a confirmar por WhatsApp"],
      es: ["Punto de recogida a confirmar por WhatsApp"],
      en: ["Pickup point to be confirmed on WhatsApp"],
    },
    restrictions: { "pt-BR": [], es: [], en: [] },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "O roteiro pode ser alterado por condições climáticas ou determinações da Marinha.",
      es: "El recorrido puede modificarse por condiciones climáticas o indicaciones de la Marina.",
      en: "The itinerary may be altered due to weather conditions or the Navy's directives.",
    },
    images: ["/images/buzios/city-tour.png", "/images/buzios/city-tour-2.jpeg"],
    coverImage: "/images/buzios/city-tour.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  // ── RÍO DE JANEIRO ───────────────────────────────

  {
    id: "rio-dia-completo",
    slug: "un-dia-en-rio-de-janeiro",
    destinationId: "rio-de-janeiro",
    category: "city-tour",
    formType: "rio",
    name: {
      "pt-BR": "Um Dia no Rio de Janeiro",
      es: "Un Día en Río de Janeiro",
      en: "A Day in Rio de Janeiro",
    },
    shortDescription: {
      "pt-BR": "Cristo Redentor, Floresta da Tijuca, Maracanã, Lapa e muito mais em um único dia.",
      es: "Cristo Redentor, Floresta da Tijuca, Maracanã, Lapa y mucho más en un solo día.",
      en: "Christ the Redeemer, Tijuca Forest, Maracanã, Lapa and much more in a single day.",
    },
    description: {
      "pt-BR":
        "Uma excursão de dia completo aos principais pontos turísticos do Rio de Janeiro, com transporte de ida e volta, almoço, entradas informadas e guia bilíngue. Saída, horários, ponto de recogida e demais condições devem ser confirmados pelo WhatsApp com nossa equipe.",
      es: "Una excursión de día completo a los principales puntos turísticos de Río de Janeiro, con transporte de ida y vuelta, almuerzo, entradas informadas y guía bilingüe. Salida, horarios, punto de recogida y demás condiciones deben confirmarse por WhatsApp con nuestro equipo.",
      en: "A full-day excursion to the main tourist attractions of Rio de Janeiro, with round-trip transport, lunch, reported entry tickets and bilingual guide. Departure, schedules, pickup point and other conditions must be confirmed on WhatsApp with our team.",
    },
    duration: {
      "pt-BR": "Dia completo — consulte horários pelo WhatsApp",
      es: "Día completo — consultá horarios por WhatsApp",
      en: "Full day — check schedules on WhatsApp",
    },
    schedules: [],
    capacity: null,
    route: {
      "pt-BR": [
        "Cristo Redentor (entrada informada como incluída)",
        "Catedral Metropolitana",
        "Maracanã",
        "Escadaria Selarón",
        "Sambódromo (panorâmico)",
        "Arcos da Lapa (panorâmico)",
        "Floresta da Tijuca (panorâmico)",
      ],
      es: [
        "Cristo Redentor (entrada informada como incluida)",
        "Catedral Metropolitana",
        "Maracanã",
        "Escadaria Selarón",
        "Sambódromo (panorámica)",
        "Arcos da Lapa (panorámica)",
        "Floresta da Tijuca (panorámica)",
      ],
      en: [
        "Christ the Redeemer (entry reported as included)",
        "Metropolitan Cathedral",
        "Maracanã",
        "Escadaria Selarón",
        "Sambadrome (panoramic)",
        "Arcos da Lapa (panoramic)",
        "Tijuca Forest (panoramic)",
      ],
    },
    includes: {
      "pt-BR": ["Transporte de ida e volta", "Almoço", "Entradas informadas", "Guia bilíngue"],
      es: ["Transporte de ida y vuelta", "Almuerzo", "Entradas informadas", "Guía bilingüe"],
      en: ["Round-trip transport", "Lunch", "Reported entry tickets", "Bilingual guide"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: {
      "pt-BR": ["Horário, ponto de busca e condições a confirmar pelo WhatsApp"],
      es: ["Horario, punto de recogida y condiciones a confirmar por WhatsApp"],
      en: ["Schedule, pickup point and conditions to be confirmed on WhatsApp"],
    },
    restrictions: { "pt-BR": [], es: [], en: [] },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es", "en"],
    weatherNote: null,
    images: ["/images/rio-de-janeiro/city-tour-rio.png", "/images/rio-de-janeiro/cristo.jpg", "/images/rio-de-janeiro/catedral.jpg", "/images/rio-de-janeiro/selaron.jpeg", "/images/rio-de-janeiro/arcos-da-lapa.jpeg"],
    coverImage: "/images/rio-de-janeiro/city-tour-rio.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
  },

  {
    id: "rio-express",
    slug: "rio-express",
    destinationId: "rio-de-janeiro",
    category: "city-tour",
    formType: "rio",
    name: {
      "pt-BR": "Rio Express",
      es: "Río Express",
      en: "Rio Express",
    },
    shortDescription: {
      "pt-BR": "O melhor do Rio em um passeio focado: Cristo Redentor e Pão de Açúcar.",
      es: "Lo mejor de Río en un paseo enfocado: Cristo Redentor y Pan de Azúcar.",
      en: "The best of Rio in a focused tour: Christ the Redeemer and Sugarloaf Mountain.",
    },
    description: {
      "pt-BR":
        "Uma versão mais compacta do tour pelo Rio de Janeiro, com foco nos dois ícones mais famosos da cidade: o Cristo Redentor e o Pão de Açúcar. Inclui transporte de ida e volta, entradas informadas e guia bilíngue. Horários, ponto de recogida e demais condições devem ser confirmados pelo WhatsApp.",
      es: "Una versión más compacta del tour por Río de Janeiro, con foco en los dos íconos más famosos de la ciudad: el Cristo Redentor y el Pan de Azúcar. Incluye transporte de ida y vuelta, entradas informadas y guía bilingüe. Horarios, punto de recogida y demás condiciones deben confirmarse por WhatsApp.",
      en: "A more compact version of the Rio de Janeiro tour, focusing on the two most iconic landmarks: Christ the Redeemer and Sugarloaf Mountain. Includes round-trip transport, reported entry tickets and bilingual guide. Schedules, pickup point and other conditions must be confirmed on WhatsApp.",
    },
    duration: {
      "pt-BR": "Consulte duração pelo WhatsApp",
      es: "Consultá la duración por WhatsApp",
      en: "Check duration on WhatsApp",
    },
    schedules: [],
    capacity: null,
    route: {
      "pt-BR": ["Cristo Redentor", "Pão de Açúcar"],
      es: ["Cristo Redentor", "Pan de Azúcar"],
      en: ["Christ the Redeemer", "Sugarloaf Mountain"],
    },
    includes: {
      "pt-BR": ["Transporte de ida e volta", "Entradas informadas", "Guia bilíngue"],
      es: ["Transporte de ida y vuelta", "Entradas informadas", "Guía bilingüe"],
      en: ["Round-trip transport", "Reported entry tickets", "Bilingual guide"],
    },
    notIncludes: { "pt-BR": [], es: [], en: [] },
    requirements: {
      "pt-BR": ["Horário, ponto de busca e condições a confirmar pelo WhatsApp"],
      es: ["Horario, punto de recogida y condiciones a confirmar por WhatsApp"],
      en: ["Schedule, pickup point and conditions to be confirmed on WhatsApp"],
    },
    restrictions: { "pt-BR": [], es: [], en: [] },
    extras: { "pt-BR": [], es: [], en: [] },
    languages: ["pt-BR", "es", "en"],
    weatherNote: null,
    images: ["/images/rio-de-janeiro/pao-de-acucar.jpg", "/images/rio-de-janeiro/cristo.jpg"],
    coverImage: "/images/rio-de-janeiro/pao-de-acucar.jpg",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
  },

  {
    id: "transfer-privado",
    slug: "transfer-privado-rio-regiao-dos-lagos",
    destinationId: "rio-de-janeiro",
    category: "transfer",
    formType: "barco-compartilhado",
    name: {
      "pt-BR": "Transfer Privado",
      es: "Transfer Privado",
      en: "Private Transfer",
    },
    shortDescription: {
      "pt-BR": "Do Rio de Janeiro até Búzios, Cabo Frio ou Arraial do Cabo, com conforto e segurança.",
      es: "De Río de Janeiro a Búzios, Cabo Frio o Arraial do Cabo, con comodidad y seguridad.",
      en: "From Rio de Janeiro to Búzios, Cabo Frio or Arraial do Cabo, in comfort and safety.",
    },
    description: {
      "pt-BR": "Chegou ao Rio de Janeiro? Levamos você com conforto, segurança e tranquilidade até os principais destinos da Região dos Lagos. Buscamos no aeroporto, hotel ou endereço informado, em carros executivos.",
      es: "¿Llegaste a Río de Janeiro? Te llevamos con comodidad, seguridad y tranquilidad hasta los principales destinos de la Região dos Lagos. Te buscamos en el aeropuerto, el hotel o la dirección que nos indiques, en autos ejecutivos.",
      en: "Just landed in Rio de Janeiro? We take you comfortably and safely to the main destinations of the Região dos Lagos. Pickup at the airport, your hotel or any address, in executive cars.",
    },
    duration: {
      "pt-BR": "Consulte pelo WhatsApp",
      es: "Consultá por WhatsApp",
      en: "Ask us on WhatsApp",
    },
    schedules: [],
    capacity: null,
    route: {
      "pt-BR": ["Rio de Janeiro → Búzios", "Rio de Janeiro → Cabo Frio", "Rio de Janeiro → Arraial do Cabo"],
      es: ["Río de Janeiro → Búzios", "Río de Janeiro → Cabo Frio", "Río de Janeiro → Arraial do Cabo"],
      en: ["Rio de Janeiro → Búzios", "Rio de Janeiro → Cabo Frio", "Rio de Janeiro → Arraial do Cabo"],
    },
    includes: {
      "pt-BR": ["Carros executivos e confortáveis", "Busca no aeroporto, hotel ou endereço informado", "Atendimento personalizado"],
      es: ["Autos ejecutivos y cómodos", "Búsqueda en aeropuerto, hotel o dirección indicada", "Atención personalizada"],
      en: ["Comfortable executive cars", "Pickup at the airport, hotel or given address", "Personalized service"],
    },
    notIncludes: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    requirements: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    restrictions: {
      "pt-BR": [],
      es: [],
      en: [],
    },
    extras: {
      "pt-BR": ["Indique nas observações o ponto de busca, o destino e o horário do voo"],
      es: ["Indicá en observaciones el punto de búsqueda, el destino y el horario del vuelo"],
      en: ["Add your pickup point, destination and flight time in the notes"],
    },
    languages: ["pt-BR", "es"],
    weatherNote: null,
    images: ["/images/rio-de-janeiro/transfer.jpeg", "/images/rio-de-janeiro/transfer-2.jpeg", "/images/rio-de-janeiro/transfer-3.jpeg", "/images/rio-de-janeiro/transfer-4.jpeg", "/images/rio-de-janeiro/transfer-5.jpeg", "/images/rio-de-janeiro/transfer-6.jpeg", "/images/rio-de-janeiro/transfer-7.jpeg", "/images/rio-de-janeiro/transfer-8.jpeg", "/images/rio-de-janeiro/transfer-9.jpeg"],
    coverImage: "/images/rio-de-janeiro/transfer.jpeg",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
  },
];

// ─────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────

export function getExcursionBySlug(slug: string): Excursion | undefined {
  return excursiones.find((e) => e.slug === slug);
}

export function getExcursionesByDestination(destinationId: string): Excursion[] {
  return excursiones.filter((e) => e.destinationId === destinationId);
}

export function getDestinationById(id: string): Destination | undefined {
  return destinations.find((d) => d.id === id);
}

export function getFeaturedExcursiones(): Excursion[] {
  return excursiones.filter((e) => e.featured);
}
