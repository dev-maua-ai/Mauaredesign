import shared from './shared.jsx';

export default {
  ...shared,
  meta: {
    title: 'Software support and development | Maua',
    description:
      'Our developers look after your software: hosting, security updates, support and one new agent every month.',
  },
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
    scheduleACall: 'Schedule a call',
    exampleAClientAsksAbout:
      'Example: a client asks about a PHP attack in a chat and a person confirms the website is patched',
    mauaTeam: 'Maua team',
    yourExternalTeam: 'Your external team',
    newsSaysPhp2shellIsAttacking: 'News says PHP2Shell is attacking websites. Is mine affected?',
    noWeUpdatedYourPhp: 'No. We updated your PHP 2 weeks ago.',
    checkingYourVersion: 'Checking your version…',
    phpIsUpToDate: 'PHP is up to date',
    checkingTheFix: 'Checking the fix…',
    php2shellFixInstalled: 'PHP2Shell fix installed',
    checkingForAttacks: 'Checking for attacks…',
    noSignOfAttack: 'No sign of attack',
    youreSafeFromPhp2shell: 'You’re safe from PHP2Shell.',
    ohWhatAReliefThank: 'Oh, what a relief. Thank you so much! 😄',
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
    aColleagueChecksSomethingOn:
      'A developer checks an error in code next to a dashboard with browser developer tools',
    oneMonthlyPrice: (
      <>
        <em className="hl">One</em>
        {' monthly price'}
      </>
    ),
    hostingAndSecurityUpdates: 'Hosting and security updates',
    supportWithClearResponseTimes: 'Support with clear response times',
    oneNewAgentEveryMonth: 'One new agent every month',
    adviceOnLinksBetweenSystems: 'Advice on links between systems, tasks and prompts',
    ifYouWantToBuild:
      'If you want to build more than your subscription covers, we plan an extra sprint. Most subscriptions start with three months and then run per month.',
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
    wePutStorageAndContracts: 'We put storage and contracts in order and switch on your first agent.',
    everyMonth: 'Every month',
    oneMoreAgentAndA: 'One more agent, and a person who vouches for it.',
    ifYouStop: 'If you stop',
    whatWeBuiltSpecificallyFor: 'What we built specifically for you stays yours.',
  },
};
