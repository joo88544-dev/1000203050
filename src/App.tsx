import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import AppLayout from './components/layout/AppLayout';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import MessagesPage from './pages/MessagesPage';
import FriendsPage from './pages/FriendsPage';
import CommunityPage from './pages/CommunityPage';
import MoodTrackerPage from './pages/MoodTrackerPage';
import SelfDiscoveryPage from './pages/SelfDiscoveryPage';
import ResourcesPage from './pages/ResourcesPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="ai-therapist" element={<ChatPage />} />
            <Route path="chat" element={<Navigate to="/ai-therapist" replace />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="friends" element={<FriendsPage />} />
            <Route path="community" element={<CommunityPage />} />
            <Route path="mood" element={<MoodTrackerPage />} />
            <Route path="discovery" element={<SelfDiscoveryPage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  );
}
