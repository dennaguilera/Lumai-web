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
    coverImage: "/images/arraial-do-cabo/passeio-barco.png",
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
    coverImage: "/images/cabo-frio/city-tour.png",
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
    coverImage: "/images/buzios/passeio-barco.png",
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
    coverImage: "/images/rio-de-janeiro/un-dia-en-rio.jpeg",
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
      "pt-BR": "Mergulho com Cilindro",
      es: "Buceo con Cilindro",
      en: "Scuba Diving",
    },
    shortDescription: {
      "pt-BR": "Experimente o fundo do mar em Arraial do Cabo com equipamento completo e instrutores capacitados.",
      es: "Experimentá el fondo del mar en Arraial do Cabo con equipo completo e instructores capacitados.",
      en: "Experience the seabed in Arraial do Cabo with full equipment and qualified instructors.",
    },
    description: {
      "pt-BR":
        "O mergulho em Arraial do Cabo é uma das experiências mais marcantes da Região dos Lagos. A atividade inclui transporte em embarcação, equipamento completo, lanche e água. O tempo aproximado sob a água é de 30 minutos, dentro de uma experiência total de 3h30.\n\nIMPORTANTE: Esta atividade é mergulho com cilindro (scuba). Não é necessário ter certificação prévia — o operador conduzirá a atividade conforme seus procedimentos de segurança. A avaliação de aptidão médica e o preenchimento da ficha de saúde são de responsabilidade do operador e serão realizados no local de embarque.\n\nNota: Taxa de embarque de R$ 10 por pessoa.",
      es: "El buceo en Arraial do Cabo es una de las experiencias más destacadas de la Região dos Lagos. La actividad incluye transporte en embarcación, equipamiento completo, snack y agua. El tiempo aproximado bajo el agua es de 30 minutos, dentro de una experiencia total de 3h30.\n\nIMPORTANTE: Esta actividad es buceo con cilindro (scuba). No es necesario tener certificación previa — el operador conduce la actividad según sus procedimientos de seguridad. La evaluación de aptitud médica y el llenado de la ficha de salud son responsabilidad del operador y se realizan en el lugar de embarque.\n\nNota: Tasa de embarque de R$ 10 por persona.",
      en: "Diving in Arraial do Cabo is one of the most remarkable experiences in the Região dos Lagos. The activity includes boat transport, full equipment, a snack and water. The approximate time underwater is 30 minutes, within a total experience of 3h30.\n\nIMPORTANT: This activity is scuba diving with cylinder. No prior certification is required — the operator will conduct the activity according to safety procedures. Medical fitness evaluation and health form completion are the operator's responsibility and are performed on site.\n\nNote: Boarding fee of R$ 10 per person.",
    },
    duration: {
      "pt-BR": "Aproximadamente 3 horas e 30 minutos (aprox. 30 min sob a água)",
      es: "Aproximadamente 3 horas y 30 minutos (aprox. 30 min bajo el agua)",
      en: "Approximately 3 hours 30 minutes (approx. 30 min underwater)",
    },
    schedules: ["08:00", "14:00"],
    capacity: null,
    route: { "pt-BR": [], es: [], en: [] },
    includes: {
      "pt-BR": ["Transporte em embarcação", "Equipamento completo", "Lanche", "Água", "Refrigerante"],
      es: ["Transporte en embarcación", "Equipamiento completo", "Snack", "Agua", "Gaseosa"],
      en: ["Boat transport", "Full equipment", "Snack", "Water", "Soft drink"],
    },
    notIncludes: {
      "pt-BR": ["Taxa de embarque (R$ 10 por pessoa)"],
      es: ["Tasa de embarque (R$ 10 por persona)"],
      en: ["Boarding fee (R$ 10 per person)"],
    },
    requirements: {
      "pt-BR": [
        "Apresentação 30 minutos antes para preenchimento da ficha médica (responsabilidade do operador)",
      ],
      es: [
        "Presentación 30 minutos antes para completar la ficha médica (responsabilidad del operador)",
      ],
      en: [
        "Arrive 30 minutes early to complete the medical form (operator's responsibility)",
      ],
    },
    restrictions: {
      "pt-BR": ["Avaliação médica e aptidão para mergulho são determinadas pelo operador no local"],
      es: ["La evaluación médica y la aptitud para bucear son determinadas por el operador en el lugar"],
      en: ["Medical evaluation and diving fitness are determined by the operator on site"],
    },
    extras: {
      "pt-BR": ["Para preparar o equipamento, informe: número do traje, peso aproximado (kg) e número do calçado (para as nadadeiras)"],
      es: ["Para preparar el equipamiento, informar: talle del traje, peso aproximado (kg) y número de calzado (para las aletas)"],
      en: ["To prepare equipment, provide: wetsuit size, approximate weight (kg) and shoe size (for fins)"],
    },
    languages: ["pt-BR", "es"],
    weatherNote: {
      "pt-BR": "O roteiro pode ser alterado por condições climáticas ou determinações da Marinha.",
      es: "El recorrido puede modificarse por condiciones climáticas o indicaciones de la Marina.",
      en: "The itinerary may be altered due to weather conditions or the Navy's directives.",
    },
    images: ["/images/arraial-do-cabo/mergulho.png"],
    coverImage: "/images/arraial-do-cabo/mergulho.png",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: true,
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
    images: ["/images/rio-de-janeiro/un-dia-en-rio.jpeg", "/images/rio-de-janeiro/un-dia-en-rio-2.jpeg"],
    coverImage: "/images/rio-de-janeiro/un-dia-en-rio.jpeg",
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
    images: ["/images/rio-de-janeiro/rio-express.jpeg", "/images/rio-de-janeiro/rio-express-2.jpeg"],
    coverImage: "/images/rio-de-janeiro/rio-express.jpeg",
    priceNote: {
      "pt-BR": "Consulte preço e disponibilidade pelo WhatsApp",
      es: "Consultá precio y disponibilidad por WhatsApp",
      en: "Check price and availability on WhatsApp",
    },
    featured: false,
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
