import { useState } from 'react';
import { Camera, ChessKnight, Gift, HeartHandshake, Scissors } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { featuredProjects } from '../data/projects';
import { ExternalIcon } from '../components/common/Icons';
import RichText from '../components/common/RichText';

const ICONS = {
  'maison-texture-couleurs': Scissors,
  thediones: HeartHandshake,
  'neyaura-photography': Camera,
  'cadeaux-douceurs': Gift,
  'cavalier-bleu': ChessKnight,
};

function Projects() {
  const { t, lang } = useLanguage();
  const [activeId, setActiveId] = useState(featuredProjects[0].id);
  const active = featuredProjects.find((p) => p.id === activeId);
  const en = lang === 'EN';

  return (
    <section id="projects" className="on-dark bg-depth text-white -mt-16 pt-16">
      <div className="container-page pt-10 pb-20 md:pt-14 md:pb-28">
        <h1 className="text-[2.25rem] sm:text-5xl lg:text-6xl leading-[1.08] !tracking-[-0.025em] max-w-[18ch] lg:max-w-[26ch]">
          <RichText>{t('hero_title')}</RichText>
        </h1>
        <p className="mt-5 text-lg md:text-xl text-mist max-w-[52ch] lg:max-w-none">{t('hero_sub')}</p>

        <div className="mt-10 lg:mt-8 grid lg:grid-cols-12 gap-x-12 lg:items-start">
          <ul className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-12 lg:gap-y-1 lg:-ml-5">
            {featuredProjects.map((p) => {
              const isActive = p.id === activeId;
              const Icon = ICONS[p.id];
              return (
                <li
                  key={p.id}
                  onMouseEnter={() => setActiveId(p.id)}
                  onFocus={() => setActiveId(p.id)}
                  className={`lg:rounded-xl lg:px-5 lg:py-2.5 lg:ring-1 lg:ring-inset transition duration-300 ${
                    isActive ? 'lg:bg-white/10 lg:ring-white/20' : 'lg:ring-transparent'
                  }`}
                >
                  {/* Mobile et tablette : la capture accompagne chaque site */}
                  <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="lg:hidden block mb-5">
                    <img src={p.desktopImage} alt="" width="1200" height="750" className="w-full h-auto rounded-lg shadow-screen ring-1 ring-white/15" />
                  </a>
                  <h2 className="text-2xl leading-tight">{p.title}</h2>
                  <div className="mt-2 lg:mt-1 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                    <p className="text-mist">
                      <span className="flex items-center gap-2">
                        {Icon && <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />}
                        {en ? p.sectorEN : p.sector}
                      </span>
                      {en ? p.afterEN : p.after}
                    </p>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t('projects_visit_label', { name: p.title })}
                      className={`shrink-0 sm:self-start lg:self-auto ${isActive ? 'btn-light' : 'btn-light lg:bg-white/10 lg:text-white lg:shadow-none lg:ring-1 lg:ring-inset lg:ring-white/30'}`}
                    >
                      {t('projects_visit')} <ExternalIcon />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Ordinateur : grand aperçu, éclairé par la couleur du site survolé */}
          <a
            href={active.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="hidden lg:block lg:col-span-7 sticky top-24"
          >
            <span
              className="absolute -inset-6 rounded-[3rem] blur-3xl opacity-40 transition-colors duration-700"
              style={{ backgroundColor: active.glow }}
            />
            <span className="relative block aspect-[16/10] rounded-xl overflow-hidden shadow-screen ring-1 ring-white/20 bg-navy">
              {featuredProjects.map((p) => (
                <img
                  key={p.id}
                  src={p.desktopImage}
                  alt=""
                  className={`absolute inset-0 w-full h-full object-cover object-top transition duration-500 ${p.id === activeId ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'}`}
                />
              ))}
              <span className="absolute left-4 bottom-4 rounded-md bg-navy-deep/75 backdrop-blur-md ring-1 ring-inset ring-white/20 px-3 py-1.5 font-medium">
                {active.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
