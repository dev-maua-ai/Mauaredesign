import shared from './shared.jsx';

export default {
  ...shared,
  hero: {
    ourDevelopersWorkAsYour: 'Onze developers in jouw team',
    ourDevelopers: 'Onze developers',
    workAsYourTeam: (
      <>
        {'in '}
        <em className="hl">jouw team</em>
      </>
    ),
    theyKeepBuildingReleaseNew: 'Ze bouwen door, zetten nieuwe versies live en lossen op wat stukgaat.',
    planA20MinuteCall: 'Plan 20 minuten',
    exampleAClientReportsA:
      'Voorbeeld: een klant meldt een probleem in een chat, een mens antwoordt en de oplossing gaat live',
    mauaTeam: 'Maua-team',
    yourExternalTeam: 'Jouw externe team',
    theExportButtonDoesNothing: 'De exportknop doet sinds vanochtend niets meer.',
    thanksISeeItToo: 'Dank je, ik zie het ook. Ik ga ermee aan de slag.',
    findingTheCause: 'Oorzaak zoeken…',
    causeFound: 'Oorzaak gevonden',
    testingInTheLab: 'Test in het lab…',
    testedInTheLab: 'Getest in het lab',
    releasing: 'Zet live…',
    newVersionIsLive: 'Nieuwe versie is live',
    fixedCanYouCheckIt: 'Opgelost. Kun je even kijken?',
    worksAgainThankYou: 'Werkt weer, dank je wel!',
    message: 'Bericht',
    within4WorkingHours: 'Binnen 4 werkuren',
    yourQuestion: 'Jouw vraag',
    reading: 'Leest…',
    aPersonAnswers: 'Een mens antwoordt',
    usuallyWithin24Hours: 'Meestal binnen 24 uur',
    smallJob: 'Kleine klus',
    fixing: 'Lost op…',
    smallJobDone: 'Kleine klus klaar',
    allTheTime: 'Altijd',
    updatesAndSecurity: 'Updates en beveiliging',
    updating: 'Werkt bij…',
    safeAndUpToDate: 'Veilig en actueel',
  },
  whatYouGet: {
    aColleagueChecksSomethingOn: 'Een collega bekijkt iets op een laptop op de bank',
    oneMonthlyPrice: (
      <>
        <em className="hl">Eén prijs</em>
        {' per maand'}
      </>
    ),
    hostingAndSecurityUpdates: 'Hosting en beveiligingsupdates',
    supportUnderAnSlaThat: 'Support onder een SLA die past bij hoe je werkt',
    oneNewAgentEveryMonth: 'Elke maand één nieuwe agent',
    adviceOnLinksBetweenSystems: 'Advies over koppelingen, taken en prompts',
    ifYouWantToBuild:
      'Wil je meer bouwen dan in je abonnement past? Dan plannen we een extra sprint. Het abonnement loopt per maand, met een minimum van drie maanden.',
  },
  price: {
    howWeStart: (
      <>
        {'Zo '}
        <em className="hl">beginnen</em>
        {' we'}
      </>
    ),
    theCall: 'Het gesprek',
    in20MinutesWeMap:
      'In 20 minuten brengen we in kaart waar je team vastloopt. Je krijgt een voorstel met een prijs.',
    monthOne: 'Maand één',
    wePutStorageAndContracts:
      'We brengen opslag en contracten op orde en zetten je eerste agent aan. Draait er na maand één geen agent, dan is maand twee gratis.',
    everyMonth: 'Elke maand',
    oneMoreAgentAndA: 'Nog een agent, en iemand die ervoor instaat.',
    ifYouStop: 'Als je stopt',
    youKeepTheSoftwareThe: 'Je houdt de software, de data en de configuratie.',
  },
};
