const proposals = [
  {
    title: 'Un consulat plus proche, même loin de Toronto',
    text: 'Accélérer, étendre et mieux faire connaître les tournées consulaires, notamment à Ottawa, Winnipeg et Sudbury. Augmenter leur nombre et leur durée, mieux informer les Français concernés en amont, et poursuivre le déploiement complet des démarches à distance, notamment pour l’état civil et les passeports.',
  },
  {
    title: 'Soutenir l’éducation française et sécuriser son avenir',
    text: 'Faire entendre la voix des familles, améliorer les conditions de scolarité et renforcer le lien entre les parents, les établissements et la communauté française. Aucun enfant ne devrait être exclu pour des raisons financières. Mentionner le Lycée Français de Toronto, le Lycée Claudel et l’Académie Providence.',
  },
  {
    title: 'Aider nos étudiants dès leur arrivée au Canada',
    text: 'Mettre en place un référent étudiant et créer une trousse d’information numérique simple et accessible regroupant les informations essentielles : inscription au registre des Français de l’étranger, ouverture de compte bancaire, accès aux services de santé et numéros d’urgence.',
  },
  {
    title: 'Soutenir la vie associative et renforcer le lien',
    text: 'Accompagner les associations locales, notamment sportives et communautaires, simplifier leur accès aux subventions et mieux faire connaître le dispositif STAFE.',
  },
  {
    title: 'Voter et faire ses démarches plus simplement',
    text: 'Consolider le vote par Internet et accélérer la simplification administrative : paiement en ligne, timbre électronique, services numériques et chatbot consulaire 24/7.',
  },
  {
    title: 'Ne laisser aucun Français isolé avec l’âge',
    text: 'Créer un registre volontaire des Français isolés, désigner un référent seniors au consulat et diffuser des guides pratiques simples sur la santé, les droits, les retraites, les comptes bancaires et la fiscalité.',
  },
];

const profiles = [
  ['Séverine Biderman — Toronto', 'Francophonie & services publics', '30 ans au Canada et 25 ans de leadership au croisement de l’éducation, des médias, du droit et du service public. Elle possède deux barreaux, a bâti une carrière dans les médias publics francophones et occupe un poste de direction stratégique au Lycée français de Toronto.'],
  ['Julien Bazile — Ottawa', 'Développement économique & PME', 'De Hanoi à Ottawa en passant par Nouméa, Julien conjugue 10 ans de terrain en chambre de commerce et une recherche de pointe sur la résilience des chaînes d’approvisionnement des entreprises en contexte de crise.'],
  ['Anne-Marie Maupertuis — Winnipeg', 'Éducation & jeunesse', 'Venue de Montpellier, enracinée à Winnipeg depuis 24 ans, Anne-Marie connaît la force et les défis de la communauté francophone. Coordonnatrice en perfectionnement linguistique à l’Université de Saint-Boniface, elle consacre sa carrière à l’avenir éducatif des jeunes.'],
  ['Grégoire de Mierry — Toronto', 'Finance & grands secteurs réglementés', 'Cadre financier international installé à Toronto depuis 7 ans, Grégoire cumule 20 ans d’expérience en pilotage stratégique et financier dans les secteurs pharmaceutique, santé et sciences de la vie, en France, Australie, Pays-Bas et Canada.'],
  ['Marion Grenier — Toronto', 'Gouvernance & institutions', 'Installée à Toronto depuis 15 ans, Marion a bâti sa carrière au sein de KPMG, où elle exerce depuis 20 ans comme Senior Manager Audit entre Paris et Toronto. Ancienne trésorière du Lycée français de Toronto et d’une garderie francophone.'],
  ['Mathieu Chaudron — Toronto', 'Numérique & innovation', 'D’Airbus à IBM, Mathieu a façonné sa carrière au cœur de grands chantiers numériques mondiaux en paie, RH, finances et télécommunications. Installé à Toronto depuis 10 ans, il apporte une expertise en innovation technologique et sécurité informatique.'],
  ['Candice Senechal — Toronto', 'Communication & branding', '20 ans dans les meilleures agences mondiales, une compagnie fondée à Toronto, et une installation récente en famille qui lui donne un regard authentique sur ce que vivre et s’intégrer au Canada veut dire aujourd’hui.'],
];

const endorsements = [
  ['Roland Lescure', 'Ministre de l’économie et des finances'],
  ['Samantha Cazebonne', 'Sénatrice des Français de l’étranger'],
  ['Christopher Weissberg', 'Député des Français d’Amérique du Nord'],
  ['Éléonore Caroit', 'Ministre déléguée chargée des Français de l’étranger'],
];

const SectionTitle = ({ title, subtitle }) => (
  <header className="mb-8 md:mb-10">
    <h2 className="text-3xl md:text-4xl font-bold text-campaign-deep">{title}</h2>
    {subtitle && <p className="mt-2 text-lg text-slate-600">{subtitle}</p>}
  </header>
);

const ProposalCard = ({ title, text }) => (
  <article className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-100">
    <h3 className="text-xl font-semibold text-campaign-primary mb-3">{title}</h3>
    <p className="text-slate-700 leading-relaxed">{text}</p>
  </article>
);

const ProfileCard = ({ name, focus, bio }) => (
  <article className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-100">
    <div className="mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-campaign-light to-campaign-primary" aria-hidden="true" />
    {/* TODO: Remplacer le cercle par le portrait réel du membre de l’équipe */}
    <h3 className="text-xl font-semibold text-campaign-deep">{name}</h3>
    <p className="mt-1 font-medium text-campaign-primary">{focus}</p>
    <p className="mt-3 text-slate-700 leading-relaxed">{bio}</p>
  </article>
);

const EndorsementCard = ({ name, title }) => (
  <article className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-100 text-center">
    <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-slate-200" aria-hidden="true" />
    {/* TODO: Ajouter les portraits officiels des soutiens */}
    <h3 className="text-lg font-semibold text-campaign-deep">{name}</h3>
    <p className="text-slate-600">{title}</p>
  </article>
);

export function App() {
  return (
    <main className="text-slate-900">
      <section className="hero-bg">
        <div className="container py-16 md:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-blue-100">Liste officielle Renaissance</p>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight">Ensemble pour les Français de l’Ontario et du Manitoba</h1>
            <p className="mt-5 text-lg text-blue-100">Élections consulaires – Canada – 2e circonscription – Toronto – 30 mai 2026</p>
            <p className="mt-6 text-2xl font-semibold">Séverine Biderman</p>
            <p className="text-blue-100">Candidate tête de liste</p>
            <p className="mt-6 max-w-2xl text-blue-50 leading-relaxed">Élue de proximité engagée à vos côtés depuis maintenant 5 ans, je me présente à nouveau pour poursuivre les actions menées au service des Français en Ontario et au Manitoba et faciliter votre vie au quotidien.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a className="btn btn-light" href="#contact">Je soutiens la liste</a>
              <a className="btn btn-outline" href="#propositions">Découvrir nos propositions</a>
            </div>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 min-h-80 flex items-center justify-center text-blue-100 text-center p-8">Zone portrait de Séverine Biderman{/* TODO: Remplacer par portrait officiel */}</div>
        </div>
      </section>

      <section className="container section-gap">
        <SectionTitle title="Moderniser, humaniser et anticiper" />
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-4 text-slate-700 leading-relaxed">
            <p>Quand on vit loin de France, une démarche administrative, une question de passeport, une demande de bourse, l’installation d’un étudiant ou l’isolement d’un parent âgé peuvent vite devenir des sources d’inquiétude.</p>
            <p>Notre rôle est simple : être là, répondre, accompagner et obtenir des solutions concrètes.</p>
            <p>Ces dernières années, des progrès réels ont été accomplis pour les Français de l’étranger : modernisation des services consulaires, développement des démarches en ligne, renforcement des moyens, mobilisation en période de crise.</p>
            <p>Ces avancées, si elles vont dans le bon sens, restent insuffisantes. Notre responsabilité n’est pas de commenter les dysfonctionnements, elle est de les corriger concrètement et durablement.</p>
          </div>
          <aside className="lg:col-span-2 rounded-2xl bg-gradient-to-br from-campaign-primary to-campaign-light p-6 text-white shadow-soft">
            <p className="text-xl font-semibold leading-relaxed">Face aux extrêmes, nous faisons le choix d’une voie de responsabilité, d’équilibre et d’efficacité.</p>
          </aside>
        </div>
      </section>

      <section id="propositions" className="bg-slate-100 section-gap">
        <div className="container">
          <SectionTitle title="Nos propositions pour les Français de l’Ontario et du Manitoba" />
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {proposals.map((proposal) => <ProposalCard key={proposal.title} {...proposal} />)}
          </div>
        </div>
      </section>

      <section className="container section-gap">
        <SectionTitle title="Pourquoi nous ?" subtitle="Nous vivons ici, comme vous." />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {profiles.map(([name, focus, bio]) => <ProfileCard key={name} name={name} focus={focus} bio={bio} />)}
        </div>
      </section>

      <section className="bg-slate-100 section-gap">
        <div className="container">
          <SectionTitle title="Ils nous soutiennent" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {endorsements.map(([name, title]) => <EndorsementCard key={name} name={name} title={title} />)}
          </div>
        </div>
      </section>

      <section id="contact" className="container py-16 md:py-20">
        <div className="rounded-3xl bg-gradient-to-r from-campaign-deep to-campaign-primary p-8 md:p-12 text-white">
          <p className="text-2xl md:text-3xl font-semibold max-w-4xl">Le 30 mai 2026, faisons le choix d’une équipe utile, présente et efficace pour les Français de l’Ontario et du Manitoba.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a className="btn btn-light" href="#">Soutenir la campagne</a>
            <a className="btn btn-outline" href="#">Nous contacter</a>
          </div>
          {/* TODO: Remplacer les liens de boutons par les URLs de soutien/don et de contact */}
        </div>
      </section>

      <footer className="bg-campaign-deep text-blue-100 py-10">
        <div className="container">
          <p className="font-medium">Mentions légales | Contact | Renaissance | Démocrates & Progressistes | Mouvement Démocrate</p>
          <div className="mt-4 rounded-xl border border-blue-300/30 p-4 text-sm">Espace réservé aux mentions de campagne et avertissements légaux officiels.{/* TODO: Insérer les mentions légales électorales officielles et les logos */}</div>
        </div>
      </footer>
    </main>
  );
}
