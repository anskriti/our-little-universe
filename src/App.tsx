import { useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientLayer } from './components/AmbientLayer';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { SectionNav } from './components/SectionNav';
import { LoveLetterSection } from './components/LoveLetterSection';
import { MemoriesGallery } from './components/MemoriesGallery';
import { BucketListSection } from './components/BucketListSection';
import { PromisesSection } from './components/PromisesSection';
import { ProposalAndFinale } from './components/ProposalAndFinale';
import {
  FloatingMusicPlayer,
  type MusicPlayerHandle,
} from './components/FloatingMusicPlayer';

export function App() {
  const [entered, setEntered] = useState(false);
  const musicRef = useRef<MusicPlayerHandle>(null);

  const handleOpenEnvelope = () => {
    setEntered(true);
    musicRef.current?.playFromGesture();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-texture relative min-h-screen w-full overflow-x-clip text-ink">
        {/* 1. Opening Envelope */}
        <OpeningEnvelope onOpen={handleOpenEnvelope} />

        {/* Subtle ambient particles for the main experience */}
        {entered && <AmbientLayer variant="main" />}

        {/* Delicate floating chapter navigation */}
        <SectionNav visible={entered} />

        {/* Main seamless romantic journey */}
        <main className={entered ? 'opacity-100 transition-opacity duration-700' : 'opacity-0'}>
          {/* 2. A Letter from My Heart */}
          <LoveLetterSection ready={entered} />

          {/* 3. Our Story in Photographs */}
          <MemoriesGallery />

          {/* 4. Our Little Bucket List */}
          <BucketListSection />

          {/* 5. My Promises to You */}
          <PromisesSection />

          {/* 6. The Reflection, Proposal & Final New Year 2027 Message */}
          <ProposalAndFinale />
        </main>

        {/* 7. Persistent Background Music Player (Official YouTube Embed for DAjj_vcWcbo) */}
        <FloatingMusicPlayer ref={musicRef} visible={entered} />
      </div>
    </MotionConfig>
  );
}

export default App;
