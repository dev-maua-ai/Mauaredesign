import shared from './shared.jsx';
export default {
  ...shared,
  backToAllNews: 'Back to all news',
  articles: {
    newsHackathon: {
      meta: {
        title: 'Upcoming hackathon with NOBI Learning and De Heus | Maua',
        description:
          'What our teams in the Netherlands, Indonesia and Congo are working on, and our research with universities.',
      },
      title: (
        <>
          {'Upcoming hackathon with '}
          <em className="hl">{'NOBI Learning'}</em>
          {' and De Heus'}
        </>
      ),
      date: 'Upcoming',
      photo: 'Hands, papers and a laptop on a work table',
      lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero sed cursus ante dapibus diam.',
      text: [
        'Sed nisi nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum praesent mauris, fusce nec tellus sed augue semper porta.',
        'Curabitur sodales ligula in libero. Sed dignissim lacinia nunc, curabitur tortor pellentesque nibh aenean quam.',
        'Sed nisi nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum praesent mauris, fusce nec tellus sed augue semper porta.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero sed cursus ante dapibus diam.',
      ],
    },
    newsStudentTest: {
      meta: {
        title: 'Students play our games first | Maua',
        description:
          'At Universitas Muhammadiyah Malang, informatics students test a game before a client does.',
      },
      title: (
        <>
          {'Students play '}
          <em className="hl">{'our games'}</em>
          {' first'}
        </>
      ),
      date: '23 November 2026, Malang',
      photo: 'Four students at Universitas Muhammadiyah Malang lean over a puzzle on the table',
      lead: 'At Universitas Muhammadiyah Malang, informatics students test a game before a client does.',
      text: [
        'This time four of them worked on a puzzle with paper cards and a phone.',
        'A game is only ready when people who did not build it can play it. That is why students try it first.',
        'We watch where players hesitate, which rule they read twice and when they start talking to each other.',
        'What they tell us goes straight into the next version, before a client sees it.',
      ],
    },
    newsSolo: {
      meta: {
        title: 'A visit to Universitas Sugeng Hartono | Maua',
        description: 'Our team sits down with the university in Solo.',
      },
      title: (
        <>
          {'A visit to Universitas '}
          <em className="hl">{'Sugeng Hartono'}</em>
        </>
      ),
      date: '18 June 2026, Solo',
      photo: 'Three people in conversation around a laptop at Universitas Sugeng Hartono',
      lead: 'Our team sits down with the university in Solo.',
      text: [
        'Solo is one of the five places Maua works from, next to Haarlem, Bali, Malang and Kinshasa.',
        'Good research starts with sitting down together and listening.',
        'We talk about what students are learning, what our team is building and where the two can meet.',
        'Visits like this help us turn a first conversation into a shared piece of work.',
      ],
    },
    newsFaculty: {
      meta: {
        title: 'With the Faculty of Engineering | Maua',
        description: 'We meet the faculty of Universitas Muhammadiyah Malang around a game trial.',
      },
      title: (
        <>
          {'With the Faculty of '}
          <em className="hl">{'Engineering'}</em>
        </>
      ),
      date: '17 June 2026, Malang',
      photo: 'Group photo in front of the Faculty of Engineering of Universitas Muhammadiyah Malang',
      lead: 'We meet the faculty of Universitas Muhammadiyah Malang around a game trial.',
      text: [
        'We do our research with universities. It tells us whether a plan can be done and is safe, before we build it.',
        'A trial around the table shows more than a presentation can.',
        'Lecturers bring the questions of the field, and our team brings something that can be tried.',
        'Together we look at whether a plan is workable and safe before anything is built.',
      ],
    },
  },
};
