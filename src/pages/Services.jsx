import { CodeXml, Compass, LifeBuoy, MapPin, Palette, PenLine, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import RichText from '../components/common/RichText';

const ICONS = { strategy: Compass, design: Palette, development: CodeXml, content: PenLine, seo: MapPin, support: LifeBuoy };

function Services({ selected, onToggle }) {
  const { t } = useLanguage();
  const count = selected.length;
  const countKey = count === 0 ? 'services_none' : count === 1 ? 'services_one' : 'services_many';

  return (
    <section id="services" className="bg-gradient-to-b from-white via-studio to-studio py-20 md:py-28">
      <div className="container-page">
        <h2 className="section-title">{t('services_title')}</h2>
        <p className="mt-4 text-lg text-navy-soft max-w-[58ch]">{t('services_sub')}</p>

        <div className="mt-8 flex items-start gap-4 max-w-2xl rounded-lg border border-royal/25 bg-royal-pale/60 p-5">
          <Sparkles className="w-6 h-6 mt-0.5 shrink-0 text-royal" strokeWidth={1.75} aria-hidden="true" />
          <p>
            <strong className="font-semibold">{t('services_callout_title')}</strong>
            <br />
            {t('services_callout')}
          </p>
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-raised overflow-hidden">
          <ul className="divide-y divide-line">
            {t('services').map((service) => {
              const Icon = ICONS[service.id];
              const checked = selected.includes(service.id);
              return (
              <li key={service.id} className={`px-5 sm:px-8 md:px-10 py-8 transition-colors ${checked ? 'bg-royal-pale/50' : ''} grid lg:grid-cols-12 gap-x-8 gap-y-4`}>
                <h3 className="lg:col-span-4 text-xl lg:text-2xl">
                  <label className="inline-flex items-center gap-4 min-h-[44px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggle(service.id)}
                      className="w-5 h-5 shrink-0 accent-royal cursor-pointer"
                    />
                    <span className="icon-tile"><Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" /></span>
                    {service.name}
                  </label>
                </h3>
                <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-8 gap-y-2.5 pl-5 list-disc marker:text-royal leading-relaxed">
                  {service.items.map((item) => (
                    <li key={item} className="pl-1"><RichText>{item}</RichText></li>
                  ))}
                </ul>
              </li>
              );
            })}
          </ul>

          <div className="px-5 sm:px-8 md:px-10 py-6 bg-studio/60 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-medium" aria-live="polite">{t(countKey, { n: count })}</p>
            <a href="#contact" className="btn-primary shrink-0">{t('cta')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
