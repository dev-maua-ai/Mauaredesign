import shared from './shared.jsx';

export default {
  ...shared,
  meta: {
    title: 'Toolwire | Verbind je AI met je apps',
    description:
      'Toolwire verbindt Claude, ChatGPT of de AI die je al gebruikt met Slack, Notion, HubSpot en je andere apps.',
  },
  hero: {
    oneWireFromYourAi: 'Eén draad van je AI naar je apps',
    oneWire: 'Eén draad',
    fromYourAiToYour: 'van je AI naar je apps',
    toolwirePlugsClaudeChatgpt:
      'Toolwire sluit Claude, ChatGPT of de AI die je al gebruikt aan op je apps. Jij vraagt het in gewone taal, en het werk wordt gedaan.',
    useToolwireNow: 'Start met Toolwire',
    howItWorks: 'Zo werkt het',
    exampleARequestInClaude:
      'Voorbeeld: een vraag in Claude of ChatGPT gaat via een rode kabel door Maua Toolwire naar HubSpot, Slack, Notion, Linear of Stripe, en het antwoord komt terug.',
    yourAi: 'Je AI',
  },
  why: {
    whyUseIt: (
      <>
        <em className="hl">Waarom</em>
        {' gebruik je het?'}
      </>
    ),
    knowledge: 'Kennis',
    rules: 'Regels',
    skills: 'Skills',
    herAi: 'Haar AI',
    hisAi: 'Zijn AI',
    youWorkAsOneTeam: 'Jullie werken als één team',
    everyonesAiUsesTheSame: 'Ieders AI gebruikt dezelfde bedrijfskennis, regels en skills.',
    anotherAi: 'Een andere AI',
    apps: 'Apps',
    youCanUseAnyAi: 'Je kunt elke AI gebruiken',
    ifYouSwitchOrIf: 'Stap je over, of verandert AI? Je apps, regels en skills blijven staan.',
    miaCanChangeRules: (
      <>
        Mia<small>Mag regels wijzigen</small>
        <i className="sg y" />
      </>
    ),
    samCanChangeRules: (
      <>
        Sam<small>Mag regels wijzigen</small>
        <i className="sg m" />
      </>
    ),
    anaCanChangeRules: (
      <>
        Ana<small>Mag regels wijzigen</small>
        <i className="sg" />
      </>
    ),
    miaGaveSamAccess: 'Mia gaf Sam toegang',
    samChangedARule: 'Sam wijzigde een regel',
    itHelpsYouStayCompliant: 'Het helpt je compliant te blijven',
    youDecideWhoCanDo: 'Jij bepaalt wie wat mag, en je ziet wie wat heeft gewijzigd.',
    whatIsASkill: 'Wat is een skill?',
    itShowsYourAiHow:
      'Die laat je AI zien hoe jullie een taak doen, zoals een offerte schrijven. We maken je eerste skills op basis van je antwoorden op de vragenlijst.',
  },
  safe: {
    howSafeIsIt: (
      <>
        {'Hoe '}
        <em className="hl">veilig</em>
        {' is het?'}
      </>
    ),
    youGetYourOwnPrivate: 'Je krijgt je eigen privéserver',
    toolwireRunsOnAVps: 'Toolwire draait op een VPS, een online computer alleen voor jouw organisatie.',
    weCantSeeYourChats: 'We kunnen je chats niet zien',
    theyStayInClaudeOr: 'Die blijven in Claude of ChatGPT.',
    recordsAreDeletedAfter30: 'Registraties worden na 30 dagen verwijderd',
    toolwireOnlyRecordsTheActions: 'Toolwire legt alleen vast wat het in je apps doet.',
    youChooseWhichAppsTo: 'Jij kiest welke apps je koppelt',
    yourAssistantNeverSeesYour: 'Je assistent ziet nooit je wachtwoorden.',
    toolwireActsWhenYouAsk: 'Toolwire doet iets als jij het vraagt',
    anAutomationOnlyRunsAfter: 'Een automatisering draait pas nadat iemand in je team die aanzet.',
    yourChat: 'Jouw chat',
    weCantReadThis: 'Dit kunnen wij niet lezen',
    yourServer: 'Jouw server',
    mailSent1002: (
      <>
        Mail verstuurd<small>10:02</small>
      </>
    ),
    eventAdded1015: (
      <>
        Afspraak gezet<small>10:15</small>
      </>
    ),
    messagePosted1031: (
      <>
        Bericht geplaatst<small>10:31</small>
      </>
    ),
    automation: 'Automatisering',
    onlyForYourOrganisation: 'Alleen voor jouw organisatie',
    goneAfter30Days: 'Weg na 30 dagen',
    turnedOnByMia: 'Aangezet door Mia',
    password: 'Wachtwoord ••••••',
    weDontSellYourData: 'We verkopen je data niet en trainen er geen AI mee.',
    claudeOrChatgptDoesSee:
      'Claude of ChatGPT ziet wel de resultaten van wat je vraagt, onder de voorwaarden die jij met hen hebt.',
  },
  ask: {
    thingsYouCanAskIt: (
      <>
        {'Dit kun je '}
        <em className="hl">vragen</em>
      </>
    ),
    writeItTheWayYou:
      'Schrijf het zoals je het tegen een collega zou zeggen. Toolwire vindt de juiste app en je AI doet de rest.',
    aPromptBarInWhich: 'Een invoerbalk waarin voorbeeldvragen worden getypt',
    turnYesterdaysSlackIntoA: 'Maak van de Slack van gisteren een takenlijst.',
    appsUsed: 'Gebruikte apps',
    slackToToDoList: 'Slack naar takenlijst',
    prepareMeForMy14: 'Bereid me voor op mijn afspraak van 14:00 over AI-training.',
    prepareAMeeting: 'Afspraak voorbereiden',
    whereIsTheLatestVersion: 'Waar staat de laatste versie van ons AI-beleid?',
    findADocument: 'Document zoeken',
    whichInvoicesAreStillOpen: 'Welke facturen staan nog open?',
    openInvoices: 'Open facturen',
  },
  apps: {
    plugInTheAppsYou: (
      <>
        {'Sluit de apps aan die je '}
        <em className="hl">al gebruikt</em>
      </>
    ),
    youSignInOnceWith: 'Je logt één keer in met je eigen account. Installeren hoeft niet.',
    seeAll440Apps: 'Bekijk alle 440+ apps',
  },
  flow: {
    buildAProcessOnceAnd: (
      <>
        {'Bouw een proces één keer en '}
        <em className="hl">laat het lopen</em>
      </>
    ),
    toolwireWorksWithSkills:
      'Toolwire werkt met skills. Je schrijft een skill in gewone tekst, beantwoordt een korte vragenlijst of uploadt een foto van de flow die je al hebt. Toolwire zet hem klaar, zodat je AI het elke keer op dezelfde manier doet.',
    newMessageInNewClients: 'Nieuw bericht in #nieuwe-klanten',
    startsIt: 'Start het proces',
    listening: 'Luistert…',
    theContractIsSigned: '“Het contract is getekend!”',
    onlyWhenItSaysSigned: 'Alleen als er “getekend” staat',
    step1: 'Stap 1',
    checkingTheMessage: 'Controleert het bericht…',
    itSaysSigned: 'Er staat “getekend”',
    createAClientPage: 'Maak een klantpagina',
    step2: 'Stap 2',
    writingThePage: 'Schrijft de pagina…',
    pageCreated: 'Pagina gemaakt',
    createTheFirstTask: 'Maak de eerste taak',
    step3: 'Stap 3',
    addingTheTask: 'Voegt de taak toe…',
    taskAdded: 'Taak toegevoegd',
    updateTheContact: 'Werk het contact bij',
    step4: 'Stap 4',
    updatingTheContact: 'Werkt contact bij…',
    markedAsClient: 'Gemarkeerd als klant',
    postInTeam: 'Post in #team',
    step5: 'Stap 5',
    tellingTheTeam: 'Brengt het team op de hoogte…',
    postedInTeam: 'Gepost in #team',
    runIt: 'Laat lopen',
    exampleWhatHappensWhenA: 'Voorbeeld: wat er gebeurt als een nieuwe klant tekent.',
    byItselfItStartsWhen: (
      <>
        <strong>Vanzelf.</strong>
        {' Het start als er iets gebeurt in een van je apps, dag en nacht.'}
      </>
    ),
    whenYouSaySoAsk: (
      <>
        <strong>Als jij het zegt.</strong>
        {' Vraag om de skill in de chat met je AI en hij start meteen.'}
      </>
    ),
  },
  chatRun: {
    yourAiRunsItFrom: (
      <>
        {'Je AI doet het vanuit '}
        <em className="hl">één bericht</em>
      </>
    ),
    keepTheAssistantYouUse:
      'Houd de assistent die je elke dag gebruikt. Zeg wat je nodig hebt, en hij loopt in één keer door al je apps.',
    exampleOnAPhoneOne:
      'Voorbeeld: op een telefoon start één bericht het proces voor een nieuwe klant. Notion, Linear, HubSpot en Slack worden na elkaar bijgewerkt.',
    ready: 'Klaar',
    creatingTheClientPage: 'Maakt de klantpagina…',
    clientPageCreated: 'Klantpagina gemaakt',
    addingTheFirstTask: 'Voegt de eerste taak toe…',
    firstTaskAdded: 'Eerste taak toegevoegd',
    updatingTheContact: 'Werkt contact bij…',
    markedAsClient: 'Gemarkeerd als klant',
    tellingTheTeam: 'Brengt het team op de hoogte…',
    postedInTeam: 'Gepost in #team',
    assistant: 'Assistent',
    ready2: (
      <>
        <i />
        Klaar
      </>
    ),
    openingToolwire: (
      <>
        <i />
        Toolwire openen…
      </>
    ),
    usingToolwire: (
      <>
        <i />
        Gebruikt Toolwire
      </>
    ),
    whatAreWeWorkingOn: (
      <>
        Waar werken
        <br />
        we aan?
      </>
    ),
    aNewClientSignedRun: 'Een nieuwe klant heeft getekend. Start het klantproces.',
    onIt: 'Komt eraan.',
    usingMauaToolwire: 'Gebruikt Maua Toolwire…',
    usingMauaToolwire2: 'Gebruikt Maua Toolwire',
    theNewClientIsSet: 'De nieuwe klant staat klaar',
    fourAppsUpdatedYouCan: 'Vier apps bijgewerkt. Elke stap staat in de geschiedenis.',
    askAnything: 'Vraag maar',
  },
  getStarted: {
    plugInYourFirstApp: (
      <>
        {'Sluit je '}
        <em className="hl">eerste app</em>
        {' aan'}
      </>
    ),
    useToolwireNow: 'Start met Toolwire',
    toolwireRunsOnServersIn:
      'Toolwire draait op servers in de EU. Voor wat je naar je eigen AI-aanbieder stuurt, gelden hun voorwaarden.',
    ratherHaveUsSetIt: 'Liever dat wij het inrichten? Plan een gesprek',
  },
  scenes: {
    postThisWeeksNewDeals: 'Post de nieuwe deals van deze week in #sales.',
    doneFourNewDealsFrom: 'Klaar. Vier nieuwe deals uit HubSpot staan in #sales.',
    turnMyMeetingNotesInto: 'Maak taken van mijn notities.',
    doneSixTasksFromNotion: 'Klaar. Zes taken uit Notion staan in Linear.',
    whichInvoicesAreStillOpen: 'Welke facturen staan nog open?',
    threeTheFirstIsDue: 'Drie. De eerste vervalt op 5 januari.',
    theContractIsSigned: '“Het contract is getekend!”',
    lunchAtTwelve: '“Lunch om twaalf uur?”',
    itSaysSigned: 'Er staat “getekend”',
    noMatchSoItStops: 'Geen match, dus stopt',
    aClientSignsFiveSteps: 'Een klant tekent. Vijf stappen volgen zonder dat iemand iets doet.',
    justAChatMessageThe: 'Gewoon een chatbericht. Het filter stopt het, en verder loopt er niets.',
    aNewClientSignedRun: 'Een nieuwe klant heeft getekend. Start het klantproces.',
    askAnything: 'Vraag maar',
  },
};
