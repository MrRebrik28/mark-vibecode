import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RoutineCalculator } from './components/RoutineCalculator';
import { AppsShowcase } from './components/AppsShowcase';
import { FreeCourseSection } from './components/FreeCourseSection';
import { PaidCourseTeaser } from './components/PaidCourseTeaser';
import { BusinessBanner } from './components/BusinessBanner';
import { FloatingPlanner } from './components/FloatingPlanner';
import { CoursePage } from './components/CoursePage';
import { PainTag } from './data/appsData';
import { COURSE_ACCESS_CODE } from './data/courseData';

function isCourseRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return (
    hash.startsWith('#/course') ||
    params.get('page') === 'course' ||
    params.get('print') === 'pdf'
  );
}

function isPrintBookMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('print') === 'pdf';
}

export function App() {
  const [activePainTag, setActivePainTag] = useState<PainTag>('all');
  const [plannerOpen, setPlannerOpen] = useState<boolean>(false);

  const [courseUnlocked, setCourseUnlocked] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlCode = (params.get('course') || params.get('unlock') || '').trim().toUpperCase();
      if (urlCode === COURSE_ACCESS_CODE || params.get('print') === 'pdf') {
        localStorage.setItem('mark_free_course_unlocked', 'true');
        return true;
      }
      return localStorage.getItem('mark_free_course_unlocked') === 'true';
    } catch {
      return false;
    }
  });

  const [onCoursePage, setOnCoursePage] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    const urlCode = (params.get('course') || params.get('unlock') || '').trim().toUpperCase();
    return isCourseRoute() || urlCode === COURSE_ACCESS_CODE;
  });

  useEffect(() => {
    const onHashChange = () => {
      setOnCoursePage(isCourseRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleUnlock = () => {
    setCourseUnlocked(true);
    try {
      localStorage.setItem('mark_free_course_unlocked', 'true');
    } catch {
      // ignore
    }
  };

  const openCoursePage = () => {
    window.location.hash = '/course';
    setOnCoursePage(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBackHome = () => {
    if (window.location.search) {
      const cleanUrl = `${window.location.pathname}`;
      window.history.replaceState({}, '', cleanUrl);
    }
    window.location.hash = '';
    setOnCoursePage(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (onCoursePage) {
    return (
      <CoursePage
        unlocked={courseUnlocked}
        onUnlock={handleUnlock}
        onBackHome={goBackHome}
        printBookMode={isPrintBookMode()}
      />
    );
  }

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
        <FreeCourseSection
          unlocked={courseUnlocked}
          onUnlock={handleUnlock}
          onOpenCoursePage={openCoursePage}
        />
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
