import shared from './shared.jsx';
export default {
  ...shared,
  backToAllNews: 'Terug naar al het nieuws',
  articles: {
    newsHackathon: {
      meta: {
        title: 'Hackathon met NOBI Learning en De Heus | Maua',
        description:
          'Waar onze teams in Nederland, Indonesië en Congo aan werken, en ons onderzoek met universiteiten.',
      },
      title: (
        <>
          {'Hackathon met '}
          <em className="hl">{'NOBI Learning'}</em>
          {' en De Heus'}
        </>
      ),
      date: 'Binnenkort',
      photo: 'Handen, papieren en een laptop op een werktafel',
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
        title: 'Studenten spelen onze games als eerste | Maua',
        description:
          'Aan Universitas Muhammadiyah Malang testen informaticastudenten een game voordat een klant dat doet.',
      },
      title: (
        <>
          {'Studenten spelen '}
          <em className="hl">{'onze games'}</em>
          {' als eerste'}
        </>
      ),
      date: '23 november 2026, Malang',
      photo: 'Vier studenten van Universitas Muhammadiyah Malang buigen zich over een puzzel op tafel',
      lead: 'Aan Universitas Muhammadiyah Malang testen informaticastudenten een game voordat een klant dat doet.',
      text: [
        'Dit keer werkten vier van hen aan een puzzel met papieren kaartjes en een telefoon.',
        'Een spel is pas klaar als mensen die het niet bouwden het kunnen spelen. Daarom proberen studenten het eerst.',
        'We kijken waar spelers twijfelen, welke regel ze twee keer lezen en wanneer ze met elkaar gaan praten.',
        'Wat ze vertellen gaat direct mee in de volgende versie, voordat een klant die ziet.',
      ],
    },
    newsSolo: {
      meta: {
        title: 'Op bezoek bij Universitas Sugeng Hartono | Maua',
        description: 'Ons team gaat in Solo om tafel met de universiteit.',
      },
      title: (
        <>
          {'Op bezoek bij Universitas '}
          <em className="hl">{'Sugeng Hartono'}</em>
        </>
      ),
      date: '18 juni 2026, Solo',
      photo: 'Drie mensen in gesprek rond een laptop bij Universitas Sugeng Hartono',
      lead: 'Ons team gaat in Solo om tafel met de universiteit.',
      text: [
        'Solo is een van de vijf plekken van waaruit Maua werkt, naast Haarlem, Bali, Malang en Kinshasa.',
        'Goed onderzoek begint met samen aan tafel zitten en luisteren.',
        'We praten over wat studenten leren, wat ons team bouwt en waar die twee elkaar raken.',
        'Zulke bezoeken helpen ons van een eerste gesprek gezamenlijk werk te maken.',
      ],
    },
    newsFaculty: {
      meta: {
        title: 'Bij de technische faculteit | Maua',
        description:
          'We ontmoeten de faculteit van Universitas Muhammadiyah Malang rond een proef met een game.',
      },
      title: (
        <>
          {'Bij de '}
          <em className="hl">{'technische'}</em>
          {' faculteit'}
        </>
      ),
      date: '17 juni 2026, Malang',
      photo: 'Groepsfoto voor de technische faculteit van Universitas Muhammadiyah Malang',
      lead: 'We ontmoeten de faculteit van Universitas Muhammadiyah Malang rond een proef met een game.',
      text: [
        'Ons onderzoek doen we met universiteiten. Zo weten we of een plan kan en veilig is, voordat we bouwen.',
        'Een proef aan tafel laat meer zien dan een presentatie.',
        'Docenten brengen de vragen uit het vak mee en ons team brengt iets dat je kunt uitproberen.',
        'Samen kijken we of een plan haalbaar en veilig is voordat er iets wordt gebouwd.',
      ],
    },
  },
};
