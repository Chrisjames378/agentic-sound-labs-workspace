import { useState } from 'react';
import { TabType } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EcosystemSection } from './components/EcosystemSection';
import { LoopWorkspaceSection } from './components/LoopWorkspaceSection';
import { RoadmapSection } from './components/RoadmapSection';
import { GrowthPlanSection } from './components/GrowthPlanSection';
import { GrantsSection } from './components/GrantsSection';
import { FounderSection } from './components/FounderSection';
import { CollaborationMetricsSection } from './components/CollaborationMetricsSection';
import { AudioEngineBar } from './components/AudioEngineBar';
import { Footer } from './components/Footer';
import { audioEngine } from './utils/audioSynth';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('hero');
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  const toggleAudio = () => {
    if (isAudioPlaying) {
      audioEngine.stopSimulation();
      setIsAudioPlaying(false);
    } else {
      audioEngine.startSimulation('ambient');
      setIsAudioPlaying(true);
    }
  };

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'hero':
        return (
          <HeroSection
            setActiveTab={setActiveTab}
            isAudioPlaying={isAudioPlaying}
            toggleAudio={toggleAudio}
          />
        );
      case 'ecosystem':
        return <EcosystemSection />;
      case 'loop':
        return <LoopWorkspaceSection setActiveTab={setActiveTab} />;
      case 'metrics':
        return <CollaborationMetricsSection setActiveTab={setActiveTab} />;
      case 'roadmap':
        return <RoadmapSection />;
      case 'growth':
        return <GrowthPlanSection />;
      case 'grants':
      case 'eoi':
        return <GrantsSection initialEoiOpen={activeTab === 'eoi'} />;
      case 'founder':
        return <FounderSection />;
      default:
        return (
          <HeroSection
            setActiveTab={setActiveTab}
            isAudioPlaying={isAudioPlaying}
            toggleAudio={toggleAudio}
          />
        );
    }
  };

  return (
    <div className="bg-[#050507] text-[#e0e0e0] font-sans antialiased selection:bg-blue-600 selection:text-white min-h-screen flex flex-col relative overflow-hidden">
      {/* Immersive UI Background Ambient Glows & Dot Grid */}
      <div className="fixed inset-0 z-0 opacity-40 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full ambient-glow-blue"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full ambient-glow-indigo"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] ambient-dot-grid"></div>
      </div>

      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAudioPlaying={isAudioPlaying}
        toggleAudio={toggleAudio}
      />

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        {renderActiveSection()}
      </main>

      {/* Audio Engine Visualizer floating bar */}
      <AudioEngineBar
        isAudioPlaying={isAudioPlaying}
        toggleAudio={toggleAudio}
      />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
