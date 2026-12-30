import Hero from './Hero.jsx';
import Clients from './Clients.jsx';
import PublicSector from './PublicSector.jsx';
import Services from './Services.jsx';
import ToolwireDemo from './ToolwireDemo.jsx';
import WhyMaua from './WhyMaua.jsx';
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
      <ToolwireDemo />
      <PublicSector />
      <WhyMaua />
      <Services />
      <About />
      <Newsroom />
      <Faq />
      <Talk />
      <Footer />
      <PlanDialog />
    </>
  );
}
