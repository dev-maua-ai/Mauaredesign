import Hero from './Hero.jsx';
import Teams from '../../components/Teams.jsx';
import WhatYouGet from './WhatYouGet.jsx';
import Price from './Price.jsx';
import Talk from '../../components/Talk.jsx';
import Footer from '../../components/Footer.jsx';
import PlanDialog from '../../components/PlanDialog.jsx';

export default function ClientSidePage() {
  return (
    <>
      <Hero />
      <Teams />
      <WhatYouGet />
      <Price />
      <Talk />
      <Footer />
      <PlanDialog />
    </>
  );
}
