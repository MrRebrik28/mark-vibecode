import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RoutineCalculator } from './components/RoutineCalculator';
import { AppsShowcase } from './components/AppsShowcase';
import { FreeCourseSection } from './components/FreeCourseSection';
import { PaidCourseTeaser } from './components/PaidCourseTeaser';
import { BusinessBanner } from './components/BusinessBanner';
import { FloatingPlanner } from './components/FloatingPlanner';
import { PainTag } from './data/appsData';

export function App() {
  const [activePainTag, setActivePainTag] = useState<PainTag>('all');
  const [plannerOpen, setPlannerOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <Navbar
        isPlannerOpen={plannerOpen}
        onTogglePlanner={() => setPlannerOpen((v) => !v)}
      />

      <main>
        <HeroSection onOpenPlanner={() => setPlannerOpen(true)} />
        <RoutineCalculator onSelectFilter={(tag) => setActivePainTag(tag)} />
        <AppsShowcase
          activeTag={activePainTag}
          onChangeTag={setActivePainTag}
          onOpenPlanner={() => setPlannerOpen(true)}
        />
        <FreeCourseSection />
        <PaidCourseTeaser />
        <BusinessBanner />
      </main>

      <FloatingPlanner
        isOpen={plannerOpen}
        onClose={() => setPlannerOpen(false)}
      />
    </div>
  );
}

export default App;
