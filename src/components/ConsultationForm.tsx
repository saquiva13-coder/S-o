import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ConsultationFormProps {
  preselectedTopic?: string;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({ preselectedTopic }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState('Micoterapia Funcional');
  const [message, setMessage] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    email: string;
    focus: string;
    referenceId: string;
  } | null>(null);

  useEffect(() => {
    if (!preselectedTopic) return;
    if (
      preselectedTopic.includes('Psilocibina') ||
      preselectedTopic.includes('Depresión')
    ) {
      setFocus('Evaluación Psilocibina Clínica');
    } else {
      setFocus('Micoterapia Funcional');
    }
    setMessage((prev) =>
      prev.trim()
        ? prev
        : `Interés en valoración sobre: ${preselectedTopic}.`
    );
  }, [preselectedTopic]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Ingresa tu nombre completo.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Describe brevemente tu motivo de consulta (mínimo 10 caracteres).';
    }
    if (!acceptedTerms) {
      nextErrors.terms = 'Debes confirmar que comprendes el carácter médico-informativo.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const referenceId = `MIC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRecord({
      name: name.trim(),
      email: email.trim(),
      focus,
      referenceId,
    });
  };

  return (
    <section id="consultorio" className="border-t border-[#DFDFD6] bg-[#ECECE5]/60 py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Institutional Info */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#525B54]">
              04. Consultorio Integrativo
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#161A17] text-balance">
              Evaluación médica y acompañamiento terapéutico
            </h2>
            <p className="text-base leading-relaxed text-[#464F48]">
              Nuestro equipo multidisciplinario de medicina integrativa y psicoterapia clínica
              evalúa cada caso de forma individualizada, revisando historial farmacológico,
              analíticas y compatibilidad legal antes de sugerir cualquier protocolo.
            </p>

            <dl className="divide-y divide-[#DFDFD6] border-y border-[#DFDFD6] text-sm">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#525B54]">Modalidad</dt>
                <dd className="font-medium text-[#161A17] text-right">Presencial y Telemedicina</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#525B54]">Duración de valoración inicial</dt>
                <dd className="font-mono text-xs font-medium text-[#161A17] tabular-nums">
                  50 minutos
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#525B54]">Horario de atención</dt>
                <dd className="font-mono text-xs font-medium text-[#161A17] tabular-nums">
                  Lun – Vie · 09:00 – 18:30
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7 rounded-lg border border-[#DFDFD6] bg-white p-6 sm:p-8">
            {submittedRecord ? (
              <div className="py-8 text-center sm:text-left space-y-5">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#ECECE5] text-[#1B4332]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#525B54] tabular-nums">
                    Solicitud registrada · {submittedRecord.referenceId}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#161A17]">
                    Gracias, {submittedRecord.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#464F48]">
                    Hemos registrado tu solicitud de valoración para{' '}
                    <strong className="font-medium text-[#161A17]">
                      {submittedRecord.focus}
                    </strong>
                    . Recibirás el cuestionario de historial clínico en{' '}
                    <span className="font-medium text-[#161A17]">{submittedRecord.email}</span>{' '}
                    en un plazo máximo de 24 horas hábiles.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setName('');
                    setEmail('');
                    setMessage('');
                    setAcceptedTerms(false);
                    setErrors({});
                  }}
                  className="rounded-md border border-[#DFDFD6] px-4 py-2 text-sm font-medium text-[#161A17] hover:bg-[#ECECE5] transition-colors cursor-pointer"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="consult-name" className="block text-sm font-medium text-[#161A17]">
                      Nombre completo
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dra. Sofía Valenzuela"
                      className="mt-1.5 w-full rounded-md border border-[#DFDFD6] bg-[#F6F6F2]/50 px-3.5 py-2.5 text-sm text-[#161A17] placeholder:text-[#848D86] focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#9A3412]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="consult-email" className="block text-sm font-medium text-[#161A17]">
                      Correo electrónico
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@correo.com"
                      className="mt-1.5 w-full rounded-md border border-[#DFDFD6] bg-[#F6F6F2]/50 px-3.5 py-2.5 text-sm text-[#161A17] placeholder:text-[#848D86] focus:border-[#1B4332] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#9A3412]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="consult-focus" className="block text-sm font-medium text-[#161A17]">
                    Área de valoración
                  </label>
                  <select
                    id="consult-focus"
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#DFDFD6] bg-[#F6F6F2]/50 px-3.5 py-2.5 text-sm text-[#161A17] focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  >
                    <option value="Micoterapia Funcional">
                      Micoterapia Funcional (Melena de León, Reishi, Cordyceps, Chaga)
                    </option>
                    <option value="Evaluación Psilocibina Clínica">
                      Evaluación médica para Terapia Asistida con Psilocibina
                    </option>
                    <option value="Integración Psicoterapéutica">
                      Psicoterapia de Integración y Regulación Emocional
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="consult-message" className="block text-sm font-medium text-[#161A17]">
                    Contexto clínico o preguntas principales
                  </label>
                  <textarea
                    id="consult-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Indica brevemente tus objetivos de bienestar, medicación actual si aplica o dudas específicas..."
                    className="mt-1.5 w-full rounded-md border border-[#DFDFD6] bg-[#F6F6F2]/50 px-3.5 py-2.5 text-sm text-[#161A17] placeholder:text-[#848D86] focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#9A3412]">{errors.message}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#464F48] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#9AA39C] text-[#1B4332] focus:ring-[#1B4332]"
                    />
                    <span>
                      Comprendo que la información publicada tiene fines educativos y que cualquier
                      protocolo con hongos funcionales o psilocibina requiere valoración médica y
                      apego estricto al marco legal vigente.
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="mt-1 text-xs text-[#9A3412]">{errors.terms}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#525B54]">
                    Confidencialidad clínica garantizada
                  </span>
                  <button
                    type="submit"
                    className="rounded-md bg-[#1B4332] px-6 py-2.5 text-sm font-medium text-[#F6F6F2] whitespace-nowrap shrink-0 hover:bg-[#143326] transition-colors cursor-pointer"
                  >
                    Solicitar evaluación inicial
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
