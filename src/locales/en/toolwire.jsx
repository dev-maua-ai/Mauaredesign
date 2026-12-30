import shared from './shared.jsx';

export default {
  ...shared,
  meta: {
    title: 'Toolwire | Connect your AI to your apps',
    description:
      'Toolwire connects Claude, ChatGPT or the AI you already use to Slack, Notion, HubSpot and your other apps.',
  },
  hero: {
    oneWireFromYourAi: 'One wire from your AI to your apps',
    oneWire: 'One wire',
    fromYourAiToYour: 'from your AI to your apps',
    toolwirePlugsClaudeChatgpt:
      'Toolwire plugs Claude, ChatGPT or the AI you already use into your apps. You ask in plain words, and the work gets done.',
    useToolwireNow: 'Use Toolwire now',
    howItWorks: 'How it works',
    exampleARequestInClaude:
      'Example: a request in Claude or ChatGPT travels along a red cable through Maua Toolwire to HubSpot, Slack, Notion, Linear or Stripe, and the answer comes back.',
    yourAi: 'Your AI',
  },
  why: {
    whyUseIt: (
      <>
        <em className="hl">Why</em>
        {' use it?'}
      </>
    ),
    knowledge: 'Knowledge',
    rules: 'Rules',
    skills: 'Skills',
    herAi: 'Her AI',
    hisAi: 'His AI',
    youWorkAsOneTeam: 'You work as one team',
    everyonesAiUsesTheSame: 'Everyone’s AI uses the same company knowledge, rules and skills.',
    anotherAi: 'Another AI',
    apps: 'Apps',
    youCanUseAnyAi: 'You can use any AI',
    ifYouSwitchOrIf: 'If you switch, or if AI changes, your apps, rules and skills stay in place.',
    miaCanChangeRules: (
      <>
        Mia<small>Can change rules</small>
        <i className="sg y" />
      </>
    ),
    samCanChangeRules: (
      <>
        Sam<small>Can change rules</small>
        <i className="sg m" />
      </>
    ),
    anaCanChangeRules: (
      <>
        Ana<small>Can change rules</small>
        <i className="sg" />
      </>
    ),
    miaGaveSamAccess: 'Mia gave Sam access',
    samChangedARule: 'Sam changed a rule',
    itHelpsYouStayCompliant: 'It helps you stay compliant',
    youDecideWhoCanDo: 'You decide who can do what, and you can see who changed what.',
    whatIsASkill: 'What is a skill?',
    itShowsYourAiHow:
      'It shows your AI how you do a task, such as writing a quote. We make your first skills from your answers to the questionnaire.',
  },
  safe: {
    howSafeIsIt: (
      <>
        {'How '}
        <em className="hl">safe</em>
        {' is it?'}
      </>
    ),
    youGetYourOwnPrivate: 'You get your own private server',
    toolwireRunsOnAVps: 'Toolwire runs on a VPS, an online computer just for your organisation.',
    weCantSeeYourChats: 'We can’t see your chats',
    theyStayInClaudeOr: 'They stay in Claude or ChatGPT.',
    recordsAreDeletedAfter30: 'Records are deleted after 30 days',
    toolwireOnlyRecordsTheActions: 'Toolwire only records the actions it does in your apps.',
    youChooseWhichAppsTo: 'You choose which apps to connect',
    yourAssistantNeverSeesYour: 'Your assistant never sees your passwords.',
    toolwireActsWhenYouAsk: 'Toolwire acts when you ask',
    anAutomationOnlyRunsAfter: 'An automation only runs after someone in your team turns it on.',
    yourChat: 'Your chat',
    weCantReadThis: 'We can’t read this',
    yourServer: 'Your server',
    mailSent1002: (
      <>
        Mail sent<small>10:02</small>
      </>
    ),
    eventAdded1015: (
      <>
        Event added<small>10:15</small>
      </>
    ),
    messagePosted1031: (
      <>
        Message posted<small>10:31</small>
      </>
    ),
    automation: 'Automation',
    onlyForYourOrganisation: 'Only for your organisation',
    goneAfter30Days: 'Gone after 30 days',
    turnedOnByMia: 'Turned on by Mia',
    password: 'Password ••••••',
    weDontSellYourData: 'We don’t sell your data or use it to train AI.',
    claudeOrChatgptDoesSee:
      'Claude or ChatGPT does see the results of what you ask, under the terms you have with them.',
  },
  ask: {
    thingsYouCanAskIt: (
      <>
        {'Things you can '}
        <em className="hl">ask it</em>
      </>
    ),
    writeItTheWayYou:
      'Write it the way you would say it to a colleague. Toolwire finds the right app and your AI does the rest.',
    aPromptBarInWhich: 'A prompt bar in which example requests are typed',
    turnYesterdaysSlackIntoA: 'Turn yesterday’s Slack into a to-do list.',
    appsUsed: 'Apps used',
    slackToToDoList: 'Slack to to-do list',
    prepareMeForMy14: 'Prepare me for my 14:00 meeting about AI training.',
    prepareAMeeting: 'Prepare a meeting',
    whereIsTheLatestVersion: 'Where is the latest version of our AI policy?',
    findADocument: 'Find a document',
    whichInvoicesAreStillOpen: 'Which invoices are still open?',
    openInvoices: 'Open invoices',
  },
  apps: {
    plugInTheAppsYou: (
      <>
        {'Plug in the apps you '}
        <em className="hl">already use</em>
      </>
    ),
    youSignInOnceWith: 'You sign in once with your own account. There is nothing to install.',
    seeAll440Apps: 'See all 440+ apps',
  },
  flow: {
    buildAProcessOnceAnd: (
      <>
        {'Build a process once and '}
        <em className="hl">let it run</em>
      </>
    ),
    toolwireWorksWithSkills:
      'Toolwire works with skills. You can write a skill in plain text, answer a short questionnaire, or upload a picture of the flow you already have. Toolwire sets it up, so your AI does it the same way every time.',
    newMessageInNewClients: 'New message in #new-clients',
    startsIt: 'Starts it',
    listening: 'Listening…',
    theContractIsSigned: '“The contract is signed!”',
    onlyWhenItSaysSigned: 'Only when it says “signed”',
    step1: 'Step 1',
    checkingTheMessage: 'Checking the message…',
    itSaysSigned: 'It says “signed”',
    createAClientPage: 'Create a client page',
    step2: 'Step 2',
    writingThePage: 'Writing the page…',
    pageCreated: 'Page created',
    createTheFirstTask: 'Create the first task',
    step3: 'Step 3',
    addingTheTask: 'Adding the task…',
    taskAdded: 'Task added',
    updateTheContact: 'Update the contact',
    step4: 'Step 4',
    updatingTheContact: 'Updating the contact…',
    markedAsClient: 'Marked as client',
    postInTeam: 'Post in #team',
    step5: 'Step 5',
    tellingTheTeam: 'Telling the team…',
    postedInTeam: 'Posted in #team',
    runIt: 'Run it',
    exampleWhatHappensWhenA: 'Example: what happens when a new client signs.',
    byItselfItStartsWhen: (
      <>
        <strong>By itself.</strong>
        {' It starts when something happens in one of your apps, day or night.'}
      </>
    ),
    whenYouSaySoAsk: (
      <>
        <strong>When you say so.</strong>
        {' Ask for the skill in the chat with your AI and it starts right away.'}
      </>
    ),
  },
  chatRun: {
    yourAiRunsItFrom: (
      <>
        {'Your AI runs it from '}
        <em className="hl">one message</em>
      </>
    ),
    keepTheAssistantYouUse:
      'Keep the assistant you use every day. Tell it what you need, and it works through all your apps in one go.',
    exampleOnAPhoneOne:
      'Example: on a phone, one message starts the new client process. Notion, Linear, HubSpot and Slack are updated one after another.',
    ready: 'Ready',
    creatingTheClientPage: 'Creating the client page…',
    clientPageCreated: 'Client page created',
    addingTheFirstTask: 'Adding the first task…',
    firstTaskAdded: 'First task added',
    updatingTheContact: 'Updating the contact…',
    markedAsClient: 'Marked as client',
    tellingTheTeam: 'Telling the team…',
    postedInTeam: 'Posted in #team',
    assistant: 'Assistant',
    ready2: (
      <>
        <i />
        Ready
      </>
    ),
    openingToolwire: (
      <>
        <i />
        Opening Toolwire…
      </>
    ),
    usingToolwire: (
      <>
        <i />
        Using Toolwire
      </>
    ),
    whatAreWeWorkingOn: (
      <>
        What are we
        <br />
        working on?
      </>
    ),
    aNewClientSignedRun: 'A new client signed. Run the new client process.',
    onIt: 'On it.',
    usingMauaToolwire: 'Using Maua Toolwire…',
    usingMauaToolwire2: 'Using Maua Toolwire',
    theNewClientIsSet: 'The new client is set up',
    fourAppsUpdatedYouCan: 'Four apps updated. You can check every step in the history.',
    askAnything: 'Ask anything',
  },
  getStarted: {
    plugInYourFirstApp: (
      <>
        {'Plug in your '}
        <em className="hl">first app</em>
      </>
    ),
    useToolwireNow: 'Use Toolwire now',
    toolwireRunsOnServersIn:
      'Toolwire runs on servers in the EU. The terms of your own AI provider apply to what you send to it.',
    ratherHaveUsSetIt: 'Rather have us set it up? Schedule a call',
  },
  scenes: {
    postThisWeeksNewDeals: 'Post this week’s new deals in #sales.',
    doneFourNewDealsFrom: 'Done. Four new deals from HubSpot are in #sales.',
    turnMyMeetingNotesInto: 'Turn my meeting notes into tasks.',
    doneSixTasksFromNotion: 'Done. Six tasks from Notion are in Linear.',
    whichInvoicesAreStillOpen: 'Which invoices are still open?',
    threeTheFirstIsDue: 'Three. The first is due on 5 January.',
    theContractIsSigned: '“The contract is signed!”',
    lunchAtTwelve: '“Lunch at twelve?”',
    itSaysSigned: 'It says “signed”',
    noMatchSoItStops: 'No match, so it stops',
    aClientSignsFiveSteps: 'A client signs. Five steps follow without anyone touching them.',
    justAChatMessageThe: 'Just a chat message. The filter stops it, and nothing else runs.',
    aNewClientSignedRun: 'A new client signed. Run the new client process.',
    askAnything: 'Ask anything',
  },
};
