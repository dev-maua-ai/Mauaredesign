import shared from './shared.jsx';

export default {
  ...shared,
  meta: {
    title: 'AI-training en advies | Maua',
    description:
      'AI-training voor besturen, teams en hele organisaties. We zeggen ook bij welke taken je AI beter weglaat.',
  },
  hero: {
    weTrainWhileWeBuild: 'We trainen terwijl we bouwen',
    weTrain: (
      <>
        {'We '}
        <em className="hl">trainen</em>
      </>
    ),
    whileWeBuild: 'terwijl we bouwen',
    weTrainCompaniesAndBoards:
      'We trainen bedrijven en besturen in AI, en hele organisaties samen met onze partners. We adviseren je ook waar AI helpt, en waar niet.',
    drawingOfAMeetingRoom:
      "Tekening van een vergaderkamer. Vier collega's gebruiken AI voor kleine dingen: hallo zeggen, één mail herschrijven, kattenplaatjes maken en naar het weer vragen. De vrouw in het midden laat haar AI aanvragen lezen, bezoeken plannen en taken verdelen.",
    handleThisWeeksRequests: 'Verwerk de aanvragen',
  },
  whoWeTrain: {
    whoWeTrain: (
      <>
        {'Wie '}
        <em className="hl">we trainen</em>
      </>
    ),
    yourBoard: 'Je bestuur',
    directorsPlayThroughTheDecisions:
      'Bestuurders spelen de beslissingen door die AI op tafel legt: wat sta je toe, waar betaal je voor en wie draagt het risico.',
    yourTeam: 'Je team',
    aTeamOfTwoTo:
      'Een team van twee tot vier begint met één sessie en heeft daarna twaalf weken om zijn eigen AI-agent te laten draaien.',
    readThePaper: 'Lees de paper',
    yourWholeOrganisation: 'Je hele organisatie',
    everyoneLearnsToUseAi:
      'Iedereen leert AI veilig gebruiken, in workshops en trainingen die we met onze partners geven. Helden Inc. maakt de leerspellen.',
  },
  game: {
    drawingOfBoardMembersLeaning:
      'Tekening van bestuurders die over een bordspel op een vergadertafel buigen',
    itStartsWithAGame: (
      <>
        {'Het begint met '}
        <em className="hl">een spel</em>
      </>
    ),
    playOneSessionEveryoneSees: (
      <>
        <b>Spelen</b>Eén sessie. Iedereen ziet wat AI wel en niet kan.
      </>
    ),
    buildThenYourOwnCases: (
      <>
        <b>Bouwen</b>Dan je eigen cases, met een developer naast je.
      </>
    ),
    runAfterTwelveWeeksYour: (
      <>
        <b>Draaien</b>Na twaalf weken draait je team zijn eigen AI-agent.
      </>
    ),
  },
  consultancy: {
    consultancy: 'Advies',
    adviceOnPaperBeforeYou: 'Advies op papier voordat je bouwt',
    notEveryTaskNeedsAi:
      'Niet elke taak heeft AI nodig. We kijken hoe je team werkt en testen wat er kan met onze teams in Haarlem, Bali, Malang, Solo en Kinshasa. We zeggen eerlijk waar AI niet thuishoort.',
    value: 'Waarde',
    whichTasksCostYourTeam: 'Welke taken je team de meeste tijd kosten, en welke klaar zijn voor AI',
    risk: 'Risico',
    whatTheAiActAnd: 'Wat de AI Act en de AVG van je vragen, per taak',
    control: 'Controle',
    whoChecksWhoDecidesAnd: 'Wie controleert, wie beslist en wat wordt vastgelegd',
    plan: 'Plan',
    whereToStartWhatComes: 'Waar je begint, wat later komt en wat je beter laat',
    exampleOfAWrittenAdvice: 'Voorbeeld van een schriftelijk advies',
    adviceNote: 'Adviesnota',
    example: 'Voorbeeld',
    question: 'Vraag',
    whereCanAiHelpUs: 'Waar kan AI ons helpen bij zorgaanvragen, en waar moet het wegblijven?',
    summariseIncomingRequests: 'Binnenkomende aanvragen samenvatten',
    likelyNotHighRisk: 'Waarschijnlijk geen hoog risico',
    startHereACaseWorker: 'Begin hier. Een medewerker controleert elke samenvatting.',
    draftRepliesToClients: 'Antwoorden aan cliënten opstellen',
    yesAPersonApprovesEach: 'Ja. Een mens keurt elk antwoord goed voordat het weggaat.',
    decideWhoGetsCare: 'Beslissen wie zorg krijgt',
    highRiskAnnexIii: 'Hoog risico, bijlage III',
    noKeepThisDecisionWith:
      'Nee. Laat deze beslissing bij mensen. Vanaf 2 december 2027 gelden strenge regels.',
    arrangeFirst: 'Eerst regelen',
    privacyAssessmentDpia: 'Privacytoets (DPIA)',
    processingAgreementDataInThe: 'Verwerkersovereenkomst, data in de EU',
    aiTrainingForEveryoneWho: 'AI-training voor iedereen die ermee werkt',
    firstStep: 'Eerste stap',
    tryTheSummariesWithOne:
      'Probeer de samenvattingen met één team. Vergelijk ze met de oude werkwijze en beslis dan.',
    basedOnTheAiAct: 'Gebaseerd op de AI Act, artikel 6 en bijlage III, en de AVG, artikel 35',
  },
  getStarted: {
    whereDoWeStart: (
      <>
        {'Waar '}
        <em className="hl">beginnen</em>
        {' we?'}
      </>
    ),
    tellUsInTwentyMinutes:
      'Vertel ons in twintig minuten waar je team vastloopt. Je krijgt een voorstel voor training, advies of allebei.',
    scheduleACall: 'Plan een gesprek',
    studentOrFromAUniversity: (
      <>
        {'Student, of van een universiteit? '}
        <a href="hackathon-nl.html">Bekijk de Maua Hackathon</a>
      </>
    ),
  },
  scenes: {
    hello: 'Hallo?',
    helloHowCanIHelp: 'Hallo! Wat kan ik doen?',
    neverMind: 'Laat maar',
    okay: 'Oké!',
    writeAnEmail: 'Schrijf een mail',
    shorter: 'Korter',
    willItRain: 'Gaat het regenen?',
    probably: 'Waarschijnlijk.',
    andNow: 'En nu?',
    stillProbably: 'Nog steeds.',
    catInASuit: 'Kat in pak',
    catInAHat: 'Kat met hoed',
    catInShades: 'Kat met bril',
    reading14Requests: 'Leest 14 aanvragen…',
    writingTheCaseNotes: 'Schrijft de notities…',
    planningTheVisits: 'Plant de bezoeken…',
    updatingTheContacts: 'Werkt contacten bij…',
    givingOutTheTasks: 'Verdeelt de taken…',
    all14HandledTwoNeed: '<strong>Alle 14 verwerkt.</strong> Twee wachten op haar besluit.',
    starting: 'Begint…',
    hello2: 'Hallo!',
    aiKnowledge: 'AI-kennis',
    yourNotes: 'Je notities',
    checkingYourNotes: 'Bekijkt je notities…',
    n3NotesUsed: '3 notities gebruikt',
    yourContacts: 'Je contacten',
    findingTheContact: 'Zoekt het contact…',
    n2ContactsFound: '2 contacten gevonden',
    yourSchedule: 'Je agenda',
    checkingTheTime: 'Checkt de tijd…',
    tomorrow1400: 'Morgen, 14:00',
    yourPages: 'Je pagina’s',
    readingTheProjectPage: 'Leest de projectpagina…',
    projectPageRead: 'Projectpagina gelezen',
    meetingBriefing: 'Briefing afspraak',
    writingTheBriefing: 'Schrijft de briefing…',
    briefingInYourFormat: 'Briefing in jouw stijl',
    yourChannels: 'Je kanalen',
    tellingTheTeam: 'Vertelt het team…',
    postedInMeetings: 'Gepost in #afspraken',
    usingMauaToolwireUsingMaua:
      '<div class="it"><div><div class="row"><img class="mk" src="img/maua-favicon.png" alt="" width="34" height="34"><span class="sw"><span></span><span>Gebruikt Maua Toolwire…</span><span>Gebruikt Maua Toolwire</span></span>',
    prepareMyMeetingWithThe: 'Bereid mijn afspraak met de gemeente van morgen voor.',
    askAnything: 'Vraag maar',
    careIsStuckWhatNow: 'Zorg loopt vast. Wat nu?',
    postThisWeeksNewDeals: 'Post de nieuwe deals van deze week in #sales.',
    doneFourNewDealsFrom: 'Klaar. Vier nieuwe deals uit HubSpot staan in #sales.',
    turnMyMeetingNotesInto: 'Maak taken van mijn notities.',
    doneSixTasksFromNotion: 'Klaar. Zes taken uit Notion staan in Linear.',
    whenIsMyNextMeeting: 'Wanneer is mijn volgende afspraak?',
    tomorrowAt1000Fifteen: 'Morgen om 10:00. Een kwartier, online.',
  },
};
