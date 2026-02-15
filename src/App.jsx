import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Heart, 
  BookOpen, 
  Activity, 
  MessageSquare, 
  Headphones,
  Bot
} from 'lucide-react';

import Dashboard from './pages/Dashboard';
import MoodTracker from './pages/MoodTracker';
import WellnessResources from './pages/WellnessResources';
import ActivityTracker from './pages/ActivityTracker';
import Feedback from './pages/Feedback';
import Support from './pages/Support';
import AIChatbot from './pages/AIChatbot';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Sidebar from './components/Sidebar';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [user, setUser] = useState(null);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'mood', label: 'Mood Tracker', icon: Heart },
    { id: 'wellness', label: 'Wellness Resources', icon: BookOpen },
    { id: 'activity', label: 'Activity Tracker', icon: Activity },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
    { id: 'chatbot', label: 'AI Chatbot', icon: Bot },
    { id: 'support', label: 'Support', icon: Headphones },
  ];

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setShowSignup(false);
  };

  const handleSignup = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setShowSignup(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setShowSignup(false);
    setCurrentPage('dashboard');
  };

  const switchToSignup = () => setShowSignup(true);
  const switchToLogin = () => setShowSignup(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'mood': return <MoodTracker />;
      case 'wellness': return <WellnessResources />;
      case 'activity': return <ActivityTracker />;
      case 'feedback': return <Feedback />;
      case 'chatbot': return <AIChatbot />;
      case 'support': return <Support />;
      default: return <Dashboard />;
    }
  };

  if (!isLoggedIn && showSignup) {
    return <Signup onSignup={handleSignup} onSwitchToLogin={switchToLogin} />;
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} onSwitchToSignup={switchToSignup} />;
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 overflow-hidden">
      <Sidebar 
        navItems={navItems}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        user={user}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
