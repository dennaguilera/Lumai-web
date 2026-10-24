/**
 * LUMAI — Generador centralizado de enlaces de WhatsApp
 * ───────────────────────────────────────────────────────
 * Usar esta librería para TODOS los enlaces de WhatsApp.
 * No duplicar el número en componentes individuales.
 */

import { whatsappConfig, type Locale } from "@/config/site";

/**
 * Genera un enlace de WhatsApp con el mensaje codificado.
 * El usuario puede editar el mensaje antes de enviarlo.
 * El sitio NO envía el mensaje automáticamente.
 */
export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${whatsappConfig.baseUrl}?text=${encoded}`;
}

// ─── Tipos de datos de los formularios ─────────────────

export type GeneralFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  adults: string;
  minors: string;
  minorAges: string;
  observations: string;
};

export type QuadricicloFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  preferredTime: string;
  numAtv: string;
  numDrivers: string;
  numPassengers: string;
  passengerAges: string;
  observations: string;
};

export type BuggyTradicionalFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  preferredTime: string;
  numPassengers: string;
  numBuggies: string;
  observations: string;
};

export type BuggyArubinaFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  preferredTime: string;
  numPassengers: string;
  pousada: string;
  observations: string;
};

export type LanchaPrivadaFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  numPassengers: string;
  routeOption: string;
  wantsBbq: string;
  observations: string;
};

export type BarcoCompartilhadoFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  adults: string;
  minors: string;
  minorAges: string;
  observations: string;
};

export type MergulhoParticipant = {
  suitSize: string;
  weight: string;
  shoeSize: string;
};

export type MergulhoFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  preferredTime: string;
  numParticipants: string;
  participants: MergulhoParticipant[];
  observations: string;
};

export type CityTourCaboFrioFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  numPassengers: string;
  pousada: string;
  observations: string;
};

export type CityTourBuziosFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  numPassengers: string;
  pousada: string;
  observations: string;
};

export type RioFormData = {
  name: string;
  country: string;
  preferredLanguage: string;
  date: string;
  numPassengers: string;
  excursionType: string;
  pousada: string;
  observations: string;
};

// ─── Generadores de mensajes por tipo ──────────────────

export function buildBarcoMessage(
  excursionName: string,
  destination: string,
  data: BarcoCompartilhadoFormData,
  locale: Locale
): string {
  const greetings: Record<Locale, string> = {
    "pt-BR": `Olá! Me interessa o ${excursionName} em ${destination} e gostaria de mais informações.`,
    es: `Hola, ¡buenas! Me interesa el ${excursionName} en ${destination} y quisiera recibir más información.`,
    en: `Hello! I'm interested in the ${excursionName} in ${destination} and would like more information.`,
  };
  const labels: Record<Locale, Record<string, string>> = {
    "pt-BR": { name: "Nome", date: "Data desejada", adults: "Adultos", minors: "Menores", ages: "Idades dos menores", country: "País de origem", lang: "Idioma preferido", closing: "Gostaria de consultar o preço atualizado, a disponibilidade e as condições para reservar.\n\nObrigado!" },
    es: { name: "Nombre", date: "Fecha deseada", adults: "Adultos", minors: "Menores", ages: "Edades de los menores", country: "País de origen", lang: "Idioma preferido", closing: "Quisiera consultar el precio actualizado, la disponibilidad y las condiciones para reservar.\n\n¡Muchas gracias!" },
    en: { name: "Name", date: "Desired date", adults: "Adults", minors: "Minors", ages: "Ages of minors", country: "Country of origin", lang: "Preferred language", closing: "I'd like to check the current price, availability and booking conditions.\n\nThank you!" },
  };
  const l = labels[locale];
  const minorInfo = data.minors && data.minors !== "0"
    ? `\n${l.minors}: ${data.minors}\n${l.ages}: ${data.minorAges || "-"}`
    : "";
  const obs = data.observations ? `\nObservações / Observaciones / Notes: ${data.observations}` : "";
  return `${greetings[locale]}\n\n${l.name}: ${data.name}\n${l.date}: ${data.date}\n${l.adults}: ${data.adults}${minorInfo}\n${l.country}: ${data.country}\n${l.lang}: ${data.preferredLanguage}${obs}\n\n${l.closing}`;
}

export function buildQuadricicloMessage(
  excursionName: string,
  destination: string,
  data: QuadricicloFormData,
  locale: Locale
): string {
  const greetings: Record<Locale, string> = {
    "pt-BR": `Olá! Me interessa o ${excursionName} em ${destination} e gostaria de mais informações.`,
    es: `Hola, ¡buenas! Me interesa el ${excursionName} en ${destination} y quisiera recibir más información.`,
    en: `Hello! I'm interested in the ${excursionName} in ${destination} and would like more information.`,
  };
  const labels: Record<Locale, Record<string, string>> = {
    "pt-BR": { name: "Nome", date: "Data desejada", time: "Horário preferido", atv: "Quadriciclos", drivers: "Condutores", passengers: "Passageiros", ages: "Idades dos acompanhantes", country: "País de origem", lang: "Idioma preferido", closing: "Gostaria de consultar o preço, a disponibilidade e os requisitos.\n\nObrigado!" },
    es: { name: "Nombre", date: "Fecha deseada", time: "Horario preferido", atv: "Cuatriciclos", drivers: "Conductores", passengers: "Acompañantes", ages: "Edades de los acompañantes", country: "País de origen", lang: "Idioma preferido", closing: "Quisiera consultar el precio, la disponibilidad y los requisitos.\n\n¡Muchas gracias!" },
    en: { name: "Name", date: "Desired date", time: "Preferred time", atv: "ATVs", drivers: "Drivers", passengers: "Passengers", ages: "Ages of passengers", country: "Country of origin", lang: "Preferred language", closing: "I'd like to check the price, availability and requirements.\n\nThank you!" },
  };
  const l = labels[locale];
  const passInfo = data.numPassengers && data.numPassengers !== "0"
    ? `\n${l.passengers}: ${data.numPassengers}\n${l.ages}: ${data.passengerAges || "-"}`
    : "";
  const obs = data.observations ? `\nObservações / Observaciones / Notes: ${data.observations}` : "";
  return `${greetings[locale]}\n\n${l.name}: ${data.name}\n${l.date}: ${data.date}\n${l.time}: ${data.preferredTime}\n${l.atv}: ${data.numAtv}\n${l.drivers}: ${data.numDrivers}${passInfo}\n${l.country}: ${data.country}\n${l.lang}: ${data.preferredLanguage}${obs}\n\n${l.closing}`;
}

export function buildBuggyTradicionalMessage(
  excursionName: string,
  destination: string,
  data: BuggyTradicionalFormData,
  locale: Locale
): string {
  const greetings: Record<Locale, string> = {
    "pt-BR": `Olá! Me interessa o ${excursionName} em ${destination} e gostaria de mais informações.`,
    es: `Hola, ¡buenas! Me interesa el ${excursionName} en ${destination} y quisiera recibir más información.`,
    en: `Hello! I'm interested in the ${excursionName} in ${destination} and would like more information.`,
  };
  const labels: Record<Locale, Record<string, string>> = {
    "pt-BR": { name: "Nome", date: "Data desejada", time: "Horário preferido", passengers: "Passageiros", buggies: "Buggies", country: "País de origem", lang: "Idioma preferido", closing: "Gostaria de consultar o preço e a disponibilidade.\n\nObrigado!" },
    es: { name: "Nombre", date: "Fecha deseada", time: "Horario preferido", passengers: "Pasajeros", buggies: "Buggies", country: "País de origen", lang: "Idioma preferido", closing: "Quisiera consultar el precio y la disponibilidad.\n\n¡Muchas gracias!" },
    en: { name: "Name", date: "Desired date", time: "Preferred time", passengers: "Passengers", buggies: "Buggies", country: "Country of origin", lang: "Preferred language", closing: "I'd like to check the price and availability.\n\nThank you!" },
  };
  const l = labels[locale];
  const buggiesInfo = data.numBuggies && parseInt(data.numBuggies) > 1 ? `\n${l.buggies}: ${data.numBuggies}` : "";
  const obs = data.observations ? `\nObservações / Observaciones / Notes: ${data.observations}` : "";
  return `${greetings[locale]}\n\n${l.name}: ${data.name}\n${l.date}: ${data.date}\n${l.time}: ${data.preferredTime}\n${l.passengers}: ${data.numPassengers}${buggiesInfo}\n${l.country}: ${data.country}\n${l.lang}: ${data.preferredLanguage}${obs}\n\n${l.closing}`;
}

export function buildBuggyArubinaMessage(
  excursionName: string,
  destination: string,
  data: BuggyArubinaFormData,
  locale: Locale
): string {
  const greetings: Record<Locale, string> = {
    "pt-BR": `Olá! Me interessa o ${excursionName} em ${destination} e gostaria de mais informações.`,
    es: `Hola, ¡buenas! Me interesa el ${excursionName} en ${destination} y quisiera recibir más información.`,
    en: `Hello! I'm interested in the ${excursionName} in ${destination} and would like more information.`,
  };
  const labels: Record<Locale, Record<string, string>> = {
    "pt-BR": { name: "Nome", date: "Data desejada", time: "Horário preferido", passengers: "Passageiros", pousada: "Pousada / zona de hospedagem", country: "País de origem", lang: "Idioma preferido", closing: "Gostaria de consultar o preço, a disponibilidade e o ponto de busca.\n\nObrigado!" },
    es: { name: "Nombre", date: "Fecha deseada", time: "Horario preferido", passengers: "Pasajeros", pousada: "Posada / zona de alojamiento", country: "País de origen", lang: "Idioma preferido", closing: "Quisiera consultar el precio, la disponibilidad y el punto de recogida.\n\n¡Muchas gracias!" },
    en: { name: "Name", date: "Desired date", time: "Preferred time", passengers: "Passengers", pousada: "Pousada / accommodation area", country: "Country of origin", lang: "Preferred language", closing: "I'd like to check the price, availability and pickup point.\n\nThank you!" },
  };
  const l = labels[locale];
  const obs = data.observations ? `\nObservações / Observaciones / Notes: ${data.observations}` : "";
  return `${greetings[locale]}\n\n${l.name}: ${data.name}\n${l.date}: ${data.date}\n${l.time}: ${data.preferredTime}\n${l.passengers}: ${data.numPassengers}\n${l.pousada}: ${data.pousada || "-"}\n${l.country}: ${data.country}\n${l.lang}: ${data.preferredLanguage}${obs}\n\n${l.closing}`;
}

export function buildLanchaPrivadaMessage(
  excursionName: string,
  destination: string,
  data: LanchaPrivadaFormData,
  locale: Locale
): string {
  const greetings: Record<Locale, string> = {
    "pt-BR": `Olá! Me interessa o ${excursionName} em ${destination} e gostaria de mais informações.`,
    es: `Hola, ¡buenas! Me interesa el ${excursionName} en ${destination} y quisiera recibir más información.`,
    en: `Hello! I'm interested in the ${excursionName} in ${destination} and would like more information.`,
  };
  const labels: Record<Locale, Record<string, string>> = {
    "pt-BR": { name: "Nome", date: "Data desejada", passengers: "Passageiros", route: "Opção de roteiro", bbq: "Interesse em churrasco", country: "País de origem", lang: "Idioma preferido", closing: "Gostaria de consultar o preço, a disponibilidade e as condições.\n\nObrigado!" },
    es: { name: "Nombre", date: "Fecha deseada", passengers: "Pasajeros", route: "Opción de recorrido", bbq: "Interés en parrillada", country: "País de origen", lang: "Idioma preferido", closing: "Quisiera consultar el precio, la disponibilidad y las condiciones.\n\n¡Muchas gracias!" },
    en: { name: "Name", date: "Desired date", passengers: "Passengers", route: "Route option", bbq: "BBQ interest", country: "Country of origin", lang: "Preferred language", closing: "I'd like to check the price, availability and conditions.\n\nThank you!" },
  };
  const l = labels[locale];
  const bbqInfo = data.wantsBbq ? `\n${l.bbq}: ${data.wantsBbq}` : "";
  const obs = data.observations ? `\nObservações / Observaciones / Notes: ${data.observations}` : "";
  return `${greetings[locale]}\n\n${l.name}: ${data.name}\n${l.date}: ${data.date}\n${l.passengers}: ${data.numPassengers}\n${l.route}: ${data.routeOption}${bbqInfo}\n${l.country}: ${data.country}\n${l.lang}: ${data.preferredLanguage}${obs}\n\n${l.closing}`;
}

export function buildMergulhoMessage(
  excursionName: string,
  destination: string,
  data: MergulhoFormData,
  locale: Locale
): string {
  const greetings: Record<Locale, string> = {
    "pt-BR": `Olá! Me interessa a ${excursionName} em ${destination} e gostaria de informações sobre disponibilidade, preço e requisitos.`,
    es: `Hola, ¡buenas! Me interesa la ${excursionName} en ${destination} y quisiera recibir información sobre disponibilidad, precio y requisitos.`,
    en: `Hello! I'm interested in ${excursionName} in ${destination} and would like information about availability, price and requirements.`,
  };
  const labels: Record<Locale, Record<string, string>> = {
    "pt-BR": { name: "Nome", date: "Data desejada", time: "Horário preferido", participants: "Quantidade de participantes (adultos)", country: "País de origem", lang: "Idioma preferido", equipment: "Dados para preparar o equipamento", participant: "Participante", suit: "Tamanho do traje", weight: "Peso aproximado", shoe: "Número do calçado", closing: "Gostaria também de saber os requisitos da atividade e como posso reservar com o sinal de 10%.\n\nObrigado!" },
    es: { name: "Nombre", date: "Fecha deseada", time: "Horario preferido", participants: "Cantidad de participantes (adultos)", country: "País de origen", lang: "Idioma preferido", equipment: "Datos para preparar el equipamiento", participant: "Participante", suit: "Talle de traje", weight: "Peso aproximado", shoe: "Número de calzado", closing: "Quisiera conocer también los requisitos de la actividad y cómo reservar con la seña del 10%.\n\n¡Muchas gracias!" },
    en: { name: "Name", date: "Desired date", time: "Preferred time", participants: "Number of participants (adults)", country: "Country of origin", lang: "Preferred language", equipment: "Equipment preparation details", participant: "Participant", suit: "Wetsuit size", weight: "Approximate weight", shoe: "Shoe size", closing: "I'd also like to know the activity requirements and how to book with the 10% deposit.\n\nThank you!" },
  };
  const l = labels[locale];
  const participantLines = data.participants
    .map((p, i) =>
      `${l.participant} ${i + 1}: ${l.suit} ${p.suitSize || "-"}, ${l.weight} ${p.weight || "-"} kg, ${l.shoe} ${p.shoeSize || "-"}`
    )
    .join("\n");
  const obs = data.observations ? `\nObservações / Observaciones / Notes: ${data.observations}` : "";
  return `${greetings[locale]}\n\n${l.name}: ${data.name}\n${l.date}: ${data.date}\n${l.time}: ${data.preferredTime}\n${l.participants}: ${data.numParticipants}\n${l.country}: ${data.country}\n${l.lang}: ${data.preferredLanguage}${obs}\n\n${l.equipment}:\n${participantLines}\n\n${l.closing}`;
}

export function buildCityTourCaboFrioMessage(
  excursionName: string,
  destination: string,
  data: CityTourCaboFrioFormData,
  locale: Locale
): string {
  const greetings: Record<Locale, string> = {
    "pt-BR": `Olá! Me interessa o ${excursionName} em ${destination} e gostaria de mais informações.`,
    es: `Hola, ¡buenas! Me interesa el ${excursionName} en ${destination} y quisiera recibir más información.`,
    en: `Hello! I'm interested in the ${excursionName} in ${destination} and would like more information.`,
  };
  const labels: Record<Locale, Record<string, string>> = {
    "pt-BR": { name: "Nome", date: "Data desejada", passengers: "Passageiros", pousada: "Pousada / ponto de busca", country: "País de origem", lang: "Idioma preferido", closing: "Gostaria de consultar o preço, a disponibilidade e as condições.\n\nObrigado!" },
    es: { name: "Nombre", date: "Fecha deseada", passengers: "Pasajeros", pousada: "Posada / punto de recogida", country: "País de origen", lang: "Idioma preferido", closing: "Quisiera consultar el precio, la disponibilidad y las condiciones.\n\n¡Muchas gracias!" },
    en: { name: "Name", date: "Desired date", passengers: "Passengers", pousada: "Pousada / pickup point", country: "Country of origin", lang: "Preferred language", closing: "I'd like to check the price, availability and conditions.\n\nThank you!" },
  };
  const l = labels[locale];
  const obs = data.observations ? `\nObservações / Observaciones / Notes: ${data.observations}` : "";
  return `${greetings[locale]}\n\n${l.name}: ${data.name}\n${l.date}: ${data.date}\n${l.passengers}: ${data.numPassengers}\n${l.pousada}: ${data.pousada || "-"}\n${l.country}: ${data.country}\n${l.lang}: ${data.preferredLanguage}${obs}\n\n${l.closing}`;
}

export function buildCityTourBuziosMessage(
  excursionName: string,
  destination: string,
  data: CityTourBuziosFormData,
  locale: Locale
): string {
  return buildCityTourCaboFrioMessage(excursionName, destination, data, locale);
}

export function buildRioMessage(
  excursionName: string,
  destination: string,
  data: RioFormData,
  locale: Locale
): string {
  const greetings: Record<Locale, string> = {
    "pt-BR": `Olá! Me interessa a excursão ${data.excursionType} ao ${destination} e gostaria de mais informações.`,
    es: `Hola, ¡buenas! Me interesa la excursión ${data.excursionType} a ${destination} y quisiera recibir más información.`,
    en: `Hello! I'm interested in the ${data.excursionType} excursion to ${destination} and would like more information.`,
  };
  const labels: Record<Locale, Record<string, string>> = {
    "pt-BR": { name: "Nome", date: "Data desejada", passengers: "Passageiros", excursion: "Excursão escolhida", pousada: "Pousada / ponto de busca", country: "País de origem", lang: "Idioma preferido", closing: "Gostaria de consultar o preço, os horários, a disponibilidade e o ponto de busca.\n\nObrigado!" },
    es: { name: "Nombre", date: "Fecha deseada", passengers: "Pasajeros", excursion: "Excursión elegida", pousada: "Posada / punto de recogida", country: "País de origen", lang: "Idioma preferido", closing: "Quisiera consultar el precio, los horarios, la disponibilidad y el punto de recogida.\n\n¡Muchas gracias!" },
    en: { name: "Name", date: "Desired date", passengers: "Passengers", excursion: "Chosen excursion", pousada: "Pousada / pickup point", country: "Country of origin", lang: "Preferred language", closing: "I'd like to check the price, schedules, availability and pickup point.\n\nThank you!" },
  };
  const l = labels[locale];
  const obs = data.observations ? `\nObservações / Observaciones / Notes: ${data.observations}` : "";
  return `${greetings[locale]}\n\n${l.name}: ${data.name}\n${l.date}: ${data.date}\n${l.passengers}: ${data.numPassengers}\n${l.excursion}: ${data.excursionType}\n${l.pousada}: ${data.pousada || "-"}\n${l.country}: ${data.country}\n${l.lang}: ${data.preferredLanguage}${obs}\n\n${l.closing}`;
}
