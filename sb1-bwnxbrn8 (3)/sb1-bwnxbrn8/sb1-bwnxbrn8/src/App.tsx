import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Auth } from './pages/Auth';
import { Chat } from './pages/Chat';
import { Stories } from './pages/Stories';
import { StoryPage } from './pages/StoryPage';
import { Goals } from './pages/Goals';
import { Diary } from './pages/Diary';
import { Profile } from './pages/Profile';
import { SOS } from './pages/SOS';
import Layout from './components/Layout';
import TestsPage from './pages/TestsPage';
import PersonalityTestsPage from './pages/PersonalityTestsPage';
import MBTITest from './pages/MBTITest';
import MBTIResultPage from './pages/MBTIResultPage';
import BigFiveTest from './pages/BigFiveTest';
import BigFiveResultPage from './pages/BigFiveResultPage';
import EysenckTestPage from './pages/EysenckTestPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminStories from './pages/AdminStories';

const App = () => {
  return (
    <div className="bg-white text-black min-h-screen">
      <Router>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/auth" element={<Layout hideNav><Auth /></Layout>} />
          <Route path="/chat" element={<Layout><Chat /></Layout>} />
          <Route path="/stories" element={<Layout><Stories /></Layout>} />
          <Route path="/stories/:id" element={<StoryPage />} />
          <Route path="/goals" element={<Layout><Goals /></Layout>} />
          <Route path="/diary" element={<Layout><Diary /></Layout>} />
          <Route path="/profile" element={<Layout><Profile /></Layout>} />
          <Route path="/sos" element={<Layout hideNav><SOS /></Layout>} />
          <Route path="/tests" element={<TestsPage />} />
          <Route path="/tests/personality" element={<PersonalityTestsPage />} />
          <Route path="/tests/personality/mbti" element={<MBTITest />} />
          <Route path="/tests/personality/mbti/result" element={<MBTIResultPage />} />
          <Route path="/tests/personality/bigfive" element={<BigFiveTest />} />
          <Route path="/tests/personality/bigfive/result" element={<BigFiveResultPage />} />
          <Route path="/tests/personality/bigfive/result" element={<BigFiveResultPage />} />
          <Route path="/tests/personality/eysenck" element={<EysenckTestPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} /> 
          <Route path="/admin/stories" element={<AdminStories />} /> 
        </Routes>
      </Router>
    </div>
  );
};

export default App;
