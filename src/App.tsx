import React, { useMemo, useState } from 'react';
import { ArrowDownRight, Search } from 'lucide-react';
import { Header } from './components/Header';
import { BotanicalLinePlate, SafeSpecimenMedia } from './components/BotanicalPlate';
import { SpecimenModal } from './components/SpecimenModal';
import { TherapyProtocols } from './components/TherapyProtocols';
import { EvidenceAndGuide } from './components/EvidenceAndGuide';
import { ConsultationForm } from './components/ConsultationForm';
import { HERO_MEDIA, SPECIMENS, Specimen, SpecimenCategory } from './data/mycologyData';

const CATEGORIES: SpecimenCategory[] = [
  'Todos',
  'Adaptógenos',
  'Neurotróficos',
  'Psilocibina',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<SpecimenCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecimen, setSelectedSpecimen] = useState<Specimen | null>(null);
  const [consultTopic, setConsultTopic] = useState<string>('');

  const filteredSpecimens = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPECIMENS.filter((item) => {
      const matchesCat = activeCategory === 'Todos' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.commonName.toLowerCase().includes(q) ||
        item.latinName.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.activeCompounds.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const scrollToConsult = (topic?: string) => {
    if (topic) setConsultTopic(topic);
    const el = document.getElementById('consultorio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="inicio" className="min-h-screen bg-[#F6F6F2] text-[#161A17]">
      <Header onOpenConsult={() => scrollToConsult()} />

      <main>
        {/* HERO SECTION */}
        <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#525B54]">
                  Medicina Integrativa · Micoterapia · Investigación Clínica
                </p>
                <h1 className="mt-5 font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[#161A17] text-balance">
                  Hongos medicinales y psilocibina desde el rigor botánico y clínico
                </h1>
                <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#464F48]">
                  Un compendio de medicina alternativa basada en evidencia sobre extractos
                  fúngicos funcionales, neuroplasticidad y terapia asistida con psilocibina bajo
                  criterios médicos de seguridad.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#compendio"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1B4332] px-5 py-3 text-sm font-medium text-[#F6F6F2] whitespace-nowrap shrink-0 hover:bg-[#143326] transition-colors duration-150"
                  >
                    <span>Explorar compendio</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#psilocibina"
                    className="py-2 text-sm font-medium text-[#161A17] border-b border-[#161A17]/30 hover:border-[#1B4332] hover:text-[#1B4332] transition-colors whitespace-nowrap shrink-0"
                  >
                    Protocolos con psilocibina
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-[#DFDFD6] pt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#525B54]">
                <span>Extractos estandarizados en cuerpos fructíferos</span>
                <span aria-hidden="true">·</span>
                <span>Revisión bibliográfica actualizada 2026</span>
              </div>
            </div>

            {/* Right Hero Photography */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="flex-1 overflow-hidden rounded-lg border border-[#DFDFD6] bg-[#ECECE5]">
                <SafeSpecimenMedia
                  src={HERO_MEDIA.atelier}
                  alt="Laboratorio botánico y botica de hongos medicinales con frascos ámbar y balanza analítica"
                  fallbackTitle="Laboratorio de micoterapia integrativa"
                  plateVariant="reishi"
                  className="aspect-[16/9] lg:h-full w-full object-cover"
                />
              </div>
              <p className="mt-2.5 font-serif text-xs italic text-[#525B54]">
                Fig. 01 — Mesa de formulación micológica: cuerpos fructíferos deshidratados y extractos titulados.
              </p>
            </div>
          </div>

          {/* 4-Column Operational Summary Strip below Hero Split */}
          <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 border-y border-[#DFDFD6] bg-white rounded-lg border overflow-hidden">
            <div className="p-5 sm:p-6 border-b lg:border-b-0 border-r border-[#DFDFD6]">
              <dt className="text-xs text-[#525B54]">Monografías documentadas</dt>
              <dd className="mt-1.5 font-mono text-2xl font-medium text-[#161A17] tabular-nums">
                6 Especies
              </dd>
            </div>
            <div className="p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#DFDFD6]">
              <dt className="text-xs text-[#525B54]">Estandarización de extractos</dt>
              <dd className="mt-1.5 font-mono text-2xl font-medium text-[#161A17] tabular-nums">
                ≥ 30% Beta-glucanos
              </dd>
            </div>
            <div className="p-5 sm:p-6 border-r border-[#DFDFD6]">
              <dt className="text-xs text-[#525B54]">Modelo asistido</dt>
              <dd className="mt-1.5 font-mono text-2xl font-medium text-[#161A17] tabular-nums">
                3 Fases Clínicas
              </dd>
            </div>
            <div className="p-5 sm:p-6">
              <dt className="text-xs text-[#525B54]">Criterio terapéutico</dt>
              <dd className="mt-1.5 font-serif text-xl sm:text-2xl font-medium text-[#1B4332]">
                Supervisión Médica
              </dd>
            </div>
          </dl>
        </section>

        {/* SECTION 01: COMPENDIO MICOLÓGICO */}
        <section id="compendio" className="border-t border-[#DFDFD6] bg-[#F6F6F2] py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-[#525B54]">
                  01. Compendio Micológico
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#161A17] text-balance">
                  Especies clave en micoterapia e investigación clínica
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#464F48]">
                  Selecciona cualquier espécimen para consultar su perfil bioactivo, mecanismo
                  fisiológico, rango de dosis estandarizado y contraindicaciones.
                </p>
              </div>

              {/* Filter & Search Toolbar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div
                  role="tablist"
                  aria-label="Filtrar por categoría micológica"
                  className="inline-flex items-center gap-1 rounded-md bg-[#ECECE5] p-1 overflow-x-auto"
                >
                  {CATEGORIES.map((category) => {
                    const active = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(category)}
                        className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-white text-[#161A17] shadow-xs'
                            : 'text-[#525B54] hover:text-[#161A17]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#525B54]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Buscar hongo o compuesto activo"
                    placeholder="Buscar especie o compuesto..."
                    className="w-full sm:w-56 rounded-md border border-[#DFDFD6] bg-white pl-9 pr-3 py-2 text-xs text-[#161A17] placeholder:text-[#848D86] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Specimen Catalog Grid */}
            {filteredSpecimens.length === 0 ? (
              <div className="mt-12 rounded-lg border border-[#DFDFD6] bg-white p-12 text-center">
                <p className="font-serif text-xl text-[#161A17]">
                  No se encontraron especímenes para «{searchQuery}»
                </p>
                <p className="mt-2 text-sm text-[#525B54]">
                  Prueba buscando por nombre común, especie latina o compuesto como «hericenonas» o «psilocina».
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('Todos');
                    setSearchQuery('');
                  }}
                  className="mt-5 rounded-md border border-[#DFDFD6] px-4 py-2 text-xs font-medium text-[#161A17] hover:bg-[#ECECE5] transition-colors cursor-pointer"
                >
                  Restablecer filtros
                </button>
              </div>
            ) : (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredSpecimens.map((specimen) => (
                  <article
                    key={specimen.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#DFDFD6] bg-white transition-colors duration-150 hover:border-[#9AA39C]"
                  >
                    <div>
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#ECECE5] bg-[#ECECE5]">
                        {specimen.image ? (
                          <SafeSpecimenMedia
                            src={specimen.image}
                            alt={`${specimen.commonName} (${specimen.latinName})`}
                            fallbackTitle={specimen.commonName}
                            plateVariant={specimen.plateVariant}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <BotanicalLinePlate
                            variant={specimen.plateVariant}
                            code={specimen.catalogCode}
                          />
                        )}
                      </div>

                      <div className="p-6">
                        {/* Clean unboxed metadata (Zero-Pill Discipline) */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B54]">
                          <span className="font-mono tabular-nums">{specimen.catalogCode}</span>
                          <span aria-hidden="true">·</span>
                          <span>{specimen.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="italic font-serif">{specimen.latinName}</span>
                        </div>

                        <h3 className="mt-2 font-serif text-2xl font-medium text-[#161A17]">
                          {specimen.commonName}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#464F48]">
                          {specimen.summary}
                        </p>

                        <p className="mt-4 text-xs text-[#525B54]">
                          <span className="font-medium text-[#161A17]">Bioactivos: </span>
                          {specimen.activeCompounds.slice(0, 2).join(', ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#ECECE5] px-6 py-4">
                      <span className="font-mono text-xs text-[#525B54] tabular-nums">
                        {specimen.standardProtocol.dosage.split('·')[0].trim()}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedSpecimen(specimen)}
                        className="text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Ver monografía
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* EDITORIAL PULL QUOTE INTERLUDE */}
        <section className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
          <blockquote className="border-y border-[#DFDFD6] py-10 text-center max-w-3xl mx-auto">
            <p className="font-serif text-2xl sm:text-3xl italic leading-snug text-[#161A17]">
              «La medicina micológica une dos lenguajes complementarios: la modulación biológica
              sostenida de los hongos adaptógenos y la apertura neuroplástica de la terapia
              psicodélica supervisada.»
            </p>
            <footer className="mt-4 text-xs font-mono uppercase tracking-widest text-[#525B54]">
              Principio Editorial Micelia · Enfoque Integrativo
            </footer>
          </blockquote>
        </section>

        {/* SECTION 02: PSILOCIBINA MEDICINAL */}
        <TherapyProtocols onSelectConsult={(focus) => scrollToConsult(focus)} />

        {/* SECTION 03: EVIDENCIA Y ORIENTADOR */}
        <EvidenceAndGuide onApplyToConsult={(topic) => scrollToConsult(topic)} />

        {/* SECTION 04: CONSULTORIO Y FORMULARIO */}
        <ConsultationForm preselectedTopic={consultTopic} />
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#DFDFD6] bg-[#F6F6F2] py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col md:flex-row justify-between gap-10 border-b border-[#DFDFD6] pb-10">
            <div className="max-w-md">
              <span className="font-serif text-2xl font-medium text-[#161A17]">Micelia</span>
              <p className="mt-3 text-xs leading-relaxed text-[#525B54]">
                Aviso médico y legal: El contenido de este portal es estrictamente informativo y
                educativo sobre micoterapia funcional e investigación clínica en psilocibina. No
                constituye diagnóstico, prescripción médica ni promoción del consumo no supervisado
                de sustancias fiscalizadas.
              </p>
            </div>

            <div className="flex flex-wrap gap-12 text-sm">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#525B54]">
                  Secciones
                </p>
                <ul className="space-y-2 text-[#464F48]">
                  <li>
                    <a href="#compendio" className="hover:text-[#161A17]">
                      Compendio
                    </a>
                  </li>
                  <li>
                    <a href="#psilocibina" className="hover:text-[#161A17]">
                      Psilocibina Clínica
                    </a>
                  </li>
                  <li>
                    <a href="#evidencia" className="hover:text-[#161A17]">
                      Evidencia Científica
                    </a>
                  </li>
                  <li>
                    <a href="#consultorio" className="hover:text-[#161A17]">
                      Consultorio
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#525B54]">
                  Contacto Clínico
                </p>
                <ul className="space-y-2 text-[#464F48]">
                  <li>consulta@micelia-integrativa.org</li>
                  <li>Atención presencial y telemedicina</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525B54]">
            <span>© 2026 Micelia Medicina Integrativa. Todos los derechos reservados.</span>
            <span>Protocolos educativos basados en literatura científica revisada por pares.</span>
          </div>
        </div>
      </footer>

      {/* MONOGRAPH MODAL */}
      <SpecimenModal
        specimen={selectedSpecimen}
        onClose={() => setSelectedSpecimen(null)}
        onConsultWithSpecimen={(name) => scrollToConsult(name)}
      />
    </div>
  );
}
