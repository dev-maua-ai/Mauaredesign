import Hero from './Hero.jsx';
import WhoWeTrain from './WhoWeTrain.jsx';
import Game from './Game.jsx';
import Consultancy from './Consultancy.jsx';
import GetStarted from './GetStarted.jsx';
import Footer from '../../components/Footer.jsx';
import PlanDialog from '../../components/PlanDialog.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import trainingScenes from '../../effects/trainingScenes.js';

export default function TrainingPage() {
  const {
    t: { scenes },
  } = useI18n();
  useEffect(() => trainingScenes(scenes), [scenes]);

  return (
    <>
      <Hero />
      <WhoWeTrain />
      <Game />
      <Consultancy />
      <GetStarted />
      <Footer />
      <PlanDialog />
    </>
  );
}
