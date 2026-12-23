// Film « Faire connaissance ». Repères relevés sur le film monté et sur le minutage des sous-titres.
// Le texte est celui réellement dit : le garder identique à public/presentation.vtt.

export const PRESENTATION_PAGE_URL = "https://www.romain-ecarnot.com/presentation";
export const PRESENTATION_DURATION_SECONDS = 483;

export const PRESENTATION_VIDEO = {
  url: "https://video.romain-ecarnot.com/presentation-v1.mp4",
  poster: "/presentation-poster.jpg",
  captions: "/presentation.vtt",
  width: 1920,
  height: 1080,
};

export interface PresentationChapter {
  start: number;
  title: string;
  summary: string;
  text: string[];
}

export const PRESENTATION_CHAPTERS: PresentationChapter[] = [
  {
    start: 0,
    title: "Bonjour",
    summary: "Vingt-cinq ans à construire des systèmes. Aujourd'hui, aider ceux qui s'en servent.",
    text: [
      "Bonjour. Je m'appelle Romain, j'ai quarante-neuf ans, et j'habite à Nantes.",
      "Pendant vingt-cinq ans, j'ai construit des systèmes informatiques. Aujourd'hui, je m'occupe de ceux qui doivent s'en servir.",
      "Je me présente comme un passeur de numérique. Ce n'est pas un titre très officiel, vous ne le trouverez dans aucune convention collective. Mais il dit bien ce que je fais. D'un côté, il y a la technologie, et en ce moment elle va très vite. De l'autre, il y a des gens qui ont un métier, des journées pleines, et pas toujours envie qu'on leur change encore leurs outils. Moi, je me tiens entre les deux. J'explique, je forme, j'accompagne.",
      "En janvier 2025, j'ai fait un AVC. J'en parle tout de suite, parce que ça fait partie de mon parcours, et parce que ça a changé ma façon de faire ce métier.",
      "Si vous n'avez qu'une minute, vous savez déjà l'essentiel. Si vous en avez quelques-unes de plus, je vous raconte la suite.",
    ],
  },
  {
    start: 55,
    title: "Une voix copiée",
    summary: "Ce qui est fait par l'IA dans ce film, et pourquoi le dire.",
    text: [
      "Avant d'aller plus loin, une précision. La voix que vous entendez est la mienne, mais c'est une copie. Je l'ai fait cloner par une intelligence artificielle, et c'est elle qui vous parle. L'histoire, elle, est vraie.",
      "Je préfère vous le dire, d'abord parce que c'est honnête. Et puis parce que c'est exactement mon sujet : quand une IA est bien utilisée, on sait qu'elle est là, et on sait pourquoi.",
    ],
  },
  {
    start: 81,
    title: "Le parcours",
    summary: "Bouygues Telecom, GFI, OPEN, Pharmacy Lounge : toujours la même leçon.",
    text: [
      "J'ai appris l'informatique à Nantes, et j'ai longtemps travaillé à Paris.",
      "Chez Bouygues Telecom, j'ai conçu des services de télévision pour la Bbox. Au bout, il y a des millions de gens, dans leur salon, qui ne liront jamais le mode d'emploi. Et ils ont bien raison. Quand on travaille pour eux, on apprend vite une chose : si quelqu'un est perdu devant son écran, c'est à nous de revoir notre copie.",
      "Ensuite, chez GFI, j'ai participé à la migration du système informatique de Veolia vers le cloud. Le cloud, en deux mots, ce sont des serveurs qu'on loue, au lieu de les avoir chez soi. Sur le papier, c'est un chantier technique. Dans la vraie vie, déplacer les machines, c'est la moitié du travail. L'autre moitié, c'est d'embarquer les équipes.",
      "Chez OPEN, j'ai dirigé un programme autour du cloud d'Amazon. J'animais une communauté nationale : des webinaires, des ateliers, des formations, du mentorat. J'ai découvert que transmettre me plaisait autant que construire.",
      "Et puis, en 2021, j'ai cofondé Pharmacy Lounge, à Nantes. Une plateforme sécurisée pour les professionnels de la pharmacie. J'étais responsable technique, et aussi délégué à la protection des données. Pendant quatre ans, j'ai fait le pont entre des pharmaciens et des développeurs. J'écoutais les uns, je traduisais pour les autres, et je revenais montrer, former, corriger.",
      "Quatre entreprises, et toujours la même leçon. Un outil échoue rarement à cause de la technique. Il échoue parce qu'on a oublié ceux qui vont s'en servir.",
    ],
  },
  {
    start: 171,
    title: "L'AVC",
    summary: "Janvier 2025. Voir le numérique depuis l'autre côté.",
    text: [
      "Le 15 janvier 2025, tout s'est arrêté. J'avais quarante-sept ans. On m'a soigné à l'hôpital Nord Laennec, puis j'ai fait ma rééducation à Saint-Jacques, au CHU de Nantes. J'ai dû réapprendre des choses que je croyais acquises pour toujours.",
      "Je ne vais pas vous faire pleurer, ce n'est pas le but. Mais je veux vous dire ce que j'ai vu, parce que c'est devenu une compétence.",
      "J'ai vu le numérique depuis l'autre côté. Le dossier médical en ligne, la messagerie de santé, les démarches administratives, le dossier de handicap. Des outils comme ceux-là, j'en avais construit pendant des années. Et là, je devais m'en servir pour de vrai, sans avoir toutes mes capacités.",
      "Quand on va bien, un formulaire mal fait, c'est agaçant. Quand on va mal, c'est un mur. Alors aujourd'hui, quand quelqu'un me dit « je n'y arrive pas », je cherche à quel endroit on l'a perdu. Ces endroits, je les connais. J'y suis passé.",
    ],
  },
  {
    start: 234,
    title: "Trinity",
    summary: "Une assistante IA, fabriquée par besoin pendant la rééducation.",
    text: [
      "Pendant ma rééducation, certains faisaient des mots croisés. Moi, je me suis fabriqué une assistante.",
      "Je l'ai appelée Trinity. Je lui parle, elle me répond, et elle m'aide à tenir mes mails, mes rappels, mes séances. Je ne l'ai pas construite pour la beauté du geste. Je l'ai construite parce que j'en avais besoin. Elle m'accompagne même dans ma rééducation, en complément de mon orthophoniste.",
      "Et là, j'ai compris quelque chose. Une IA devient utile le jour où elle règle un vrai problème, pour une vraie personne.",
      "Depuis, je n'ai plus arrêté. J'ai créé d'autres outils, des logiciels open source. Je travaille avec l'IA tous les jours. Je sais où elle aide, je sais où elle se trompe, et je sais ce qu'il ne faut jamais lui confier.",
      "C'est ça que j'ai envie de transmettre. Du vécu, avec des mots simples.",
    ],
  },
  {
    start: 296,
    title: "Dans votre équipe",
    summary: "Écouter, choisir une seule tâche, essayer ensemble, fixer des règles simples.",
    text: [
      "Alors, concrètement, qu'est-ce que je peux faire chez vous ?",
      "Imaginez une équipe à qui on vient d'annoncer l'arrivée de l'IA. Il y a celui qui est ravi, et qui lui donne déjà des documents confidentiels. Il y a celle qui a peur pour son poste. Et il y a tous les autres, qui attendent que ça passe.",
      "Moi, je commence par écouter. Je regarde comment le travail se fait vraiment. Ensuite, on choisit une tâche, une seule, qui pèse à tout le monde. Un compte rendu, un courrier, une recherche dans des documents. On essaie ensemble, sur un cas réel. On regarde où l'outil se trompe, parce qu'il se trompe. Et on fixe des règles simples : ce qu'on peut lui donner, ce qu'on garde pour nous, et qui relit.",
      "Quand ça tourne, je m'efface. Un accompagnement est réussi le jour où on n'a plus besoin de moi.",
      "Ça peut prendre plusieurs formes. Former des soignants, des agents publics, des salariés. Accompagner l'arrivée d'un nouvel outil. Faire le lien entre une direction informatique et le terrain. Ou aider une équipe à choisir, y compris à choisir de ne pas mettre d'IA là où elle n'a rien à faire.",
      "La santé, je la connais comme professionnel et comme patient. Mais je suis tout aussi à ma place dans une collectivité, une association, un organisme de formation ou une entreprise.",
    ],
  },
  {
    start: 387,
    title: "Ma façon de travailler",
    summary: "Des solutions simples, et un poste salarié à Nantes, dans la région ou à distance.",
    text: [
      "Quelques mots sur ma façon de travailler. Je suis curieux, et exigeant, d'abord avec moi. J'aime les solutions simples qui servent vraiment, et je me méfie des usines à gaz. Et quand une idée est mauvaise, même si c'est la mienne, je préfère le dire tôt.",
      "J'ai une reconnaissance de travailleur handicapé. Je vous le dis simplement, comme le reste. Je suis opérationnel, et j'ai appris à bien doser mon énergie.",
      "Je cherche un poste salarié, à Nantes, dans la région, ou à distance. Une équipe où l'on prend le temps de bien faire, et où je peux être utile longtemps. Courir partout, j'ai déjà donné.",
    ],
  },
  {
    start: 432,
    title: "Pas à pas",
    summary: "Rendre un peu de ce qu'on m'a donné.",
    text: [
      "Je termine avec ce qui me porte.",
      "Des gens m'ont sauvé la vie. D'autres m'ont aidé à me reconstruire, pas à pas, avec une patience immense. Et jamais ils ne m'ont fait sentir que j'étais lent.",
      "J'ai envie de rendre un peu de ce qu'on m'a donné. Et je crois que c'est comme ça qu'on devrait apprendre le numérique à quelqu'un. Pas à pas. Sans jamais lui faire sentir qu'il est lent.",
      "Si vous avez, autour de vous, des gens que le numérique laisse au bord du chemin, parlons-en. Un café à Nantes ou un appel, les deux me vont très bien.",
      "Je m'appelle Romain. Merci de m'avoir écouté.",
    ],
  },
];
