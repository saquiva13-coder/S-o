export type SpecimenCategory = 'Todos' | 'Adaptógenos' | 'Neurotróficos' | 'Psilocibina';

export interface Specimen {
  id: string;
  catalogCode: string;
  commonName: string;
  latinName: string;
  category: Exclude<SpecimenCategory, 'Todos'>;
  partUsed: string;
  image?: string;
  plateVariant: 'lions_mane' | 'reishi' | 'cordyceps' | 'chaga' | 'turkey_tail' | 'psilocybe';
  figureCaption: string;
  summary: string;
  activeCompounds: string[];
  mechanism: string;
  standardProtocol: {
    form: string;
    dosage: string;
    timing: string;
    duration: string;
  };
  clinicalNotes: string;
  contraindications: string;
  reference: string;
}

export interface ClinicalPhase {
  step: string;
  title: string;
  duration: string;
  objective: string;
  description: string;
  checklist: string[];
}

export interface EvidenceRow {
  id: string;
  speciesOrCompound: string;
  institution: string;
  year: string;
  sampleSize: string;
  indication: string;
  outcome: string;
  studyType: string;
}

export interface WellnessFocusGuide {
  id: string;
  label: string;
  primarySpecies: string;
  supportingSpecies: string;
  rationale: string;
  suggestedFormulation: string;
  clinicalQuestions: string[];
  safetyNotice: string;
}

export const HERO_MEDIA = {
  atelier: '/src/assets/images/hero_mycology_atelier_1796130793096.jpg',
  therapyRoom: '/src/assets/images/psilocybin_clinical_therapy_1796130794848.jpg',
};

export const SPECIMENS: Specimen[] = [
  {
    id: 'hericium-erinaceus',
    catalogCode: 'ESP-01',
    commonName: 'Melena de León',
    latinName: 'Hericium erinaceus',
    category: 'Neurotróficos',
    partUsed: 'Cuerpo fructífero y micelio',
    image: '/src/assets/images/mushroom_lions_mane_1796130792744.jpg',
    plateVariant: 'lions_mane',
    figureCaption: 'Lám. 01 — Espécimen fresco de Hericium erinaceus en sustrato mineral.',
    summary:
      'Hongo neurotrófico estudiado por su capacidad para estimular la síntesis del factor de crecimiento nervioso (NGF) y apoyar la mielinización neuronal.',
    activeCompounds: ['Hericenonas C–H', 'Erinacinas A–I', 'Beta-D-glucanos (1,3/1,6)'],
    mechanism:
      'Las hericenonas (en el cuerpo fructífero) y las erinacinas (en el micelio) atraviesan la barrera hematoencefálica modulando la vía TrkA/NGF y reduciendo la neuroinflamación microglial.',
    standardProtocol: {
      form: 'Extracto dual hidroalcohólico estandarizado',
      dosage: '1,000 – 2,000 mg/día',
      timing: 'Mañana y primera hora de la tarde',
      duration: 'Ciclos de 8 a 12 semanas',
    },
    clinicalNotes:
      'Ensayos clínicos en adultos de 50 a 80 años mostraron mejoras sostenidas en escalas cognitivas tras 16 semanas de suplementación continua, revirtiendo parcialmente tras la suspensión.',
    contraindications:
      'Precaución en personas con hipersensibilidad documentada a hongos comestibles o alergia respiratoria a esporas.',
    reference: 'Mori et al., Phytotherapy Research (2009); Martínez-Mármol et al., J. Neurochem. (2023).',
  },
  {
    id: 'ganoderma-lucidum',
    catalogCode: 'ESP-02',
    commonName: 'Reishi',
    latinName: 'Ganoderma lucidum',
    category: 'Adaptógenos',
    partUsed: 'Cuerpo fructífero y esporas fracturadas',
    image: '/src/assets/images/mushroom_reishi_1796130793926.jpg',
    plateVariant: 'reishi',
    figureCaption: 'Lám. 02 — Ganoderma lucidum de anillos concéntricos ricos en triterpenoides.',
    summary:
      'Políporo clásico de la farmacopea integrativa empleado para regular el eje hipotálamo-hipófisis-adrenal, modular la inmunidad y favorecer la arquitectura del sueño.',
    activeCompounds: ['Ácidos ganodéricos A–Z', 'Polisacáridos PSP', 'Ergosterol'],
    mechanism:
      'Los triterpenoides oxigenados modulan la respuesta al cortisol y la actividad GABAérgica, mientras que los beta-glucanos interactúan con receptores dectina-1 en macrófagos y células NK.',
    standardProtocol: {
      form: 'Extracto dual (≥ 30% polisacáridos, ≥ 4% triterpenos)',
      dosage: '1,000 – 1,500 mg/día',
      timing: 'Tarde o 60 min antes de dormir',
      duration: 'Uso continuo de 8 semanas con pausa de 2',
    },
    clinicalNotes:
      'Frecuentemente indicado como coadyuvante adaptogénico en cuadros de fatiga crónica, hipervigilancia simpática e insomnio de conciliación.',
    contraindications:
      'Evitar uso concomitante con anticoagulantes cumarínicos, antiagregantes plaquetarios o inmunosupresores sin vigilancia hematológica. Suspender 14 días antes de cirugía.',
    reference: 'Wachtel-Galor et al., Herbal Medicine: Biomolecular Aspects (2011); Jin et al., Cochrane Review.',
  },
  {
    id: 'cordyceps-militaris',
    catalogCode: 'ESP-03',
    commonName: 'Cordyceps',
    latinName: 'Cordyceps militaris',
    category: 'Adaptógenos',
    partUsed: 'Estroma fructífero cultivado',
    image: '/src/assets/images/mushroom_cordyceps_1796130794309.jpg',
    plateVariant: 'cordyceps',
    figureCaption: 'Lám. 03 — Cuerpos fructíferos de Cordyceps militaris en placa de ensayo.',
    summary:
      'Hongo energizante mitocondrial que optimiza la síntesis de ATP celular, la captación máxima de oxígeno (VO₂ máx) y la recuperación metabólica.',
    activeCompounds: ['Cordicepina (3′-desoxiadenosina)', 'Adenosina', 'Ácido cordicépico'],
    mechanism:
      'Activa la vía AMPK celular, mejora la biogénesis mitocondrial y optimiza la eficiencia del intercambio de oxígeno alveolocapilar sin provocar taquicardia catecolaminérgica.',
    standardProtocol: {
      form: 'Extracto acuoso caliente titulado en cordicepina (> 0.3%)',
      dosage: '1,000 – 2,500 mg/día',
      timing: 'Mañana o 45 min previo a esfuerzo físico',
      duration: '6 a 10 semanas',
    },
    clinicalNotes:
      'Útil en protocolos de medicina funcional orientados a astenia posviral, fatiga adrenal y mejora de tolerancia aeróbica en adultos sedentarios o atletas.',
    contraindications:
      'Precaución en trastornos autoinmunes activos sin supervisión y en pacientes bajo tratamiento con anticoagulantes o hipoglucemiantes orales.',
    reference: 'Hirsch et al., Journal of Dietary Supplements (2017); Das et al., Fitoterapia (2021).',
  },
  {
    id: 'inonotus-obliquus',
    catalogCode: 'ESP-04',
    commonName: 'Chaga',
    latinName: 'Inonotus obliquus',
    category: 'Adaptógenos',
    partUsed: 'Esclerocio silvestre sobre abedul (Betula)',
    plateVariant: 'chaga',
    figureCaption: 'Lám. 04 — Estudio botánico del esclerocio melánico de Inonotus obliquus.',
    summary:
      'Esclerocio boreal rico en complejos de melanina, ácido betulínico y superóxido dismutasa, orientado a la protección antioxidante sistémica y equilibrio digestivo.',
    activeCompounds: ['Ácido betulínico', 'Inotodiol', 'Complejos melanina-polifenol'],
    mechanism:
      'Neutraliza radicales libres mediante enzimas SOD endógenas, inhibe citoquinas proinflamatorias (NF-κB) y protege la mucosa gástrica frente al estrés oxidativo.',
    standardProtocol: {
      form: 'Decocción lenta o extracto dual estandarizado',
      dosage: '1,000 – 1,500 mg/día',
      timing: 'En ayunas o junto con el desayuno',
      duration: 'Ciclos de 6 semanas',
    },
    clinicalNotes:
      'El contenido de ácido betulínico depende directamente de la simbiosis natural con la corteza de abedul blanco; se priorizan cosechas certificadas libres de metales pesados.',
    contraindications:
      'Alto contenido en oxalatos: contraindicado en historial de nefrolitiasis oxálica o insuficiencia renal. Precaución con hipoglucemiantes.',
    reference: 'Szychowski et al., Journal of Traditional and Complementary Medicine (2021).',
  },
  {
    id: 'trametes-versicolor',
    catalogCode: 'ESP-05',
    commonName: 'Cola de Pavo',
    latinName: 'Trametes versicolor',
    category: 'Adaptógenos',
    partUsed: 'Cuerpo fructífero completo',
    plateVariant: 'turkey_tail',
    figureCaption: 'Lám. 05 — Morfología laminar concéntrica de Trametes versicolor.',
    summary:
      'Especie de referencia en inmunomodulación integrativa gracias a sus polisacáridos unidos a proteínas (PSK y PSP) y su acción prebiótica sobre la microbiota intestinal.',
    activeCompounds: ['Polisacárido-K (PSK)', 'Polisacaropéptido (PSP)', 'Beta-glucanos'],
    mechanism:
      'Aumenta la proporción de Bifidobacterium y Lactobacillus en el colon mientras estimula la maduración de células dendríticas y la vigilancia inmunológica de mucosas.',
    standardProtocol: {
      form: 'Extracto acuoso caliente (> 35% beta-glucanos)',
      dosage: '1,500 – 3,000 mg/día',
      timing: 'Dividido en dos tomas con comidas',
      duration: '12 semanas continuas',
    },
    clinicalNotes:
      'Uno de los hongos con mayor respaldo clínico hospitalario en Japón y China como terapia integrativa coadyuvante para sostén inmunitario y eje intestino-inmunidad.',
    contraindications:
      'Evaluar compatibilidad con terapias inmunosupresoras postrasplante. Generalmente bien tolerado en dosis estandarizadas.',
    reference: 'Torkelson et al., ISRN Oncology (2012); Pallav et al., Gut Microbes (2014).',
  },
  {
    id: 'psilocybe-cubensis',
    catalogCode: 'ESP-06',
    commonName: 'Psilocibina Clínica',
    latinName: 'Psilocybe cubensis (Triptamina)',
    category: 'Psilocibina',
    partUsed: 'Compuesto activo estandarizado (Psilocibina / Psilocina)',
    plateVariant: 'psilocybe',
    figureCaption: 'Lám. 06 — Estructura laminar y perfil indólico de Psilocybe cubensis.',
    summary:
      'Agonista parcial serotoninérgico utilizado en protocolos clínicos supervisados para depresión resistente, ansiedad existencial y reestructuración de redes neuronales rígidas.',
    activeCompounds: ['Psilocibina (profármaco)', 'Psilocina (4-HO-DMT)', 'Baeocistina'],
    mechanism:
      'Desfosforilada a psilocina, actúa sobre receptores 5-HT2A corticales reduciendo transitoriamente la hiperconectividad de la Red Neuronal por Defecto (DMN) y potenciando la sinaptogénesis vía BDNF/TrkB.',
    standardProtocol: {
      form: 'Protocolo clínico asistido / Microdosis reglada (donde sea legal)',
      dosage: '25 mg psilocibina pura (macrodosis clínica) · 0.1–0.2 g seco (micro)',
      timing: 'Sesión supervisada de 6–8 horas con psicoterapia previa y posterior',
      duration: '1 a 2 sesiones terapéuticas + 4 sesiones de integración',
    },
    clinicalNotes:
      'La eficacia terapéutica depende críticamente del «set & setting»: cribado médico psiquiátrico, preparación psicológica, acompañamiento durante la experiencia e integración estructurada.',
    contraindications:
      'Contraindicación absoluta en antecedentes personales o familiares de primer grado de esquizofrenia, trastorno bipolar tipo I, psicosis o cardiopatía inestable. Interacción directa con litio, ISRS y IMAO.',
    reference: 'Carhart-Harris et al., NEJM (2021); Goodwin et al., NEJM (2022); Davis et al., JAMA Psychiatry (2021).',
  },
];

export const CLINICAL_PHASES: ClinicalPhase[] = [
  {
    step: '01',
    title: 'Preparación y Cribado Médico',
    duration: 'Semanas 1 – 2 · 2 sesiones',
    objective: 'Evaluación cardiovascular, psiquiátrica y construcción de intención terapéutica.',
    description:
      'Antes de cualquier intervención con psilocibina medicinal, el equipo médico realiza una historia clínica exhaustiva, descarte de interacciones farmacológicas (ISRS, litio, antipsicóticos) y sesiones psicoterapéuticas para establecer alianza de confianza.',
    checklist: [
      'Electrocardiograma y control basal de presión arterial',
      'Evaluación de antecedentes psicopatológicos personales y familiares',
      'Acuerdo de acompañamiento seguro e intención clínica',
    ],
  },
  {
    step: '02',
    title: 'Sesión de Dosificación Asistida',
    duration: 'Día central · 6 a 8 horas',
    objective: 'Entorno tranquilo, monitoreo somático y acompañamiento no directivo.',
    description:
      'En una sala acústica y lumínicamente cuidada, el paciente permanece en reposo con antifaz y música instrumental diseñada para facilitar la introspección mientras dos terapeutas clínicos mantienen presencia continua y registro de signos vitales.',
    checklist: [
      'Dosis estandarizada administrada bajo protocolo clínico supervisado',
      'Monitoreo discreto de presión arterial y confort físico',
      'Cierre gradual tras el retorno al estado basal de vigilia',
    ],
  },
  {
    step: '03',
    title: 'Integración Neuroplástica',
    duration: 'Semanas 3 – 8 · 4 sesiones',
    objective: 'Consolidar cambios conductuales durante la ventana de mayor plasticidad sináptica.',
    description:
      'Las semanas posteriores representan un periodo de apertura neuroplástica mediada por BDNF. Las sesiones de psicoterapia de integración traducen las vivencias emocionales en hábitos sostenibles, regulación somática y cambios relacionales.',
    checklist: [
      'Primera sesión de integración dentro de las 24–48 horas posteriores',
      'Plan de hábitos somáticos, sueño y seguimiento clínico a 90 días',
      'Evaluación opcional de coadyuvancia no psicodélica (Melena de León / Reishi)',
    ],
  },
];

export const EVIDENCE_ROWS: EvidenceRow[] = [
  {
    id: 'comp-2022',
    speciesOrCompound: 'Psilocibina (25 mg vs. 1 mg)',
    institution: 'COMPASS / King’s College London',
    year: '2022',
    sampleSize: 'n = 233',
    indication: 'Depresión resistente al tratamiento',
    outcome: '−12.0 puntos en escala MADRS a la semana 3 frente a control',
    studyType: 'Ensayo clínico Fase IIb',
  },
  {
    id: 'imp-2021',
    speciesOrCompound: 'Psilocibina vs. Escitalopram',
    institution: 'Imperial College London (NEJM)',
    year: '2021',
    sampleSize: 'n = 59',
    indication: 'Trastorno depresivo mayor moderado a grave',
    outcome: '57% de remisión clínica (QIDS-SR-16) a las 6 semanas',
    studyType: 'Ensayo aleatorizado doble ciego',
  },
  {
    id: 'jhu-2016',
    speciesOrCompound: 'Psilocibina asistida',
    institution: 'Johns Hopkins University',
    year: '2016',
    sampleSize: 'n = 51',
    indication: 'Ansiedad y depresión en enfermedad oncológica',
    outcome: '78% mantuvo reducción clínica significativa a los 6 meses',
    studyType: 'Ensayo cruzado doble ciego',
  },
  {
    id: 'her-2009',
    speciesOrCompound: 'Hericium erinaceus (Melena de León)',
    institution: 'Hokuto Bio Lab / Isogo Clinic',
    year: '2009',
    sampleSize: 'n = 30',
    indication: 'Deterioro cognitivo leve (50–80 años)',
    outcome: 'Incremento significativo sostenido en escala HDS-R en semana 16',
    studyType: 'Ensayo controlado con placebo',
  },
  {
    id: 'cor-2017',
    speciesOrCompound: 'Cordyceps militaris (mezcla estandarizada)',
    institution: 'University of North Carolina',
    year: '2017',
    sampleSize: 'n = 28',
    indication: 'Tolerancia al ejercicio de alta intensidad',
    outcome: '+10.9% mejora en VO₂ máx tras 3 semanas de dosificación',
    studyType: 'Ensayo aleatorizado doble ciego',
  },
  {
    id: 'tra-2012',
    speciesOrCompound: 'Trametes versicolor (Cola de Pavo)',
    institution: 'Bastyr University / Univ. of Minnesota',
    year: '2012',
    sampleSize: 'n = 11',
    indication: 'Recuperación inmunológica posradioterapia',
    outcome: 'Recuperación acelerada de linfocitos NK y células T CD8+',
    studyType: 'Ensayo clínico Fase I',
  },
];

export const WELLNESS_GUIDES: WellnessFocusGuide[] = [
  {
    id: 'cognicion',
    label: 'Claridad cognitiva y memoria',
    primarySpecies: 'Hericium erinaceus (Melena de León)',
    supportingSpecies: 'Cordyceps militaris',
    rationale:
      'La combinación de hericenonas neurotróficas con el soporte de ATP mitocondrial favorece el enfoque sostenido sin estimulación simpática ni caídas vespertinas.',
    suggestedFormulation:
      'Extracto dual de cuerpo fructífero de Melena de León (1,000 mg/día por la mañana) combinado con 500–1,000 mg de Cordyceps antes del mediodía.',
    clinicalQuestions: [
      '¿Qué porcentaje de beta-glucanos y hericenonas certifica el laboratorio mediante HPLC?',
      '¿Presento algún déficit de vitamina B12, hierro o función tiroidea que explique la niebla mental?',
      '¿Cuál es la duración óptima del primer ciclo antes de reevaluar respuesta cognitiva?',
    ],
    safetyNotice:
      'Los hongos funcionales no sustituyen el abordaje neurológico ante pérdida de memoria aguda o progresiva.',
  },
  {
    id: 'estres-sueno',
    label: 'Estrés crónico y arquitectura del sueño',
    primarySpecies: 'Ganoderma lucidum (Reishi)',
    supportingSpecies: 'Hericium erinaceus',
    rationale:
      'Los ácidos ganodéricos triterpénicos ayudan a amortiguar la hiperreactividad del eje cortisol-adrenal y favorecen la transición hacia fases de sueño profundo.',
    suggestedFormulation:
      'Extracto dual de Reishi titulado en triterpenos (> 4%), administrado 60 a 90 minutos antes de acostarse durante 8 semanas.',
    clinicalQuestions: [
      '¿Tomo actualmente anticoagulantes, antiagregantes o medicación hipotensora que interactúe con Ganoderma?',
      '¿Sería recomendable medir curva de cortisol salival antes de iniciar el protocolo adaptogénico?',
    ],
    safetyNotice:
      'Evitar Reishi en las dos semanas previas a cualquier procedimiento quirúrgico o dental invasivo.',
  },
  {
    id: 'energia',
    label: 'Vitalidad física y fatiga celular',
    primarySpecies: 'Cordyceps militaris',
    supportingSpecies: 'Inonotus obliquus (Chaga)',
    rationale:
      'Cordyceps optimiza el metabolismo aeróbico y la síntesis de ATP, mientras que los polifenoles melánicos del Chaga atenúan el estrés oxidativo inducido por el esfuerzo.',
    suggestedFormulation:
      '1,500 mg de extracto acuoso de Cordyceps militaris por la mañana junto con hidratación mineral adecuada.',
    clinicalQuestions: [
      '¿El extracto proviene de cuerpo fructífero cultivado (Cordyceps militaris) y no solo de micelio en grano?',
      '¿Existen antecedentes de litiasis renal oxálica que desaconsejen incorporar Chaga?',
    ],
    safetyNotice:
      'Descartar anemia, apnea del sueño o disfunción tiroidea ante cuadros de fatiga persistente.',
  },
  {
    id: 'salud-mental',
    label: 'Depresión resistente e integración emocional',
    primarySpecies: 'Psilocibina en entorno clínico asistido',
    supportingSpecies: 'Acompañamiento psicoterapéutico y Melena de León en fase de integración',
    rationale:
      'La terapia asistida con psilocibina promueve flexibilidad cognitiva y ruptura de patrones rumiativos cuando se ejecuta bajo cribado médico, dosis exacta e integración psicológica.',
    suggestedFormulation:
      'Únicamente en protocolos clínicos habilitados o ensayos autorizados: 2 sesiones preparatorias, 1 sesión supervisada y 4 sesiones de integración posterior.',
    clinicalQuestions: [
      '¿Qué marco regulatorio rige actualmente los ensayos o terapias con psilocibina en mi país o jurisdicción?',
      '¿Cómo debe realizarse la retirada supervisada (tapering) de antidepresivos ISRS antes de una evaluación?',
      '¿Qué cribado psiquiátrico y cardiovascular se exige previo al protocolo?',
    ],
    safetyNotice:
      'Advertencia clínica: la psilocibina está sujeta a regulación legal estricta en la mayoría de jurisdicciones y nunca debe autoadministrarse ante trastornos psicóticos, bipolares o medicación serotoninérgica.',
  },
  {
    id: 'inmunidad',
    label: 'Inmunomodulación y microbiota',
    primarySpecies: 'Trametes versicolor (Cola de Pavo)',
    supportingSpecies: 'Ganoderma lucidum (Reishi)',
    rationale:
      'Los complejos polisacaropéptidos (PSK/PSP) nutren bacterias comensales beneficiosas y regulan la respuesta inmunitaria innata y adaptativa sin hiperactivación.',
    suggestedFormulation:
      '2,000 mg/día de extracto acuoso de Trametes versicolor con > 35% de beta-glucanos, dividido con alimentos.',
    clinicalQuestions: [
      '¿El certificado de análisis garantiza ausencia de metales pesados y micotoxinas?',
      '¿Mi condición autoinmune o tratamiento oncológico actual permite el uso de polisacáridos fúngicos?',
    ],
    safetyNotice:
      'En pacientes oncológicos o trasplantados, todo extracto micológico debe ser aprobado explícitamente por el especialista tratante.',
  },
];
