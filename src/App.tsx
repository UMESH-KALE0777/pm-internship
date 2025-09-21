import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import SkillSelection from './components/SkillSelection';
import Assessment from './components/Assessment';
import AssessmentResults from './components/AssessmentResults';
import InternshipApplication from './components/InternshipApplication';
import InternshipResults from './components/InternshipResults';
import { User, Skill, InternshipApplication as ApplicationData } from './types';

type AppState = 
  | 'login'
  | 'dashboard' 
  | 'skill-selection'
  | 'assessment'
  | 'assessment-results'
  | 'internship-application'
  | 'internship-results';

function App() {
  const [currentState, setCurrentState] = useState<AppState>('login');
  const [user, setUser] = useState<User | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<Skill[]>([]);
  const [assessmentScore, setAssessmentScore] = useState({ score: 0, total: 0 });
  const [applicationData, setApplicationData] = useState<ApplicationData | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentState('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentState('login');
    // Reset all state
    setSelectedSkills([]);
    setAssessmentScore({ score: 0, total: 0 });
    setApplicationData(null);
  };

  const handleStartAssessment = () => {
    setCurrentState('skill-selection');
  };

  const handleSkillsSelected = (skills: Skill[]) => {
    setSelectedSkills(skills);
    setCurrentState('assessment');
  };

  const handleAssessmentComplete = (score: number, total: number) => {
    setAssessmentScore({ score, total });
    setCurrentState('assessment-results');
  };

  const handleBackToDashboard = () => {
    setCurrentState('dashboard');
  };

  const handleApplyInternship = () => {
    setCurrentState('internship-application');
  };

  const handleApplicationSubmit = (data: ApplicationData) => {
    setApplicationData(data);
    setCurrentState('internship-results');
  };

  const handleBackToApplication = () => {
    setCurrentState('internship-application');
  };

  // Render current state
  switch (currentState) {
    case 'login':
      return <Login onLogin={handleLogin} />;
    
    case 'dashboard':
      return (
        <Dashboard
          user={user!}
          onStartAssessment={handleStartAssessment}
          onApplyInternship={handleApplyInternship}
          onLogout={handleLogout}
        />
      );
    
    case 'skill-selection':
      return (
        <SkillSelection
          onBack={handleBackToDashboard}
          onNext={handleSkillsSelected}
        />
      );
    
    case 'assessment':
      return (
        <Assessment
          skills={selectedSkills}
          onBack={handleBackToDashboard}
          onComplete={handleAssessmentComplete}
        />
      );
    
    case 'assessment-results':
      return (
        <AssessmentResults
          score={assessmentScore.score}
          total={assessmentScore.total}
          onBack={handleBackToDashboard}
        />
      );
    
    case 'internship-application':
      return (
        <InternshipApplication
          onBack={handleBackToDashboard}
          onSubmit={handleApplicationSubmit}
        />
      );
    
    case 'internship-results':
      return (
        <InternshipResults
          application={applicationData!}
          onBack={handleBackToApplication}
          onBackToDashboard={handleBackToDashboard}
        />
      );
    
    default:
      return <Login onLogin={handleLogin} />;
  }
}

export default App;