import { Mail } from 'lucide-react';
import { EMAIL, PHONE_DISPLAY, whatsappUrl } from '../../data/constants';
import { aboutInfo } from '../../data/about';
import { useLanguage } from '../../context/LanguageContext';
import { GitHubIcon, LinkedInIcon, LogoMark, WhatsAppIcon } from '../common/Icons';

const LINK = 'inline-flex items-center gap-2 min-h-[44px] hover:text-white transition-colors';

function Footer() {
  const { t } = useLanguage();
  const external = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <footer className="on-dark bg-depth text-mist">
      <div className="container-page py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <p className="flex items-center gap-3">
          <LogoMark />
          &copy; {new Date().getFullYear()} {aboutInfo.name}
        </p>
        <ul className="flex flex-wrap gap-x-7">
          <li><a className={LINK} href={`mailto:${EMAIL}`}><Mail className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" /> {EMAIL}</a></li>
          <li><a className={LINK} href={whatsappUrl()} {...external}><WhatsAppIcon /> {PHONE_DISPLAY}</a></li>
          <li><a className={LINK} href={aboutInfo.social.linkedin} {...external}><LinkedInIcon /> LinkedIn</a></li>
          <li><a className={LINK} href={aboutInfo.social.github} {...external}><GitHubIcon /> GitHub</a></li>
          <li><a className={LINK} href="/mentions-legales.html">{t('footer_legal')}</a></li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
