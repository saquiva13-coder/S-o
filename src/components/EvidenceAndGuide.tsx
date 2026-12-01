import React, { useState } from 'react';
import { EVIDENCE_ROWS, WELLNESS_GUIDES } from '../data/mycologyData';
import { Copy, Check, ArrowRight } from 'lucide-react';

interface EvidenceAndGuideProps {
  onApplyToConsult: (focusSummary: string) => void;
}

const SCREENING_FLAGS = [
  { id: 'anticoagulants', label: 'Tomo anticoagulantes o antiagregantes' },
  { id: 'ssri', label: 'Tomo antidepresivos ISRS / IRSN / litio' },
  { id: 'renal', label: 'Historial de cálculos renales de oxalato' },
  { id: 'psychiatric', label: 'Antecedentes propios o familiares de psicosis / bipolaridad' },
];

export const EvidenceAndGuide: React.FC<EvidenceAndGuideProps> = ({ onApplyToConsult }) => {
  const [selectedGuideId, setSelectedGuideId] = useState(WELLNESS_GUIDES[0].id);
  const [checkedFlags, setCheckedFlags] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const activeGuide =
    WELLNESS_GUIDES.find((g) => g.id === selectedGuideId) || WELLNESS_GUIDES[0];

  const toggleFlag = (id: string) => {
    setCheckedFlags((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const hasPsilocybinRisk =
    selectedGuideId === 'salud-mental' &&
    (checkedFlags.includes('ssri') || checkedFlags.includes('psychiatric'));

  const hasReishiRisk =
    (selectedGuideId === 'estres-sueno' || selectedGuideId === 'inmunidad') &&
    checkedFlags.includes('anticoagulants');

  const hasChagaRisk =
    selectedGuideId === 'energia' && checkedFlags.includes('renal');

  const handleCopySummary = () => {
    const summaryText = [
      `Orientación Micelia — Objetivo: ${activeGuide.label}`,
      `Especie principal: ${activeGuide.primarySpecies}`,
      `Sinergia sugerida: ${activeGuide.supportingSpecies}`,
      `Formulación de referencia: ${activeGuide.suggestedFormulation}`,
      `Preguntas para el médico:`,
      ...activeGuide.clinicalQuestions.map((q) => `- ${q}`),
    ].join('\n');

    navigator.clipboard?.writeText(summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="evidencia" className="border-t border-[#DFDFD6] bg-[#F6F6F2] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6 space-y-20">
        {/* Part 1: Clinical Evidence Matrix */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-[#525B54]">
                03. Evidencia Científica
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#161A17] text-balance">
                Estudios clínicos publicados y resultados medibles
              </h2>
            </div>
            <p className="text-sm text-[#525B54] max-w-sm">
              Síntesis de ensayos clínicos revisados por pares sobre hongos funcionales y terapia asistida con psilocibina.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-lg border border-[#DFDFD6] bg-white">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#DFDFD6] bg-[#ECECE5]/60 text-xs font-medium text-[#525B54]">
                  <th className="py-3.5 px-5">Especie o compuesto</th>
                  <th className="py-3.5 px-5">Institución / Año</th>
                  <th className="py-3.5 px-5">Muestra</th>
                  <th className="py-3.5 px-5">Indicación evaluada</th>
                  <th className="py-3.5 px-5">Hallazgo principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECECE5]">
                {EVIDENCE_ROWS.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F6F6F2]/70 transition-colors">
                    <td className="py-4 px-5 align-top">
                      <p className="font-medium text-[#161A17]">{row.speciesOrCompound}</p>
                      <p className="mt-0.5 text-xs text-[#525B54]">{row.studyType}</p>
                    </td>
                    <td className="py-4 px-5 align-top text-[#464F48]">
                      <span>{row.institution}</span>
                      <span className="block font-mono text-xs text-[#525B54] tabular-nums mt-0.5">
                        {row.year}
                      </span>
                    </td>
                    <td className="py-4 px-5 align-top font-mono text-xs font-medium text-[#161A17] tabular-nums whitespace-nowrap">
                      {row.sampleSize}
                    </td>
                    <td className="py-4 px-5 align-top text-[#464F48]">{row.indication}</td>
                    <td className="py-4 px-5 align-top font-medium text-[#1B4332]">
                      {row.outcome}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Part 2: Interactive Integrative Orientation Guide (Deterministic educational tool) */}
        <div className="rounded-lg border border-[#DFDFD6] bg-white p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Selector Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#525B54]">
                  Orientador Educativo
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#161A17]">
                  Guía de preparación para tu consulta médica
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#464F48]">
                  Selecciona un objetivo terapéutico y señala posibles interacciones para generar un
                  resumen informativo que puedas revisar con tu médico integrativo.
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#525B54] mb-2.5">
                  1. Objetivo principal
                </p>
                <div className="flex flex-col gap-1.5" role="radiogroup" aria-label="Objetivo principal">
                  {WELLNESS_GUIDES.map((guide) => {
                    const active = guide.id === selectedGuideId;
                    return (
                      <button
                        key={guide.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedGuideId(guide.id)}
                        className={`flex items-center justify-between rounded-md border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1B4332] bg-[#1B4332] text-[#F6F6F2] font-medium'
                            : 'border-[#DFDFD6] bg-[#F6F6F2]/60 text-[#161A17] hover:bg-[#ECECE5]'
                        }`}
                      >
                        <span className="truncate">{guide.label}</span>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#F6F6F2]' : 'text-[#525B54]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#525B54] mb-2.5">
                  2. Cribado rápido de precauciones
                </p>
                <div className="space-y-2">
                  {SCREENING_FLAGS.map((flag) => {
                    const isChecked = checkedFlags.includes(flag.id);
                    return (
                      <label
                        key={flag.id}
                        className="flex items-start gap-2.5 text-sm text-[#38403A] cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleFlag(flag.id)}
                          className="mt-1 h-4 w-4 rounded border-[#9AA39C] text-[#1B4332] focus:ring-[#1B4332]"
                        />
                        <span>{flag.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Structured Output Column */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-md border border-[#DFDFD6] bg-[#F6F6F2] p-6 sm:p-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFDFD6] pb-4">
                  <div>
                    <span className="text-xs text-[#525B54]">Enfoque seleccionado</span>
                    <h4 className="font-serif text-xl font-medium text-[#161A17]">
                      {activeGuide.label}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#DFDFD6] bg-white px-3 py-1.5 text-xs font-medium text-[#161A17] hover:bg-[#ECECE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1B4332]" />
                        <span>Resumen copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#525B54]" />
                        <span>Copiar resumen</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Contextual Safety Alert if flags conflict */}
                {(hasPsilocybinRisk || hasReishiRisk || hasChagaRisk) && (
                  <div className="rounded-md border border-[#E5D3C8] bg-[#FAF5F2] p-4 text-sm text-[#7C2D12]">
                    <p className="font-semibold">Alerta de interacción detectada en tu cribado</p>
                    <p className="mt-1 leading-relaxed">
                      {hasPsilocybinRisk &&
                        'Los antidepresivos serotoninérgicos (ISRS/litio) o antecedentes de psicosis/bipolaridad representan una contraindicación o requieren evaluación psiquiátrica especializada estricta antes de considerar psilocibina. '}
                      {hasReishiRisk &&
                        'Ganoderma lucidum puede potenciar el efecto de fármacos anticoagulantes o antiagregantes. '}
                      {hasChagaRisk &&
                        'Inonotus obliquus aporta oxalatos que deben evitarse ante historial de litiasis renal.'}
                    </p>
                  </div>
                )}

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-md border border-[#DFDFD6] bg-white p-4">
                    <dt className="text-xs text-[#525B54]">Especie / Abordaje principal</dt>
                    <dd className="mt-1 font-medium text-[#161A17]">{activeGuide.primarySpecies}</dd>
                  </div>
                  <div className="rounded-md border border-[#DFDFD6] bg-white p-4">
                    <dt className="text-xs text-[#525B54]">Sinergia complementaria</dt>
                    <dd className="mt-1 font-medium text-[#161A17]">{activeGuide.supportingSpecies}</dd>
                  </div>
                </dl>

                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-[#525B54]">
                    Fundamento fisiológico
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#38403A]">
                    {activeGuide.rationale}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-[#525B54]">
                    Formulación estudiada de referencia
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#161A17]">
                    {activeGuide.suggestedFormulation}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-[#525B54]">
                    Preguntas clave para llevar a consulta
                  </h5>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#38403A] list-disc pl-5">
                    {activeGuide.clinicalQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DFDFD6] pt-4">
                <p className="text-xs text-[#525B54] max-w-md">{activeGuide.safetyNotice}</p>
                <button
                  type="button"
                  onClick={() => onApplyToConsult(activeGuide.label)}
                  className="rounded-md bg-[#1B4332] px-4 py-2 text-sm font-medium text-[#F6F6F2] whitespace-nowrap shrink-0 hover:bg-[#143326] transition-colors cursor-pointer"
                >
                  Consultar este enfoque
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
