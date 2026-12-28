import Hero from './Hero.jsx';
import Clients from './Clients.jsx';
import PublicSector from './PublicSector.jsx';
import Services from './Services.jsx';
import ToolwireDemo from './ToolwireDemo.jsx';
import Teams from '../../components/Teams.jsx';
import About from './About.jsx';
import Newsroom from './Newsroom.jsx';
import Faq from './Faq.jsx';
import Talk from '../../components/Talk.jsx';
import Footer from '../../components/Footer.jsx';
import PlanDialog from '../../components/PlanDialog.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <PublicSector />
      <Services />
      <ToolwireDemo />
      <Teams />
      <About />
      <Newsroom />
      <Faq />
      <Talk />
      <Footer />
      <PlanDialog />
    </>
  );
}
