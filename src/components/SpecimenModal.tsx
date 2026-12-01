import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { Specimen } from '../data/mycologyData';
import { SafeSpecimenMedia, BotanicalLinePlate } from './BotanicalPlate';

interface SpecimenModalProps {
  specimen: Specimen | null;
  onClose: () => void;
  onConsultWithSpecimen: (specimenName: string) => void;
}

export const SpecimenModal: React.FC<SpecimenModalProps> = ({
  specimen,
  onClose,
  onConsultWithSpecimen,
}) => {
  useEffect(() => {
    if (!specimen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [specimen, onClose]);

  if (!specimen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161A17]/55 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="specimen-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#DFDFD6] bg-[#F6F6F2] text-[#161A17] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Strip */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DFDFD6] bg-[#F6F6F2]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-[#525B54] font-mono tabular-nums">
            <span>{specimen.catalogCode}</span>
            <span aria-hidden="true">·</span>
            <span>{specimen.category}</span>
            <span aria-hidden="true">·</span>
            <span className="italic font-serif text-sm text-[#161A17]">{specimen.latinName}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar monografía"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DFDFD6] text-[#161A17] hover:bg-[#ECECE5] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Media Presentation */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#DFDFD6]">
          <div className="md:col-span-5 bg-[#ECECE5] border-b md:border-b-0 md:border-r border-[#DFDFD6]">
            {specimen.image ? (
              <SafeSpecimenMedia
                src={specimen.image}
                alt={`${specimen.commonName} (${specimen.latinName})`}
                fallbackTitle={specimen.commonName}
                plateVariant={specimen.plateVariant}
                className="aspect-[4/3] md:h-full w-full object-cover"
              />
            ) : (
              <div className="aspect-[4/3] md:h-full w-full">
                <BotanicalLinePlate variant={specimen.plateVariant} code={specimen.catalogCode} />
              </div>
            )}
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white">
            <div>
              <p className="text-xs text-[#525B54] mb-2">{specimen.partUsed}</p>
              <h2 id="specimen-modal-title" className="font-serif text-3xl font-medium text-[#161A17]">
                {specimen.commonName}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#38403A]">{specimen.summary}</p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#ECECE5]">
              <p className="text-xs font-medium text-[#525B54] mb-2">Compuestos bioactivos clave</p>
              <p className="text-sm font-medium text-[#161A17]">
                {specimen.activeCompounds.join('  ·  ')}
              </p>
            </div>
          </div>
        </div>

        {/* Accession Metadata & Clinical Protocol */}
        <div className="p-6 sm:p-8 space-y-6 bg-[#F6F6F2]">
          <div>
            <h3 className="font-serif text-lg font-medium text-[#161A17] mb-2">
              Mecanismo de acción fisiológico
            </h3>
            <p className="text-[15px] leading-relaxed text-[#38403A]">{specimen.mechanism}</p>
          </div>

          <div className="rounded-md border border-[#DFDFD6] bg-white p-5">
            <h3 className="font-serif text-lg font-medium text-[#161A17] mb-4">
              Protocolo orientativo de referencia
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="border-b border-[#ECECE5] pb-3">
                <dt className="text-xs text-[#525B54]">Forma recomendada</dt>
                <dd className="mt-1 font-medium text-[#161A17]">{specimen.standardProtocol.form}</dd>
              </div>
              <div className="border-b border-[#ECECE5] pb-3">
                <dt className="text-xs text-[#525B54]">Rango de dosificación</dt>
                <dd className="mt-1 font-mono text-[13px] font-medium text-[#161A17] tabular-nums">
                  {specimen.standardProtocol.dosage}
                </dd>
              </div>
              <div className="border-b sm:border-b-0 border-[#ECECE5] pb-3 sm:pb-0">
                <dt className="text-xs text-[#525B54]">Momento de administración</dt>
                <dd className="mt-1 font-medium text-[#161A17]">{specimen.standardProtocol.timing}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#525B54]">Duración sugerida</dt>
                <dd className="mt-1 font-medium text-[#161A17]">{specimen.standardProtocol.duration}</dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-[#161A17] mb-1.5">Contexto clínico</h4>
              <p className="text-sm leading-relaxed text-[#464F48]">{specimen.clinicalNotes}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#7C2D12] mb-1.5">
                Contraindicaciones y precauciones
              </h4>
              <p className="text-sm leading-relaxed text-[#464F48]">{specimen.contraindications}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DFDFD6] pt-5">
            <p className="text-xs text-[#525B54] max-w-md">
              Referencia bibliográfica: <span className="italic">{specimen.reference}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onConsultWithSpecimen(specimen.commonName);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-[#F6F6F2] whitespace-nowrap shrink-0 hover:bg-[#143326] transition-colors cursor-pointer"
            >
              <span>Consultar sobre {specimen.commonName}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
