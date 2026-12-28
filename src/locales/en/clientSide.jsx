import shared from './shared.jsx';

export default {
  ...shared,
  hero: {
    ourDevelopersWorkAsYour: 'Our developers work as your team',
    ourDevelopers: 'Our developers',
    workAsYourTeam: (
      <>
        {'work as '}
        <em className="hl">your team</em>
      </>
    ),
    theyKeepBuildingReleaseNew: 'They keep building, release new versions and fix what breaks.',
    planA20MinuteCall: 'Plan a 20-minute call',
    exampleAClientReportsA:
      'Example: a client reports a problem in a chat, a person answers and the fix goes live',
    mauaTeam: 'Maua team',
    yourExternalTeam: 'Your external team',
    theExportButtonDoesNothing: 'The export button does nothing since this morning.',
    thanksISeeItToo: 'Thanks, I see it too. I am on it.',
    findingTheCause: 'Finding the cause…',
    causeFound: 'Cause found',
    testingInTheLab: 'Testing in the lab…',
    testedInTheLab: 'Tested in the lab',
    releasing: 'Releasing…',
    newVersionIsLive: 'New version is live',
    fixedCanYouCheckIt: 'Fixed. Can you check it?',
    worksAgainThankYou: 'Works again, thank you!',
    message: 'Message',
    within4WorkingHours: 'Within 4 working hours',
    yourQuestion: 'Your question',
    reading: 'Reading…',
    aPersonAnswers: 'A person answers',
    usuallyWithin24Hours: 'Usually within 24 hours',
    smallJob: 'Small job',
    fixing: 'Fixing…',
    smallJobDone: 'Small job done',
    allTheTime: 'All the time',
    updatesAndSecurity: 'Updates and security',
    updating: 'Updating…',
    safeAndUpToDate: 'Safe and up to date',
  },
  whatYouGet: {
    aColleagueChecksSomethingOn: 'A colleague checks something on a laptop on a sofa',
    oneMonthlyPrice: (
      <>
        <em className="hl">One</em>
        {' monthly price'}
      </>
    ),
    hostingAndSecurityUpdates: 'Hosting and security updates',
    supportUnderAnSlaThat: 'Support under an SLA that fits how you work',
    oneNewAgentEveryMonth: 'One new agent every month',
    adviceOnLinksBetweenSystems: 'Advice on links between systems, tasks and prompts',
    ifYouWantToBuild:
      'If you want to build more than your subscription covers, we plan an extra sprint. The subscription runs per month, with a minimum of three months.',
  },
  price: {
    howWeStart: (
      <>
        {'How we '}
        <em className="hl">start</em>
      </>
    ),
    theCall: 'The call',
    in20MinutesWeMap: 'In 20 minutes we map where your team gets stuck. You get a proposal with a price.',
    monthOne: 'Month one',
    wePutStorageAndContracts:
      'We put storage and contracts in order and switch on your first agent. If no agent is running after month one, month two is free.',
    everyMonth: 'Every month',
    oneMoreAgentAndA: 'One more agent, and a person who vouches for it.',
    ifYouStop: 'If you stop',
    youKeepTheSoftwareThe: 'You keep the software, the data and the configuration.',
  },
};
