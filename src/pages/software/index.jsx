import Hero from './Hero.jsx';
import WhatWeBuild from './WhatWeBuild.jsx';
import FiveSteps from './FiveSteps.jsx';
import Ownership from './Ownership.jsx';
import Talk from '../../components/Talk.jsx';
import Footer from '../../components/Footer.jsx';
import PlanDialog from '../../components/PlanDialog.jsx';

export default function SoftwarePage() {
  return (
    <>
      <Hero />
      <WhatWeBuild />
      <FiveSteps />
      <Ownership />
      <Talk />
      <Footer />
      <PlanDialog />
    </>
  );
}
