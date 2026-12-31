import shared from './shared.jsx';

export default {
  ...shared,
  meta: {
    title: 'AI training and advice | Maua',
    description:
      'AI training for boards, teams and whole organisations. We also tell you which tasks AI should stay out of.',
  },
  hero: {
    weTrainWhileWeBuild: 'We train while we build',
    weTrain: (
      <>
        {'We '}
        <em className="hl">train</em>
      </>
    ),
    whileWeBuild: 'while we build',
    weTrainCompaniesAndBoards:
      'We train companies and boards in AI, and whole organisations with our partners. We also advise you where AI helps, and where it does not.',
    drawingOfAMeetingRoom:
      'Drawing of a meeting room. Four colleagues use AI for small things: saying hello, rewriting one email, making cat pictures and asking about the weather. The woman in the middle has her AI read requests, plan visits and send the report.',
    handleThisWeeksRequests: 'Handle this week’s requests',
  },
  whoWeTrain: {
    whoWeTrain: (
      <>
        {'Who '}
        <em className="hl">we train</em>
      </>
    ),
    yourBoard: 'Your board',
    directorsPlayThroughTheDecisions:
      'Directors play through the decisions AI puts on their table: what to allow, what to pay for and who carries the risk.',
    yourTeam: 'Your team',
    aTeamOfTwoTo:
      'A team of two to four starts with one session and then has twelve weeks to get its own AI agent running.',
    readThePaper: 'Read the paper',
    yourWholeOrganisation: 'Your whole organisation',
    everyoneLearnsToUseAi:
      'Everyone learns to use AI safely, in workshops and training we give with our partners. Helden Inc. makes the learning games.',
  },
  game: {
    drawingOfBoardMembersLeaning: 'Drawing of board members leaning over a board game on a meeting table',
    itStartsWithAGame: (
      <>
        {'It starts with '}
        <em className="hl">a game</em>
      </>
    ),
    playOneSessionEveryoneSees: (
      <>
        <b>Play</b>One session. Everyone sees what AI can and cannot do.
      </>
    ),
    buildThenYourOwnCases: (
      <>
        <b>Build</b>Then your own cases, with a developer next to you.
      </>
    ),
    runAfterTwelveWeeksYour: (
      <>
        <b>Run</b>After twelve weeks your team runs its own AI agent.
      </>
    ),
  },
  consultancy: {
    consultancy: 'Consultancy',
    adviceOnPaperBeforeYou: 'Advice on paper before you build',
    notEveryTaskNeedsAi:
      'Not every task needs AI. We study how your team works and test what is possible with our teams in Haarlem, Bali, Malang, Solo and Kinshasa. We tell you honestly where AI does not belong.',
    value: 'Value',
    whichTasksCostYourTeam: 'Which tasks cost your team the most time, and which are ready for AI',
    risk: 'Risk',
    whatTheAiActAnd: 'What the AI Act and the GDPR ask of you, task by task',
    control: 'Control',
    whoChecksWhoDecidesAnd: 'Who checks, who decides and what gets logged',
    plan: 'Plan',
    whereToStartWhatComes: 'Where to start, what comes later and what to leave alone',
    exampleOfAWrittenAdvice: 'Example of a written advice',
    adviceNote: 'Advice note',
    example: 'Example',
    question: 'Question',
    whereCanAiHelpUs: 'Where can AI help us handle care requests, and where should it stay out?',
    summariseIncomingRequests: 'Summarise incoming requests',
    likelyNotHighRisk: 'Likely not high-risk',
    startHereACaseWorker: 'Start here. A case worker checks every summary.',
    draftRepliesToClients: 'Draft replies to clients',
    yesAPersonApprovesEach: 'Yes. A person approves each reply before it goes out.',
    decideWhoGetsCare: 'Decide who gets care',
    highRiskAnnexIii: 'High-risk, Annex III',
    noKeepThisDecisionWith: 'No. Keep this decision with people. Strict rules apply from 2 December 2027.',
    arrangeFirst: 'Arrange first',
    privacyAssessmentDpia: 'Privacy assessment (DPIA)',
    processingAgreementDataInThe: 'Processing agreement, data in the EU',
    aiTrainingForEveryoneWho: 'AI training for everyone who uses it',
    firstStep: 'First step',
    tryTheSummariesWithOne:
      'Try the summaries with one team. Compare them with the old way of working, then decide.',
    basedOnTheAiAct: 'Based on the AI Act, Article 6 and Annex III, and the GDPR, Article 35',
  },
  getStarted: {
    whereDoWeStart: (
      <>
        {'Where do we '}
        <em className="hl">start?</em>
      </>
    ),
    tellUsInTwentyMinutes:
      'Tell us in twenty minutes where your team gets stuck. You get a proposal for training, advice or both.',
    scheduleACall: 'Schedule a call',
    studentOrFromAUniversity: (
      <>
        {'Student, or from a university? '}
        <a href="hackathon.html">See the Maua Hackathon</a>
      </>
    ),
  },
  scenes: {
    hello: 'Hello?',
    helloHowCanIHelp: 'Hello! How can I help?',
    neverMind: 'Never mind',
    okay: 'Okay!',
    writeAnEmail: 'Write an email',
    shorter: 'Shorter',
    willItRain: 'Will it rain?',
    probably: 'Probably.',
    andNow: 'And now?',
    stillProbably: 'Still probably.',
    catInASuit: 'Cat in a suit',
    catInAHat: 'Cat in a hat',
    catInShades: 'Cat in shades',
    reading14Requests: 'Reading 14 requests…',
    writingTheCaseNotes: 'Writing the case notes…',
    planningTheVisits: 'Planning the visits…',
    updatingTheContacts: 'Updating the contacts…',
    givingOutTheTasks: 'Giving out the tasks…',
    all14HandledTwoNeed: '<strong>All 14 handled.</strong> Two need her decision.',
    starting: 'Starting…',
    hello2: 'Hello!',
    aiKnowledge: 'AI Knowledge',
    yourNotes: 'Your notes',
    checkingYourNotes: 'Checking your notes…',
    n3NotesUsed: '3 notes used',
    yourContacts: 'Your contacts',
    findingTheContact: 'Finding the contact…',
    n2ContactsFound: '2 contacts found',
    yourSchedule: 'Your schedule',
    checkingTheTime: 'Checking the time…',
    tomorrow1400: 'Tomorrow, 14:00',
    yourPages: 'Your pages',
    readingTheProjectPage: 'Reading the project page…',
    projectPageRead: 'Project page read',
    meetingBriefing: 'Meeting briefing',
    writingTheBriefing: 'Writing the briefing…',
    briefingInYourFormat: 'Briefing in your format',
    yourChannels: 'Your channels',
    tellingTheTeam: 'Telling the team…',
    postedInMeetings: 'Posted in #meetings',
    usingMauaToolwireUsingMaua:
      '<div class="it"><div><div class="row"><img class="mk" src="img/maua-favicon.png" alt="" width="34" height="34"><span class="sw"><span></span><span>Using Maua Toolwire…</span><span>Using Maua Toolwire</span></span>',
    prepareMyMeetingWithThe: 'Prepare my meeting with the municipality tomorrow.',
    askAnything: 'Ask anything',
    careIsStuckWhatNow: 'Care is stuck. What now?',
    postThisWeeksNewDeals: 'Post this week’s new deals in #sales.',
    doneFourNewDealsFrom: 'Done. Four new deals from HubSpot are in #sales.',
    turnMyMeetingNotesInto: 'Turn my meeting notes into tasks.',
    doneSixTasksFromNotion: 'Done. Six tasks from Notion are in Linear.',
    whenIsMyNextMeeting: 'When is my next meeting?',
    tomorrowAt1000Fifteen: 'Tomorrow at 10:00. Fifteen minutes, online.',
  },
};
