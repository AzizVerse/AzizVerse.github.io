export const profile = {
  name: 'Aziz Ben Mahmoud', brand: 'Aziz BM',
  email: 'azizbenmahmoud.marco@gmail.com', email2: 'Aziz.BenMahmoud@esprit.tn', github: 'https://github.com/AzizVerse', linkedin: 'https://www.linkedin.com/in/aziz-ben-mahmoud-328b2b203/',
  // Read by scripts/metadata.mjs for the canonical URL, sitemap and social image.
  siteUrl: 'https://azizverse.github.io',
  ibm: 'https://www.coursera.org/account/accomplishments/professional-cert/UCAR49MDGTIU'
};

const en = {
  role: 'CTO & Software Engineer | Web, AI & Cloud',
  location: 'Based in Tunisia', remote: 'Working remotely',
  headline: ['I build software and AI tools that ', 'replace manual work', '.'],
  intro: 'I build web applications, AI assistants and automations for companies, from the design to the cloud. I know finance especially well: payments, invoices and treasury.',
  cta: 'Tell me about your project', cv: 'Download CV', demo: 'Try the invoice demo', payDemo: 'Try the payment matching demo', supportDemo: 'Try the support assistant demo', cvFile: './cv/Aziz-Ben-Mahmoud-CV-EN.pdf',
  caption: 'From idea to working software.', identity: ['ENGINEER.', 'CTO. BUILDER.'],
  strip: 'Working in English, French and Arabic.',
  nav: { services: 'Services', work: 'Work', projects: 'Projects', about: 'About', contact: 'Contact', share: 'Share profile', shareShort: 'Share', skip: 'Skip to content', top: 'Back to top' },
  services: {
    label: 'Services', title: 'What I can do for you.', intro: 'For small companies, and for agencies that need an extra developer.',
    items: [
      { name: 'Web applications', text: 'Customer portals, dashboards and internal tools for any business, built from scratch or added to what you already have.', tags: 'React · Django · TypeScript' },
      { name: 'AI assistants', text: 'Assistants that search your own documents, sort requests and draft replies. Your team checks before anything is sent.', tags: 'LLM · RAG · AI agents' },
      { name: 'Document & invoice automation', text: 'Tools that read PDFs, images and Excel files, check the data, match payments and send reminders.', tags: 'OCR · Python · Microsoft Graph' },
      { name: 'Integrations', text: 'Your tools connected to each other: email, market data, product catalogues and other services, so nobody copies data by hand.', tags: 'REST APIs · Microsoft Graph · LSEG' },
      { name: 'Cloud & DevOps', text: 'Your application put online with backups, monitoring and automated tests, so updates are safer.', tags: 'Google Cloud · Docker · CI/CD' },
      { name: 'Finance platforms', text: 'Web applications for treasury, payments, invoicing and reporting, with user roles and a clear history of every action.', tags: 'Django · React · PostgreSQL' },
      { name: 'Training & workshops', text: 'Practical sessions in AI and web development for your team. I have trained 100+ learners.', tags: 'Python · Web · AI' }
    ]
  },
  cases: {
    label: 'Selected work', title: 'Real problems, working software.', intro: 'Three companies, told briefly. I can explain more in a call.',
    problem: 'The need', built: 'What I built', result: 'Where it stands',
    items: [
      { company: 'Colombus Capital', kind: 'FX advisory', role: 'Chief Technology Officer', date: 'Nov 2025 – Present', title: 'One platform for foreign-exchange treasury', flow: ['Document', 'Text reading', 'Data check', 'Payment match', 'Reminder'],
        problem: 'Bring client requests, bank quotes, settlement, billing and reporting together in one place.',
        built: 'A treasury platform that reads transactions from documents, follows market rates, matches payments and sends invoice reminders. I lead the design and a team of 8 developers.',
        result: 'Running on Google Cloud with 2,800+ automated tests. Now in final testing before client rollout.' },
      { company: 'OptyConseil', kind: 'IT support', role: 'Independent Software Engineer', date: 'May – Jul 2026', title: 'A helpdesk that prepares the answer', flow: ['Ticket', 'Sorting', 'Document search', 'Draft reply', 'Human check'],
        problem: 'Help the support team find the right information and answer tickets.',
        built: 'Ticket classification and document search, connected to the internal knowledge base, with reply drafts in French.',
        result: 'A person checks every reply before it is sent.', voice: { quote: '“He was able to translate [our] requirements into working software and explain the technical decisions to the people using it.”', by: 'Maher Ben Khemis, Team Leader, OptyConseil' } },
      { company: 'VISTASY', kind: 'AI skincare', role: 'Independent Software Engineer', date: 'Dec 2025 – Feb 2026', title: 'Store products inside a skincare adviser', flow: ['Store catalogue', 'Ingredients', 'Stock', 'Recommendation', 'Analytics'],
        problem: 'Connect retail product catalogues to a skincare recommendation platform.',
        built: 'Catalogue integration covering ingredients, names and stock, plus analytics designed with privacy in mind.',
        result: 'The analytics follow how customers interact with recommendations.',
        voice: { quote: '“He understood what the product needed, how shoppers behaved and what we owed them in terms of privacy, and he turned all three into a practical, working solution.”', by: 'Ahmed Badaoui Badis, CEO, VISTASY' } }
    ]
  },
  background: {
    label: 'Background', title: 'Banking, teaching and engineering.',
    items: [
      { name: 'BTK Bank', role: 'Java Developer Intern', date: 'Feb – Aug 2025', text: 'Built a loan workflow application with role-based routing and audit trails, and added two machine learning models trained on public data: loan approval and risk score.' },
      { name: 'GOMYCODE', role: 'AI & Web Development Instructor', date: 'Jan 2021 – Aug 2023', text: 'Trained 100+ learners through practical projects, workshops and code reviews.' },
      { name: 'ESPRIT', role: 'Engineering Degree in IT, Finance & AI', date: '2022 – 2025', text: 'Software engineering with a specialization in finance and artificial intelligence.', voice: { quote: '“What distinguished Aziz was his ability to approach the project from both technical and business perspectives.”', by: 'Shema Essaddi, Faculty Member and Project Supervisor, ESPRIT' } },
      { name: 'ISET Charguia', role: 'B.Sc. in Computer System Development', date: '2018 – 2022', text: 'Software development, applied programming and computer systems.' }
    ]
  },
  about: {
    label: 'About me', title: 'Curiosity is the through-line.',
    quote: "I've always been drawn to the space between imagination and reality. Technology gives me a way to explore that space — to question how things work, imagine how they could work differently, and build something useful from the answer.",
    note: 'Outside work, I debate: Young Mediterranean Voices with the British Council, and the JCI Debate Championships.',
    skillsTitle: 'Skills and certificates', credential: 'View the IBM certificate',
    skills: [
      ['Languages', 'Python, Java, JavaScript, TypeScript, SQL'],
      ['Web and data', 'Django, React, REST APIs, PostgreSQL, MongoDB'],
      ['AI', 'LLM integration, AI agents, RAG, OCR'],
      ['Cloud', 'Google Cloud, Docker, Linux, GitHub Actions'],
      ['Finance', 'FX operations, treasury, transaction cost analysis'],
      ['Certificates', 'IBM DevOps and Software Engineering; NVIDIA workshops in deep learning, transformers and predictive maintenance']
    ]
  },
  steps: {
    label: 'Working together', title: 'How we work together.', intro: 'Four simple steps. You know the price before I start.',
    items: [
      { name: 'A free 20-minute call', text: 'You explain the problem, in English or French. I tell you honestly if I can help.' },
      { name: 'A written offer', text: 'A fixed price, a delivery date and a clear list of what you will get.' },
      { name: 'A first version to test', text: 'You pay a part at the start. You test the work on your own cases, then you pay the rest.' },
      { name: 'The code is yours', text: 'After the last payment, you receive the full code and a short guide.' }
    ]
  },
  exploring: {
    label: 'My projects', title: 'What I build on my own.', intro: 'Open a project to see how it works.', details: 'See details', visit: 'Visit the website', how: 'How it works', main: 'Main points', discuss: 'Ask me about it', play: 'Play', pause: 'Pause',
    items: [
      { name: 'SpendyWay', tag: 'In development', text: 'A personal finance app that keeps one number in view: what is safe to spend.', image: './projects/spendyway.webp', video: './projects/spendyway.mp4', alt: 'SpendyWay website showing the app with sample data', url: 'https://www.spendyway.com/',
        flow: ['Income', 'Commitments', 'Savings', 'Safe to spend'], points: ['Turns income, commitments and savings into a monthly plan', 'Updates what is left after every expense', 'Planned for iOS and Android'] },
      { name: 'Market Twist', tag: 'In development', text: 'Menu prices that move like a stock market, for bars and cafés.', image: './projects/market-twist.webp', video: './projects/market-twist.mp4', alt: 'Market Twist demo of a venue with moving prices, using sample data', url: 'https://market-twist.vercel.app/',
        flow: ['Order', 'Demand', 'New price', 'TV screen'], points: ['Prices move with orders, inside limits the venue sets', 'Live screen for guests and an order screen for staff', 'Reports that compare each session with normal prices'] },
      { name: 'TrockApp', tag: 'Closed beta', text: 'A mobile app for swapping things with people nearby, item for item.', image: './projects/trockapp.webp', video: './projects/trockapp.mp4', alt: 'TrockApp website: a camera and headphones swap places', url: 'https://trockapp.vercel.app/',
        flow: ['Add an item', 'Swipe', 'Match', 'Chat', 'Swap'], points: ['A match needs a yes from both people', 'Private chat, swap agreement and ratings after each exchange', 'Built with React Native and Supabase, starting in Tunisia'] },
      { name: 'Vestia', tag: 'Exploratory', text: 'Fashion visuals made with AI, without a photoshoot.', image: './projects/vestia.webp', video: './projects/vestia.mp4', alt: 'Vestia website: a dress form dressed in a 3D studio', url: 'https://vestia-ochre.vercel.app/',
        flow: ['Clothing photo', 'Model photo', 'AI', 'Fashion visual'], points: ['An early prototype for fashion brands', 'Aims to cut the cost and time of a traditional photoshoot'] },
      { name: 'Lara', tag: 'Personal', text: 'A voice assistant for meetings, questions and work alerts.', image: '', video: '', alt: '', url: '',
        flow: ['Voice or chat', 'AI model', 'Answer', 'Alert'], points: ['Answers questions by voice or chat', 'Supports meetings and sends work alerts', 'Built with Python, an LLM and text-to-speech'] }
    ]
  },
  scan: { doc: 'INVOICE', fields: [['Number', 'INV-0142'], ['Date', '14 Nov 2026'], ['Amount', '€12,400.00']], matched: 'Payment matched', note: 'Sample document' },
  lara: {
    alt: 'Lara’s face, drawn in blue light with neurons behind her', ask: 'Ask her something', note: 'Recordings of her real interface. Sample conversation, no sound.',
    states: { listening: 'Listening', thinking: 'Thinking', speaking: 'Speaking' },
    talk: [
      { question: 'What is due this week?', answer: 'Two things. The report on Thursday comes first. Shall we start with that one?' },
      { question: 'Join my meeting', answer: 'I’m ready. I’ll follow who says what, and write the minutes at the end.' },
      { question: 'Anything new?', answer: 'One alert this morning: a client has replied. Do you want the short version?' }
    ]
  },
  contact: {
    label: 'Contact', title: ['Tell me about', 'your ', 'project.'],
    text: 'Send me a few lines about the task that takes your team too much time. Email works best, in English or French.',
    subject: 'A project to discuss', button: 'Write to me', copy: 'Copy', copied: 'Email address copied.', copyFail: 'Copying is blocked here. Select the address instead.', card: 'Share / save contact', elsewhere: 'Find me elsewhere'
  },
  footer: 'Made with intention, in Tunisia.',
  share: {
    title: 'Let’s keep in touch.', text: 'Scan the code to open this page.', label: 'Page address', copy: 'Copy link', share: 'Share page', save: 'Save contact card', email: 'Send me an email', close: 'Close dialog',
    qrAlt: 'QR code linking to this portfolio', qrWait: 'Preparing QR code…', qrError: 'QR unavailable. Use the link below.',
    copied: 'Link copied.', copyFail: 'Select and copy the address above.', shared: 'Page shared.', cancelled: 'Sharing cancelled.', saved: 'Contact card downloaded.'
  }
};

const fr: typeof en = {
  role: 'CTO & ingénieur logiciel | Web, IA et cloud',
  location: 'Basé en Tunisie', remote: 'Travail à distance',
  headline: ['Je crée des logiciels et des outils d’IA qui ', 'remplacent le travail manuel', '.'],
  intro: 'Je développe des applications web, des assistants IA et des automatisations pour les entreprises, de la conception au cloud. Je connais particulièrement bien la finance : paiements, factures et trésorerie.',
  cta: 'Parlez-moi de votre projet', cv: 'Télécharger mon CV', demo: 'Essayer la démo de factures', payDemo: 'Essayer la démo de paiements', supportDemo: 'Essayer la démo de support', cvFile: './cv/Aziz-Ben-Mahmoud-CV-FR.pdf',
  caption: 'De l’idée au logiciel qui fonctionne.', identity: ['INGÉNIEUR.', 'CTO. BÂTISSEUR.'],
  strip: 'Je travaille en français, en anglais et en arabe.',
  nav: { services: 'Services', work: 'Réalisations', projects: 'Projets', about: 'À propos', contact: 'Contact', share: 'Partager', shareShort: 'Partager', skip: 'Aller au contenu', top: 'Haut de page' },
  services: {
    label: 'Services', title: 'Ce que je peux faire pour vous.', intro: 'Pour les petites entreprises, et pour les agences qui ont besoin d’un développeur en renfort.',
    items: [
      { name: 'Applications web', text: 'Espaces clients, tableaux de bord et outils internes pour tout type d’entreprise, créés de zéro ou ajoutés à votre existant.', tags: 'React · Django · TypeScript' },
      { name: 'Assistants IA', text: 'Des assistants qui cherchent dans vos documents, trient les demandes et préparent les réponses. Votre équipe vérifie avant chaque envoi.', tags: 'LLM · RAG · Agents IA' },
      { name: 'Automatisation des documents et factures', text: 'Des outils qui lisent les PDF, les images et les fichiers Excel, contrôlent les données, rapprochent les paiements et envoient les relances.', tags: 'OCR · Python · Microsoft Graph' },
      { name: 'Intégrations', text: 'Vos outils reliés entre eux : e-mail, données de marché, catalogues de produits et autres services, pour ne plus recopier les données à la main.', tags: 'API REST · Microsoft Graph · LSEG' },
      { name: 'Cloud et DevOps', text: 'Votre application mise en ligne avec sauvegardes, supervision et tests automatisés, pour des mises à jour plus sûres.', tags: 'Google Cloud · Docker · CI/CD' },
      { name: 'Plateformes financières', text: 'Applications web pour la trésorerie, les paiements, la facturation et le reporting, avec des accès par rôle et un historique clair de chaque action.', tags: 'Django · React · PostgreSQL' },
      { name: 'Formation et ateliers', text: 'Des sessions pratiques en IA et développement web pour votre équipe. J’ai formé plus de 100 apprenants.', tags: 'Python · Web · IA' }
    ]
  },
  cases: {
    label: 'Réalisations', title: 'De vrais besoins, des logiciels concrets.', intro: 'Trois entreprises, en bref. Je peux vous en dire plus lors d’un appel.',
    problem: 'Le besoin', built: 'Ce que j’ai réalisé', result: 'Où en est le projet',
    items: [
      { company: 'Colombus Capital', kind: 'Conseil en change', role: 'Directeur technique (CTO)', date: 'Nov. 2025 – Présent', title: 'Une seule plateforme pour la trésorerie de change', flow: ['Document', 'Lecture du texte', 'Contrôle', 'Rapprochement', 'Relance'],
        problem: 'Réunir les demandes des clients, les cotations bancaires, le règlement, la facturation et le reporting au même endroit.',
        built: 'Une plateforme de trésorerie qui lit les transactions dans les documents, suit les cours, rapproche les paiements et envoie les relances de factures. Je dirige la conception et une équipe de 8 développeurs.',
        result: 'Déployée sur Google Cloud, avec plus de 2 800 tests automatisés. En phase finale de test avant l’ouverture aux clients.' },
      { company: 'OptyConseil', kind: 'Support IT', role: 'Ingénieur logiciel indépendant', date: 'Mai – Juil. 2026', title: 'Un helpdesk qui prépare la réponse', flow: ['Ticket', 'Tri', 'Recherche', 'Projet de réponse', 'Validation humaine'],
        problem: 'Aider l’équipe support à trouver la bonne information et à répondre aux tickets.',
        built: 'Classification des tickets et recherche documentaire, reliées à la base de connaissances interne, avec des projets de réponse en français.',
        result: 'Une personne valide chaque réponse avant l’envoi.', voice: { quote: '« Il a su traduire [nos] besoins en un logiciel qui fonctionne et expliquer les choix techniques aux personnes qui l’utilisent. »', by: 'Maher Ben Khemis, Team Leader, OptyConseil (traduit de l’anglais)' } },
      { company: 'VISTASY', kind: 'Soins de la peau et IA', role: 'Ingénieur logiciel indépendant', date: 'Déc. 2025 – Févr. 2026', title: 'Les produits du magasin dans un conseiller beauté', flow: ['Catalogue', 'Ingrédients', 'Stock', 'Recommandation', 'Analyse'],
        problem: 'Relier les catalogues de produits à une plateforme de recommandation de soins.',
        built: 'Intégration des catalogues (ingrédients, noms et stocks) et outils d’analyse respectueux de la vie privée.',
        result: 'L’analyse suit les interactions des clients avec les recommandations.',
        voice: { quote: '« Il a compris ce dont le produit avait besoin, comment les clients se comportaient et ce que nous leur devions en matière de vie privée, et il a transformé les trois en une solution pratique qui fonctionne. »', by: 'Ahmed Badaoui Badis, CEO, VISTASY (traduit de l’anglais)' } }
    ]
  },
  background: {
    label: 'Parcours', title: 'Banque, enseignement et ingénierie.',
    items: [
      { name: 'BTK Bank', role: 'Développeur Java (stage)', date: 'Févr. – Août 2025', text: 'Application de gestion des prêts avec routage par rôle et historique des actions, et deux modèles de machine learning entraînés sur des données publiques : accord de prêt et score de risque.' },
      { name: 'GOMYCODE', role: 'Formateur en IA et développement web', date: 'Janv. 2021 – Août 2023', text: 'Formation de plus de 100 apprenants : projets pratiques, ateliers et revues de code.' },
      { name: 'ESPRIT', role: 'Diplôme d’ingénieur en informatique, Finance et IA', date: '2022 – 2025', text: 'Génie logiciel, avec une spécialisation en finance et intelligence artificielle.', voice: { quote: '« Ce qui distinguait Aziz, c’était sa capacité à aborder le projet sous l’angle technique et sous l’angle métier. »', by: 'Shema Essaddi, corps enseignant et encadrement de projet, ESPRIT (traduit de l’anglais)' } },
      { name: 'ISET Charguia', role: 'Licence en développement des systèmes informatiques', date: '2018 – 2022', text: 'Développement logiciel, programmation appliquée et systèmes informatiques.' }
    ]
  },
  about: {
    label: 'À propos', title: 'La curiosité comme fil conducteur.',
    quote: 'J’ai toujours été attiré par l’espace entre l’imagination et la réalité. La technologie me permet de l’explorer : comprendre comment les choses fonctionnent, imaginer comment elles pourraient fonctionner autrement, et en tirer quelque chose d’utile.',
    note: 'En dehors du travail, je pratique le débat : Young Mediterranean Voices avec le British Council, et les championnats de débat JCI.',
    skillsTitle: 'Compétences et certificats', credential: 'Voir le certificat IBM',
    skills: [
      ['Langages', 'Python, Java, JavaScript, TypeScript, SQL'],
      ['Web et données', 'Django, React, API REST, PostgreSQL, MongoDB'],
      ['IA', 'Intégration de LLM, agents IA, RAG, OCR'],
      ['Cloud', 'Google Cloud, Docker, Linux, GitHub Actions'],
      ['Finance', 'Opérations de change, trésorerie, analyse des coûts de transaction'],
      ['Certificats', 'IBM DevOps and Software Engineering ; ateliers NVIDIA en deep learning, transformers et maintenance prédictive']
    ]
  },
  steps: {
    label: 'Travailler ensemble', title: 'Comment on travaille ensemble.', intro: 'Quatre étapes simples. Vous connaissez le prix avant que je commence.',
    items: [
      { name: 'Un appel gratuit de 20 minutes', text: 'Vous m’expliquez le problème, en français ou en anglais. Je vous dis honnêtement si je peux vous aider.' },
      { name: 'Une offre écrite', text: 'Un prix fixe, une date de livraison et la liste claire de ce que vous recevrez.' },
      { name: 'Une première version à tester', text: 'Vous payez une partie au départ. Vous testez le résultat sur vos propres cas, puis vous payez le reste.' },
      { name: 'Le code est à vous', text: 'Après le dernier paiement, vous recevez tout le code et un guide court.' }
    ]
  },
  exploring: {
    label: 'Mes projets', title: 'Ce que je construis de mon côté.', intro: 'Ouvrez un projet pour voir comment il fonctionne.', details: 'Voir les détails', visit: 'Visiter le site', how: 'Comment ça marche', main: 'Points principaux', discuss: 'M’en parler', play: 'Lire', pause: 'Pause',
    items: [
      { name: 'SpendyWay', tag: 'En développement', text: 'Une application de finances personnelles centrée sur un seul chiffre : ce que vous pouvez dépenser.', image: './projects/spendyway.webp', video: './projects/spendyway.mp4', alt: 'Site de SpendyWay montrant l’application avec des données d’exemple', url: 'https://www.spendyway.com/',
        flow: ['Revenus', 'Engagements', 'Épargne', 'Reste à dépenser'], points: ['Transforme revenus, engagements et épargne en plan mensuel', 'Met à jour le reste après chaque dépense', 'Prévue pour iOS et Android'] },
      { name: 'Market Twist', tag: 'En développement', text: 'Des prix de carte qui bougent comme en bourse, pour les bars et les cafés.', image: './projects/market-twist.webp', video: './projects/market-twist.mp4', alt: 'Démo de Market Twist : un lieu avec des prix qui bougent, données d’exemple', url: 'https://market-twist.vercel.app/',
        flow: ['Commande', 'Demande', 'Nouveau prix', 'Écran TV'], points: ['Les prix suivent les commandes, dans les limites fixées par le lieu', 'Écran en direct pour les clients et écran de commande pour l’équipe', 'Rapports qui comparent chaque session aux prix normaux'] },
      { name: 'TrockApp', tag: 'Bêta fermée', text: 'Une application mobile pour échanger des objets avec des personnes proches, objet contre objet.', image: './projects/trockapp.webp', video: './projects/trockapp.mp4', alt: 'Site de TrockApp : un appareil photo et un casque échangent leur place', url: 'https://trockapp.vercel.app/',
        flow: ['Ajouter un objet', 'Swiper', 'Match', 'Discuter', 'Échanger'], points: ['Un match demande l’accord des deux personnes', 'Chat privé, accord d’échange et notes après chaque échange', 'React Native et Supabase, en commençant par la Tunisie'] },
      { name: 'Vestia', tag: 'Exploratoire', text: 'Des visuels de mode créés avec l’IA, sans séance photo.', image: './projects/vestia.webp', video: './projects/vestia.mp4', alt: 'Site de Vestia : un mannequin de couture habillé en studio', url: 'https://vestia-ochre.vercel.app/',
        flow: ['Photo du vêtement', 'Photo du modèle', 'IA', 'Visuel de mode'], points: ['Un premier prototype pour les marques de mode', 'Objectif : réduire le coût et la durée d’une séance photo'] },
      { name: 'Lara', tag: 'Personnel', text: 'Une assistante vocale pour les réunions, les questions et les alertes de travail.', image: '', video: '', alt: '', url: '',
        flow: ['Voix ou chat', 'Modèle d’IA', 'Réponse', 'Alerte'], points: ['Répond aux questions par la voix ou par chat', 'Aide pendant les réunions et envoie des alertes de travail', 'Python, LLM et synthèse vocale'] }
    ]
  },
  scan: { doc: 'FACTURE', fields: [['Numéro', 'INV-0142'], ['Date', '14 nov. 2026'], ['Montant', '12 400,00 €']], matched: 'Paiement rapproché', note: 'Document d’exemple' },
  lara: {
    alt: 'Le visage de Lara, dessiné en lumière bleue avec des neurones derrière elle', ask: 'Posez-lui une question', note: 'Enregistrements de sa véritable interface. Conversation d’exemple, sans son.',
    states: { listening: 'Elle écoute', thinking: 'Elle réfléchit', speaking: 'Elle parle' },
    talk: [
      { question: 'Quoi de prévu cette semaine ?', answer: 'Deux choses. Le rapport de jeudi passe en premier. On commence par celui-là ?' },
      { question: 'Rejoins ma réunion', answer: 'Je suis prête. Je note qui dit quoi, et je rédige le compte rendu à la fin.' },
      { question: 'Du nouveau ?', answer: 'Une alerte ce matin : un client a répondu. Vous voulez la version courte ?' }
    ]
  },
  contact: {
    label: 'Contact', title: ['Parlez-moi de', 'votre ', 'projet.'],
    text: 'Décrivez-moi en quelques lignes la tâche qui prend trop de temps à votre équipe. Le plus simple est de m’écrire par e-mail, en français ou en anglais.',
    subject: 'Un projet à discuter', button: 'M’écrire', copy: 'Copier', copied: 'Adresse e-mail copiée.', copyFail: 'La copie est bloquée ici. Sélectionnez l’adresse.', card: 'Partager / enregistrer le contact', elsewhere: 'Me retrouver ailleurs'
  },
  footer: 'Conçu avec soin, en Tunisie.',
  share: {
    title: 'Restons en contact.', text: 'Scannez le code pour ouvrir cette page.', label: 'Adresse de la page', copy: 'Copier le lien', share: 'Partager', save: 'Enregistrer le contact', email: 'M’envoyer un e-mail', close: 'Fermer la fenêtre',
    qrAlt: 'QR code vers ce portfolio', qrWait: 'Préparation du QR code…', qrError: 'QR code indisponible. Utilisez le lien ci-dessous.',
    copied: 'Lien copié.', copyFail: 'Sélectionnez et copiez l’adresse ci-dessus.', shared: 'Page partagée.', cancelled: 'Partage annulé.', saved: 'Contact téléchargé.'
  }
};

// The language lives in the address, so a French link can be sent directly: /?lang=fr
export const lang = new URLSearchParams(window.location.search).get('lang') === 'fr' ? 'fr' : 'en';
export const t = lang === 'fr' ? fr : en;
export type Project = (typeof en.exploring.items)[number];
