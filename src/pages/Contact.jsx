import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Mail } from 'lucide-react';
import RichText from '../components/common/RichText';
import { WhatsAppIcon } from '../components/common/Icons';
import { EMAIL, whatsappUrl } from '../data/constants';

const FIELDS = [
  { name: 'name', label: 'contact_name', autoComplete: 'given-name', required: true },
  { name: 'business', label: 'contact_business', autoComplete: 'organization', required: true },
];
const INPUT = 'w-full rounded-md border border-line-strong bg-studio/40 shadow-[inset_0_1px_2px_rgb(13_24_48/.08)] px-3.5 py-2.5 text-base transition focus:bg-white focus:border-royal focus:ring-4 focus:ring-royal/15 focus:outline-none';

function Contact({ selected, onToggle }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', business: '', details: '' });
  const services = t('services');

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const buildMessage = () => {
    const names = services.filter((s) => selected.includes(s.id)).map((s) => s.name);
    return [
      t('contact_message', form),
      names.length > 0 && `${t('contact_message_services')} ${names.join(', ')}.`,
      form.details.trim(),
    ].filter(Boolean).join('\n\n');
  };

  // Aucun serveur : on ouvre WhatsApp ou la messagerie avec un message prérempli
  const handleSubmit = (e) => {
    e.preventDefault();
    const message = buildMessage();
    if (e.nativeEvent.submitter?.value === 'email') {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t('contact_subject', form))}&body=${encodeURIComponent(message)}`;
    } else {
      window.open(whatsappUrl(message), '_blank', 'noopener');
    }
  };

  return (
    <section id="contact" className="bg-gradient-to-b from-studio to-white">
      <div className="container-page py-20 md:py-28 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5">
        <h2 className="section-title">{t('contact_title')}</h2>
        <p className="mt-4 text-lg text-navy-soft max-w-[46ch]"><RichText>{t('contact_sub')}</RichText></p>
        <figure className="mt-8">
          <img
            src="/images/emerick.webp"
            alt="Emerick Lafortune"
            width="800"
            height="1000"
            loading="lazy"
            className="w-32 sm:w-48 lg:w-full lg:max-w-sm aspect-square object-cover object-top rounded-xl shadow-raised"
          />
          <figcaption className="mt-3">
            <span className="font-semibold">Emerick Lafortune</span>
            <br />
            <span className="text-navy-soft">{t('contact_role')}</span>
          </figcaption>
        </figure>
      </div>

      <form onSubmit={handleSubmit} className="lg:col-span-7 self-start space-y-6 bg-white rounded-xl shadow-raised p-5 sm:p-8 md:p-10">
        <div className="grid sm:grid-cols-2 gap-6">
          {FIELDS.map((f) => (
            <label key={f.name} className="block">
              <span className="block font-medium mb-2">{t(f.label)}</span>
              <input
                type="text"
                name={f.name}
                value={form[f.name]}
                onChange={handleChange}
                required={f.required}
                autoComplete={f.autoComplete}
                className={INPUT}
              />
            </label>
          ))}
        </div>

        <fieldset>
          <legend className="font-medium mb-2">{t('contact_services')}</legend>
          <div className="grid sm:grid-cols-2 gap-x-6">
            {services.map((s) => (
              <label key={s.id} className="flex items-center gap-3 min-h-[44px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={selected.includes(s.id)}
                  onChange={() => onToggle(s.id)}
                  className="w-5 h-5 shrink-0 accent-royal cursor-pointer"
                />
                {s.name}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="block font-medium mb-2">{t('contact_details')}</span>
          <textarea name="details" rows={5} value={form.details} onChange={handleChange} className={INPUT} />
        </label>

        <div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="submit" value="whatsapp" className="btn-primary"><WhatsAppIcon /> {t('contact_whatsapp')}</button>
            <button type="submit" value="email" className="btn-secondary"><Mail className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" /> {t('contact_email')}</button>
          </div>
          <p className="mt-4 text-navy-soft max-w-[60ch]">{t('contact_note')}</p>
        </div>
      </form>
      </div>
    </section>
  );
}

export default Contact;
