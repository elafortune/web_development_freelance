import { NAV_LINKS } from '../../data/constants';
import { useLanguage } from '../../context/LanguageContext';
import { FlagFR, FlagGB, LogoMark } from '../common/Icons';

function Navigation() {
  const { t, lang, toggleLang } = useLanguage();
  const fr = lang === 'FR';

  return (
    <header className="on-dark sticky top-0 z-50 bg-navy-deep/75 backdrop-blur-md border-b border-white/10 text-white">
      <nav className="container-page h-16 flex items-center justify-between gap-3" aria-label={t('nav_label')}>
        <a href="#projects" className="flex items-center gap-2.5 font-bold text-lg sm:text-xl tracking-tight">
          <LogoMark className="w-7 h-7 sm:w-8 sm:h-8" />
          <span className="max-[359px]:sr-only">lafortconseil</span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="hidden md:inline-flex items-center min-h-[44px] px-3 font-medium text-mist hover:text-white transition-colors">
              {t(link.labelKey)}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-2 min-h-[44px] px-2.5 rounded-md font-medium text-mist hover:text-white hover:bg-white/10 transition-colors"
            aria-label={fr ? 'Switch to English' : 'Passer en français'}
          >
            {fr ? <FlagGB /> : <FlagFR />}
            {fr ? 'EN' : 'FR'}
          </button>
          <a href="#contact" className="btn-light !px-4">
            <span className="lg:hidden">{t('nav_cta_short')}</span>
            <span className="hidden lg:inline">{t('cta')}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navigation;
