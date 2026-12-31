import shared from './shared.jsx';
export default {
  ...shared,
  meta: {
    title: 'Maua Hackathon | Maua',
    description:
      'Work on a real case from De Heus and NOBI Learning. Brainstorm with your team and show them what you came up with.',
  },
  hero: {
    forWho: 'For students of university and SMK',
    intro:
      'Work on a real case from De Heus and NOBI Learning. Brainstorm with your team and show them what you came up with.',
    register: 'Register your team',
    photo: 'A group of students with laptops',
  },
  day: {
    facts: [
      { label: 'Register by', value: 'Friday 29 January 2027' },
      { label: 'Hackathon day', value: 'Thursday 4 February 2027, 08:00 to 16:00' },
      { label: 'Location', value: 'MCC Malang (Malang Creative Center)' },
      { label: 'Teams', value: '2 to 4 people, university and SMK' },
    ],
    whatYouGet: 'What you get',
    benefits: [
      {
        title: 'A real case from De Heus',
        text: 'A problem De Heus faces now, about working together across cultures. Open from 1 February.',
      },
      {
        title: 'Talk to the client',
        text: 'Your team speaks with De Heus and NOBI Learning in a Q&A on 4 February.',
      },
      {
        title: 'Mentoring for the best teams',
        text: 'The best candidates get a week of guidance from the Maua team before the final presentation.',
      },
      {
        title: 'Internship and certificate',
        text: 'The winner gets an internship offer. Every participant gets a certificate.',
      },
    ],
    timeline: 'Timeline',
    steps: [
      { month: 'Dec – Jan', days: '30–10', text: 'Preparation: put your best team together' },
      { month: 'Jan', days: '11–29', text: 'Register as a team, one form per team' },
      { month: 'Feb', days: '1', text: 'The cases go live' },
      { month: 'Feb', days: '1–3', text: 'Brainstorm and dig into the problem' },
      { month: 'Feb', days: '4', text: 'Hackathon day with Q&A' },
      { month: 'Feb', days: '18', text: 'Final presentation and winner' },
    ],
  },
  register: {
    title: (
      <>
        {'Register '}
        <em>{'now'}</em>
      </>
    ),
    intro:
      'One form per team. The team leader fills it in for all members. Registration closes Friday 29 January 2027.',
    team: 'Team',
    teamName: 'Team name',
    school: 'University or school',
    comeFrom: 'You come from',
    choose: 'Choose…',
    leader: 'Team leader',
    leaderNote: 'We contact the team through these details.',
    fullName: 'Full name',
    email: 'Email',
    programme: 'Study programme',
    year: 'Semester or class',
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
      'Class 10',
      'Class 11',
      'Class 12',
    ],
    whatsapp: 'WhatsApp number',
    member: 'Team member',
    addMember: '+ Add member',
    skills: 'Skills and motivation',
    skillsNote: 'Tick all the skills in your team.',
    skillList: [
      'Psychology or user research',
      'Game design',
      'Programming',
      'UI/UX design',
      'Video and content',
      'Business and strategy',
      'Other',
    ],
    portfolio: 'Link to portfolio, GitHub or LinkedIn (optional)',
    motivation: 'Why does your team want to take part?',
    consent: 'Consent',
    consentData:
      'We agree that Maua, NOBI Learning and De Heus use the data in this form for this hackathon.',
    consentPhotos: 'We agree that photos and videos of the event are used for reporting and publicity.',
    send: 'Send registration',
    notConnected: 'This preview form is not connected yet, so nothing was sent. Register at',
  },
  faq: [
    { question: 'Is it free?', answer: 'Yes. Taking part costs nothing.' },
    {
      question: 'How many people are in a team?',
      answer: '2 to 4. The team leader registers everyone in one form.',
    },
    {
      question: 'Does it have to be an app?',
      answer:
        'Not necessarily. It can be an app, gamified learning, an AI agent, a board game or something else, as long as it solves the case.',
    },
    {
      question: 'A team member is under 18. Is that allowed?',
      answer:
        'Yes, with permission from a parent or guardian. SMK students also come with a supervising teacher.',
    },
    {
      question: 'Do we have to be at MCC Malang?',
      answer: 'Yes. All team members are there on Thursday 4 February 2027, from 08:00 to 16:00.',
    },
    {
      question: 'How is it judged?',
      answer:
        'The scoring criteria come with the cases on 1 February, so every team knows from the start what counts.',
    },
  ],
};
