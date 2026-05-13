import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import TabletFrame from './components/layout/TabletFrame';
import HomeView from './components/views/HomeView';
import AssessmentView from './components/views/AssessmentView';
import LearningPathView from './components/views/LearningPathView';
import PracticeView from './components/views/PracticeView';
import LessonTestView from './components/views/LessonTestView';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <TabletFrame>
      <AnimatePresence mode="wait">
        {currentView === 'home' && <HomeView key="home" setView={setCurrentView} />}
        {currentView === 'assessment' && <AssessmentView key="assessment" setView={setCurrentView} />}
        {currentView === 'path' && <LearningPathView key="path" setView={setCurrentView} />}
        {currentView === 'practice' && <PracticeView key="practice" setView={setCurrentView} />}
        {currentView === 'lessonList' && <LessonTestView key="lessonList" setView={setCurrentView} />}
      </AnimatePresence>
    </TabletFrame>
  );
}

export default App;
