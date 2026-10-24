"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { Locale } from "@/config/site";
import type { Excursion, FormType } from "@/data/excursiones";
import {
  buildWhatsAppLink,
  buildBarcoMessage,
  buildQuadricicloMessage,
  buildBuggyTradicionalMessage,
  buildBuggyArubinaMessage,
  buildLanchaPrivadaMessage,
  buildMergulhoMessage,
  buildCityTourCaboFrioMessage,
  buildCityTourBuziosMessage,
  buildRioMessage,
  type MergulhoParticipant,
} from "@/lib/whatsapp";

type Props = {
  excursion: Excursion;
  locale: Locale;
  destinationName: string;
};

function InputField({
  label,
  id,
  type = "text",
  value,
  onChange,
  required = false,
  placeholder = "",
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-stone-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder:text-stone-400"
      />
    </div>
  );
}

function SelectField({
  label,
  id,
  value,
  onChange,
  options,
  required = false,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-stone-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
      >
        <option value="">—</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

export default function ExcursionForm({ excursion, locale, destinationName }: Props) {
  const t = useTranslations("form");
  const [error, setError] = useState<string | null>(null);
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);

  // Common fields
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState(locale === "pt-BR" ? "Português" : locale === "es" ? "Español" : "English");
  const [date, setDate] = useState("");
  const [observations, setObservations] = useState("");

  // Barco / general
  const [adults, setAdults] = useState("2");
  const [minors, setMinors] = useState("0");
  const [minorAges, setMinorAges] = useState("");

  // Quadriciclo
  const [preferredTime, setPreferredTime] = useState("");
  const [numAtv, setNumAtv] = useState("1");
  const [numDrivers, setNumDrivers] = useState("1");
  const [numPassengers, setNumPassengers] = useState("0");
  const [passengerAges, setPassengerAges] = useState("");

  // Buggy tradicional
  const [numBuggies, setNumBuggies] = useState("1");

  // Buggy arubinha / city tour
  const [pousada, setPousada] = useState("");

  // Lancha privada
  const [routeOption, setRouteOption] = useState("");
  const [wantsBbq, setWantsBbq] = useState("");

  // Mergulho
  const [numParticipantsMergulho, setNumParticipantsMergulho] = useState("1");
  const [mergulhoParticipants, setMergulhoParticipants] = useState<MergulhoParticipant[]>([
    { suitSize: "", weight: "", shoeSize: "" },
  ]);

  // Rio
  const [excursionType, setExcursionType] = useState("");

  const updateNumParticipants = (num: string) => {
    const n = parseInt(num) || 1;
    setNumParticipantsMergulho(num);
    setMergulhoParticipants((prev) => {
      const next = [...prev];
      while (next.length < n) next.push({ suitSize: "", weight: "", shoeSize: "" });
      return next.slice(0, n);
    });
  };

  const updateParticipant = (i: number, field: keyof MergulhoParticipant, val: string) => {
    setMergulhoParticipants((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [field]: val };
      return next;
    });
  };

  const validate = (formType: FormType): boolean => {
    if (!name.trim()) { setError(t("required") + ": " + t("name")); return false; }
    if (!date.trim()) { setError(t("required") + ": " + t("date")); return false; }
    if (!country.trim()) { setError(t("required") + ": " + t("country")); return false; }
    if (formType === "lancha-privada" && !routeOption) { setError(t("required") + ": " + t("routeOption")); return false; }
    if (formType === "rio" && !excursionType) { setError(t("required") + ": " + t("excursionType")); return false; }
    setError(null);
    return true;
  };

  const generateLink = () => {
    const { formType, name: excName } = excursion;
    if (!validate(formType)) return;

    let message = "";

    if (formType === "barco-compartilhado") {
      message = buildBarcoMessage(excName[locale], destinationName, {
        name, country, preferredLanguage, date, adults, minors, minorAges, observations,
      }, locale);
    } else if (formType === "quadriciclo") {
      message = buildQuadricicloMessage(excName[locale], destinationName, {
        name, country, preferredLanguage, date, preferredTime, numAtv, numDrivers, numPassengers, passengerAges, observations,
      }, locale);
    } else if (formType === "buggy-tradicional") {
      message = buildBuggyTradicionalMessage(excName[locale], destinationName, {
        name, country, preferredLanguage, date, preferredTime, numPassengers: adults, numBuggies, observations,
      }, locale);
    } else if (formType === "buggy-arubinha") {
      message = buildBuggyArubinaMessage(excName[locale], destinationName, {
        name, country, preferredLanguage, date, preferredTime, numPassengers: adults, pousada, observations,
      }, locale);
    } else if (formType === "lancha-privada") {
      message = buildLanchaPrivadaMessage(excName[locale], destinationName, {
        name, country, preferredLanguage, date, numPassengers: adults, routeOption, wantsBbq, observations,
      }, locale);
    } else if (formType === "mergulho") {
      message = buildMergulhoMessage(excName[locale], destinationName, {
        name, country, preferredLanguage, date, preferredTime, numParticipants: numParticipantsMergulho,
        participants: mergulhoParticipants, observations,
      }, locale);
    } else if (formType === "city-tour-cabo-frio") {
      message = buildCityTourCaboFrioMessage(excName[locale], destinationName, {
        name, country, preferredLanguage, date, numPassengers: adults, pousada, observations,
      }, locale);
    } else if (formType === "city-tour-buzios") {
      message = buildCityTourBuziosMessage(excName[locale], destinationName, {
        name, country, preferredLanguage, date, numPassengers: adults, pousada, observations,
      }, locale);
    } else if (formType === "rio") {
      message = buildRioMessage(excName[locale], "Rio de Janeiro", {
        name, country, preferredLanguage, date, numPassengers: adults, excursionType, pousada, observations,
      }, locale);
    }

    setGeneratedLink(buildWhatsAppLink(message));
  };

  const langOptions = [
    { value: "Português", label: "Português" },
    { value: "Español", label: "Español" },
    { value: "English", label: "English" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 space-y-5">
      {/* Common fields */}
      <InputField label={t("name")} id="f-name" value={name} onChange={setName} required placeholder="Ex: María García" />
      <InputField label={t("country")} id="f-country" value={country} onChange={setCountry} required placeholder="Ex: Argentina" />
      <SelectField label={t("preferredLanguage")} id="f-lang" value={preferredLanguage} onChange={setPreferredLanguage} options={langOptions} required />
      <InputField label={t("date")} id="f-date" type="date" value={date} onChange={setDate} required />

      {/* Time picker for forms that need it */}
      {["quadriciclo", "buggy-tradicional", "buggy-arubinha", "mergulho"].includes(excursion.formType) && (
        <SelectField
          label={t("preferredTime")}
          id="f-time"
          value={preferredTime}
          onChange={setPreferredTime}
          options={excursion.schedules.map((s) => ({ value: s, label: s }))}
        />
      )}

      {/* Quadriciclo specific */}
      {excursion.formType === "quadriciclo" && (
        <>
          <SelectField label={t("numAtv")} id="f-atv" value={numAtv} onChange={setNumAtv} options={["1","2","3","4","5"].map(v => ({ value: v, label: v }))} required />
          <SelectField label={t("numDrivers")} id="f-drivers" value={numDrivers} onChange={setNumDrivers} options={["1","2","3","4"].map(v => ({ value: v, label: v }))} required />
          <SelectField label={t("numPassengers")} id="f-pass" value={numPassengers} onChange={setNumPassengers} options={["0","1","2","3","4"].map(v => ({ value: v, label: v }))} />
          {numPassengers !== "0" && (
            <InputField label={t("passengerAges")} id="f-pass-ages" value={passengerAges} onChange={setPassengerAges} placeholder="Ex: 12, 15" />
          )}
        </>
      )}

      {/* Buggy tradicional */}
      {excursion.formType === "buggy-tradicional" && (
        <>
          <SelectField label={t("numPassengers")} id="f-pass" value={adults} onChange={setAdults} options={["1","2","3","4","5","6","7","8"].map(v => ({ value: v, label: v }))} required />
          <SelectField label={t("numBuggies")} id="f-buggies" value={numBuggies} onChange={setNumBuggies} options={["1","2","3"].map(v => ({ value: v, label: v }))} />
        </>
      )}

      {/* Buggy arubinha */}
      {excursion.formType === "buggy-arubinha" && (
        <>
          <SelectField label={t("numPassengers")} id="f-pass" value={adults} onChange={setAdults} options={["1","2","3","4","5","6","7","8"].map(v => ({ value: v, label: v }))} required />
          <InputField label={t("pousada")} id="f-pousada" value={pousada} onChange={setPousada} placeholder="Ex: Pousada do Sol" />
        </>
      )}

      {/* Barco compartilhado (both arraial and búzios) */}
      {excursion.formType === "barco-compartilhado" && (
        <>
          <SelectField label={t("adults")} id="f-adults" value={adults} onChange={setAdults} options={["1","2","3","4","5","6","7","8","9","10"].map(v => ({ value: v, label: v }))} required />
          <SelectField label={t("minors")} id="f-minors" value={minors} onChange={setMinors} options={["0","1","2","3","4","5"].map(v => ({ value: v, label: v }))} />
          {minors !== "0" && (
            <InputField label={t("minorAges")} id="f-minor-ages" value={minorAges} onChange={setMinorAges} placeholder="Ex: 8, 11" />
          )}
        </>
      )}

      {/* Lancha privada */}
      {excursion.formType === "lancha-privada" && (
        <>
          <SelectField label={t("numPassengers")} id="f-pass" value={adults} onChange={setAdults} options={["1","2","3","4","5","6","7","8","9"].map(v => ({ value: v, label: v }))} required />
          <SelectField
            label={t("routeOption")}
            id="f-route"
            value={routeOption}
            onChange={setRouteOption}
            required
            options={
              excursion.destinationId === "cabo-frio"
                ? [
                    { value: "Opção A — Ilha do Japonês", label: locale === "es" ? "Opción A — Ilha do Japonês" : "Option A — Ilha do Japonês" },
                    { value: "Opção B — Ilha do Papagaio", label: locale === "es" ? "Opción B — Ilha do Papagaio" : "Option B — Ilha do Papagaio" },
                    { value: "Opção C — Arraial do Cabo", label: locale === "es" ? "Opción C — Arraial do Cabo" : "Option C — Arraial do Cabo" },
                  ]
                : [
                    { value: "Roteiro padrão / Recorrido estándar", label: locale === "es" ? "Recorrido estándar" : "Standard itinerary" },
                    { value: "Personalizado", label: locale === "es" ? "Personalizado (consultar)" : "Custom (ask us)" },
                  ]
            }
          />
          {excursion.destinationId === "cabo-frio" && (
            <SelectField label={t("wantsBbq")} id="f-bbq" value={wantsBbq} onChange={setWantsBbq} options={[
              { value: locale === "pt-BR" ? "Sim, tenho interesse" : locale === "es" ? "Sí, me interesa" : "Yes, I'm interested", label: locale === "pt-BR" ? "Sim" : locale === "es" ? "Sí" : "Yes" },
              { value: locale === "pt-BR" ? "Não, sem churrasco" : locale === "es" ? "No, sin parrillada" : "No BBQ", label: locale === "pt-BR" ? "Não" : locale === "es" ? "No" : "No" },
            ]} />
          )}
        </>
      )}

      {/* City tour forms */}
      {["city-tour-cabo-frio", "city-tour-buzios"].includes(excursion.formType) && (
        <>
          <SelectField label={t("numPassengers")} id="f-pass" value={adults} onChange={setAdults} options={["1","2","3","4","5","6","7","8"].map(v => ({ value: v, label: v }))} required />
          <InputField label={t("pousada")} id="f-pousada" value={pousada} onChange={setPousada} placeholder="Ex: Pousada Vista Mar" />
        </>
      )}

      {/* Rio */}
      {excursion.formType === "rio" && (
        <>
          <SelectField label={t("numPassengers")} id="f-pass" value={adults} onChange={setAdults} options={["1","2","3","4","5","6","7","8"].map(v => ({ value: v, label: v }))} required />
          <SelectField
            label={t("excursionType")}
            id="f-exc"
            value={excursionType}
            onChange={setExcursionType}
            required
            options={[
              { value: locale === "pt-BR" ? "Um Dia no Rio de Janeiro (completo)" : locale === "es" ? "Un Día en Río de Janeiro (completo)" : "A Day in Rio de Janeiro (full)", label: locale === "pt-BR" ? "Um Dia no Rio (completo)" : locale === "es" ? "Un Día en Río (completo)" : "A Day in Rio (full)" },
              { value: "Rio Express (Cristo + Pão de Açúcar)", label: "Rio Express (Cristo + Pão de Açúcar)" },
            ]}
          />
          <InputField label={t("pousada")} id="f-pousada" value={pousada} onChange={setPousada} placeholder="Ex: Pousada do Farol" />
        </>
      )}

      {/* Mergulho */}
      {excursion.formType === "mergulho" && (
        <>
          <SelectField
            label={locale === "es" ? "Cantidad de participantes adultos" : locale === "pt-BR" ? "Quantidade de participantes adultos" : "Number of adult participants"}
            id="f-num"
            value={numParticipantsMergulho}
            onChange={updateNumParticipants}
            options={["1","2","3","4","5","6"].map(v => ({ value: v, label: v }))}
            required
          />

          <div className="space-y-4 border-t border-stone-100 pt-4">
            <p className="text-sm font-semibold text-stone-700">
              {locale === "pt-BR" ? "Dados para preparar o equipamento:" : locale === "es" ? "Datos para preparar el equipamiento:" : "Equipment preparation data:"}
            </p>
            {mergulhoParticipants.map((p, i) => (
              <div key={i} className="space-y-3 p-4 bg-stone-50 rounded-xl">
                <p className="text-sm font-medium text-teal-700">{t("participant")} {i + 1}</p>
                <div className="grid grid-cols-3 gap-3">
                  <InputField label={t("suitSize")} id={`suit-${i}`} value={p.suitSize} onChange={(v) => updateParticipant(i, "suitSize", v)} placeholder="PP/P/M/G/GG" />
                  <InputField label={t("weight")} id={`weight-${i}`} value={p.weight} onChange={(v) => updateParticipant(i, "weight", v)} placeholder="70" />
                  <InputField label={t("shoeSize")} id={`shoe-${i}`} value={p.shoeSize} onChange={(v) => updateParticipant(i, "shoeSize", v)} placeholder="42" />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Observations */}
      <div>
        <label htmlFor="f-obs" className="block text-sm font-medium text-stone-700 mb-1">
          {t("observations")}
        </label>
        <textarea
          id="f-obs"
          value={observations}
          onChange={(e) => setObservations(e.target.value)}
          rows={3}
          className="w-full rounded-xl border border-stone-200 px-4 py-2.5 text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent placeholder:text-stone-400 resize-none"
          placeholder={locale === "pt-BR" ? "Alguma observação adicional..." : locale === "es" ? "Alguna observación adicional..." : "Any additional notes..."}
        />
      </div>

      {/* Error message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {/* Generate button */}
      {!generatedLink ? (
        <button
          onClick={generateLink}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-4 rounded-2xl transition-colors text-base"
        >
          {locale === "pt-BR" ? "Preparar mensagem" : locale === "es" ? "Preparar mensaje" : "Prepare message"}
        </button>
      ) : (
        <div className="space-y-3">
          <a
            href={generatedLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-6 py-4 rounded-2xl transition-all shadow-lg"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {t("openWhatsApp")}
          </a>
          <p className="text-xs text-center text-stone-500 leading-relaxed">
            {t("whatsappNote")}
          </p>
          <button
            onClick={() => setGeneratedLink(null)}
            className="w-full text-sm text-stone-400 hover:text-stone-600 underline"
          >
            {locale === "pt-BR" ? "Editar dados" : locale === "es" ? "Editar datos" : "Edit details"}
          </button>
        </div>
      )}
    </div>
  );
}
