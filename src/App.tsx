import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection, StatementSection } from './components/HeroAndStatement';
import { TherapistsSection } from './components/TherapistsSection';
import { DevotionalsAndQASection } from './components/DevotionalsAndQA';
import {
  ApproachesSection,
  ServicesSection,
  WhatWeHelpWithSection,
} from './components/HelpAndServices';
import {
  BentoSection,
  FeesSection,
  HowItStartsSection,
  JournalSection,
} from './components/StoryFeesJournal';
import {
  ConsultationSection,
  FaqSection,
  Footer,
} from './components/ConsultationFaqFooter';
import {
  LeaderModal,
  StoryReaderModal,
  VideoIntroModal,
} from './components/Overlays';
import { TALKS, type Leader, type StoryItem, type TalkVideo } from './data/lifethrufaithData';

export default function App() {
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [videoLeader, setVideoLeader] = useState<Leader | null>(null);
  const [videoTalk, setVideoTalk] = useState<TalkVideo | null>(null);
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [prefillFocus, setPrefillFocus] = useState('');

  const scrollToVideos = () => {
    const el = document.getElementById('talks');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToPrayer = (focus?: string) => {
    if (focus) setPrefillFocus(focus);
    const el = document.getElementById('prayer');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1C1A45]">
      <Header onWatchClick={scrollToVideos} />

      <main>
        <HeroSection
          onWatchVideos={scrollToVideos}
          onWatchLive={() => setVideoTalk(TALKS[0])}
        />
        <StatementSection />
        <TherapistsSection
          onSelectTherapist={setSelectedLeader}
          onPlayIntro={(l) => {
            setVideoTalk(null);
            setVideoLeader(l);
          }}
        />
        <WhatWeHelpWithSection
          onSelectArea={(title) => scrollToPrayer(title)}
        />
        <ServicesSection
          onSelectTalk={(talk) => {
            setVideoLeader(null);
            setVideoTalk(talk);
          }}
        />
        <DevotionalsAndQASection
          onReadDevotional={setSelectedStory}
          onAskQuestion={(topic) => scrollToPrayer(topic)}
        />
        <ApproachesSection />
        <HowItStartsSection />
        <BentoSection />
        <FeesSection />
        <JournalSection onSelectArticle={setSelectedStory} />
        <ConsultationSection
          prefillFocus={prefillFocus}
          onClearPrefill={() => setPrefillFocus('')}
        />
        <FaqSection />
      </main>

      <Footer onWatchClick={scrollToVideos} />

      <LeaderModal
        leader={selectedLeader}
        onClose={() => setSelectedLeader(null)}
        onConnect={(l) => {
          setSelectedLeader(null);
          scrollToPrayer(`a message for ${l.name}`);
        }}
      />

      <VideoIntroModal
        leader={videoLeader}
        talk={videoTalk}
        onClose={() => {
          setVideoLeader(null);
          setVideoTalk(null);
        }}
        onOpenProfile={setSelectedLeader}
      />

      <StoryReaderModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
      />
    </div>
  );
}
