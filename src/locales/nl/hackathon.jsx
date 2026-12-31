import shared from './shared.jsx';
export default {
  ...shared,
  meta: {
    title: 'Maua Hackathon | Maua',
    description:
      'Werk aan een echte case van De Heus en NOBI Learning. Brainstorm met je team en laat hun zien wat jullie bedacht hebben.',
  },
  hero: {
    forWho: 'Voor studenten van universiteit en SMK',
    intro:
      'Werk aan een echte case van De Heus en NOBI Learning. Brainstorm met je team en laat hun zien wat jullie bedacht hebben.',
    register: 'Meld je team aan',
    photo: 'Een groep studenten met laptops',
  },
  day: {
    facts: [
      { label: 'Aanmelden tot', value: 'vrijdag 29 januari 2027' },
      { label: 'Hackathondag', value: 'donderdag 4 februari 2027, 08:00 tot 16:00' },
      { label: 'Locatie', value: 'MCC Malang (Malang Creative Center)' },
      { label: 'Teams', value: '2 tot 4 personen, universiteit en SMK' },
    ],
    whatYouGet: 'Wat je krijgt',
    benefits: [
      {
        title: 'Een echte case van De Heus',
        text: 'Een probleem waar De Heus nu mee zit, over samenwerken tussen culturen. Open vanaf 1 februari.',
      },
      {
        title: 'Persoonlijk met de klant praten',
        text: 'Jullie team praat met De Heus en NOBI Learning in een Q&A op 4 februari.',
      },
      {
        title: 'Mentoring voor de beste teams',
        text: 'De beste kandidaten krijgen een week begeleiding van het Maua-team vóór de eindpresentatie.',
      },
      {
        title: 'Stage en certificaat',
        text: 'De winnaar krijgt een stageaanbod. Elke deelnemer krijgt een certificaat.',
      },
    ],
    timeline: 'Tijdlijn',
    steps: [
      { month: 'dec – jan', days: '30–10', text: 'Voorbereiding: stel je beste team samen' },
      { month: 'jan', days: '11–29', text: 'Meld je aan als team, één formulier per team' },
      { month: 'feb', days: '1', text: 'De cases gaan live' },
      { month: 'feb', days: '1–3', text: 'Brainstormen en het probleem uitdiepen' },
      { month: 'feb', days: '4', text: 'Hackathondag met Q&A' },
      { month: 'feb', days: '18', text: 'Eindpresentatie en winnaar' },
    ],
  },
  register: {
    title: (
      <>
        {'Meld je '}
        <em>{'nu'}</em>
        {' aan'}
      </>
    ),
    intro:
      'Eén formulier per team. De teamleider vult het in voor alle leden. Aanmelden kan tot vrijdag 29 januari 2027.',
    team: 'Team',
    teamName: 'Teamnaam',
    school: 'Universiteit of school',
    comeFrom: 'Jullie komen van',
    choose: 'Kies…',
    leader: 'Teamleider',
    leaderNote: 'Via deze gegevens nemen we contact op met het team.',
    fullName: 'Volledige naam',
    email: 'E-mail',
    programme: 'Opleiding',
    year: 'Semester of klas',
    years: [
      'Semester 1',
      'Semester 2',
      'Semester 3',
      'Semester 4',
      'Semester 5',
      'Semester 6',
      'Semester 7',
      'Semester 8',
      'Semester 9+',
      'Klas 10',
      'Klas 11',
      'Klas 12',
    ],
    whatsapp: 'WhatsApp-nummer',
    member: 'Teamlid',
    addMember: '+ Lid toevoegen',
    skills: 'Vaardigheden en motivatie',
    skillsNote: 'Vink alle vaardigheden aan die in jullie team zitten.',
    skillList: [
      'Psychologie of gebruikersonderzoek',
      'Game design',
      'Programmeren',
      'UI/UX-ontwerp',
      'Video en content',
      'Business en strategie',
      'Anders',
    ],
    portfolio: 'Link naar portfolio, GitHub of LinkedIn (optioneel)',
    motivation: 'Waarom wil jullie team meedoen?',
    consent: 'Toestemming',
    consentData:
      'We gaan ermee akkoord dat Maua, NOBI Learning en De Heus de gegevens in dit formulier voor deze hackathon gebruiken.',
    consentPhotos:
      'We gaan ermee akkoord dat foto’s en video’s van het evenement worden gebruikt voor verslag en publiciteit.',
    send: 'Aanmelding versturen',
    notConnected: 'Dit voorbeeldformulier is nog niet gekoppeld, er is niets verstuurd. Meld je aan op',
  },
  faq: [
    { question: 'Kost het iets?', answer: 'Nee. Meedoen is gratis.' },
    {
      question: 'Hoeveel mensen zitten in een team?',
      answer: '2 tot 4. De teamleider meldt alle leden aan in één formulier.',
    },
    {
      question: 'Moet het een app zijn?',
      answer:
        'Niet per se. Het eindresultaat mag een app zijn, gamified learning, een AI-agent, een bordspel of iets anders. Als het de case maar oplost.',
    },
    {
      question: 'Een teamlid is jonger dan 18. Mag dat?',
      answer:
        'Ja, met toestemming van een ouder of voogd. SMK-leerlingen komen ook met een begeleidende docent.',
    },
    {
      question: 'Moeten we in MCC Malang aanwezig zijn?',
      answer: 'Ja. Alle teamleden zijn er op donderdag 4 februari 2027, van 08:00 tot 16:00.',
    },
    {
      question: 'Hoe wordt er beoordeeld?',
      answer:
        'Het beoordelingsschema komt op 1 februari mee met de cases, zodat elk team vanaf het begin weet wat telt.',
    },
  ],
};
