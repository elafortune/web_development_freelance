// {delay} est remplacé par offer.mockupDelay (voir src/data/offer.js)
export const translations = {
  FR: {
    nav_label: 'Navigation principale',
    nav_projects: 'Réalisations',
    nav_services: 'Prestations',
    nav_cta_short: 'Consultation',
    cta: 'Demander une consultation',

    hero_title: 'Des sites web pour **commerces et indépendants**.',
    hero_sub: 'Exemples de sites publics réalisés',
    projects_visit: 'Visiter le site',
    projects_visit_label: 'Visiter le site {name} (nouvel onglet)',

    services_title: 'Ce que je prends en charge',
    services_sub: "Cochez les postes qui vous intéressent, comme sur un devis. Ils seront repris dans votre demande.",
    services_callout_title: 'Votre maquette avant de vous engager',
    services_callout: 'Je vous montre votre futur site sous {delay}, gratuitement. Vous décidez ensuite.',
    services_none: 'Pas encore sûr de vos besoins ? On les définit ensemble.',
    services_one: '1 poste sélectionné',
    services_many: '{n} postes sélectionnés',
    services: [
      {
        id: 'strategy',
        name: 'Stratégie',
        items: ['Des objectifs clairs avant de commencer', 'Un site pensé pour vos clients', 'Une arborescence simple à parcourir', 'Un **devis détaillé**, sans surprise'],
      },
      {
        id: 'design',
        name: 'Design',
        items: ['Une **maquette gratuite** sous {delay}', 'Une identité visuelle fidèle à votre activité', 'Un **responsive design** (multi-format)\u00A0: mobile, tablette et ordinateur', 'Des appels à l’action bien visibles'],
      },
      {
        id: 'development',
        name: 'Développement',
        items: ['Un site sur mesure, rapide à charger', 'La **réservation** ou la **vente en ligne**', 'Un formulaire et des liens de contact directs', 'Nom de domaine et hébergement configurés'],
      },
      {
        id: 'content',
        name: 'Contenu et blog',
        items: ['Des textes clairs sur vos prestations', 'Un **blog** pour partager votre expertise', 'Une galerie qui met en valeur votre travail', 'Des photos optimisées pour le web'],
      },
      {
        id: 'seo',
        name: 'Référencement local',
        items: ['Des pages **optimisées pour Google**', 'Une fiche Google complète', 'Des mots-clés liés à votre métier et à votre ville'],
      },
      {
        id: 'support',
        name: 'Suivi et maintenance',
        items: ['Des mises à jour régulières', 'Vos petites modifications prises en charge', '**Un seul interlocuteur**, du début à la fin'],
      },
    ],

    contact_title: 'Demander une consultation',
    contact_sub: 'Parlez-moi de votre activité et de votre projet. **Réponse en moins de 24 h**, sans engagement.',
    contact_role: 'Développeur web freelance à Paris',
    contact_name: 'Votre prénom',
    contact_business: 'Votre activité',
    contact_services: 'Postes qui vous intéressent (facultatif)',
    contact_details: 'Votre projet en quelques mots (facultatif)',
    contact_whatsapp: 'Envoyer par WhatsApp',
    contact_email: 'Envoyer par e-mail',
    contact_note: 'Votre message s’ouvre prérempli dans l’application choisie. Vous pouvez le relire avant de l’envoyer.',
    contact_message: 'Bonjour Emerick, je suis {name} ({business}). Je souhaite demander une consultation pour mon site web.',
    contact_message_services: 'Postes qui m’intéressent :',
    contact_subject: 'Demande de consultation, {business}',

    footer_legal: 'Mentions légales',
  },

  EN: {
    nav_label: 'Main navigation',
    nav_projects: 'Work',
    nav_services: 'Services',
    nav_cta_short: 'Consultation',
    cta: 'Request a consultation',

    hero_title: 'Websites for **shops and independent professionals**.',
    hero_sub: 'Examples of public sites I have built',
    projects_visit: 'Visit the site',
    projects_visit_label: 'Visit the {name} site (new tab)',

    services_title: 'What I take care of',
    services_sub: 'Tick the items that interest you, as you would on a quote. They will be added to your request.',
    services_callout_title: 'See your mockup before you commit',
    services_callout: 'I show you your future site within {delay}, free of charge. Then you decide.',
    services_none: 'Not sure what you need yet? We can work it out together.',
    services_one: '1 item selected',
    services_many: '{n} items selected',
    services: [
      {
        id: 'strategy',
        name: 'Strategy',
        items: ['Clear goals before we start', 'A site planned around your customers', 'A structure that is easy to navigate', 'A **detailed quote** with no surprises'],
      },
      {
        id: 'design',
        name: 'Design',
        items: ['A **free mockup** within {delay}', 'A visual identity true to your business', 'A **responsive design** (multi-format): mobile, tablet and desktop', 'Calls to action that are easy to find'],
      },
      {
        id: 'development',
        name: 'Development',
        items: ['A custom site that loads quickly', '**Online booking** or **online sales**', 'A contact form and direct contact links', 'Domain name and hosting set up'],
      },
      {
        id: 'content',
        name: 'Content and blog',
        items: ['Clear copy about your services', 'A **blog** to share your expertise', 'A gallery that shows off your work', 'Photos optimised for the web'],
      },
      {
        id: 'seo',
        name: 'Local SEO',
        items: ['Pages **optimised for Google**', 'A complete Google listing', 'Keywords for your trade and your city'],
      },
      {
        id: 'support',
        name: 'Support and maintenance',
        items: ['Regular updates', 'Your small edits taken care of', '**One point of contact** from start to finish'],
      },
    ],

    contact_title: 'Request a consultation',
    contact_sub: 'Tell me about your business and your project. **Reply within 24 hours**, with no commitment.',
    contact_role: 'Freelance web developer in Paris',
    contact_name: 'Your first name',
    contact_business: 'Your business',
    contact_services: 'Items that interest you (optional)',
    contact_details: 'Your project in a few words (optional)',
    contact_whatsapp: 'Send by WhatsApp',
    contact_email: 'Send by email',
    contact_note: 'Your message opens pre-filled in the app you choose. You can review it before sending.',
    contact_message: 'Hi Emerick, I’m {name} ({business}). I’d like to request a consultation about my website.',
    contact_message_services: 'Items that interest me:',
    contact_subject: 'Consultation request, {business}',

    footer_legal: 'Legal notice',
  },
};
