import { useState } from 'react';
import { currentUser } from './data';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Matches from './pages/Matches';
import Messages from './pages/Messages';
import SkillProfile from './pages/SkillProfile';
import Reviews from './pages/Reviews';
import Navbar from './components/Navbar';
import Header from './components/Header';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [user] = useState(currentUser);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setShowLanding(false);
    setActivePage('dashboard');
  };

  const handleRegister = () => {
    setIsAuthenticated(true);
    setShowLanding(false);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowRegister(false);
    setShowLanding(true);
  };

  const handleGetStarted = () => {
    setShowLanding(false);
    setShowRegister(true);
  };

  const handleShowLogin = () => {
    setShowLanding(false);
    setShowRegister(false);
  };

  const pageTitles = {
    dashboard: 'Dashboard',
    matches: 'Find Matches',
    messages: 'Messages',
    profile: 'My Skills',
    reviews: 'Reviews'
  };

  // Show landing page
  if (showLanding && !isAuthenticated) {
    return (
      <LandingPage
        onGetStarted={handleGetStarted}
        onLogin={handleShowLogin}
      />
    );
  }

  // Show login/register if not authenticated
  if (!isAuthenticated) {
    if (showRegister) {
      return (
        <Register
          onRegister={handleRegister}
          onSwitchToLogin={() => setShowRegister(false)}
        />
      );
    }
    return (
      <Login
        onLogin={handleLogin}
        onSwitchToRegister={() => setShowRegister(true)}
      />
    );
  }

  // Main application layout
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header title={pageTitles[activePage]} user={user} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          {activePage === 'dashboard' && <Dashboard user={user} />}
          {activePage === 'matches' && <Matches onNavigate={setActivePage} />}
          {activePage === 'messages' && <Messages />}
          {activePage === 'profile' && <SkillProfile />}
          {activePage === 'reviews' && <Reviews />}
        </main>
      </div>
    </div>
  );
}

export default App;
