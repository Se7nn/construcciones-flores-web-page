import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import {
  BRAND_CONFIG,
  MODALITY_OPTIONS,
  SERVICE_CONTEXTS,
  SERVICE_OPTIONS,
  type ContractModality,
  type ServiceValue,
} from '../data/siteData';

interface QuoteSectionProps {
  selectedService: ServiceValue;
  onServiceChange: (service: ServiceValue) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface PreparedQuote {
  message: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

export function QuoteSection({
  selectedService,
  onServiceChange,
  nameInputRef,
}: QuoteSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [modality, setModality] = useState<ContractModality>(
    'A todo costo (materiales + mano de obra)',
  );
  const [zone, setZone] = useState('');
  const [details, setDetails] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sent' | 'fallback'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedQuote, setPreparedQuote] = useState<PreparedQuote | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setPreparedQuote(null);
    setSubmitStatus('idle');
  }, [selectedService, modality]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck || isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedZone = zone.trim();
    const trimmedDetails = details.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Por favor ingresa tu nombre completo.');
      nameInputRef.current?.focus();
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 6) {
      setErrorMsg('Por favor ingresa un número de celular o WhatsApp válido.');
      return;
    }

    setErrorMsg(null);
    setCopiedMessage(false);
    setIsSubmitting(true);

    const msg =
      `Estimados de Construcciones Flores EIRL, soy ${trimmedName}` +
      ` (Tel: ${trimmedPhone}). Solicito presupuesto para: ${selectedService}` +
      ` (${modality})` +
      (trimmedZone ? ` en ${trimmedZone}` : '') +
      (trimmedDetails ? `. Alcances: ${trimmedDetails}` : '.');

    const whatsappUrl = `${BRAND_CONFIG.whatsappDirectBase}?text=${encodeURIComponent(msg)}`;
    const emailSubject = `Solicitud de presupuesto: ${selectedService} - ${trimmedName}`;
    const emailBody =
      `Estimados de Construcciones Flores EIRL,\n\n` +
      `Solicito evaluación y presupuesto con los siguientes datos:\n` +
      `- Nombre y apellidos: ${trimmedName}\n` +
      `- Teléfono / WhatsApp: ${trimmedPhone}\n` +
      `- Especialidad requerida: ${selectedService}\n` +
      `- Modalidad preferida: ${modality}\n` +
      `- Ubicación de la obra: ${trimmedZone || 'Por confirmar'}\n` +
      `- Descripción / alcances: ${trimmedDetails || 'Por coordinar'}\n`;
    const mailtoUrl = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: BRAND_CONFIG.web3formsAccessKey,
          subject: `Nueva cotización web: ${selectedService} - ${trimmedName}`,
          from_name: 'Construcciones Flores EIRL Web',
          Nombre: trimmedName,
          Telefono_WhatsApp: trimmedPhone,
          Especialidad: selectedService,
          Modalidad: modality,
          Ubicacion_Obra: trimmedZone || 'No especificada',
          Alcances_Proyecto: trimmedDetails || 'Sin detalle adicional',
        }),
      });

      const result = (await response.json()) as { success?: boolean };

      if (response.ok && result.success) {
        setSubmitStatus('sent');
        setPreparedQuote({ message: msg, whatsappUrl, mailtoUrl });
        setName('');
        setPhone('');
        setZone('');
        setDetails('');
      } else {
        setSubmitStatus('fallback');
        setPreparedQuote({ message: msg, whatsappUrl, mailtoUrl });
      }
    } catch {
      setSubmitStatus('fallback');
      setPreparedQuote({ message: msg, whatsappUrl, mailtoUrl });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedQuote) return;
    try {
      await navigator.clipboard.writeText(preparedQuote.message);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.whatsappNumber);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="cotizar"
      className="py-gutter-xl md:py-section bg-surface border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase">
              Evaluación técnica en Huacho
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Solicita una evaluación y presupuesto detallado
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              Compártenos los alcances de tu proyecto para coordinar una visita
              técnica o enviarte una propuesta formal sin compromiso.
            </p>
          </div>

          <div
            id="contacto"
            className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-secondary mt-0.5"
                  aria-hidden="true"
                >
                  chat
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface-variant uppercase">
                    Atención directa por WhatsApp
                  </span>
                  <a
                    href={BRAND_CONFIG.whatsappDirectBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-title-md text-primary hover:text-secondary tabular-nums"
                  >
                    {BRAND_CONFIG.whatsappNumber}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copiar número de WhatsApp"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-outline-variant text-on-surface-variant hover:text-primary hover:bg-surface-container-low font-label text-label-md transition-colors duration-150 cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {copiedPhone ? 'check' : 'content_copy'}
                </span>
                <span>{copiedPhone ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>

            <div className="border-t border-outline-variant pt-gutter-md flex items-start justify-between gap-gutter-md">
              <div className="flex items-start gap-gutter-md min-w-0">
                <span
                  className="material-symbols-outlined text-secondary mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-md text-on-surface-variant uppercase">
                    Correo electrónico
                  </span>
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="font-body text-title-md text-primary hover:text-secondary break-all"
                  >
                    {BRAND_CONFIG.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copiar correo electrónico"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-outline-variant text-on-surface-variant hover:text-primary hover:bg-surface-container-low font-label text-label-md transition-colors duration-150 cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {copiedEmail ? 'check' : 'content_copy'}
                </span>
                <span>{copiedEmail ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>

            <div className="border-t border-outline-variant pt-gutter-md flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-secondary mt-0.5"
                aria-hidden="true"
              >
                public
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant uppercase">
                  Facebook oficial
                </span>
                <a
                  href={BRAND_CONFIG.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-title-md text-primary hover:text-secondary"
                >
                  {BRAND_CONFIG.facebookHandle}
                </a>
              </div>
            </div>

            <div className="border-t border-outline-variant pt-gutter-md flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-secondary mt-0.5"
                aria-hidden="true"
              >
                location_on
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant uppercase">
                  Área de cobertura
                </span>
                <span className="font-body text-title-md text-on-surface">
                  {BRAND_CONFIG.cityFull}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded p-gutter-md md:p-gutter-lg lg:p-gutter-xl">
          <form
            id="quote-form"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-gutter-md md:gap-gutter-lg"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-on-surface">
                  Nombre y apellidos
                </span>
                <input
                  ref={nameInputRef}
                  id="quote-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Ej. Carlos Mendoza Quispe"
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-on-surface">
                  Tu celular o WhatsApp
                </span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-on-surface-variant absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="Ej. 987 654 321"
                    inputMode="tel"
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded pl-10 pr-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </label>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-on-surface">
                    Especialidad requerida
                  </span>
                  <select
                    id="quote-service"
                    aria-describedby="quote-service-context"
                    value={selectedService}
                    onChange={(e) =>
                      onServiceChange(e.target.value as ServiceValue)
                    }
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-on-surface">
                    Modalidad de trabajo
                  </span>
                  <select
                    id="quote-modality"
                    value={modality}
                    onChange={(e) =>
                      setModality(e.target.value as ContractModality)
                    }
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {MODALITY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div
                id="quote-service-context"
                aria-live="polite"
                className="bg-surface-container-low border border-outline-variant rounded px-gutter-md py-gutter-sm flex items-start gap-gutter-sm"
              >
                <span
                  className="material-symbols-outlined text-secondary text-title-md mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  info
                </span>
                <p className="font-body text-body-md text-on-surface-variant">
                  <span className="font-semibold text-on-surface">
                    {selectedService}:{' '}
                  </span>
                  {SERVICE_CONTEXTS[selectedService]}
                </p>
              </div>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-on-surface">
                Distrito o ubicación de la obra
              </span>
              <input
                id="quote-zone"
                type="text"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                placeholder="Ej. Huacho centro, Santa María, Huaura, Hualmay"
                className="w-full bg-surface-container-lowest border border-outline-variant rounded px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-on-surface">
                Descripción y alcances del proyecto
              </span>
              <textarea
                id="quote-details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Indícanos el tipo de obra, área aproximada en m², número de niveles o acabados requeridos..."
                className="w-full bg-surface-container-lowest border border-outline-variant rounded px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="hidden"
              tabIndex={-1}
              aria-hidden="true"
            />

            {errorMsg && (
              <div
                role="alert"
                className="bg-error-container text-on-error-container px-gutter-md py-gutter-sm rounded font-body text-body-md flex items-center gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  error
                </span>
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-3 rounded font-body text-label-lg hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>
                  {isSubmitting
                    ? 'Enviando solicitud...'
                    : 'Enviar solicitud de presupuesto'}
                </span>
              </button>

              {submitStatus === 'sent' && (
                <span
                  id="quote-feedback"
                  role="status"
                  className="font-body text-body-md text-secondary font-semibold"
                >
                  Solicitud enviada al correo de Construcciones Flores EIRL.
                </span>
              )}
            </div>

            {preparedQuote && (
              <div className="border border-outline-variant bg-surface-container-low rounded p-gutter-md flex flex-col gap-gutter-sm">
                {submitStatus === 'sent' ? (
                  <div className="flex items-start gap-gutter-sm text-secondary">
                    <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <p className="font-body text-body-md text-on-surface font-semibold">
                      Tu solicitud llegó correctamente a nuestro correo. Si deseas una respuesta aún más rápida, también puedes enviarnos el resumen por WhatsApp:
                    </p>
                  </div>
                ) : (
                  <p className="font-body text-body-md text-on-surface font-semibold">
                    No se pudo completar el envío automático en este momento. Puedes enviarnos tu solicitud directamente por WhatsApp o desde tu correo:
                  </p>
                )}

                <p className="font-body text-body-md text-on-surface-variant">
                  {preparedQuote.message}
                </p>

                <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                  <a
                    href={preparedQuote.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-sm bg-secondary text-on-secondary px-gutter-lg py-2.5 rounded font-body text-label-lg hover:bg-primary transition-colors duration-150"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                    <span>
                      {submitStatus === 'sent'
                        ? 'También enviar por WhatsApp'
                        : 'Enviar por WhatsApp'}
                    </span>
                  </a>
                  {submitStatus === 'fallback' && (
                    <a
                      href={preparedQuote.mailtoUrl}
                      className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-2.5 rounded font-body text-label-lg hover:bg-primary-container transition-colors duration-150"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        mail
                      </span>
                      <span>Abrir en mi correo</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-gutter-xs bg-surface-container-lowest border border-outline-variant text-on-surface px-gutter-md py-2.5 rounded font-body text-label-lg hover:bg-surface-container transition-colors duration-150 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {copiedMessage ? 'check' : 'content_copy'}
                    </span>
                    <span>
                      {copiedMessage ? 'Resumen copiado' : 'Copiar resumen'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
