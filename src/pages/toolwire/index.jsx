import Hero from './Hero.jsx';
import Ask from './Ask.jsx';
import Apps from './Apps.jsx';
import Flow from './Flow.jsx';
import ChatRun from './ChatRun.jsx';
import GetStarted from './GetStarted.jsx';
import Footer from '../../components/Footer.jsx';
import PlanDialog from '../../components/PlanDialog.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import toolwireScenes from '../../effects/toolwireScenes.js';

export default function ToolwirePage() {
  const {
    t: { scenes },
  } = useI18n();
  useEffect(() => toolwireScenes(scenes), [scenes]);

  return (
    <>
      <Hero />
      <Ask />
      <Apps />
      <Flow />
      <ChatRun />
      <GetStarted />
      <Footer />
      <PlanDialog />
    </>
  );
}
