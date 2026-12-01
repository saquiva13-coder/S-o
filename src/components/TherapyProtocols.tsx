import React, { useState } from 'react';
import { CLINICAL_PHASES, HERO_MEDIA } from '../data/mycologyData';
import { SafeSpecimenMedia } from './BotanicalPlate';
import { Check, ShieldAlert } from 'lucide-react';

interface TherapyProtocolsProps {
  onSelectConsult: (focus: string) => void;
}

export const TherapyProtocols: React.FC<TherapyProtocolsProps> = ({ onSelectConsult }) => {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [regimenView, setRegimenView] = useState<'macro' | 'micro'>('macro');

  const activePhase = CLINICAL_PHASES[activePhaseIndex];

  return (
    <section id="psilocibina" className="border-t border-[#DFDFD6] bg-[#ECECE5]/60 py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Intro */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#525B54]">
            02. Psilocibina Medicinal
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#161A17] text-balance">
            Terapia asistida y neuroplasticidad en un marco clínico seguro
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#464F48]">
            La psilocibina (4-fosforiloxi-N,N-dimetiltriptamina) ha dejado de ser un objeto marginal
            para convertirse en uno de los compuestos más investigados en psiquiatría integrativa. Su
            eficacia clínica exige preparación médica, entorno terapéutico cuidado e integración posterior.
          </p>
        </div>

        {/* 2-Column Split: Architectural Sanctuary + 3-Phase Protocol Selector */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 overflow-hidden rounded-lg border border-[#DFDFD6] bg-white">
              <SafeSpecimenMedia
                src={HERO_MEDIA.therapyRoom}
                alt="Sala clínica tranquila para terapia asistida con psilocibina e integración"
                fallbackTitle="Santuario clínico de integración"
                plateVariant="psilocybe"
                className="h-72 lg:h-full w-full object-cover"
              />
            </div>
            <p className="mt-2.5 font-serif text-xs italic text-[#525B54]">
              Fig. 02 — Diseño arquitectónico de sala terapéutica orientada a reducir estímulos invasivos durante la sesión.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-[#DFDFD6] bg-white p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ECECE5] pb-5">
                <h3 className="font-serif text-xl font-medium text-[#161A17]">
                  Arquitectura del proceso terapéutico
                </h3>
                {/* Segmented Phase Controls */}
                <div
                  role="tablist"
                  aria-label="Fases del protocolo clínico"
                  className="inline-flex items-center gap-1 rounded-md bg-[#ECECE5] p-1"
                >
                  {CLINICAL_PHASES.map((phase, idx) => (
                    <button
                      key={phase.step}
                      type="button"
                      role="tab"
                      aria-selected={activePhaseIndex === idx}
                      onClick={() => setActivePhaseIndex(idx)}
                      className={`rounded px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        activePhaseIndex === idx
                          ? 'bg-white text-[#161A17] shadow-xs'
                          : 'text-[#525B54] hover:text-[#161A17]'
                      }`}
                    >
                      Fase {phase.step}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B54] font-mono tabular-nums">
                  <span>Fase {activePhase.step}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePhase.duration}</span>
                </div>
                <h4 className="mt-2 font-serif text-2xl font-medium text-[#161A17]">
                  {activePhase.title}
                </h4>
                <p className="mt-1 text-sm font-medium text-[#1B4332]">{activePhase.objective}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#464F48]">
                  {activePhase.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#ECECE5] pt-5">
                  {activePhase.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#161A17]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#ECECE5] pt-5">
              <span className="text-xs text-[#525B54]">
                Protocolo alineado con guías clínicas Johns Hopkins y COMPASS
              </span>
              <button
                type="button"
                onClick={() => onSelectConsult('Evaluación Psilocibina Clínica')}
                className="rounded-md border border-[#1B4332] px-4 py-2 text-sm font-medium text-[#1B4332] whitespace-nowrap shrink-0 hover:bg-[#1B4332] hover:text-[#F6F6F2] transition-colors cursor-pointer"
              >
                Solicitar valoración clínica
              </button>
            </div>
          </div>
        </div>

        {/* Regimen Comparison: Macrodosis Clínica vs Microdosificación */}
        <div className="mt-12 rounded-lg border border-[#DFDFD6] bg-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ECECE5] pb-5">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#161A17]">
                Comparativa de regímenes estudiados
              </h3>
              <p className="mt-1 text-sm text-[#525B54]">
                Diferencias farmacológicas, evidencia actual y parámetros de seguridad según dosis.
              </p>
            </div>
            <div className="inline-flex items-center gap-1 rounded-md bg-[#ECECE5] p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setRegimenView('macro')}
                className={`rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  regimenView === 'macro'
                    ? 'bg-white text-[#161A17] shadow-xs'
                    : 'text-[#525B54] hover:text-[#161A17]'
                }`}
              >
                Macrodosis Terapéutica
              </button>
              <button
                type="button"
                onClick={() => setRegimenView('micro')}
                className={`rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  regimenView === 'micro'
                    ? 'bg-white text-[#161A17] shadow-xs'
                    : 'text-[#525B54] hover:text-[#161A17]'
                }`}
              >
                Microdosificación
              </button>
            </div>
          </div>

          {regimenView === 'macro' ? (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="border-b md:border-b-0 md:border-r border-[#ECECE5] pb-4 md:pb-0 md:pr-6">
                <p className="text-xs text-[#525B54]">Rango de dosis estándar</p>
                <p className="mt-1.5 font-mono text-xl font-medium text-[#161A17] tabular-nums">
                  20 – 25 mg
                </p>
                <p className="mt-1 text-xs text-[#525B54]">Psilocibina pura equivalente</p>
              </div>
              <div className="border-b md:border-b-0 md:border-r border-[#ECECE5] pb-4 md:pb-0 md:pr-6">
                <p className="text-xs text-[#525B54]">Frecuencia de exposición</p>
                <p className="mt-1.5 font-mono text-xl font-medium text-[#161A17] tabular-nums">
                  1 – 2 sesiones
                </p>
                <p className="mt-1 text-xs text-[#525B54]">Espaciadas 4 a 6 semanas</p>
              </div>
              <div className="border-b md:border-b-0 md:border-r border-[#ECECE5] pb-4 md:pb-0 md:pr-6">
                <p className="text-xs text-[#525B54]">Nivel de evidencia clínica</p>
                <p className="mt-1.5 font-serif text-xl font-medium text-[#1B4332]">
                  Fase IIb / III
                </p>
                <p className="mt-1 text-xs text-[#525B54]">Depresión resistente y ansiedad</p>
              </div>
              <div>
                <p className="text-xs text-[#525B54]">Requisito indispensable</p>
                <p className="mt-1.5 text-sm font-medium text-[#161A17]">
                  Supervisión médico-psicológica continua durante 6–8 horas y psicoterapia de integración.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="border-b md:border-b-0 md:border-r border-[#ECECE5] pb-4 md:pb-0 md:pr-6">
                <p className="text-xs text-[#525B54]">Rango subperceptual</p>
                <p className="mt-1.5 font-mono text-xl font-medium text-[#161A17] tabular-nums">
                  0.1 – 0.25 g
                </p>
                <p className="mt-1 text-xs text-[#525B54]">Hongo seco (≈ 1–2.5 mg psilocibina)</p>
              </div>
              <div className="border-b md:border-b-0 md:border-r border-[#ECECE5] pb-4 md:pb-0 md:pr-6">
                <p className="text-xs text-[#525B54]">Esquema Fadiman / Stamets</p>
                <p className="mt-1.5 font-mono text-xl font-medium text-[#161A17] tabular-nums">
                  1 día sí / 2 no
                </p>
                <p className="mt-1 text-xs text-[#525B54]">Ciclos de 4 semanas con pausa</p>
              </div>
              <div className="border-b md:border-b-0 md:border-r border-[#ECECE5] pb-4 md:pb-0 md:pr-6">
                <p className="text-xs text-[#525B54]">Nivel de evidencia clínica</p>
                <p className="mt-1.5 font-serif text-xl font-medium text-[#161A17]">
                  Observacional
                </p>
                <p className="mt-1 text-xs text-[#525B54]">Efecto placebo relevante en estudios</p>
              </div>
              <div>
                <p className="text-xs text-[#525B54]">Cautela cardiovascular</p>
                <p className="mt-1.5 text-sm font-medium text-[#161A17]">
                  El uso crónico diario sin pausas se evita por afinidad teórica al receptor valvular 5-HT2B.
                </p>
              </div>
            </div>
          )}

          {/* Medical Guardrail Banner (hairline border, no thick left stripe) */}
          <div className="mt-6 flex items-start gap-3 rounded-md border border-[#E5D3C8] bg-[#FAF5F2] p-4 text-sm text-[#4A2511]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3412]" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="font-semibold">Criterios de exclusión clínica:</strong> La
              psilocibina está contraindicada en personas con antecedentes personales o familiares de
              primer grado de psicosis, esquizofrenia o trastorno bipolar tipo I, hipertensión no
              controlada o uso concurrente de litio e inhibidores de la monoaminooxidasa (IMAO).
              Respete siempre el marco legal vigente en su país.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
